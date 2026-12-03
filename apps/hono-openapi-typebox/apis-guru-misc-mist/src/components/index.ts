import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssetOfInterestSchema = Type.Object(
  {
    _checkpoint_prep: Type.Optional(Type.Number()),
    _checkpoint_preparer: Type.Optional(Type.Number()),
    _checkpoint_scan: Type.Optional(Type.Number()),
    _id: Type.Optional(Type.String({ minLength: 1 })),
    _timestamp: Type.Optional(Type.Number()),
    _ttl: Type.Optional(Type.Number()),
    ap_mac: Type.Optional(Type.String({ minLength: 1 })),
    beam: Type.Optional(Type.Number()),
    by: Type.Optional(Type.String({ minLength: 1 })),
    curr_site: Type.Optional(Type.String({ minLength: 1 })),
    device_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ minLength: 1 })),
    last_seen: Type.Optional(Type.Number()),
    mac: Type.Optional(Type.String({ minLength: 1 })),
    manufacture: Type.Optional(Type.String({ minLength: 1 })),
    map_id: Type.Optional(Type.String({ minLength: 1 })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    rssi: Type.Optional(Type.Number()),
  },
  { ref: 'AssetOfInterest', description: '' },
)

export type AssetOfInterest = Static<typeof AssetOfInterestSchema>

export const InstallerDevicesSchema = Type.Object(
  {
    deviceprofile_name: Type.Optional(Type.String()),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    height: Type.Optional(Type.Number()),
    map_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String(),
    orientation: Type.Optional(Type.Number()),
    replacing_mac: Type.Optional(
      Type.String({ description: 'Onlif this is to replace an existing device' }),
    ),
    role: Type.Optional(Type.String({ description: 'optional role for switch / gateway' })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    site_name: Type.Optional(Type.String()),
    x: Type.Optional(Type.Number()),
    y: Type.Optional(Type.Number()),
  },
  { ref: 'Installer_devices' },
)

export type InstallerDevices = Static<typeof InstallerDevicesSchema>

export const ModelArrayStringSchema = Type.Array(Type.String(), {
  ref: 'Model_array_string',
  description: 'Claim Code',
})

export type ModelArrayString = Static<typeof ModelArrayStringSchema>

export const ModelMlSchema = Type.Record(
  Type.String(),
  Type.Object({ int: Type.Optional(Type.Integer()), ple: Type.Optional(Type.Integer()) }),
  { ref: 'Model_ml' },
)

export type ModelMl = Static<typeof ModelMlSchema>

export const ModelObjectDeviceIdSchema = Type.Object(
  { device_id: Type.String({ format: 'uuid' }) },
  { ref: 'Model_object_device_id' },
)

export type ModelObjectDeviceId = Static<typeof ModelObjectDeviceIdSchema>

export const ModelObjectEmailSchema = Type.Object(
  { email: Type.String({ format: 'email' }) },
  { ref: 'Model_object_email' },
)

export type ModelObjectEmail = Static<typeof ModelObjectEmailSchema>

export const ModelObjectMacsArrayStringSchema = Type.Object(
  { macs: Type.Array(Type.String()) },
  { ref: 'Model_object_macs_array_string' },
)

export type ModelObjectMacsArrayString = Static<typeof ModelObjectMacsArrayStringSchema>

export const MspSchema = Type.Object(
  {
    allow_mist: Type.Optional(Type.Boolean()),
    created_time: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    logo_url: Type.Optional(Type.String({ description: 'For advanced tier (uMSPs) only' })),
    name: Type.Optional(Type.String()),
    tier: Type.Optional(
      Type.Union([Type.Literal('base'), Type.Literal('advanced')], { default: 'base' }),
    ),
    url: Type.Optional(Type.String({ description: 'For advanced tier (uMSPs) only' })),
  },
  { ref: 'Msp' },
)

export type Msp = Static<typeof MspSchema>

export const OrgSiteSleWanResponseSchema = Type.Object(
  {
    end: Type.Number(),
    interval: Type.Integer(),
    limit: Type.Integer(),
    page: Type.Integer(),
    results: Type.Array(
      Type.Object({
        'application-health': Type.Optional(Type.Number()),
        'gateway-health': Type.Optional(Type.Number()),
        num_clients: Type.Optional(Type.Number()),
        num_gateways: Type.Optional(Type.Number()),
        site_id: Type.String({ format: 'uuid', minLength: 1 }),
        'wan-link-health': Type.Optional(Type.Number()),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: Type.Number(),
    total: Type.Integer(),
  },
  { ref: 'OrgSiteSleWanResponse', description: '' },
)

export type OrgSiteSleWanResponse = Static<typeof OrgSiteSleWanResponseSchema>

export const OrgSiteSleWifiResponseSchema = Type.Object(
  {
    end: Type.Number(),
    interval: Type.Integer(),
    limit: Type.Integer(),
    page: Type.Integer(),
    results: Type.Array(
      Type.Object({
        'ap-availability': Type.Optional(Type.Number()),
        'ap-health': Type.Optional(Type.Number()),
        capacity: Type.Optional(Type.Number()),
        coverage: Type.Optional(Type.Number()),
        num_aps: Type.Optional(Type.Number()),
        num_clients: Type.Optional(Type.Number()),
        roaming: Type.Optional(Type.Number()),
        site_id: Type.String({ format: 'uuid', minLength: 1 }),
        'successful-connect': Type.Optional(Type.Number()),
        throughput: Type.Optional(Type.Number()),
        'time-to-connect': Type.Optional(Type.Number()),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: Type.Number(),
    total: Type.Integer(),
  },
  { ref: 'OrgSiteSleWifiResponse', description: '' },
)

export type OrgSiteSleWifiResponse = Static<typeof OrgSiteSleWifiResponseSchema>

export const OrgSiteSleWiredResponseSchema = Type.Object(
  {
    end: Type.Number(),
    interval: Type.Integer(),
    limit: Type.Integer(),
    page: Type.Integer(),
    results: Type.Array(
      Type.Object({
        num_clients: Type.Optional(Type.Number()),
        num_switches: Type.Optional(Type.Number()),
        site_id: Type.String({ format: 'uuid', minLength: 1 }),
        'switch-health': Type.Optional(Type.Number()),
        'switch-stc': Type.Optional(Type.Number()),
        'switch-throughput': Type.Optional(Type.Number()),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: Type.Number(),
    total: Type.Integer(),
  },
  { ref: 'OrgSiteSleWiredResponse', description: '' },
)

export type OrgSiteSleWiredResponse = Static<typeof OrgSiteSleWiredResponseSchema>

export const AcctServerSchema = Type.Object(
  {
    host: Type.String({ description: 'ip / hostname of RADIUS server' }),
    keywrap_enabled: Type.Optional(Type.Boolean()),
    keywrap_format: Type.Optional(Type.String()),
    keywrap_kek: Type.Optional(Type.String()),
    keywrap_mack: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer({ description: 'Acct port of RADIUS server', default: 1813 })),
    secret: Type.String({ description: 'secret of RADIUS server' }),
  },
  { ref: 'acct_server', description: '' },
)

export type AcctServer = Static<typeof AcctServerSchema>

export const PrivilegesSchema = Type.Object(
  {
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    msp_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'id of the MSP (if the org belongs to an MSP)',
        }),
        Type.Null(),
      ]),
    ),
    msp_logo_url: Type.Optional(
      Type.String({ description: 'logo of the MSP (if the MSP belongs to an Advanced tier)' }),
    ),
    msp_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'name of the MSP (if the org belongs to an MSP)' }),
        Type.Null(),
      ]),
    ),
    msp_url: Type.Optional(
      Type.String({
        description: 'custom url of the MSP (if the MSP belongs to an Advanced tier)',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'name of the org/site/MSP depending on object scope' }),
    ),
    org_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid', description: 'id of the org' }), Type.Null()]),
    ),
    org_name: Type.Optional(
      Type.String({ description: 'name of the org (for a site belonging to org)' }),
    ),
    orggroup_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'list of orggroup ids (if the org belongs to an MSP)',
      }),
    ),
    role: Type.Union(
      [
        Type.Literal('admin'),
        Type.Literal('write'),
        Type.Literal('read'),
        Type.Literal('helpdesk'),
        Type.Literal('installer'),
      ],
      { description: 'access permissions' },
    ),
    scope: Type.Union(
      [Type.Literal('org'), Type.Literal('site'), Type.Literal('msp'), Type.Literal('orggroup')],
      { description: 'list of privileges the admin has on the MSP / OrgGroups / Orgs / Sites' },
    ),
    site_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid', description: 'id of the site' }), Type.Null()]),
    ),
    sitegroup_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), { description: 'list of sitegroup ids' }),
    ),
    views: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Custom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify view along with role when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\nCustom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify `view` along with `role` when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\n\n| UI View | Description |\n| --- | --- |\n| `reporting` | full access to all analytics tools |\n| `marketing` | can view analytics and location maps |\n| `location` | can view and manage location maps |\n| `security` | can view and manage WLAN, rogues and authentication |\n| `switch_admin` | can view and manage Switch ports |\n| `mxedge_admin` | can view and manage Mist edges and Mist tunnels |\n| `lobby_admin` | full access to Org and Site Pre-shared keys |',
      }),
    ),
  },
  { ref: 'privileges', description: 'Privilieges settings' },
)

export type Privileges = Static<typeof PrivilegesSchema>

export const AdminSchema = Type.Object(
  {
    admin_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    email: Type.String({ format: 'email' }),
    enable_two_factor: Type.Optional(Type.Boolean({ readOnly: true })),
    first_name: Type.String({ description: 'for an invite, this is the original first name used' }),
    hours: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 168,
        description: 'how long the invite should be valid',
        default: 24,
      }),
    ),
    last_name: Type.String({ description: 'for an invite, this is the original last name used' }),
    oauth_google: Type.Optional(Type.Boolean({ readOnly: true })),
    phone: Type.Optional(
      Type.String({ description: 'phone number (numbers only, including country code)' }),
    ),
    phone2: Type.Optional(
      Type.String({ description: 'secondary phone number (numbers only, including country code)' }),
    ),
    privileges: Type.Optional(
      Type.Array(PrivilegesSchema, {
        minItems: 1,
        uniqueItems: true,
        description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
        readOnly: true,
      }),
    ),
    session_expiry: Type.Optional(Type.Integer({ readOnly: true })),
    tags: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
    two_factor_verified: Type.Optional(
      Type.Boolean({ description: 'two factor status', readOnly: true }),
    ),
    via_sso: Type.Optional(
      Type.String({
        description:
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        readOnly: true,
      }),
    ),
  },
  { ref: 'admin', description: 'Admin' },
)

export type Admin = Static<typeof AdminSchema>

export const AlarmSchema = Type.Object(
  {
    ack_admin_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'UUID of the admin who acked the alarm' }),
    ),
    ack_admin_name: Type.Optional(
      Type.String({ description: 'Name & Email ID of the admin who acked the alarm' }),
    ),
    acked: Type.Optional(Type.Boolean({ description: 'Whether the alarm is acked or not' })),
    acked_time: Type.Optional(
      Type.Integer({ description: 'Epoch (seconds) when the alarm was acked', readOnly: true }),
    ),
    aps: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'additional information: List of MACs of the APs e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      }),
    ),
    bssids: Type.Optional(Type.Array(Type.String(), { description: 'List of BSSIDs' })),
    count: Type.Integer({
      description: 'Number of incident within an alarm window',
      readOnly: true,
    }),
    gateways: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'additional information: List of MACs of the gateways e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      }),
    ),
    group: Type.String({ description: 'Group of the alarm' }),
    hostnames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'additional information: List of Hostnames of the devices (AP/Switch/Gateway)',
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'UUID of the alarm', readOnly: true }),
    last_seen: Type.Integer({
      description: 'Epoch (seconds) of the last incident/alarm within an alarm window',
    }),
    note: Type.Optional(Type.String({ description: 'Text describing the alarm' })),
    org_id: Type.Optional(Type.String({ format: 'uuid', description: 'UUID of the org' })),
    severity: Type.String({ description: 'Severity of the alarm' }),
    site_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'UUID of the site', readOnly: true }),
    ),
    ssids: Type.Optional(Type.Array(Type.String(), { description: 'List of SSIDs' })),
    switches: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'additional information: List of MACs of the switches e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      }),
    ),
    timestamp: Type.Integer({
      description: 'Epoch (seconds) of the first incident/alarm',
      readOnly: true,
    }),
    type: Type.String({ description: 'Key-name of the alarm type', readOnly: true }),
  },
  { ref: 'alarm', description: 'additional information per alarm type    ' },
)

export type Alarm = Static<typeof AlarmSchema>

export const DeliverySchema = Type.Object(
  {
    additional_emails: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of additional email string to deliver the alarms via emails',
      }),
    ),
    enabled: Type.Boolean({
      description: 'Whether to enable the alarm delivery via emails or not',
    }),
    to_org_admins: Type.Optional(
      Type.Boolean({
        description: 'Whether to deliver the alarms via emails to Org admins or not',
      }),
    ),
    to_site_admins: Type.Optional(
      Type.Boolean({
        description: 'Whether to deliver the alarms via emails to Site admins or not',
      }),
    ),
  },
  { ref: 'delivery', description: 'Delivery object to configure the alarm delivery' },
)

export type Delivery = Static<typeof DeliverySchema>

export const AlarmtemplateSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    delivery: DeliverySchema,
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String({ description: 'Some string to name the alarm template' })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    rules: Type.Record(
      Type.String(),
      Type.Object({
        delivery: Type.Optional(DeliverySchema),
        enabled: Type.Optional(Type.Boolean()),
      }),
      {
        description:
          'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
      },
    ),
  },
  { ref: 'alarmtemplate', description: 'Alarm Template' },
)

export type Alarmtemplate = Static<typeof AlarmtemplateSchema>

export const AnomalySchema = Type.Object(
  {
    events: Type.Array(Type.Object({}, { readOnly: true }), { readOnly: true }),
    since: Type.Optional(Type.Number({ readOnly: true })),
    sle_baseline: Type.Number({ readOnly: true }),
    sle_deviation: Type.Number({ readOnly: true }),
    timestamp: Type.Number({ readOnly: true }),
  },
  { ref: 'anomaly', description: 'Anomaly' },
)

export type Anomaly = Static<typeof AnomalySchema>

export const ApAeroscoutSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable aeroscout config', default: false }),
    ),
    host: Type.Optional(
      Type.Union([
        Type.String({ description: 'required if enabled, aeroscout server host' }),
        Type.Null(),
      ]),
    ),
    locate_connected: Type.Optional(
      Type.Boolean({
        description:
          'whether to enable the feature to allow wireless clients data received and sent to AES server for location calculation',
      }),
    ),
  },
  { ref: 'ap_aeroscout', description: 'Aeroscout AP settings' },
)

export type ApAeroscout = Static<typeof ApAeroscoutSchema>

export const ApBleSchema = Type.Object(
  {
    beacon_enabled: Type.Optional(
      Type.Boolean({ description: 'whether Mist beacons is enabled', default: true }),
    ),
    beacon_rate: Type.Optional(
      Type.Integer({
        description: 'required if `beacon_rate_mode`==`custom`, 1-10, in number-beacons-per-second',
      }),
    ),
    beacon_rate_mode: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('custom')], { default: 'default' }),
    ),
    beam_disabled: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'list of AP BLE location beam numbers (1-8) which should be disabled at the AP and not transmit location information (where beam 1 is oriented at the top the AP, growing counter-clock-wise, with 9 being the omni BLE beam)',
      }),
    ),
    eddystone_uid_adv_power: Type.Optional(
      Type.Integer({
        minimum: -100,
        maximum: 20,
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      }),
    ),
    eddystone_uid_beams: Type.Optional(Type.String()),
    eddystone_uid_enabled: Type.Optional(
      Type.Boolean({
        description: 'only if `beacon_enabled`==`false`, Whether Eddystone-UID beacon is enabled',
      }),
    ),
    eddystone_uid_freq_msec: Type.Optional(
      Type.Integer({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' }),
    ),
    eddystone_uid_instance: Type.Optional(
      Type.String({ description: 'Eddystone-UID instance for the device' }),
    ),
    eddystone_uid_namespace: Type.Optional(Type.String({ description: 'Eddystone-UID namespace' })),
    eddystone_url_adv_power: Type.Optional(
      Type.Integer({
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      }),
    ),
    eddystone_url_beams: Type.Optional(Type.String()),
    eddystone_url_enabled: Type.Optional(
      Type.Boolean({
        description: 'only if `beacon_enabled`==`false`, Whether Eddystone-URL beacon is enabled',
      }),
    ),
    eddystone_url_freq_msec: Type.Optional(
      Type.Integer({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' }),
    ),
    eddystone_url_url: Type.Optional(
      Type.String({ description: 'URL pointed by Eddystone-URL beacon' }),
    ),
    ibeacon_adv_power: Type.Optional(
      Type.Integer({
        minimum: -100,
        maximum: 20,
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      }),
    ),
    ibeacon_beams: Type.Optional(Type.String()),
    ibeacon_enabled: Type.Optional(
      Type.Boolean({
        description: 'can be enabled if `beacon_enabled`==`true`, whether to send iBeacon',
        default: false,
      }),
    ),
    ibeacon_freq_msec: Type.Optional(
      Type.Integer({ description: 'Frequency (msec) of data emmit for iBeacon' }),
    ),
    ibeacon_major: Type.Optional(Type.Integer({ description: 'Major number for iBeacon' })),
    ibeacon_minor: Type.Optional(Type.Integer({ description: 'Minor number for iBeacon' })),
    ibeacon_uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'optional, if not specified, the same UUID as the beacon will be used',
      }),
    ),
    power: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: 'required if `power_mode`==`custom`',
        default: 9,
      }),
    ),
    power_mode: Type.Optional(Type.String({ description: 'default / custom' })),
  },
  { ref: 'ap_ble', description: 'BLE AP settings' },
)

export type ApBle = Static<typeof ApBleSchema>

export const ApClientBridgeSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Object({
        psk: Type.Optional(Type.String({ minLength: 1 })),
        type: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('psk')], {
            description: 'wpa2-AES/CCMPp is assumed when `type`==`psk`',
            default: 'psk',
          }),
        ),
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'when acted as client bridge:\n* only 5G radio can be used\n* will not serve as AP on any radios',
      }),
    ),
    ssid: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'ap_client_bridge', description: '' },
)

export type ApClientBridge = Static<typeof ApClientBridgeSchema>

export const ApIotOutputSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable a pin', default: false }),
    ),
    name: Type.Optional(Type.String({ description: 'optional; descriptive pin name' })),
    output: Type.Optional(
      Type.Boolean({
        description:
          'whether the pin is configured as an output. DO and A1-A4 can be repurposed by changing',
      }),
    ),
    pullup: Type.Optional(
      Type.Union([Type.Literal('internal'), Type.Literal('external'), Type.Literal('none')], {
        description: 'the type of pull-up the pin uses (internal, external, none), default none',
      }),
    ),
    value: Type.Optional(Type.Integer({ description: 'output pin signal level, default 0' })),
  },
  { ref: 'ap_iot_output', description: 'IoT output AP settings' },
)

export type ApIotOutput = Static<typeof ApIotOutputSchema>

export const ApIotInputSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable a pin', default: false }),
    ),
    name: Type.Optional(Type.String({ description: 'optional; descriptive pin name' })),
    pullup: Type.Optional(
      Type.Union([Type.Literal('internal'), Type.Literal('external'), Type.Literal('none')], {
        description: 'the type of pull-up the pin uses (internal, external, none), default none',
      }),
    ),
  },
  { ref: 'ap_iot_input', description: 'IoT Input AP settings' },
)

export type ApIotInput = Static<typeof ApIotInputSchema>

export const ApIotSchema = Type.Object(
  {
    A1: Type.Optional(ApIotOutputSchema),
    A2: Type.Optional(ApIotOutputSchema),
    A3: Type.Optional(ApIotOutputSchema),
    A4: Type.Optional(ApIotOutputSchema),
    DI1: Type.Optional(ApIotInputSchema),
    DI2: Type.Optional(ApIotInputSchema),
    DO: Type.Optional(ApIotOutputSchema),
  },
  { ref: 'ap_iot', description: 'IoT AP settings' },
)

export type ApIot = Static<typeof ApIotSchema>

export const ApIpSchema = Type.Object(
  {
    dns: Type.Optional(Type.Array(Type.String(), { description: 'if `type`==`static`' })),
    dns_suffix: Type.Optional(
      Type.Array(Type.String(), { description: 'required if `type`==`static`' }),
    ),
    gateway: Type.Optional(
      Type.String({ format: 'ipv4', description: 'required if `type`==`static`' }),
    ),
    gateway6: Type.Optional(Type.String({ format: 'ipv6' })),
    ip: Type.Optional(Type.String({ format: 'ipv4', description: 'required if `type`==`static`' })),
    ip6: Type.Optional(Type.String({ format: 'ipv6' })),
    mtu: Type.Optional(Type.Integer()),
    netmask: Type.Optional(
      Type.String({ format: 'ipv4', description: 'required if `type`==`static`' }),
    ),
    netmask6: Type.Optional(Type.String({ format: 'ipv6' })),
    type: Type.Optional(
      Type.Union([Type.Literal('static'), Type.Literal('dhcp')], {
        description: 'static / dhcp (default)',
      }),
    ),
    type6: Type.Optional(Type.Union([Type.Literal('static'), Type.Literal('dhcp')])),
    vlan_id: Type.Optional(
      Type.Integer({ description: 'management vlan id, default is 1 (untagged)', default: 1 }),
    ),
  },
  { ref: 'ap_ip', description: 'IP AP settings' },
)

export type ApIp = Static<typeof ApIpSchema>

export const ApLedSchema = Type.Object(
  { brightness: Type.Optional(Type.Integer()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'ap_led', description: 'LED AP settings' },
)

export type ApLed = Static<typeof ApLedSchema>

export const ApMeshSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether mesh is enabled on this AP', default: false }),
    ),
    group: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'mesh group, base AP(s) will only allow remote AP(s) in the same mesh group to join, 1-9, optional',
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('base'), Type.Literal('remote')], { description: 'base / remote' }),
    ),
  },
  { ref: 'ap_mesh', description: 'Mesh AP settings' },
)

export type ApMesh = Static<typeof ApMeshSchema>

export const AuthServerSchema = Type.Object(
  {
    host: Type.String({ description: 'ip / hostname of RADIUS server' }),
    keywrap_enabled: Type.Optional(Type.Boolean()),
    keywrap_format: Type.Optional(Type.String()),
    keywrap_kek: Type.Optional(Type.String()),
    keywrap_mack: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer({ description: 'Auth port of RADIUS server', default: 1812 })),
    secret: Type.String({ description: 'secret of RADIUS server' }),
  },
  { ref: 'auth_server', description: 'Authentication Server' },
)

export type AuthServer = Static<typeof AuthServerSchema>

export const JunosRadiusConfigSchema = Type.Object(
  {
    acct_interim_interval: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 65535,
        description:
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
        default: 0,
      }),
    ),
    acct_servers: Type.Optional(Type.Array(AcctServerSchema, { minItems: 1, uniqueItems: true })),
    auth_servers: Type.Optional(Type.Array(AuthServerSchema, { minItems: 1, uniqueItems: true })),
    auth_servers_retries: Type.Optional(
      Type.Integer({ description: 'radius auth session retries', default: 3 }),
    ),
    auth_servers_timeout: Type.Optional(
      Type.Integer({ description: 'radius auth session timeout', default: 5 }),
    ),
    coa_enabled: Type.Optional(Type.Boolean({ default: false })),
    coa_port: Type.Optional(Type.Integer({ default: 3799 })),
    network: Type.Optional(
      Type.String({
        description:
          "use `network`or `source_ip`\nwhich network the RADIUS server resides, if there's static IP for this network, we'd use it as source-ip",
      }),
    ),
    source_ip: Type.Optional(Type.String({ description: 'use `network`or `source_ip`' })),
  },
  { ref: 'junos_radius_config', description: 'Junos Radius config' },
)

export type JunosRadiusConfig = Static<typeof JunosRadiusConfigSchema>

export const RadsecSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    idle_timeout: Type.Optional(Type.Integer()),
    mxcluster_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'To use Org mxedges when this WLAN does not use mxtunnel, specify their mxcluster_ids.\nOrg mxedge(s) identified by mxcluster_ids',
      }),
    ),
    server_name: Type.Optional(
      Type.String({
        description:
          'name of the server to verify (against the cacerts in Org Setting). Only if not Mist Edge.',
      }),
    ),
    servers: Type.Optional(
      Type.Array(
        Type.Object({ host: Type.Optional(Type.String()), port: Type.Optional(Type.Integer()) }),
        { uniqueItems: true, description: 'List of Radsec Servers. Only if not Mist Edge.' },
      ),
    ),
    use_mxedge: Type.Optional(Type.Boolean({ description: 'use mxedge(s) as radsecproxy' })),
    use_site_mxedge: Type.Optional(
      Type.Boolean({
        description: 'To use Site mxedges when this WLAN does not use mxtunnel',
        default: false,
      }),
    ),
  },
  { ref: 'radsec', description: 'Radsec settings' },
)

export type Radsec = Static<typeof RadsecSchema>

export const ApPortConfigSchema = Type.Object(
  {
    additional_vlan_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'additional VLAN IDs, only valid in mesh base mode',
      }),
    ),
    disabled: Type.Optional(Type.Boolean()),
    dynamic_vlan: Type.Optional(
      Type.Object(
        {
          default_vlan_id: Type.Optional(Type.Integer()),
          enabled: Type.Optional(Type.Boolean()),
          type: Type.Optional(Type.String()),
          vlans: Type.Optional(Type.Record(Type.String(), Type.String())),
        },
        { description: 'optional dynamic vlan' },
      ),
    ),
    enable_mac_auth: Type.Optional(Type.Boolean({ description: '' })),
    forwarding: Type.Optional(
      Type.Union(
        [
          Type.Literal('all'),
          Type.Literal('limited'),
          Type.Literal('wxtunnel'),
          Type.Literal('mxtunnel'),
          Type.Literal('site_mxedge'),
        ],
        { default: 'all' },
      ),
    ),
    mx_tunnel_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'if `forwarding`==`mxtunnel`, vlan_ids comes from mxtunnel',
      }),
    ),
    mxtunnel_name: Type.Optional(
      Type.String({
        description:
          'if `forwarding`==`site_mxedge`, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
      }),
    ),
    port_auth: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('dot1x')], {
        description: 'When doing port auth',
        default: 'none',
      }),
    ),
    port_vlan_id: Type.Optional(Type.Integer({ description: 'if `forwrding`==`limited`' })),
    radius_config: Type.Optional(JunosRadiusConfigSchema),
    radsec: Type.Optional(RadsecSchema),
    vlan_id: Type.Optional(
      Type.Integer({
        description:
          'optional to specify the vlan id for a tunnel if forwarding is for `wxtunnel`, `mxtunnel` or `site_mxedge`.\n* if vlan_id is not specified then it will use first one in vlan_ids[] of the mxtunnel.\n* if forwarding == site_mxedge, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
      }),
    ),
    vland_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'if `forwrding`==`limited`' }),
    ),
    wxtunnel_id: Type.Optional(
      Type.String({
        description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
      }),
    ),
    wxtunnel_remote_id: Type.Optional(
      Type.String({
        description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
      }),
    ),
  },
  { ref: 'ap_port_config', description: '' },
)

export type ApPortConfig = Static<typeof ApPortConfigSchema>

export const ApRadioBandSchema = Type.Object(
  {
    allow_rrm_disable: Type.Optional(Type.Boolean()),
    ant_gain: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    antenna_mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('default'),
          Type.Literal('1x1'),
          Type.Literal('2x2'),
          Type.Literal('3x3'),
          Type.Literal('4x4'),
        ],
        { default: 'default' },
      ),
    ),
    bandwidth: Type.Optional(
      Type.Union([Type.Literal(20), Type.Literal(40), Type.Literal(80)], {
        description:
          'channel width for the band, 20 / 40 / 80 / 160, 80 is only applicable for band_5 and 160 is only for band_6, ignored if channel is 0',
      }),
    ),
    channel: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'For Device. (primary) channel for the band, 0 means using the Site Setting',
        }),
        Type.Null(),
      ]),
    ),
    channels: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description: 'For RFTemplates. List of channels, null or empty array means auto',
        }),
        Type.Null(),
      ]),
    ),
    disabled: Type.Optional(Type.Boolean({ description: 'whether to disable the radio' })),
    power: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'TX power of the radio. For Devices, 0 mean using the Site Setting',
        }),
        Type.Null(),
      ]),
    ),
    power_max: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'when power=0, max tx power to use, HW-specific values will be used if not set',
        }),
        Type.Null(),
      ]),
    ),
    power_min: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'when power=0, min tx power to use, HW-specific values will be used if not set',
        }),
        Type.Null(),
      ]),
    ),
    preamble: Type.Optional(
      Type.Union([Type.Literal('short'), Type.Literal('long'), Type.Literal('auto')], {
        default: 'short',
      }),
    ),
    usage: Type.Optional(
      Type.Union([Type.Literal('24'), Type.Literal('5'), Type.Literal('rrm')], {
        description: 'for band_24 radio',
        default: '24',
      }),
    ),
  },
  { ref: 'ap_radio_band', description: 'Radio Band AP settings' },
)

export type ApRadioBand = Static<typeof ApRadioBandSchema>

export const ApRadioSchema = Type.Object(
  {
    allow_rrm_disable: Type.Optional(Type.Boolean({ default: false })),
    ant_gain_24: Type.Optional(
      Type.Integer({
        description: 'antenna gain for 2.4G - for models with external antenna only',
      }),
    ),
    ant_gain_5: Type.Optional(
      Type.Integer({ description: 'antenna gain for 5G - for models with external antenna only' }),
    ),
    ant_gain_6: Type.Optional(
      Type.Integer({ description: 'antenna gain for 6G - for models with external antenna only' }),
    ),
    antenna_mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('default'),
          Type.Literal('1x1'),
          Type.Literal('2x2'),
          Type.Literal('3x3'),
          Type.Literal('4x4'),
        ],
        { default: 'default' },
      ),
    ),
    band_24: Type.Optional(ApRadioBandSchema),
    band_24_usage: Type.Optional(
      Type.Union([Type.Literal('24'), Type.Literal('5'), Type.Literal('auto')], {
        description:
          'if `band_24_usage`==`5`, by default, band_5 properties is used, if specific channel/bandwidth/power/... is desired, use the "band_5_on_24_radio"',
        default: '24',
      }),
    ),
    band_5: Type.Optional(ApRadioBandSchema),
    band_5_on_24_radio: Type.Optional(ApRadioBandSchema),
    band_6: Type.Optional(ApRadioBandSchema),
    scanning_enabled: Type.Optional(
      Type.Boolean({ description: 'whether scanning radio is enabled' }),
    ),
  },
  { ref: 'ap_radio', description: 'Radio AP settings' },
)

export type ApRadio = Static<typeof ApRadioSchema>

export const ApSwitchSettingSchema = Type.Object(
  {
    additional_vlan_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'additional VLAN IDs, only valid in mesh base mode',
      }),
    ),
    enable_vlan: Type.Optional(Type.Boolean()),
    port_vlan_id: Type.Optional(
      Type.Union([Type.Integer(), Type.String()], { description: 'native VLAN id, optional' }),
    ),
    vlan_ids: Type.Optional(Type.Array(Type.Integer(), { description: 'list of VLAN ids this' })),
  },
  { ref: 'ap_switch_setting' },
)

export type ApSwitchSetting = Static<typeof ApSwitchSettingSchema>

export const ApSwitchSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ default: false })),
    eth0: Type.Optional(ApSwitchSettingSchema),
    eth1: Type.Optional(ApSwitchSettingSchema),
    eth2: Type.Optional(ApSwitchSettingSchema),
    eth3: Type.Optional(ApSwitchSettingSchema),
    module: Type.Optional(ApSwitchSettingSchema),
    wds: Type.Optional(ApSwitchSettingSchema),
  },
  {
    ref: 'ap_switch',
    description: 'for people who want to fully control the vlans (advanced)',
    deprecated: true,
  },
)

export type ApSwitch = Static<typeof ApSwitchSchema>

export const ApUsbSchema = Type.Object(
  {
    cacert: Type.Optional(
      Type.Union([Type.String({ description: 'only if `type`==`imagotag`' }), Type.Null()]),
    ),
    channel: Type.Optional(
      Type.Integer({
        description:
          'only if `type`==`imagotag`\nchannel selection, not needed by default, required for manual channel override only',
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'whether to enable any usb config' })),
    host: Type.Optional(Type.String({ description: 'only if `type`==`imagotag`' })),
    port: Type.Optional(Type.Integer({ description: 'only if `type`==`imagotag`', default: 0 })),
    type: Type.Optional(
      Type.Union([Type.Literal('imagotag'), Type.Literal('solum'), Type.Literal('hanshow')], {
        description: 'usb config type',
      }),
    ),
    verify_cert: Type.Optional(
      Type.Boolean({
        description: 'only if `type`==`imagotag`, whether to turn on SSL verification',
      }),
    ),
    vlan_id: Type.Optional(
      Type.Integer({ description: 'only if `type`==`solum` or `type`==`hanshow`', default: 1 }),
    ),
  },
  { ref: 'ap_usb', description: 'USB AP settings' },
)

export type ApUsb = Static<typeof ApUsbSchema>

export const ApitokenSchema = Type.Object(
  {
    created_by: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'for Org token only. email of the token creator / null if creator is deleted',
        }),
        Type.Null(),
      ]),
    ),
    created_time: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    key: Type.Optional(Type.String({ readOnly: true })),
    last_used: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    name: Type.Optional(Type.String({ description: 'name of the token' })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    privileges: Type.Optional(
      Type.Array(PrivilegesSchema, {
        minItems: 1,
        uniqueItems: true,
        description: 'list of privileges the token has on the orgs/sites',
      }),
    ),
  },
  { ref: 'apitoken', description: 'API Token' },
)

export type Apitoken = Static<typeof ApitokenSchema>

export const AptemplateSchema = Type.Object(
  {
    ap_matching: Type.Object({
      enabled: Type.Optional(Type.Boolean()),
      rules: Type.Optional(
        Type.Array(
          Type.Object({
            match_model: Type.Optional(Type.String({ minLength: 1 })),
            name: Type.Optional(Type.String({ minLength: 1 })),
            port_config: Type.Optional(
              Type.Record(Type.String(), ApPortConfigSchema, {
                description: 'The property key is the interface(s) name (e.g. "eth1,eth2")',
              }),
            ),
          }),
          { minItems: 1, uniqueItems: true },
        ),
      ),
    }),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    wifi: Type.Optional(
      Type.Object({
        cisco_enabled: Type.Optional(Type.Boolean()),
        disable_11k: Type.Optional(Type.Boolean({ default: false })),
        disable_radios_when_power_constrained: Type.Optional(Type.Boolean()),
        enable_arp_spoof: Type.Optional(Type.Boolean()),
        enable_shared_radio_scanning: Type.Optional(Type.Boolean({ default: false })),
        enabled: Type.Optional(Type.Boolean({ default: true })),
        locate_connected: Type.Optional(Type.Boolean({ default: false })),
        locate_unconnected: Type.Optional(Type.Boolean({ default: false })),
        mesh_allow_dfs: Type.Optional(Type.Boolean({ default: false })),
        mesh_enable_crm: Type.Optional(Type.Boolean()),
        mesh_enabled: Type.Optional(Type.Boolean()),
        proxy_arp: Type.Optional(Type.Boolean({ default: false })),
      }),
    ),
  },
  { ref: 'aptemplate', description: '' },
)

export type Aptemplate = Static<typeof AptemplateSchema>

export const AssetSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mac: Type.String({ description: 'bluetooth MAC' }),
    map_id: Type.Optional(Type.String({ format: 'uuid' })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ description: 'name / label of the device' }),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    tag_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'asset', description: 'Asset' },
)

export type Asset = Static<typeof AssetSchema>

export const AssetFilterSchema = Type.Object(
  {
    ap_mac: Type.Optional(Type.String()),
    beam: Type.Optional(Type.Integer()),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    disasbled: Type.Optional(Type.Boolean({ description: 'whether the asset filter is disabled' })),
    eddystone_uid_namespace: Type.Optional(
      Type.String({
        description: 'eddystone uid namespace used to filter assets',
        examples: ['2818e3868dec25629ede'],
      }),
    ),
    eddystone_url: Type.Optional(
      Type.String({
        description: 'eddystone url used to filter assets',
        examples: ['https://www.abc.com'],
      }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    ibeacon_major: Type.Optional(
      Type.Integer({ description: 'ibeacon major value used to filter assets', examples: [13] }),
    ),
    ibeacon_uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'ibeacon uuid used to filter assets',
        examples: ['f3f17139-704a-f03a-2786-0400279e37c3'],
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mfg_company_id: Type.Optional(
      Type.Integer({
        description: 'ble manufacturing-specific company-id used to filter assets',
        examples: [935],
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ examples: ['Visitor Tags'] }),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    rssi: Type.Optional(Type.Integer()),
    service_uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'ble service data uuid used to filter assets',
        examples: ['0000fe6a-0000-1000-8000-0030459b3cfb'],
      }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  },
  { ref: 'asset_filter', description: 'Asset Filter' },
)

export type AssetFilter = Static<typeof AssetFilterSchema>

export const AutoPreemptionSchema = Type.Object(
  {
    day_of_week: Type.Optional(
      Type.Union([
        Type.Literal('any'),
        Type.Literal('mon'),
        Type.Literal('tue'),
        Type.Literal('wed'),
        Type.Literal('thu'),
        Type.Literal('fri'),
        Type.Literal('sat'),
        Type.Literal('sun'),
      ]),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether auto preemption should happen', default: false }),
    ),
    time_of_day: Type.Optional(
      Type.String({ description: 'any / HH:MM (24-hour format)', default: 'any' }),
    ),
  },
  {
    ref: 'auto_preemption',
    description: 'schedule to preempt ap’s which are not connected to preferred peer',
  },
)

export type AutoPreemption = Static<typeof AutoPreemptionSchema>

export const BeaconSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    eddystone_instance: Type.Optional(
      Type.String({ description: 'Eddystone-UID instance (6 bytes) in hexstring format' }),
    ),
    eddystone_namespace: Type.Optional(
      Type.String({ description: 'Eddystone-UID namespace (10 bytes) in hexstring format' }),
    ),
    eddystone_url: Type.Optional(Type.String({ description: 'Eddystone-URL url' })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    ibeacon_major: Type.Optional(Type.Integer({ description: 'bluetooth tag major' })),
    ibeacon_minor: Type.Optional(Type.Integer({ description: 'bluetooth tag minor' })),
    ibeacon_uuid: Type.Optional(Type.String({ format: 'uuid', description: 'bluetooth tag UUID' })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mac: Type.Optional(
      Type.String({
        description: 'optiona, MAC of the beacon, currently used only to identify battery voltage',
      }),
    ),
    map_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'map where the device belongs to' }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String({ description: 'name / label of the device' })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    power: Type.Optional(
      Type.Integer({ minimum: -12, maximum: 100, description: 'in dBm', default: -12 }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('ibeacon'), Type.Literal('eddystone-uid'), Type.Literal('eddystone-url')],
        { default: 'eddystone-uid' },
      ),
    ),
    x: Type.Optional(Type.Number({ description: 'x in pixel' })),
    y: Type.Optional(Type.Number({ description: 'y in pixel' })),
  },
  { ref: 'beacon', description: 'Beacon' },
)

export type Beacon = Static<typeof BeaconSchema>

export const CaptureSchema = Type.Union(
  [
    Type.Object(
      {
        ap_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        client_mac: Type.Optional(
          Type.Union([
            Type.String({
              description: 'client mac, required if `type`==`client`; optional otherwise',
            }),
            Type.Null(),
          ]),
        ),
        duration: Type.Optional(
          Type.Integer({
            maximum: 86400,
            description: 'duration of the capture, in seconds',
            default: 600,
          }),
        ),
        includes_mcast: Type.Optional(Type.Boolean()),
        max_pkt_len: Type.Optional(Type.Integer({ maximum: 2048, default: 128 })),
        num_packets: Type.Optional(
          Type.Integer({
            description:
              'number of packets to capture, 0 for unlimited, default is 1024 for client-capture',
            default: 1024,
          }),
        ),
        ssid: Type.Optional(
          Type.Union([Type.String({ description: 'optional filter by ssid' }), Type.Null()]),
        ),
        type: Type.Optional(Type.Literal('client', { description: 'client', default: 'client' })),
      },
      { description: 'Initiate a Client Packet Capture' },
    ),
    Type.Object(
      {
        ap_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        client_mac: Type.Optional(
          Type.Union([
            Type.String({
              description: 'client mac, required if `type`==`client`; optional otherwise',
            }),
            Type.Null(),
          ]),
        ),
        duration: Type.Optional(
          Type.Integer({
            maximum: 86400,
            description: 'duration of the capture, in seconds',
            default: 600,
          }),
        ),
        includes_mcast: Type.Optional(Type.Boolean()),
        max_pkt_len: Type.Optional(Type.Integer({ maximum: 2048, default: 128 })),
        num_packets: Type.Optional(
          Type.Integer({
            description: 'number of packets to capture, 0 for unlimited',
            default: 100,
          }),
        ),
        ssid: Type.Optional(
          Type.Union([Type.String({ description: 'optional filter by ssid' }), Type.Null()]),
        ),
        type: Type.Optional(
          Type.Literal('new_assoc', { description: 'new-assoc', default: 'new_assoc' }),
        ),
      },
      { description: 'Initiate a packet Capture for New Wireless Client Associations' },
    ),
    Type.Object(
      {
        ap_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        duration: Type.Optional(
          Type.Integer({
            maximum: 86400,
            description: 'duration of the capture, in seconds',
            default: 600,
          }),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('pcap'), Type.Literal('string')], {
            description: 'pcap format',
            default: 'pcap',
          }),
        ),
        max_pkt_len: Type.Optional(
          Type.Integer({
            maximum: 2048,
            description: 'max_len of each packet to capture',
            default: 128,
          }),
        ),
        num_packets: Type.Optional(
          Type.Integer({
            description: 'number of packets to capture, 0 for unlimited',
            default: 1024,
          }),
        ),
        tcpdump_expression: Type.Optional(Type.String({ description: 'tcpdump expression' })),
        type: Type.Optional(Type.Literal('wired', { description: 'wired', default: 'wired' })),
      },
      { description: 'Initiate a Wired Packet Capture' },
    ),
    Type.Object(
      {
        ap_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        band: Type.Optional(
          Type.Union(
            [Type.Literal('24'), Type.Literal('5'), Type.Literal('6'), Type.Literal('24,5,6')],
            { default: '24' },
          ),
        ),
        duration: Type.Optional(
          Type.Integer({
            maximum: 86400,
            description: 'duration of the cpture, in seconds',
            default: 600,
          }),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('pcap'), Type.Literal('string')], {
            description: 'pcap format',
            default: 'pcap',
          }),
        ),
        max_pkt_len: Type.Optional(
          Type.Integer({
            maximum: 2048,
            description: 'max_len of each packet to capture',
            default: 128,
          }),
        ),
        num_packets: Type.Optional(
          Type.Integer({
            description: 'number of packets to capture, 0 for unlimited',
            default: 1024,
          }),
        ),
        ssid: Type.Optional(Type.String()),
        type: Type.Optional(Type.Literal('wlan', { description: 'wlan', default: 'wlan' })),
        wlan_id: Type.Optional(Type.String({ format: 'uuid', description: 'WLAN ID' })),
      },
      { description: 'Initiate a WLAN Packet Capture' },
    ),
    Type.Object(
      {
        ap_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        band: Type.Optional(
          Type.Union(
            [Type.Literal('24'), Type.Literal('5'), Type.Literal('6'), Type.Literal('24,5,6')],
            { description: 'only used for radiotap', default: '24' },
          ),
        ),
        client_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        duration: Type.Optional(
          Type.Integer({
            maximum: 86400,
            description: 'duration of the cpture, in seconds',
            default: 600,
          }),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('pcap'), Type.Literal('stream')], { default: 'pcap' }),
        ),
        max_pkt_len: Type.Optional(
          Type.Integer({
            maximum: 2048,
            description: 'max_len of each packet to capture',
            default: 128,
          }),
        ),
        num_packets: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'number of packets to capture, 0 for unlimited',
            default: 1024,
          }),
        ),
        radiotap_tcpdump_expression: Type.Optional(
          Type.String({
            description: 'tcpdump expression for radiotap interface (802.11 + radio headers)',
          }),
        ),
        ssid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tcpdump_expression: Type.Optional(
          Type.String({ description: 'tcpdump expression common for wired,radiotap' }),
        ),
        type: Type.Optional(
          Type.Literal('radiotap,wired', {
            description: 'radiotap,wired',
            examples: ['radiotap,wired'],
            default: 'radiotap,wired',
          }),
        ),
        wired_tcpdump_expression: Type.Optional(
          Type.String({ description: 'tcpdump expression for wired' }),
        ),
        wireless_tcpdump_expression: Type.Optional(
          Type.String({ description: 'tcpdump expression for radiotap interface (802.11)' }),
        ),
        wlan_id: Type.Optional(
          Type.String({ description: 'wlan id associated with the respective ssid.' }),
        ),
      },
      { description: 'Initiate a Radiotap Packet Capture and Wired Packet Capture' },
    ),
    Type.Object(
      {
        ap_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        band: Type.Optional(
          Type.Union(
            [Type.Literal('24'), Type.Literal('5'), Type.Literal('6'), Type.Literal('24,5,6')],
            { default: '24' },
          ),
        ),
        client_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        duration: Type.Optional(
          Type.Integer({
            maximum: 86400,
            description: 'duration of the cpture, in seconds',
            default: 600,
          }),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('pcap'), Type.Literal('stream')], { default: 'pcap' }),
        ),
        max_pkt_len: Type.Optional(
          Type.Integer({
            maximum: 2048,
            description: 'max_len of each packet to capture',
            default: 128,
          }),
        ),
        num_packets: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'number of packets to capture, 0 for unlimited',
            default: 1024,
          }),
        ),
        ssid: Type.Optional(Type.String()),
        tcpdump_expression: Type.Optional(
          Type.String({ description: 'tcpdump expression specific to radiotap' }),
        ),
        type: Type.Optional(
          Type.Literal('radiotap', {
            description: 'radiotap',
            examples: ['radiotap'],
            default: 'radiotap',
          }),
        ),
        wlan_id: Type.Optional(
          Type.String({ description: 'wlan id associated with the respective ssid.' }),
        ),
      },
      { description: 'Initiate a Radiotap Packet Capture' },
    ),
    Type.Object({
      duration: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 86400,
          description: 'duration of the cpture, in seconds',
          examples: [600],
          default: 600,
        }),
      ),
      format: Type.Optional(
        Type.Union([Type.Literal('stream'), Type.Literal('pcap')], {
          examples: ['stream'],
          default: 'pcap',
        }),
      ),
      gateways: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Object({
            ports: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object({
                  tcpdump_expression: Type.Optional(
                    Type.String({ description: 'tcpdump expression per port' }),
                  ),
                }),
                { description: 'Property key is the port ID' },
              ),
            ),
          }),
          { description: 'List of SSRs. Property key is the SSR MAC' },
        ),
      ),
      max_pkt_len: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 2048,
          description: 'max_len of each packet to capture',
          examples: [1500],
          default: 128,
        }),
      ),
      num_packets: Type.Optional(
        Type.Integer({
          minimum: 0,
          description: 'number of packets to capture, 0 for unlimited',
          default: 1024,
        }),
      ),
      type: Type.Optional(Type.Literal('gateway', { examples: ['gateway'], default: 'gateway' })),
    }),
    Type.Object({
      ap_mac: Type.Optional(
        Type.Union([Type.String({ description: 'filter by ap_mac' }), Type.Null()]),
      ),
      band: Type.Optional(
        Type.Union([Type.Literal('24'), Type.Literal('5'), Type.Literal('6')], {
          description: 'Only Single value allowed',
          default: '24',
        }),
      ),
      channel: Type.Optional(
        Type.String({ description: 'specify the channel value where scan PCAP has to be started' }),
      ),
      client_mac: Type.Optional(Type.String({ description: 'filter by client mac' })),
      duration: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 86400,
          description: 'duration of the capture, in seconds',
          default: 600,
        }),
      ),
      format: Type.Optional(
        Type.Union([Type.Literal('pcap'), Type.Literal('stream')], { default: 'pcap' }),
      ),
      max_pkt_len: Type.Optional(
        Type.Integer({
          minimum: 128,
          maximum: 2048,
          description: 'max_len of each packet to capture',
          default: 512,
        }),
      ),
      num_packets: Type.Optional(
        Type.Integer({
          description: 'number of packets to capture, 0 for unlimited',
          default: 1024,
        }),
      ),
      tcpdump_expression: Type.Optional(
        Type.String({
          description:
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
        }),
      ),
      type: Type.Optional(Type.String({ default: 'scan' })),
      width: Type.Optional(
        Type.String({ description: 'specify the bandwidth value with respect to the channel.' }),
      ),
    }),
    Type.Object({
      duration: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 86400,
          description: 'duration of the capture, in seconds',
          default: 600,
        }),
      ),
      format: Type.Optional(
        Type.Union([Type.Literal('pcap'), Type.Literal('stream')], { default: 'pcap' }),
      ),
      max_pkt_len: Type.Optional(
        Type.Integer({
          minimum: 128,
          maximum: 2048,
          description: 'max_len of each packet to capture',
          default: 512,
        }),
      ),
      num_packets: Type.Optional(
        Type.Integer({
          description: 'number of packets to capture, 0 for unlimited',
          default: 1024,
        }),
      ),
      switches: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Object({
            ports: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.Object({}), Type.Null()]), {
                description: 'Property key is the interface name',
              }),
            ),
          }),
          { description: 'Property key is the switch mac' },
        ),
      ),
      tcpdump_expression: Type.Optional(
        Type.String({
          description:
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
        }),
      ),
      type: Type.Optional(Type.Literal('switch')),
    }),
  ],
  { ref: 'capture', description: '' },
)

export type Capture = Static<typeof CaptureSchema>

export const CoaServerSchema = Type.Object(
  {
    disable_event_timestamp_check: Type.Boolean(),
    enabled: Type.Boolean(),
    ip: Type.String({ format: 'ipv4' }),
    port: Type.String(),
    secret: Type.String(),
  },
  { ref: 'coa_server', description: 'CoA Server' },
)

export type CoaServer = Static<typeof CoaServerSchema>

export const ConstDeviceApSchema = Type.Object(
  {
    ap_type: Type.Optional(Type.String()),
    band24: Type.Optional(
      Type.Object({
        max_clients: Type.Optional(Type.Integer()),
        max_power: Type.Optional(Type.Integer()),
        min_power: Type.Optional(Type.Integer()),
      }),
    ),
    band5: Type.Optional(
      Type.Object({
        max_clients: Type.Optional(Type.Integer()),
        max_power: Type.Optional(Type.Integer()),
        min_power: Type.Optional(Type.Integer()),
      }),
    ),
    band6: Type.Optional(
      Type.Object({
        max_clients: Type.Optional(Type.Integer()),
        max_power: Type.Optional(Type.Integer()),
        min_power: Type.Optional(Type.Integer()),
      }),
    ),
    ce_dfs_ok: Type.Optional(Type.Boolean()),
    cisco_pace: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String()),
    disallowed_channels: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.Array(Type.Integer()), {
          description: 'Property key is the RF band (e.g. "band5")',
        }),
        { description: 'Property key is a list of country codes (e.g. "GB, DE")' },
      ),
    ),
    display: Type.Optional(Type.String()),
    extio: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          default_dir: Type.Optional(Type.Union([Type.Literal('IN'), Type.Literal('OUT')])),
          input: Type.Optional(Type.Boolean()),
          output: Type.Optional(Type.Boolean()),
        }),
        { description: 'Property key is the GPIO port name (e.g. "D0", "A1")' },
      ),
    ),
    fcc_dfs_ok: Type.Optional(Type.Boolean()),
    has_11ax: Type.Optional(Type.Boolean()),
    has_compass: Type.Optional(Type.Boolean()),
    has_ext_ant: Type.Optional(Type.Boolean()),
    has_extio: Type.Optional(Type.Boolean()),
    has_height: Type.Optional(Type.Boolean()),
    has_module_port: Type.Optional(Type.Boolean()),
    has_poe_out: Type.Optional(Type.Boolean()),
    has_scanning_radio: Type.Optional(Type.Boolean()),
    has_selectable_radio: Type.Optional(Type.Boolean()),
    has_usb: Type.Optional(Type.Boolean()),
    has_vble: Type.Optional(Type.Boolean()),
    has_wifi_band24: Type.Optional(Type.Boolean()),
    has_wifi_band5: Type.Optional(Type.Boolean()),
    has_wifi_band6: Type.Optional(Type.Boolean()),
    max_poe_out: Type.Optional(Type.Integer()),
    max_wlans: Type.Optional(Type.Integer()),
    model: Type.Optional(Type.String()),
    other_dfs_ok: Type.Optional(Type.Boolean()),
    outdoor: Type.Optional(Type.Boolean()),
    radios: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Property key is the radio number (e.g. r0, r1, ...). Property value is the RF band (e.g. "24", "5", ...)',
      }),
    ),
    shared_scanning_radio: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.Literal('ap')),
    unmanaged: Type.Optional(Type.Boolean()),
    vble: Type.Optional(
      Type.Object({
        beacon_rate: Type.Optional(Type.Integer()),
        beams: Type.Optional(Type.Integer()),
        power: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'const_device_ap', description: '' },
)

export type ConstDeviceAp = Static<typeof ConstDeviceApSchema>

export const ConstDeviceGatewaySchema = Type.Object(
  {
    defaults: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'list of interfaces names (e.g. "ge-0/0/3,ge-1/0/3")' }),
        {
          description: 'Object Key is the interface type name (e.g. "lan_ports", "wan_ports", ...)',
        },
      ),
    ),
    description: Type.Optional(Type.String()),
    experimental: Type.Optional(Type.Boolean({ default: false })),
    fans_pluggable: Type.Optional(Type.Boolean({ default: true })),
    ha_node0_fpc: Type.Optional(Type.Integer()),
    ha_node1_fpc: Type.Optional(Type.Integer()),
    has_bgp: Type.Optional(Type.Boolean({ default: false })),
    has_fxp0: Type.Optional(Type.Boolean({ default: true })),
    has_ha_control: Type.Optional(Type.Boolean({ default: false })),
    has_ha_data: Type.Optional(Type.Boolean({ default: false })),
    has_irb: Type.Optional(Type.Boolean({ default: false })),
    has_poe_out: Type.Optional(Type.Boolean({ default: true })),
    has_snapshot: Type.Optional(Type.Boolean({ default: true })),
    irb_disabled_by_default: Type.Optional(Type.Boolean({ default: false })),
    model: Type.Optional(Type.String()),
    number_fans: Type.Optional(Type.Integer()),
    oc_device: Type.Optional(Type.Boolean({ default: false })),
    pic: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'list of type and number of ports (e.g. "mge*8, ge*16")' }),
        { description: 'Object Key is the PIC number' },
      ),
    ),
    ports: Type.Optional(
      Type.Object(
        {
          display: Type.Optional(Type.String()),
          pci_address: Type.Optional(Type.String()),
          speed: Type.Optional(Type.Integer()),
        },
        { description: 'Object Key is the interface name (e.g. "ge-0/0/1", ...)' },
      ),
    ),
    sub_required: Type.Optional(Type.String()),
    t128_device: Type.Optional(Type.Boolean({ default: false })),
    type: Type.Optional(Type.Literal('gateway')),
  },
  { ref: 'const_device_gateway' },
)

export type ConstDeviceGateway = Static<typeof ConstDeviceGatewaySchema>

export const ConstDeviceSwitchSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    defaults: Type.Optional(Type.Object({ _ports: Type.Optional(Type.String()) })),
    description: Type.Optional(Type.String()),
    display: Type.Optional(Type.String()),
    evolved_os: Type.Optional(Type.Boolean({ default: false })),
    evpn_ri_type: Type.Optional(Type.String()),
    experimental: Type.Optional(Type.Boolean({ default: false })),
    fans_pluggable: Type.Optional(Type.Boolean({ default: false })),
    has_bgp: Type.Optional(Type.Boolean({ default: false })),
    has_ets: Type.Optional(Type.Boolean({ default: false })),
    has_evpn: Type.Optional(Type.Boolean({ default: false })),
    has_irb: Type.Optional(Type.Boolean({ default: false })),
    has_poe_out: Type.Optional(Type.Boolean({ default: false })),
    has_snapshot: Type.Optional(Type.Boolean({ default: true })),
    has_vc: Type.Optional(Type.Boolean({ default: true })),
    model: Type.Optional(Type.String()),
    modular: Type.Optional(Type.Boolean({ default: false })),
    no_shaping_rate: Type.Optional(Type.Boolean({ default: false })),
    number_fans: Type.Optional(Type.Integer()),
    oc_device: Type.Optional(Type.Boolean({ default: false })),
    oob_interface: Type.Optional(Type.String()),
    packet_action_drop_only: Type.Optional(Type.Boolean({ default: false })),
    pic: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'list of type and number of ports (e.g. "mge*8, ge*16")' }),
        { description: 'Object Key is the PIC number' },
      ),
    ),
    sub_required: Type.Optional(Type.String()),
    type: Type.Optional(Type.Literal('switch')),
  },
  { ref: 'const_device_switch' },
)

export type ConstDeviceSwitch = Static<typeof ConstDeviceSwitchSchema>

export const ConstDeviceUnknownSchema = Type.Object(
  {
    ap_type: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    display: Type.Optional(Type.String()),
    has_extio: Type.Optional(Type.Boolean()),
    has_vble: Type.Optional(Type.Boolean()),
    has_wifi_band24: Type.Optional(Type.Boolean()),
    has_wifi_band5: Type.Optional(Type.Boolean()),
    model: Type.Optional(Type.String()),
    unmanaged: Type.Optional(Type.Boolean()),
  },
  { ref: 'const_device_unknown' },
)

export type ConstDeviceUnknown = Static<typeof ConstDeviceUnknownSchema>

export const CurdUiSettingsSchema = Type.Object(
  {
    created_time: Type.Number({ readOnly: true }),
    defaultScopeId: Type.Optional(Type.String()),
    defaultScopeType: Type.Optional(Type.String()),
    defaultTimeRange: Type.Optional(
      Type.Object({
        end: Type.Optional(Type.Integer()),
        endDate: Type.Optional(Type.String()),
        interval: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        shortName: Type.Optional(Type.String()),
        start: Type.Optional(Type.Integer()),
        usePreset: Type.Optional(Type.Boolean()),
      }),
    ),
    description: Type.String(),
    for_site: Type.Boolean({ readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    isCustomDataboard: Type.Optional(Type.Boolean()),
    isScopeLinked: Type.Optional(Type.Boolean()),
    isTimeRangeLinked: Type.Optional(Type.Boolean()),
    modified_time: Type.Number({ readOnly: true }),
    name: Type.Optional(Type.String()),
    org_id: Type.String({ format: 'uuid', readOnly: true }),
    purpose: Type.String(),
    site_id: Type.String({ format: 'uuid', readOnly: true }),
    tiles: Type.Optional(
      Type.Array(
        Type.Object({
          chartBand: Type.Optional(Type.String()),
          chartColor: Type.Optional(Type.String()),
          chartDirection: Type.Optional(Type.String()),
          chartRankBy: Type.Optional(Type.String()),
          chartType: Type.Optional(Type.String()),
          colspan: Type.Optional(Type.Integer()),
          column: Type.Optional(Type.Integer()),
          hideEmptyRows: Type.Optional(Type.Boolean()),
          id: Type.Optional(Type.String()),
          metric: Type.Optional(Type.Object({ apiName: Type.Optional(Type.String()) })),
          name: Type.Optional(Type.String()),
          row: Type.Optional(Type.Integer()),
          rowspan: Type.Optional(Type.Integer()),
          scopeId: Type.Optional(Type.String()),
          scopeType: Type.Optional(Type.String()),
          sortedColumns: Type.Optional(Type.Any()),
          timeRange: Type.Optional(
            Type.Object({
              end: Type.Optional(Type.Number()),
              endDate: Type.Optional(Type.String()),
              interval: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              shortName: Type.Optional(Type.String()),
              start: Type.Optional(Type.Integer()),
              usePreset: Type.Optional(Type.Boolean()),
            }),
          ),
          trendType: Type.Optional(Type.String()),
          vizType: Type.Optional(Type.String()),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { ref: 'curd_ui_settings', description: 'CURD UI Settings' },
)

export type CurdUiSettings = Static<typeof CurdUiSettingsSchema>

export const DeviceApSchema = Type.Object(
  {
    aeroscout: Type.Optional(ApAeroscoutSchema),
    ble_config: Type.Optional(ApBleSchema),
    centrak: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    client_bridge: Type.Optional(ApClientBridgeSchema),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    deviceprofile_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    disable_eth1: Type.Optional(
      Type.Boolean({ description: 'whether to disable eth1 port', default: false }),
    ),
    disable_eth2: Type.Optional(
      Type.Boolean({ description: 'whether to disable eth2 port', default: false }),
    ),
    disable_eth3: Type.Optional(
      Type.Boolean({ description: 'whether to disable eth3 port', default: false }),
    ),
    disable_module: Type.Optional(
      Type.Boolean({ description: 'whether to disable module port', default: false }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    height: Type.Optional(Type.Number({ description: 'height, in meters, optional' })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    image1_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image2_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image3_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    iot_config: Type.Optional(ApIotSchema),
    ip_config: Type.Optional(ApIpSchema),
    led: Type.Optional(ApLedSchema),
    locked: Type.Optional(
      Type.Boolean({ description: 'whether this map is considered locked down' }),
    ),
    map_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'map where the device belongs to' }),
    ),
    mesh: Type.Optional(ApMeshSchema),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String({ description: 'any notes about this AP' })),
    ntp_servers: Type.Optional(Type.Array(Type.String())),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    orientation: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 359,
        description: 'orientation, 0-359, in degrees, up is 0, right is 90.',
      }),
    ),
    poe_passthrough: Type.Optional(
      Type.Boolean({
        description:
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
        default: false,
      }),
    ),
    port_config: Type.Optional(
      Type.Record(Type.String(), ApPortConfigSchema, {
        description:
          'eth0 is allowed in mesh relay mode, otherwise eth0 is not allowed here. \nThe property key is the interface(s) name (e.g. "eth1" or"eth1,eth2")',
      }),
    ),
    pwr_config: Type.Optional(
      Type.Object(
        {
          base: Type.Optional(
            Type.Number({
              description:
                'additional power to request during negotiating with PSE over PoE, in mW',
              default: 0,
            }),
          ),
          prefer_usb_over_wifi: Type.Optional(
            Type.Boolean({
              description:
                'whether to enable power out to peripheral, meanwhile will reduce power to wifi (only for AP45 at power mode)',
              default: false,
            }),
          ),
        },
        { description: 'power related configs' },
      ),
    ),
    radio_config: Type.Optional(ApRadioSchema),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    uplink_port_config: Type.Optional(
      Type.Object({
        dot1x: Type.Optional(
          Type.Boolean({
            description:
              "Whether to do 802.1x against uplink switch. When enaled, AP cert will be used to do EAP-TLS and the Org's CA Cert has to be provisioned at the switch",
            default: false,
          }),
        ),
      }),
    ),
    usb_config: Type.Optional(ApUsbSchema),
    vars: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        },
      ),
    ),
    x: Type.Optional(Type.Number({ description: 'x in pixel' })),
    y: Type.Optional(Type.Number({ description: 'y in pixel' })),
  },
  { ref: 'device_ap', description: 'AP' },
)

export type DeviceAp = Static<typeof DeviceApSchema>

export const JunosDhcpdSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  {
    ref: 'junos_dhcpd',
    additionalProperties: Type.Object({
      dns_servers: Type.Optional(
        Type.Array(Type.String(), {
          description: 'if `type`==`local` - optional, if not defined, system one will be used',
        }),
      ),
      dns_suffix: Type.Optional(
        Type.Array(Type.String(), {
          description: 'if `type`==`local` - optional, if not defined, system one will be used',
        }),
      ),
      fixed_bindings: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Object({ ip: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
          { description: 'The property key is the MAC Address' },
        ),
      ),
      gateway: Type.Optional(
        Type.String({
          description: 'if `type`==`local` - optional, `ip` will be used if not provided',
        }),
      ),
      ip_end: Type.Optional(Type.String({ description: 'if `type`==`local`' })),
      ip_start: Type.Optional(Type.String({ description: 'if `type`==`local`' })),
      options: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Object({
            type: Type.Optional(
              Type.Union([
                Type.Literal('string'),
                Type.Literal('boolean'),
                Type.Literal('ip'),
                Type.Literal('hex'),
                Type.Literal('int16'),
                Type.Literal('int32'),
                Type.Literal('uint16'),
                Type.Literal('uint32'),
              ]),
            ),
            value: Type.Optional(Type.String()),
          }),
          { description: 'Property key is the DHCP option number' },
        ),
      ),
      servers: Type.Optional(Type.Array(Type.String(), { description: 'if `type`==`relay`' })),
      type: Type.Optional(
        Type.Union([Type.Literal('local'), Type.Literal('relay')], {
          description: 'DHCP Server (local) or DHCP Relay (relay)',
          default: 'local',
        }),
      ),
      vendor_encapulated: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Object({
            type: Type.Optional(
              Type.Union([
                Type.Literal('string'),
                Type.Literal('boolean'),
                Type.Literal('ip'),
                Type.Literal('hex'),
                Type.Literal('int16'),
                Type.Literal('int32'),
                Type.Literal('uint16'),
                Type.Literal('uint32'),
              ]),
            ),
            value: Type.Optional(Type.String()),
          }),
          {
            description:
              'Property key is <enterprise number>:<sub option code>, with\n* enterprise number: 1-65535  (https://www.iana.org/assignments/enterprise-numbers/enterprise-numbers)\n* sub option code: 1-255, sub-option code',
          },
        ),
      ),
    }),
    description: 'if DHCP Server/Relay is intended. The property key is the network name',
  },
)

export type JunosDhcpd = Static<typeof JunosDhcpdSchema>

export const JunosIpConfigSchema = Type.Object(
  {
    dns: Type.Optional(Type.Array(Type.String())),
    dns_suffix: Type.Optional(Type.Array(Type.String())),
    gateway: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    netmask: Type.Optional(
      Type.String({ description: 'used only if `subnet` is not specified in `networks`' }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'the network where this mgmt IP reside, this will be used as default network for outbound-ssh, dns, ntp, dns, tacplus, radius, syslog, snmp',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('static'), Type.Literal('dynamic')], { default: 'dynamic' }),
    ),
    use_mgmt_vrf: Type.Optional(
      Type.Boolean({
        description: 'for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP)',
        default: false,
      }),
    ),
  },
  { ref: 'junos_ip_config', description: 'Junos IP Config' },
)

export type JunosIpConfig = Static<typeof JunosIpConfigSchema>

export const JunosOobIpConfigSchema = Type.Object(
  {
    dns: Type.Optional(Type.Array(Type.String())),
    dns_suffix: Type.Optional(Type.Array(Type.String())),
    gateway: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    netmask: Type.Optional(
      Type.String({ description: 'used only if `subnet` is not specified in `networks`' }),
    ),
    network: Type.Optional(
      Type.String({ description: 'optional, the network to be used for mgmt' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('static'), Type.Literal('dynamic')], { default: 'dynamic' }),
    ),
    use_mgmt_vrf: Type.Optional(
      Type.Boolean({
        description:
          'if supported on the platform. If enabled, DNS will be using this routing-instance, too',
        default: false,
      }),
    ),
    use_mgmt_vrf_for_host_out: Type.Optional(
      Type.Boolean({
        description:
          'whether to use `mgmt_junos` for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP), if alternative service is desired',
        default: false,
      }),
    ),
  },
  {
    ref: 'junos_oob_ip_config',
    additionalProperties: Type.Object(
      {
        ip: Type.Optional(Type.String()),
        netmask: Type.Optional(
          Type.String({ description: 'used only if `subnet` is not specified in `networks`' }),
        ),
        network: Type.Optional(
          Type.String({ description: 'optional, the network to be used for mgmt' }),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('static'), Type.Literal('dynamic')], { default: 'dynamic' }),
        ),
      },
      {
        description:
          '- If HA configuration: key parameter will be nodeX (eg: node1)\n- If there are 2 routing engines, re1 mgmt IP has to be set separately (if desired): key parameter = `re1`',
      },
    ),
    description: 'Junos out-of-band (vme/em0/fxp0) IP config',
  },
)

export type JunosOobIpConfig = Static<typeof JunosOobIpConfigSchema>

export const JunosIpConfigGatewaySchema = Type.Object(
  {
    dns: Type.Optional(
      Type.Array(Type.String(), { description: 'except for out-of-band interface (vme/em0/fxp0)' }),
    ),
    dns_suffix: Type.Optional(
      Type.Array(Type.String(), { description: 'except for out-of-band interface (vme/em0/fxp0)' }),
    ),
    gateway: Type.Optional(
      Type.String({ description: 'except for out-of-band interface (vme/em0/fxp0)' }),
    ),
    ip: Type.Optional(Type.String()),
    netmask: Type.Optional(
      Type.String({ description: 'used only if `subnet` is not specified in `networks`' }),
    ),
    network: Type.Optional(
      Type.String({ description: 'optional, the network to be used for mgmt' }),
    ),
    poser_password: Type.Optional(Type.String({ description: 'if `type`==`pppoe`' })),
    ppoe_username: Type.Optional(Type.String({ description: 'if `type`==`pppoe`' })),
    pppoe_auth: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('chap'), Type.Literal('pap')], {
        description: 'if `type`==`pppoe`',
        default: 'none',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('dhcp'), Type.Literal('static'), Type.Literal('ppoe')], {
        default: 'dhcp',
      }),
    ),
  },
  { ref: 'junos_ip_config_gateway', description: 'Junos IP Config' },
)

export type JunosIpConfigGateway = Static<typeof JunosIpConfigGatewaySchema>

export const JunosPortConfigGatewaySchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    disable_autoneg: Type.Optional(Type.Boolean({ default: false })),
    dsl_config: Type.Optional(
      Type.Object(
        {
          ppoe_auth: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('chap'), Type.Literal('pap')], {
              default: 'none',
            }),
          ),
          ppoe_password: Type.Optional(Type.String()),
          ppoe_username: Type.Optional(Type.String()),
        },
        { description: 'if `wan_type`==`dsl`' },
      ),
    ),
    duplex: Type.Optional(
      Type.Union([Type.Literal('half'), Type.Literal('full'), Type.Literal('auto')], {
        examples: ['full'],
        default: 'auto',
      }),
    ),
    ip_config: Type.Optional(JunosIpConfigGatewaySchema),
    lte_apn: Type.Optional(Type.String({ description: 'if `wan_type`==`lte`' })),
    lte_auth: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('chap'), Type.Literal('pap')], {
        description: 'if `wan_type`==`lte`',
        default: 'none',
      }),
    ),
    lte_backup: Type.Optional(Type.Boolean()),
    lte_password: Type.Optional(Type.String({ description: 'if `wan_type`==`lte`' })),
    lte_username: Type.Optional(Type.String({ description: 'if `wan_type`==`lte`' })),
    mtu: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String({ description: "name that we'll use to derive config" })),
    networks: Type.Optional(Type.Array(Type.String(), { description: 'if `usage`==`lan`' })),
    outer_vlan_id: Type.Optional(Type.Integer({ description: 'for Q-in-Q' })),
    pci_address: Type.Optional(
      Type.String({ description: 'For 128T only', examples: ['0000:02:00.0'] }),
    ),
    poe_disabled: Type.Optional(Type.Boolean({ default: false })),
    port_network: Type.Optional(Type.String({ description: 'if `usage`==`lan`' })),
    preserve_dscp: Type.Optional(
      Type.Boolean({
        description: 'whether to preserve dscp when sending traffic over VPN (SSR-only)',
        default: true,
      }),
    ),
    redundant: Type.Optional(Type.Boolean({ description: 'if HA mode' })),
    reth_idx: Type.Optional(Type.Integer({ description: 'if HA mode' })),
    reth_node: Type.Optional(Type.String({ description: 'if HA mode' })),
    speed: Type.Optional(Type.String({ examples: ['1g'], default: 'auto' })),
    svr_port_range: Type.Optional(
      Type.String({ description: 'For 128T only', examples: ['60000-60005'] }),
    ),
    traffic_shaping: Type.Optional(
      Type.Object({
        class_percentages: Type.Optional(
          Type.Array(Type.Integer(), {
            description:
              'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
          }),
        ),
        enabled: Type.Optional(Type.Boolean({ default: false })),
      }),
    ),
    usage: Type.Union(
      [
        Type.Literal('lan'),
        Type.Literal('wan'),
        Type.Literal('ha_data'),
        Type.Literal('ha_control'),
      ],
      { description: 'port usage name' },
    ),
    vlan_id: Type.Optional(Type.Integer({ description: 'if WAN interface is on a VLAN' })),
    vpn_paths: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          bfd_profile: Type.Optional(
            Type.Union([Type.Literal('lte'), Type.Literal('broadband')], { default: 'broadband' }),
          ),
          bfd_udp_transform: Type.Optional(Type.Boolean({ default: false })),
          role: Type.Optional(
            Type.Union([Type.Literal('spoke'), Type.Literal('hub')], { default: 'spoke' }),
          ),
          traffic_shaping: Type.Optional(
            Type.Object({
              class_percentage: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
                }),
              ),
              enabled: Type.Optional(Type.Boolean()),
              max_tx_kbps: Type.Optional(Type.Integer()),
            }),
          ),
        }),
      ),
    ),
    wan_ext_ip: Type.Optional(
      Type.String({ description: 'optional, if spoke should reach this port by a different IP' }),
    ),
    wan_source_nat: Type.Optional(
      Type.Object(
        {
          disabled: Type.Optional(
            Type.Boolean({ description: 'or to disable the source-nat', default: false }),
          ),
          nat_pool: Type.Optional(
            Type.String({
              description: 'if alternative nat_pool is desired',
              examples: ['64.2.4.0/30'],
            }),
          ),
        },
        {
          description:
            'optional, by default, source-NAT is performed on all WAN Ports using the interface-ip',
        },
      ),
    ),
    wan_type: Type.Optional(
      Type.Union([Type.Literal('broadband'), Type.Literal('dsl'), Type.Literal('lte')], {
        description: 'if `usage`==`wan`',
        default: 'broadband',
      }),
    ),
  },
  { ref: 'junos_port_config_gateway', description: 'Gateway port config' },
)

export type JunosPortConfigGateway = Static<typeof JunosPortConfigGatewaySchema>

export const DeviceGatewaySchema = Type.Object(
  {
    additional_config_cmds: Type.Optional(Type.Array(Type.String())),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    deviceprofile_id: Type.Optional(Type.String({ format: 'uuid' })),
    dhcpd_config: Type.Optional(JunosDhcpdSchema),
    extra_routes: Type.Optional(
      Type.Record(Type.String(), Type.Object({ via: Type.Optional(Type.String()) }), {
        minProperties: 0,
        description: 'The property key is the destination',
      }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    image1_url: Type.Optional(Type.String()),
    image2_url: Type.Optional(Type.String()),
    image3_url: Type.Optional(Type.String()),
    ip_config: Type.Optional(JunosIpConfigSchema),
    managed: Type.Optional(Type.Boolean()),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    msp_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.Optional(Type.String()),
    networks: Type.Optional(
      Type.Record(Type.String(), Type.Object({ vlan_id: Type.Optional(Type.Integer()) }), {
        minProperties: 0,
        description: 'The property key is the network name or a CIDR',
      }),
    ),
    ntp_servers: Type.Optional(Type.Array(Type.String())),
    oob_ip_config: Type.Optional(JunosOobIpConfigSchema),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    port_config: Type.Optional(
      Type.Record(Type.String(), JunosPortConfigGatewaySchema, {
        description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")',
      }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    vars: Type.Optional(Type.Object({}, { minProperties: 0 })),
  },
  { ref: 'device_gateway', description: 'device gateway' },
)

export type DeviceGateway = Static<typeof DeviceGatewaySchema>

export const DeviceOtherSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Integer()),
    device_mac: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    mac: Type.Optional(Type.String()),
    model: Type.Optional(Type.String()),
    modified_time: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    org_id: Type.Optional(Type.String()),
    serial: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    vendor: Type.Optional(Type.String()),
  },
  { ref: 'device_other' },
)

export type DeviceOther = Static<typeof DeviceOtherSchema>

export const DeviceSearchApSchema = Type.Object(
  {
    band_24_bandwith: Type.Optional(Type.String({ description: 'Bandwith of band_24' })),
    band_24_channel: Type.Optional(Type.Integer({ description: 'Channel of band_24' })),
    band_24_power: Type.Optional(Type.Integer()),
    band_5_bandwith: Type.Optional(Type.String({ description: 'Bandwith of band_5' })),
    band_5_channel: Type.Optional(Type.Integer({ description: 'Channel of band_5' })),
    band_5_power: Type.Optional(Type.Integer()),
    band_6_bandwith: Type.Optional(Type.String()),
    band_6_channel: Type.Optional(Type.Integer({ description: 'Channel of band_6' })),
    band_6_power: Type.Optional(Type.Integer()),
    eth0_port_speed: Type.Optional(Type.Integer({ description: 'Port speed of eth0' })),
    ext_ip: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.Array(Type.String(), { description: 'partial / full hostname' })),
    ip: Type.Optional(Type.String({ description: 'ip address' })),
    lldp_mgmt_addr: Type.Optional(Type.String({ description: 'LLDP management ip address' })),
    lldp_port_desc: Type.Optional(Type.String()),
    lldp_port_id: Type.Optional(Type.String({ description: 'LLDP port id' })),
    lldp_power_allocated: Type.Optional(Type.Integer()),
    lldp_power_draw: Type.Optional(Type.Integer()),
    lldp_system_desc: Type.Optional(Type.String({ description: 'LLDP system description' })),
    lldp_system_name: Type.Optional(Type.String({ description: 'LLDP system name' })),
    mac: Type.Optional(Type.String({ description: 'device model' })),
    model: Type.Optional(Type.String()),
    mxedge_id: Type.Optional(
      Type.String({ description: 'Mist Edge id, if AP is connecting to a Mist Edge' }),
    ),
    mxtunnel_status: Type.Optional(Type.String({ description: 'MxTunnel status' })),
    org_id: Type.Optional(Type.String()),
    power_constrained: Type.Optional(Type.Boolean()),
    site_id: Type.Optional(Type.String({ description: 'site id' })),
    sku: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Number()),
    uptime: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.String({ description: 'version' })),
  },
  { ref: 'device_search_ap', description: '' },
)

export type DeviceSearchAp = Static<typeof DeviceSearchApSchema>

export const DeviceSearchSwitchGatewaySchema = Type.Object(
  {
    ext_ip: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.Array(Type.String())),
    ip: Type.Optional(Type.String()),
    last_hostname: Type.Optional(Type.String()),
    mac: Type.Optional(Type.String()),
    model: Type.Optional(Type.String()),
    num_members: Type.Optional(Type.Integer()),
    org_id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Number()),
    type: Type.Optional(Type.String()),
    uptime: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'device_search_switch_gateway' },
)

export type DeviceSearchSwitchGateway = Static<typeof DeviceSearchSwitchGatewaySchema>

export const JunosAclPoliciesSchema = Type.Object(
  {
    allow_dst_tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
      }),
    ),
    deny_dst_tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
      }),
    ),
    name: Type.Optional(Type.String()),
    src_tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'junos_acl_policies',
    description:
      '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  },
)

export type JunosAclPolicies = Static<typeof JunosAclPoliciesSchema>

export const JunosAclTagsSchema = Type.Object(
  {
    gbp_tag: Type.Optional(
      Type.Number({
        description:
          'required if\n- `type`==`dynamic_gbp` (gbp_tag received from RADIUS)\n- `type`==`static_gbp` (applying gbp tag against matching conditions)',
      }),
    ),
    macs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'required if \n- `type`==`mac`\n- `type`==`static_gbp` if from matching mac',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'if:\n- `type`==`mac` (optional. default is `any`)\n- `type`==`subnet` (optional. default is `any`)\n- `type`==`network`\n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching network (vlan)',
      }),
    ),
    radius_group: Type.Optional(
      Type.String({
        description:
          'required if \n- `type`==`radius_group` \n- `type`==`static_gbp` if from matching radius_group',
      }),
    ),
    specs: Type.Optional(
      Type.Array(
        Type.Object({
          port_range: Type.Optional(
            Type.Integer({ description: 'matched dst port, "0" means any', default: 0 }),
          ),
          protocol: Type.Optional(
            Type.String({
              description:
                '`tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`. `protocol_number` is between 1-254',
              default: 'any',
            }),
          ),
        }),
        { description: 'if `type`==`resource`\nempty means unrestricted, i.e. any' },
      ),
    ),
    subnets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'if \n- `type`==`subnet` \n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching subnet',
      }),
    ),
    type: Type.Union([
      Type.Literal('mac'),
      Type.Literal('subnet'),
      Type.Literal('network'),
      Type.Literal('radius_group'),
      Type.Literal('any'),
      Type.Literal('resource'),
      Type.Literal('dynamic_gbp'),
      Type.Literal('static_gbp'),
    ]),
  },
  { ref: 'junos_acl_tags' },
)

export type JunosAclTags = Static<typeof JunosAclTagsSchema>

export const JunosDhcpSnoopingSchema = Type.Object(
  {
    all_networks: Type.Optional(Type.Boolean()),
    enable_arp_spoof_check: Type.Optional(
      Type.Boolean({ description: 'Enable for dynamic ARP inspection check ' }),
    ),
    enable_ip_source_guard: Type.Optional(
      Type.Boolean({ description: 'Enable for check for forging source IP address' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    networks: Type.Optional(
      Type.Array(Type.String(), {
        description: 'if `all_networks`==`false`, list of network with DHCP snooping enabled',
      }),
    ),
  },
  { ref: 'junos_dhcp_snooping', description: '' },
)

export type JunosDhcpSnooping = Static<typeof JunosDhcpSnoopingSchema>

export const JunosEvpnConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    role: Type.Optional(
      Type.Union([Type.Literal('core'), Type.Literal('distribution'), Type.Literal('access')]),
    ),
  },
  { ref: 'junos_evpn_config', description: 'EVPN Junos settings' },
)

export type JunosEvpnConfig = Static<typeof JunosEvpnConfigSchema>

export const JunosNetworksSchema = Type.Object(
  {
    dns: Type.Optional(Type.Array(Type.String())),
    dns_suffix: Type.Optional(Type.Array(Type.String())),
    gateway: Type.Optional(Type.String()),
    ospf_interface_type: Type.Optional(Type.String()),
    subnet: Type.Optional(
      Type.String({
        description: 'optional for pure switching, required when L3 / routing features are used',
      }),
    ),
    vlan_id: Type.Integer(),
    zone: Type.Optional(Type.String({ description: 'used for gateway' })),
  },
  {
    ref: 'junos_networks',
    description:
      'A network represents a network segment. It can either represent a VLAN (then usually ties to a L3 subnet), optionally associate it with a subnet which can later be used to create addition routes. Used for ports doing `family ethernet-switching`. It can also be a pure L3-subnet that can then be used against a port that with `family inet`.',
  },
)

export type JunosNetworks = Static<typeof JunosNetworksSchema>

export const JunosOspfConfigSchema = Type.Object(
  {
    areas: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          no_summary: Type.Optional(
            Type.Boolean({
              description:
                'for a stub/nssa area, where to avoid forwarding type-3 LSA to this area',
            }),
          ),
        }),
        {
          description:
            'OSPF areas to run on this device and the corresponding per-area-specific configs. The property key is the area',
        },
      ),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'whether to rung OSPF on this device' })),
  },
  { ref: 'junos_ospf_config', description: 'Junos OSPF config' },
)

export type JunosOspfConfig = Static<typeof JunosOspfConfigSchema>

export const JunosOtherIpConfigsSchema = Type.Object(
  {
    evpn_anycast: Type.Optional(
      Type.Boolean({ description: 'for EVPN, if anycast is desired', default: false }),
    ),
    ip: Type.Optional(Type.String({ description: 'required if `type`==`static`' })),
    netmask: Type.Optional(
      Type.String({
        description: 'optional, `subnet` from `network` definition will be used if defined  ',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('static'), Type.Literal('dhcp')], { default: 'dhcp' }),
    ),
  },
  {
    ref: 'junos_other_ip_configs',
    description: "optional, if it's required to have switch's L3 presense on a network/vlan",
  },
)

export type JunosOtherIpConfigs = Static<typeof JunosOtherIpConfigsSchema>

export const JunosPortConfigSchema = Type.Object(
  {
    ae_disable_lacp: Type.Optional(
      Type.Boolean({ description: 'To disable LACP support for the AE interface' }),
    ),
    ae_idx: Type.Optional(
      Type.Integer({ description: 'Users could force to use the designated AE name' }),
    ),
    aggregated: Type.Optional(Type.Boolean({ default: false })),
    critical: Type.Optional(
      Type.Boolean({ description: 'if want to generate port up/down alarm' }),
    ),
    description: Type.Optional(Type.String()),
    disable_autoneg: Type.Optional(
      Type.Boolean({
        description: 'if `speed` and `duplex` are specified, whether to disable autonegotiation',
        default: false,
      }),
    ),
    duplex: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('full'), Type.Literal('half')], {
        default: 'auto',
      }),
    ),
    dynamic_usage: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Enable dynamic usage for this port. Set to `dynamic` to enable.',
        }),
        Type.Null(),
      ]),
    ),
    esilag: Type.Optional(Type.Boolean()),
    mtu: Type.Optional(
      Type.Integer({
        description:
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
        default: 1514,
      }),
    ),
    no_local_overwrite: Type.Optional(
      Type.Boolean({ description: 'prevent helpdesk to override the port config' }),
    ),
    poe_disabled: Type.Optional(Type.Boolean({ default: false })),
    speed: Type.Optional(
      Type.Union(
        [
          Type.Literal('auto'),
          Type.Literal('10m'),
          Type.Literal('100m'),
          Type.Literal('1g'),
          Type.Literal('2.5g'),
          Type.Literal('5g'),
        ],
        { default: 'auto' },
      ),
    ),
    usage: Type.String({
      description: 'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
    }),
  },
  { ref: 'junos_port_config', description: 'Switch port config' },
)

export type JunosPortConfig = Static<typeof JunosPortConfigSchema>

export const JunosPortMirrorSchema = Type.Object(
  {
    egress_port_ids: Type.Optional(
      Type.Array(Type.String({ examples: ['ge-0/0/3'] }), {
        description:
          'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      }),
    ),
    filter: Type.Optional(Type.Object({})),
    ingress_networks: Type.Optional(
      Type.Array(Type.String({ examples: ['corp'] }), {
        description:
          'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      }),
    ),
    ingress_port_ids: Type.Optional(
      Type.Array(Type.String({ examples: ['ge-0/0/3'] }), {
        description:
          'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      }),
    ),
    output_network: Type.Optional(Type.String({ examples: ['analyze'] })),
    output_port_id: Type.Optional(
      Type.String({
        description: 'only one of of `output_port_id` or `output_network` should be specified',
        examples: ['ge-0/0/5'],
      }),
    ),
  },
  { ref: 'junos_port_mirror' },
)

export type JunosPortMirror = Static<typeof JunosPortMirrorSchema>

export const JunosStormControlSchema = Type.Object(
  {
    no_broadcast: Type.Optional(
      Type.Boolean({
        description: 'whether to disable storm control on broadcast traffic',
        default: false,
      }),
    ),
    no_multicast: Type.Optional(
      Type.Boolean({
        description: 'whether to disable storm control on multicast traffic',
        default: false,
      }),
    ),
    no_registered_multicast: Type.Optional(
      Type.Boolean({
        description: 'whether to disable storm control on registered multicast traffic',
        default: false,
      }),
    ),
    no_unknown_unicast: Type.Optional(
      Type.Boolean({
        description: 'whether to disable storm control on unknown unicast traffic',
        default: false,
      }),
    ),
    percentage: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'bandwidth-percentage, configures the storm control level as a percentage of the available bandwidth',
        default: 80,
      }),
    ),
  },
  { ref: 'junos_storm_control', description: 'Switch storm control' },
)

export type JunosStormControl = Static<typeof JunosStormControlSchema>

export const JunosPortUsagesSchema = Type.Object(
  {
    all_networks: Type.Optional(
      Type.Boolean({
        description: 'if `mode`==`trunk`, whether to trunk all network/vlans',
        default: false,
      }),
    ),
    allow_dhcpd: Type.Optional(
      Type.Boolean({
        description:
          'if DHCP snooping is enabled, whether DHCP server is allowed on the interfaces with. All the interfaces from port configs using this port usage are effected. Please notice that allow_dhcpd is a tri-state.\n\nWhen it is not defined, it means using the system’s default setting which depends on whether the port is a access or trunk port.',
      }),
    ),
    bypass_auth_when_server_down: Type.Optional(
      Type.Boolean({
        description:
          'if `port_auth`==`dot1x`, whether to allow the device to connect if RADIUS server is down',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'description' })),
    disable_autoneg: Type.Optional(
      Type.Boolean({
        description: 'if speed and duplex are specified, whether to disable autonegotiation',
        default: false,
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'whether the port is disabled', default: false }),
    ),
    duplex: Type.Optional(
      Type.Union([Type.Literal('half'), Type.Literal('full'), Type.Literal('auto')], {
        description: 'link connection mode, choices are auto (default), full, and half',
        default: 'auto',
      }),
    ),
    enable_mac_auth: Type.Optional(
      Type.Boolean({ description: 'if `port_auth`==`dot1x`, whether to enable MAC Auth' }),
    ),
    enable_qos: Type.Optional(Type.Boolean()),
    guest_network: Type.Optional(
      Type.String({
        description:
          'if `port_auth`==`dot1x`, which network to put the device into if the device cannot do dot1x. default is null (i.e. not allowed)',
      }),
    ),
    mac_auth_only: Type.Optional(
      Type.Boolean({ description: 'only effect once `enable_mac_auth`==`true`' }),
    ),
    mac_limit: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'max number of mac addresses, default is 0 for unlimited, otherwise range is 1 or higher, with upper bound constrained by platform',
        default: 0,
      }),
    ),
    mode: Type.Optional(
      Type.Union(
        [Type.Literal('access'), Type.Literal('trunk'), Type.Literal('inet'), Type.Literal('wan')],
        { description: 'access (default) / trunk' },
      ),
    ),
    mtu: Type.Optional(
      Type.Integer({
        description:
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation. The default value is 1514.',
      }),
    ),
    networks: Type.Optional(
      Type.Array(Type.String(), { description: 'if `mode`==`trunk`, the list of network/vlans' }),
    ),
    persist_mac: Type.Optional(
      Type.Boolean({
        description:
          'if `mode`==`access` and `port_auth`!=`dot1x`, whether the port should retain dynamically learned MAC addresses',
        default: false,
      }),
    ),
    poe_disabled: Type.Optional(
      Type.Boolean({
        description: 'whether PoE capabilities are disabled for a port',
        default: false,
      }),
    ),
    port_auth: Type.Optional(Type.String({ description: 'if dot1x is desired, set to dot1x' })),
    port_network: Type.Optional(
      Type.String({ description: 'native network/vlan for untagged traffic' }),
    ),
    rejected_network: Type.Optional(
      Type.Boolean({ description: 'if `port_auth`==`dot1x`, when radius server reject / fails' }),
    ),
    speed: Type.Optional(
      Type.String({ description: 'speed, default is auto to automatically negotiate speed' }),
    ),
    storm_control: Type.Optional(JunosStormControlSchema),
    stp_edge: Type.Optional(
      Type.Boolean({
        description: 'when enabled, the port is not expected to receive BPDU frames',
      }),
    ),
    voip_network: Type.Optional(
      Type.String({
        description:
          'network/vlan for voip traffic, must also set port_network. to authenticate device, set port_auth',
      }),
    ),
  },
  { ref: 'junos_port_usages', description: 'Junos port usages' },
)

export type JunosPortUsages = Static<typeof JunosPortUsagesSchema>

export const JunosPortUsagesDynamicSchema = Type.Object(
  {
    mode: Type.Optional(Type.Literal('dynamic', { default: 'dynamic' })),
    reset_default_when: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('link_down')], {
        description:
          'Control when the DPC port should be changed to the default port usage\nConfiguring to none will let the DPC port keep at the current port usage.',
        default: 'link_down',
      }),
    ),
    rules: Type.Optional(
      Type.Array(
        Type.Object({
          equals: Type.Optional(Type.String()),
          equals_any: Type.Optional(
            Type.Array(Type.String(), {
              description: 'use `equals_any` to match any item in a list',
            }),
          ),
          expression: Type.Optional(
            Type.String({
              description:
                '"[0:3]":"abcdef" -> "abc"\n"split(.)[1]": "a.b.c" -> "b"\n"split(-)[1][0:3]: "a1234-b5678-c90" -> "b56"',
            }),
          ),
          src: Type.Union([
            Type.Literal('lldp_chassis_id'),
            Type.Literal('lldp_system_name'),
            Type.Literal('lldp_serial_number'),
            Type.Literal('lldp_hardware_revision'),
            Type.Literal('lldp_manufacturer_name'),
            Type.Literal('lldp_oui'),
            Type.Literal('radius_username'),
            Type.Literal('radius_usermac'),
            Type.Literal('radius_dynamicfilter'),
            Type.Literal('link_peermac'),
          ]),
          usage: Type.Optional(Type.String({ description: '`port_usage` name' })),
        }),
      ),
    ),
  },
  {
    ref: 'junos_port_usages_dynamic',
    description:
      'This is a special mode where the actually usage is determined by a set of rules the port will start with `access` mode and isolated depending on the rules, if resolved, the port will have the resolved usage applied.',
  },
)

export type JunosPortUsagesDynamic = Static<typeof JunosPortUsagesDynamicSchema>

export const JunosVrfConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable VRF (when supported on the device)' }),
    ),
  },
  { ref: 'junos_vrf_config' },
)

export type JunosVrfConfig = Static<typeof JunosVrfConfigSchema>

export const JunosVrrpConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    groups: Type.Optional(
      Type.Object({
        '{vrrp_group}': Type.Optional(Type.Object({ priority: Type.Optional(Type.Integer()) })),
      }),
    ),
  },
  { ref: 'junos_vrrp_config', description: 'Junos VRRP config' },
)

export type JunosVrrpConfig = Static<typeof JunosVrrpConfigSchema>

export const DeviceSwitchSchema = Type.Object(
  {
    acl_policies: Type.Optional(Type.Array(JunosAclPoliciesSchema)),
    acl_tags: Type.Optional(
      Type.Object(
        {
          any: Type.Optional(
            Type.Object(
              { type: Type.Optional(Type.String({ default: 'a' })) },
              { description: 'implicit, cannot override' },
            ),
          ),
        },
        {
          additionalProperties: JunosAclTagsSchema,
          description:
            'ACL Tags to identify traffic source or destination. Key name is the tag name',
        },
      ),
    ),
    additional_config_cmds: Type.Optional(Type.Array(Type.String())),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    deviceprofile_id: Type.Optional(Type.String({ format: 'uuid' })),
    dhcp_config: Type.Optional(JunosDhcpdSchema),
    dhcp_snooping: Type.Optional(JunosDhcpSnoopingSchema),
    disable_auto_config: Type.Optional(
      Type.Boolean({
        description:
          'for a claimed switch, we control the configs by default. This option (disables the behavior)',
        default: false,
      }),
    ),
    dns_servers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
      }),
    ),
    dns_suffix: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
      }),
    ),
    evpn_config: Type.Optional(JunosEvpnConfigSchema),
    extra_routes: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({ via: Type.Optional(Type.String({ description: 'next-hop IP Address' })) }),
        { description: 'The property key is the network name or a CIDR' },
      ),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    image1_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image2_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image3_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ip_config: Type.Optional(JunosIpConfigSchema),
    managed: Type.Optional(
      Type.Boolean({
        description:
          'for an adopted switch, we don’t overwrite their existing configs automatically',
        default: false,
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String()),
    networks: Type.Optional(JunosNetworksSchema),
    notes: Type.Optional(Type.String()),
    ntp_servers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of NTP servers specific to this device. By default, those in Site Settings will be used',
      }),
    ),
    oob_ip_config: Type.Optional(JunosOobIpConfigSchema),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    ospf_config: Type.Optional(JunosOspfConfigSchema),
    other_ip_configs: Type.Optional(
      Type.Record(Type.String(), JunosOtherIpConfigsSchema, {
        description: 'The property key is the network name',
      }),
    ),
    port_config: Type.Optional(
      Type.Record(Type.String(), JunosPortConfigSchema, {
        description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")',
      }),
    ),
    port_mirroring: Type.Optional(
      Type.Object({ port_mirror: Type.Optional(JunosPortMirrorSchema) }),
    ),
    port_usages: Type.Optional(
      Type.Object(
        { dynamic: Type.Optional(JunosPortUsagesDynamicSchema) },
        {
          additionalProperties: JunosPortUsagesSchema,
          description: 'The property key is the port profile name',
        },
      ),
    ),
    radius_config: Type.Optional(JunosRadiusConfigSchema),
    role: Type.Optional(
      Type.Union([Type.Literal('access'), Type.Literal('aggregation')], { default: 'access' }),
    ),
    router_id: Type.Optional(Type.String({ description: 'used for OSPF / BGP / EVPN' })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    vars: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        },
      ),
    ),
    virtual_chassis: Type.Optional(
      Type.Object(
        {
          members: Type.Optional(
            Type.Array(
              Type.Object({
                mac: Type.Optional(
                  Type.String({
                    description: 'fpc0, same as the mac of device_id',
                    examples: ['aff827549235'],
                  }),
                ),
                vc_role: Type.Optional(
                  Type.Union(
                    [Type.Literal('master'), Type.Literal('linecard'), Type.Literal('backup')],
                    {
                      description:
                        'Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config',
                    },
                  ),
                ),
              }),
              { description: 'list of Virtual Chassis mem' },
            ),
          ),
          preprovisioned: Type.Optional(
            Type.Boolean({
              description: 'to configure whether the VC is preprovisioned or nonprovisioned',
              default: false,
            }),
          ),
        },
        { description: 'required for preprovisioned Virtual Chassis' },
      ),
    ),
    vrf_config: Type.Optional(JunosVrfConfigSchema),
    vrrp_config: Type.Optional(JunosVrrpConfigSchema),
  },
  {
    ref: 'device_switch',
    description:
      'Switch Configuration\nYou can configure `port_usages` and `networks` settings at the device level, but most of the time it\'s better use the Site Setting to achieve better consistency and be able to re-use the same settings across switches entries defined here will "replace" those defined in Site Setting/Network Template',
  },
)

export type DeviceSwitch = Static<typeof DeviceSwitchSchema>

export const DeviceSwitchVcSchema = Type.Object(
  {
    member: Type.Optional(Type.Integer({ description: 'Only if `op`==`renumber`' })),
    members: Type.Optional(
      Type.Array(
        Type.Object({
          mac: Type.Optional(
            Type.String({ description: 'same as the mac of device_id. Required if `op`==`add`' }),
          ),
          member: Type.Optional(
            Type.Integer({ description: 'Required if `op`==`remove`. Optional if `op`==`add`' }),
          ),
          vc_ports: Type.Optional(
            Type.Array(Type.String(), { description: 'Optional. Only if `op`==`add`' }),
          ),
          vc_role: Type.Optional(
            Type.Union([Type.Literal('master'), Type.Literal('backup'), Type.Literal('linecard')], {
              description: 'Optional. Only if `op`==`add`',
            }),
          ),
        }),
      ),
    ),
    'new-member': Type.Optional(Type.Integer({ description: 'Only if `op`==`renumber`' })),
    op: Type.Optional(
      Type.Union([Type.Literal('add'), Type.Literal('remove'), Type.Literal('renumber')]),
    ),
  },
  { ref: 'device_switch_vc', description: 'Virtual Chassis' },
)

export type DeviceSwitchVc = Static<typeof DeviceSwitchVcSchema>

export const DeviceUpgradeSchema = Type.Object(
  {
    canary_phases: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
        default: [1, 10, 50, 100],
      }),
    ),
    device_ids: Type.Optional(Type.Array(Type.String())),
    enable_p2p: Type.Optional(
      Type.Boolean({ description: 'whether to allow local AP-to-AP FW upgrade' }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description: 'true will force upgrade when requested version is same as running version',
        default: false,
      }),
    ),
    max_failure_percentage: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
        default: 5,
      }),
    ),
    max_failures: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
      }),
    ),
    models: Type.Optional(Type.Array(Type.String())),
    p2p_cluster_size: Type.Optional(Type.Integer({ minimum: 0, examples: [0], default: 10 })),
    p2p_parallelism: Type.Optional(
      Type.Integer({ description: 'number of parallel p2p download batches to creat' }),
    ),
    reboot: Type.Optional(
      Type.Boolean({
        description:
          'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
        default: false,
      }),
    ),
    reboot_at: Type.Optional(
      Type.Number({
        description: 'reboot start time in epoch seconds, default is `start_time`',
        examples: [1624399840],
      }),
    ),
    rrm_first_batch_percentage: Type.Optional(
      Type.Integer({
        description: 'percentage of AP’s that need to be present in the first rrm batch',
        examples: [2],
      }),
    ),
    rrm_max_batch_percentage: Type.Optional(
      Type.Integer({
        description: 'max percentage of AP’s that need to be present in each rrm batch',
        examples: [10],
      }),
    ),
    rrm_mesh_upgrade: Type.Optional(
      Type.String({
        description:
          'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
      }),
    ),
    rrm_node_order: Type.Optional(
      Type.Union([Type.Literal('fringe_to_center'), Type.Literal('center_to_fringe')], {
        description: 'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
        default: 'fringe_to_center',
      }),
    ),
    rrm_slow_ramp: Type.Optional(
      Type.Boolean({ description: 'true will make rrm batch sizes slowly ramp up' }),
    ),
    snapshot: Type.Optional(
      Type.Boolean({
        description:
          'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
        default: false,
      }),
    ),
    start_time: Type.Optional(
      Type.Number({
        description: 'upgrade start time in epoch seconds, default is now',
        examples: [1624399840],
      }),
    ),
    strategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('big_bang'),
          Type.Literal('canary'),
          Type.Literal('serial'),
          Type.Literal('rrm'),
        ],
        {
          description:
            '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
          default: 'big_bang',
        },
      ),
    ),
    version: Type.Optional(Type.String({ minLength: 1, examples: ['3.1.5'], default: 'stable' })),
  },
  { ref: 'device_upgrade', description: '' },
)

export type DeviceUpgrade = Static<typeof DeviceUpgradeSchema>

export const DeviceUpgradeResponseSchema = Type.Object(
  {
    counts: Type.Optional(
      Type.Object(
        {
          download_requested: Type.Optional(
            Type.Integer({
              description: 'count of devices which cloud has requested to download firmware',
            }),
          ),
          downloaded: Type.Optional(
            Type.Integer({ description: 'count of ap’s which have the firmware downloaded' }),
          ),
          failed: Type.Optional(
            Type.Integer({ description: 'count of devices which have failed to upgrade' }),
          ),
          reboot_in_progress: Type.Optional(
            Type.Integer({ description: 'count of devices which are rebooting' }),
          ),
          rebooted: Type.Optional(
            Type.Integer({ description: 'count of devices which have rebooted successfully' }),
          ),
          scheduled: Type.Optional(
            Type.Integer({
              description: 'count of devices which cloud has scheduled an upgrade for',
            }),
          ),
          skipped: Type.Optional(
            Type.Integer({
              description:
                'count of devices which skipped upgrade since requested version was same as running version. Use force to always upgrade',
            }),
          ),
          total: Type.Optional(
            Type.Integer({ description: 'count of devices part of this upgrade' }),
          ),
          upgraded: Type.Optional(
            Type.Integer({ description: 'count of devices which have upgraded successfully' }),
          ),
        },
        { readOnly: true },
      ),
    ),
    current_phase: Type.Optional(
      Type.Integer({ description: 'current canary or rrm phase in progress' }),
    ),
    enable_p2p: Type.Optional(
      Type.Boolean({ description: 'whether to allow local AP-to-AP FW upgrade' }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description: 'whether to force upgrade when requested version is same as running version',
      }),
    ),
    id: Type.String({
      format: 'uuid',
      minLength: 1,
      description: 'unique id for the upgrade',
      readOnly: true,
    }),
    max_failure_percentage: Type.Optional(
      Type.Integer({ description: 'percentage of failures allowed' }),
    ),
    max_failures: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'number of failures allowed within a canary phase or serial rollout',
      }),
    ),
    reboot_at: Type.Optional(Type.Integer({ description: 'reboot start time in epoch' })),
    start_time: Type.Optional(
      Type.Number({ description: 'firmware download start time in epoch' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('created'),
          Type.Literal('completed'),
          Type.Literal('canceled'),
          Type.Literal('downloading'),
        ],
        { description: 'status upgrade is in' },
      ),
    ),
    strategy: Type.Optional(
      Type.Literal('big_bang', { description: 'upgrade strategy', default: 'big_bang' }),
    ),
    target_version: Type.Optional(
      Type.String({ minLength: 1, description: 'version to upgrade to' }),
    ),
    upgrade_plan: Type.Optional(
      Type.Object(
        {},
        { description: 'a dictionary of rrm phase number to devices part of that phase' },
      ),
    ),
  },
  { ref: 'device_upgrade_response', description: '' },
)

export type DeviceUpgradeResponse = Static<typeof DeviceUpgradeResponseSchema>

export const DeviceprofileSchema = Type.Object(
  {
    aeroscout: Type.Optional(ApAeroscoutSchema),
    ble_config: Type.Optional(ApBleSchema),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    disable_eth1: Type.Optional(
      Type.Boolean({ description: 'whether to disable eth1 port', default: false }),
    ),
    disable_eth2: Type.Optional(
      Type.Boolean({ description: 'whether to disable eth2 port', default: false }),
    ),
    disable_eth3: Type.Optional(
      Type.Boolean({ description: 'whether to disable eth3 port', default: false }),
    ),
    disable_module: Type.Optional(
      Type.Boolean({ description: 'whether to disable module port', default: false }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    height: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Device Only. Height, in meters, optional' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    iot_config: Type.Optional(ApIotSchema),
    ip_config: Type.Optional(ApIpSchema),
    led: Type.Optional(ApLedSchema),
    map_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Device Only.. Map where the device belongs to',
        }),
        Type.Null(),
      ]),
    ),
    mesh: Type.Optional(ApMeshSchema),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notes: Type.Optional(
      Type.Union([
        Type.String({ description: 'Device Only. Any notes about this AP' }),
        Type.Null(),
      ]),
    ),
    ntp_servers: Type.Optional(Type.Array(Type.String())),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    orientation: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 359,
        description: 'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
      }),
    ),
    orientation_overwrite: Type.Optional(
      Type.Boolean({ description: 'whether the user overwrite the orientation' }),
    ),
    poe_passthrough: Type.Optional(
      Type.Boolean({
        description:
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
        default: false,
      }),
    ),
    port_config: Type.Optional(
      Type.Record(Type.String(), ApPortConfigSchema, {
        description: 'The property key is the interface(s) name (e.g. "eth1,eth2")',
      }),
    ),
    pwr_config: Type.Optional(
      Type.Object(
        {
          base: Type.Optional(
            Type.Number({
              description:
                'additional power to request during negotiating with PSE over PoE, in mW',
              default: 0,
            }),
          ),
        },
        { description: 'power related configs' },
      ),
    ),
    radio_config: Type.Optional(ApRadioSchema),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    switch_config: Type.Optional(ApSwitchSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
        default: 'ap',
      }),
    ),
    usb_config: Type.Optional(ApUsbSchema),
    vars: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        },
      ),
    ),
    x: Type.Optional(
      Type.Union([Type.Number({ description: 'Device Only. x in pixel' }), Type.Null()]),
    ),
    y: Type.Optional(
      Type.Union([Type.Number({ description: 'Device Only. y in pixel' }), Type.Null()]),
    ),
  },
  { ref: 'deviceprofile', description: 'Device Profile' },
)

export type Deviceprofile = Static<typeof DeviceprofileSchema>

export const EventCallSchema = Type.Object(
  {
    app: Type.Optional(Type.String()),
    audio_quality: Type.Optional(Type.String()),
    meeting_id: Type.Optional(Type.String()),
    org_id: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
    screen_share_quality: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    video_quality: Type.Optional(Type.String()),
    wcid: Type.Optional(Type.String()),
  },
  { ref: 'event_call' },
)

export type EventCall = Static<typeof EventCallSchema>

export const EventsClientSchema = Type.Object(
  {
    ap: Type.Optional(Type.String()),
    band: Type.Union([Type.Literal('24'), Type.Literal('5')]),
    bssid: Type.Optional(Type.String()),
    channel: Type.Optional(Type.Integer()),
    proto: Type.Union(
      [
        Type.Literal('a'),
        Type.Literal('b'),
        Type.Literal('g'),
        Type.Literal('n'),
        Type.Literal('ac'),
        Type.Literal('ax'),
      ],
      { description: 'b / g / n / a / ac' },
    ),
    ssid: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
    timestamp: Type.Number(),
    type: Type.Optional(
      Type.String({ description: 'event type, e.g. MARVIS_EVENT_CLIENT_FBT_FAILURE' }),
    ),
    type_code: Type.Optional(Type.Integer({ description: 'for assoc/disassoc events' })),
    wlan_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'events_client', description: 'client events' },
)

export type EventsClient = Static<typeof EventsClientSchema>

export const EventsDeviceApSchema = Type.Object(
  {
    last_reboot_time: Type.Optional(Type.Number()),
    text: Type.Optional(Type.String()),
    timestamp: Type.Number(),
    type: Type.Optional(Type.String()),
    type_code: Type.Optional(Type.Integer()),
  },
  { ref: 'events_device_ap', description: 'ap events' },
)

export type EventsDeviceAp = Static<typeof EventsDeviceApSchema>

export const EventsRogueSchema = Type.Object(
  {
    ap: Type.String(),
    bssid: Type.String(),
    channel: Type.Integer(),
    rssi: Type.Integer(),
    ssid: Type.String(),
    timestamp: Type.Number(),
  },
  { ref: 'events_rogue', description: 'rogue events' },
)

export type EventsRogue = Static<typeof EventsRogueSchema>

export const EventsSkyatpSchema = Type.Object(
  {
    device_mac: Type.String({ readOnly: true }),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    ip: Type.String({ readOnly: true }),
    mac: Type.String({ readOnly: true }),
    org_id: Type.String({ format: 'uuid', readOnly: true }),
    site_id: Type.String({ format: 'uuid', readOnly: true }),
    threat_level: Type.Integer({ readOnly: true }),
    timestamp: Type.Number({ readOnly: true }),
    type: Type.String({ readOnly: true }),
  },
  { ref: 'events_skyatp', description: 'SkyATP events' },
)

export type EventsSkyatp = Static<typeof EventsSkyatpSchema>

export const JunosBgpConfigSchema = Type.Object(
  {
    auth_key: Type.Optional(Type.String()),
    bfd_minimum_interval: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 255000,
        description: 'default:\n* 1000 if `type`==`external``\n* 350  `type`==`internal`',
        default: 0,
      }),
    ),
    communities: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String()),
          local_preference: Type.Optional(Type.Integer()),
          vpn_name: Type.Optional(Type.String()),
        }),
      ),
    ),
    disable_bfd: Type.Optional(
      Type.Boolean({
        description: 'BFD provides faster path failure detection and is enabled by default',
        default: false,
      }),
    ),
    export: Type.Optional(Type.String()),
    export_policy: Type.Optional(
      Type.String({ description: 'default export policies if no per-neighbor policies defined' }),
    ),
    graceful_restart_time: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 4095, description: '`0` means disable', default: 0 }),
    ),
    hold_time: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535, default: 90 })),
    import: Type.Optional(Type.String()),
    import_policy: Type.Optional(
      Type.String({ description: 'default import policies if no per-neighbor policies defined' }),
    ),
    local_as: Type.Optional(Type.Integer()),
    neighbor_as: Type.Optional(Type.Integer()),
    neighbors: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          export_policy: Type.Optional(Type.String()),
          hold_time: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535, default: 90 })),
          import_policy: Type.Optional(Type.String()),
          multihop_ttl: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 255,
              description: 'assuming BGP neighbor is directly connected',
            }),
          ),
          neighbor_as: Type.Optional(Type.Integer()),
        }),
        { description: 'if per-neighbor as is desired. Property key is the neighbor address' },
      ),
    ),
    networks: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'if `type`!=`external`or `via`==`wan`networks where we expect BGP neighbor to connect to/from',
      }),
    ),
    type: Type.Optional(Type.Union([Type.Literal('internal'), Type.Literal('external')])),
    via: Type.Optional(
      Type.Union([Type.Literal('lan'), Type.Literal('wan')], {
        description: 'network name',
        default: 'lan',
      }),
    ),
    vpn_name: Type.Optional(Type.String()),
    wan_name: Type.Optional(Type.String({ description: 'if `via`==`wan`' })),
  },
  { ref: 'junos_bgp_config' },
)

export type JunosBgpConfig = Static<typeof JunosBgpConfigSchema>

export const TemplateGatewayMatchingSchema = Type.Object(
  {
    enable: Type.Optional(Type.Boolean()),
    rules: Type.Optional(
      Type.Array(
        Type.Object(
          {
            additional_config_cmds: Type.Optional(Type.Array(Type.String())),
            name: Type.Optional(Type.String()),
            port_config: Type.Optional(Type.Record(Type.String(), JunosPortConfigSchema)),
          },
          {
            additionalProperties: Type.String({
              description:
                'property key define the type of matchine. e.g: `match_name[0:3]`, `match_model[0-6]` or   `match_role`',
            }),
          },
        ),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { ref: 'template_gateway.matching', description: 'Gateway matching' },
)

export type TemplateGatewayMatching = Static<typeof TemplateGatewayMatchingSchema>

export const NetworkSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    disallow_mist_services: Type.Optional(
      Type.Boolean({
        description: 'whether to disallow Mist Devices in the network',
        default: false,
      }),
    ),
    gateway: Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.70.1'] })),
    hosts: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          external_ips: Type.Optional(Type.String({ examples: ['172.16.10.32-172.16.10.35'] })),
          ips: Type.Optional(Type.String({ examples: ['192.168.70.32-192.168.70.35'] })),
        }),
      ),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    internal_access: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    internet_access: Type.Optional(
      Type.Object(
        {
          create_simple_service_policy: Type.Optional(Type.Boolean({ default: false })),
          destination_nat: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({
                internal_ip: Type.Optional(Type.String()),
                name: Type.Optional(Type.String()),
                port: Type.Optional(Type.String()),
              }),
              {
                description:
                  'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              },
            ),
          ),
          enabled: Type.Optional(Type.Boolean()),
          restricted: Type.Optional(
            Type.Boolean({
              description:
                'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
              default: false,
            }),
          ),
          static_nat: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({
                internal_ip: Type.Optional(Type.String()),
                name: Type.Optional(Type.String()),
              }),
              {
                description:
                  'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              },
            ),
          ),
        },
        { description: 'whether this network has direct internet access' },
      ),
    ),
    isolation: Type.Optional(
      Type.Boolean({
        description: 'whether to allow clients in the network to talk to each other',
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String()),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    subnet: Type.Optional(Type.String({ examples: ['192.168.70.0/24'] })),
    tenants: Type.Optional(
      Type.Record(Type.String(), Type.Object({ addresses: Type.Optional(Type.String()) })),
    ),
    vlan_id: Type.Optional(Type.Integer()),
    vpn_access: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          allow_ping: Type.Optional(
            Type.Boolean({
              description: 'whether to allow ping from vpn into this routed network',
            }),
          ),
          destination_nat: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({
                name: Type.Optional(Type.String()),
                port: Type.Optional(Type.String()),
                to: Type.Optional(Type.String()),
              }),
              {
                description:
                  'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
              },
            ),
          ),
          nat_pool: Type.Optional(
            Type.String({
              description:
                'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            }),
          ),
          routed: Type.Optional(Type.Boolean({ description: 'whether this network is routable' })),
          source_nat: Type.Optional(
            Type.Object(
              {
                exteral_ip: Type.Optional(
                  Type.String({
                    description:
                      "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
                  }),
                ),
              },
              {
                description:
                  'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
              },
            ),
          ),
          static_nat: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({ name: Type.Optional(Type.String()), to: Type.Optional(Type.String()) }),
              {
                description:
                  'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
              },
            ),
          ),
          summarized_nat_pool: Type.Optional(Type.String()),
        }),
        { description: 'whether this network can be accessed from vpn' },
      ),
    ),
  },
  {
    ref: 'network',
    description:
      'Networks are usually subnets that have cross-site significance. `networks`in Org Settings will got merged into `networks`in Site Setting. For gateways, they can be used to define Service Routes.',
  },
)

export type Network = Static<typeof NetworkSchema>

export const JunosRoutingPolicySchema = Type.Object(
  {
    terms: Type.Optional(
      Type.Array(
        Type.Object({
          action: Type.Optional(
            Type.Object(
              {
                accept: Type.Optional(Type.Boolean()),
                community: Type.Optional(
                  Type.Array(Type.String({ examples: ['65003:10'] }), {
                    description: 'when used as export policy, optional',
                  }),
                ),
                exclude_as_path: Type.Optional(
                  Type.Array(Type.String({ examples: ['65002'] }), {
                    description: 'when used as export policy, optional. To exclude certain AS ',
                  }),
                ),
                export_communitites: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'when used as export policy, optional',
                  }),
                ),
                local_preference: Type.Optional(
                  Type.String({
                    description: 'optional, for an import policy, local_preference can be changed',
                  }),
                ),
                prepend_as_path: Type.Optional(
                  Type.Array(Type.String({ examples: ['65003'] }), {
                    description:
                      'when used as export policy, optional. By default, the local AS will be prepended, to change it',
                  }),
                ),
                summarize: Type.Optional(
                  Type.String({
                    description: 'for an export policy, summarization/aggregation can be added',
                    examples: ['192.168.0.0/16'],
                  }),
                ),
              },
              { description: 'when used as import policy' },
            ),
          ),
          matching: Type.Optional(
            Type.Object(
              {
                as_path: Type.Optional(
                  Type.Array(Type.String({ examples: ['65001'] }), {
                    description: 'takes regular expression',
                  }),
                ),
                community: Type.Optional(Type.Array(Type.String({ examples: ['65001:2'] }))),
                network: Type.Optional(Type.Array(Type.String())),
                prefix: Type.Optional(
                  Type.Array(Type.String({ examples: ['192.168.0.0/16-30'] }), {
                    description:
                      'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
                  }),
                ),
                protocol: Type.Optional(
                  Type.Array(Type.String({ examples: ['direct'] }), {
                    description: '`direct`, `bgp`, `osp`, ...',
                  }),
                ),
                route_exists: Type.Optional(
                  Type.Object({
                    route: Type.Optional(Type.String({ examples: ['192.168.0.0/24'] })),
                    vrf_name: Type.Optional(
                      Type.String({
                        description:
                          'name of the vrf instance\nit can also be the name of the VPN or wan if they',
                        default: 'default',
                      }),
                    ),
                  }),
                ),
                vpn_name: Type.Optional(
                  Type.Array(Type.String(), {
                    description: "for a lan/wan bgp_config's export policy to vpn/overlay",
                  }),
                ),
                vpn_path: Type.Optional(
                  Type.Array(Type.String(), {
                    description: "for a vpn bgp_config's import policy (usually on spoke)",
                  }),
                ),
              },
              {
                description:
                  'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
              },
            ),
          ),
        }),
        {
          uniqueItems: true,
          description:
            'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
        },
      ),
    ),
  },
  { ref: 'junos_routing_policy' },
)

export type JunosRoutingPolicy = Static<typeof JunosRoutingPolicySchema>

export const JunosIdpConfigSchema = Type.Object(
  {
    alert_only: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean({ default: false })),
    profile: Type.Optional(
      Type.Union([Type.Literal('strict'), Type.Literal('standard')], { default: 'strict' }),
    ),
  },
  { ref: 'junos_idp_config', description: '' },
)

export type JunosIdpConfig = Static<typeof JunosIdpConfigSchema>

export const GatewaytemplateTunnelConfigsSchema = Type.Object(
  {
    ike_lifetime: Type.Optional(
      Type.Integer({ description: 'Only if:\n* `provider`== `custom-ipsec`' }),
    ),
    ike_mode: Type.Optional(
      Type.Union([Type.Literal('main'), Type.Literal('aggressive')], {
        description: 'Only if:\n* `provider`== `custom-ipsec`',
        default: 'main',
      }),
    ),
    ike_proposals: Type.Optional(
      Type.Array(
        Type.Object({
          auth_algo: Type.Optional(
            Type.Union([Type.Literal('sha1'), Type.Literal('sha2'), Type.Literal('md5')]),
          ),
          dh_group: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('5'),
                Type.Literal('14'),
                Type.Literal('15'),
                Type.Literal('16'),
                Type.Literal('19'),
                Type.Literal('20'),
                Type.Literal('21'),
                Type.Literal('24'),
              ],
              {
                description:
                  '* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit)\n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
                default: '14',
              },
            ),
          ),
          enc_algo: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('aes256'),
                  Type.Literal('3des'),
                  Type.Literal('aes128'),
                  Type.Literal('aes_gcm256'),
                  Type.Literal('aes_gcm128'),
                ],
                { default: 'aes256' },
              ),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'if `provider`== `custom-ipsec`' },
      ),
    ),
    ipsec_lifetime: Type.Optional(Type.Integer({ description: 'if `provider`== `custom-ipsec`' })),
    ipsec_proposals: Type.Optional(
      Type.Array(
        Type.Object({
          auth_algo: Type.Optional(
            Type.Union([Type.Literal('sha1'), Type.Literal('sha2'), Type.Literal('md5')]),
          ),
          dh_group: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('5'),
                Type.Literal('14'),
                Type.Literal('15'),
                Type.Literal('16'),
                Type.Literal('19'),
                Type.Literal('20'),
                Type.Literal('21'),
                Type.Literal('24'),
              ],
              {
                description:
                  'Only if:\n* `provider`== `custom-ipsec`\nValues:\n* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit) \n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
                default: '14',
              },
            ),
          ),
          enc_algo: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('aes256'),
                  Type.Literal('3des'),
                  Type.Literal('aes128'),
                  Type.Literal('aes_gcm128'),
                  Type.Literal('aes_gcm256'),
                ],
                { default: 'aes256' },
              ),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'Only if:\n* `provider`== `custom-ipsec`' },
      ),
    ),
    local_id: Type.Optional(
      Type.String({
        description:
          'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('active-standby'), Type.Literal('active-active')], {
        default: 'active-standby',
      }),
    ),
    primary: Type.Optional(
      Type.Object({
        hosts: Type.Optional(
          Type.Array(Type.String({ description: 'IP Address of the remote host' })),
        ),
        internal_ips: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Only if:\n* `provider`== `zscaler-gre` \n* `provider`== `custom-gre`',
          }),
        ),
        probe_ips: Type.Optional(Type.Array(Type.String())),
        remote_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'Only if:\n* `provider`== `custom-ipsec`' }),
        ),
        wan_names: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    probe: Type.Optional(
      Type.Object(
        {
          interval: Type.Optional(Type.Integer({ description: 'how often to trigger the probe' })),
          threshold: Type.Optional(
            Type.Integer({
              description: 'number of consecutive misses before declaring the tunnel down',
            }),
          ),
          timeout: Type.Optional(
            Type.Integer({ description: 'time within which to complete the connectivity check' }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('icmp'), Type.Literal('http')], { default: 'icmp' }),
          ),
        },
        { description: 'Only if:\n* `provider`== `custom-ipsec`' },
      ),
    ),
    protocol: Type.Optional(
      Type.Union([Type.Literal('ipsec'), Type.Literal('gre')], {
        description: 'Only if:\n* `provider`== `custom-ipsec`',
      }),
    ),
    provider: Type.Optional(
      Type.Union([
        Type.Literal('zscaler-ipsec'),
        Type.Literal('zscaler-gre'),
        Type.Literal('customer-gre'),
        Type.Literal('jse-ipsec'),
        Type.Literal('custom-ipsec'),
      ]),
    ),
    psk: Type.Optional(
      Type.String({
        description:
          'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
      }),
    ),
    secondary: Type.Optional(
      Type.Object({
        hosts: Type.Optional(
          Type.Array(Type.String({ description: 'IP Address of the remote host' })),
        ),
        internal_ips: Type.Optional(
          Type.Array(Type.String(), { description: 'Only if:\n* `provider`== `custom-ipsec`' }),
        ),
        probe_ips: Type.Optional(Type.Array(Type.String())),
        remote_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'Only if: \n* `provider`== `custom-ipsec`' }),
        ),
        wan_names: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Only if:\n* `provider`== `custom-gre` \n* `provider`== `custom-ipsec`',
        default: '2',
      }),
    ),
  },
  { ref: 'gatewaytemplate_tunnel_configs' },
)

export type GatewaytemplateTunnelConfigs = Static<typeof GatewaytemplateTunnelConfigsSchema>

export const GatewaytemplateSchema = Type.Object(
  {
    additional_config_cmds: Type.Optional(Type.Array(Type.String())),
    bgp_config: Type.Optional(Type.Record(Type.String(), JunosBgpConfigSchema)),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    dhcpd_config: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          dns_servers: Type.Optional(Type.Array(Type.String({ format: 'ipv4' }))),
          dns_suffix: Type.Optional(Type.Array(Type.String())),
          fixed_bindings: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({
                ip: Type.String({ format: 'ipv4' }),
                name: Type.Optional(Type.String()),
              }),
              { description: 'The property key is the device MAC address' },
            ),
          ),
          gateway: Type.Optional(Type.String({ format: 'ipv4' })),
          ip_end: Type.Optional(Type.String({ format: 'ipv4' })),
          ip_start: Type.Optional(Type.String({ format: 'ipv4' })),
          servers: Type.Optional(Type.Array(Type.String({ format: 'ipv4' }))),
          type: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('relay')], { default: 'local' }),
          ),
        }),
        { description: 'The property key is the network name' },
      ),
    ),
    extra_routes: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          { via: Type.Optional(Type.String({ format: 'ipv4' })) },
          { description: 'The property key is a CIDR or name from `networks`' },
        ),
      ),
    ),
    gateway_matching: Type.Optional(TemplateGatewayMatchingSchema),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    ip_configs: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          ip: Type.Optional(Type.String({ format: 'ipv4' })),
          netmask: Type.Optional(Type.String({ examples: ['/24'] })),
        }),
        { description: 'The property key is the network name' },
      ),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String(),
    networks: Type.Optional(
      Type.Record(Type.String(), NetworkSchema, {
        description: 'The property key is the network name',
      }),
    ),
    oob_ip_config: Type.Optional(JunosOobIpConfigSchema),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    path_preferences: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            paths: Type.Optional(
              Type.Object({
                cost: Type.Optional(Type.Integer()),
                gateway_ip: Type.Optional(
                  Type.String({
                    description: 'if `type`==`local`, if a different gateway is desired',
                  }),
                ),
                internet_access: Type.Optional(
                  Type.Boolean({
                    description: 'when `type`==`vpn`, if this vpn path can be used for internet',
                    default: false,
                  }),
                ),
                name: Type.Optional(Type.String()),
                networks: Type.Optional(
                  Type.Array(Type.String(), { description: 'if `type`==`local`' }),
                ),
                target_ips: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'if `type`==`local`, if destination IP is to be replaced',
                  }),
                ),
                type: Type.Optional(
                  Type.Union([
                    Type.Literal('local'),
                    Type.Literal('wan'),
                    Type.Literal('vpn'),
                    Type.Literal('tunnel'),
                  ]),
                ),
              }),
            ),
            strategy: Type.Optional(
              Type.Union(
                [Type.Literal('ordered'), Type.Literal('weighted'), Type.Literal('ecmp')],
                { default: 'ordered' },
              ),
            ),
          },
          { description: 'The property key is the path name' },
        ),
        { description: 'experimental' },
      ),
    ),
    port_config: Type.Optional(
      Type.Record(Type.String(), JunosPortConfigGatewaySchema, {
        description: 'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
      }),
    ),
    routing_policies: Type.Optional(
      Type.Record(Type.String(), JunosRoutingPolicySchema, {
        description: 'The property key is the routing policy name',
      }),
    ),
    service_policies: Type.Optional(
      Type.Array(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('allow'), Type.Literal('deny')], { default: 'allow' }),
          ),
          ewf: Type.Optional(
            Type.Array(
              Type.Object({
                alert_only: Type.Optional(Type.Boolean()),
                block_message: Type.Optional(
                  Type.String({ examples: ['Access to this URL Category has been blocked'] }),
                ),
                enabled: Type.Optional(Type.Boolean({ default: false })),
                profille: Type.Optional(
                  Type.Union([Type.Literal('strict'), Type.Literal('standard')], {
                    default: 'strict',
                  }),
                ),
              }),
            ),
          ),
          idp: Type.Optional(JunosIdpConfigSchema),
          local_routing: Type.Optional(
            Type.Boolean({ description: 'access within the same VRF', default: false }),
          ),
          name: Type.Optional(Type.String()),
          path_preferences: Type.Optional(
            Type.String({
              description:
                'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
            }),
          ),
          servicepolicy_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'used to link servicepolicy defined at org level and overwrite some attributes',
            }),
          ),
          services: Type.Optional(Type.Array(Type.String())),
          tenants: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    tunnel_configs: Type.Optional(
      Type.Record(Type.String(), GatewaytemplateTunnelConfigsSchema, {
        description: 'Property key is the tunnel name',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('standalone'), Type.Literal('spoke'), Type.Literal('hub')], {
        default: 'standalone',
      }),
    ),
  },
  {
    ref: 'gatewaytemplate',
    description: 'Gateway Template is applied to a site for gateway(s) in a site.',
  },
)

export type Gatewaytemplate = Static<typeof GatewaytemplateSchema>

export const GuestSchema = Type.Object(
  {
    authorized: Type.Optional(
      Type.Boolean({ description: 'whether the guest is current authorized' }),
    ),
    authorized_expiring_time: Type.Optional(
      Type.Integer({ description: 'when the authorization would expire', examples: [1480704955] }),
    ),
    authorized_time: Type.Optional(
      Type.Integer({ description: 'when the guest was authorized', examples: [1480704355] }),
    ),
    company: Type.Optional(
      Type.String({ description: 'optional, the info provided by user', examples: ['abc'] }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'optional, the info provided by user',
        examples: ['john@abc.com'],
      }),
    ),
    field1: Type.Optional(Type.String({ description: 'optional, the info provided by user' })),
    field2: Type.Optional(Type.String()),
    field3: Type.Optional(Type.String()),
    field4: Type.Optional(Type.String()),
    mac: Type.Optional(Type.String({ description: 'mac' })),
    minutes: Type.Optional(
      Type.Integer({ description: 'minutes, the maximum is 259200 (180 days)' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'optional, the info provided by user', examples: ['John Smith'] }),
    ),
    ssid: Type.Optional(Type.String({ examples: ['Guest-SSID'], readOnly: true })),
    wlan_id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['6748cfa6-4e12-11e6-9188-0242ac110007'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'guest', description: 'Guest' },
)

export type Guest = Static<typeof GuestSchema>

export const ImageUploadSchema = Type.Object(
  {
    file: Type.Optional(Type.String({ description: 'binary file' })),
    json: Type.Optional(Type.String({ description: 'JSON string describing your upload' })),
    'file {}': Type.Unknown(),
  },
  { ref: 'image_upload' },
)

export type ImageUpload = Static<typeof ImageUploadSchema>

export const InventorySchema = Type.Object(
  {
    adopted: Type.Optional(
      Type.Boolean({
        description:
          'only if `type`==`switch` or `type`==`gateway`\nwhether the switch/gateway is adopted',
      }),
    ),
    connected: Type.Optional(Type.Boolean({ description: 'whether the device is connected' })),
    created_time: Type.Optional(Type.Integer({ description: 'inventory created time, in epoch' })),
    deviceprofile_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'deviceprofile id if assigned, null if not assigned' }),
        Type.Null(),
      ]),
    ),
    hw_rev: Type.Optional(Type.String({ description: 'device hardware revision number' })),
    id: Type.Optional(Type.String({ description: 'device id' })),
    jsi: Type.Optional(Type.Boolean()),
    mac: Type.Optional(Type.String({ description: 'device MAC address' })),
    magic: Type.Optional(Type.String({ description: 'device claim code' })),
    model: Type.Optional(Type.String({ description: 'device model' })),
    modified_time: Type.Optional(
      Type.Integer({ description: 'inventory last modified time, in epoch' }),
    ),
    name: Type.Optional(Type.String({ description: 'device name if assigned' })),
    org_id: Type.Optional(Type.String({ description: 'org id' })),
    serial: Type.Optional(Type.String({ description: 'device serial' })),
    site_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'site id if assigned, null if not assigned' }),
        Type.Null(),
      ]),
    ),
    sku: Type.Optional(Type.String({ description: 'device stock keeping unit' })),
    type: Type.Optional(
      Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
        description: 'device type',
      }),
    ),
  },
  { ref: 'inventory' },
)

export type Inventory = Static<typeof InventorySchema>

export const JunosEvpnOptionsSchema = Type.Object(
  {
    core_as_border: Type.Optional(
      Type.Boolean({
        description:
          'optional, for ERB or CLOS, you can either use esilag to upstream routers or to also be the virtual-gateway\nwhen `routed_at` != `core`, whether to do virtual-gateway at core as well',
        default: false,
      }),
    ),
    overlay: Type.Optional(
      Type.Object({
        as: Type.Optional(
          Type.Integer({ description: 'optional, these are defaults', examples: [65000] }),
        ),
      }),
    ),
    per_vlan_vga_v4_mac: Type.Optional(
      Type.Boolean({
        description:
          "by default, JUNOS uses 00-00-5e-00-01-01 as the virtual-gateway-address's v4-mac\nif enabled, 00-00-5e-00-XX-YY will be used (where XX=vlan_id/256, YY=vlan_id%256)",
        default: false,
      }),
    ),
    routed_at: Type.Optional(
      Type.Union([Type.Literal('edge'), Type.Literal('core'), Type.Literal('distribution')], {
        description: 'optional, where virtual-gateway should reside',
        default: 'edge',
      }),
    ),
    underlay: Type.Optional(
      Type.Object({
        as_base: Type.Optional(Type.Integer({ examples: [65001] })),
        routed_id_prefix: Type.Optional(Type.String({ examples: ['/24'] })),
        subnet: Type.Optional(Type.String({ examples: ['10.255.240.0/20'] })),
      }),
    ),
  },
  { ref: 'junos_evpn_options', description: 'EVPN Options' },
)

export type JunosEvpnOptions = Static<typeof JunosEvpnOptionsSchema>

export const JunosEvpnTopologySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String()),
    pod_names: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Property key is the pod number' }),
    ),
    switches: Type.Array(
      Type.Object({
        deviceprofile_id: Type.Optional(
          Type.String({ examples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] }),
        ),
        downlink_ips: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
        downlinks: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
        esilaglinks: Type.Optional(Type.Array(Type.String())),
        evpn_id: Type.Optional(Type.Integer()),
        mac: Type.Optional(Type.String({ minLength: 1 })),
        pod: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 255,
            description:
              'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
            default: 1,
          }),
        ),
        role: Type.Optional(
          Type.Union(
            [
              Type.Literal('core'),
              Type.Literal('distribution'),
              Type.Literal('access'),
              Type.Literal('collapsed-core'),
              Type.Literal('none'),
              Type.Literal('esilag-access'),
            ],
            { description: 'use `role`==`none` to remove a switch from the topology' },
          ),
        ),
        site_id: Type.Optional(Type.String({ examples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] })),
        uplinks: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
      }),
      { uniqueItems: true },
    ),
  },
  { ref: 'junos_evpn_topology' },
)

export type JunosEvpnTopology = Static<typeof JunosEvpnTopologySchema>

export const JunosOspfAreasSchema = Type.Object(
  {
    networks: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          auth_keys: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'if `auth_type`==`md5`. The property key is the key number',
            }),
          ),
          auth_password: Type.Optional(
            Type.String({
              description: 'if `auth_type`==`password`, the password, max length is 8',
            }),
          ),
          auth_type: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('md5'), Type.Literal('password')], {
              description: 'auth type',
              default: 'none',
            }),
          ),
          dead_interval: Type.Optional(Type.Integer({ minimum: 1, maximum: 65535 })),
          hello_interval: Type.Optional(Type.Integer({ minimum: 1, maximum: 255 })),
          interface_type: Type.Optional(
            Type.Union([Type.Literal('nbma'), Type.Literal('p2p'), Type.Literal('p2mp')], {
              description: 'interface type (nbma = non-broadcast multi-access)',
              default: 'nbma',
            }),
          ),
          passive: Type.Optional(
            Type.Boolean({ description: 'whether to send OSPF-Hello', default: false }),
          ),
        }),
        {
          description:
            'networks to participate in an OSPF area. The property key is the network name',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('stub'), Type.Literal('nssa')], {
        description: 'OSPF type, default (default) / stub / nssa',
        default: 'default',
      }),
    ),
  },
  { ref: 'junos_ospf_areas', description: 'Junos OSPF areas' },
)

export type JunosOspfAreas = Static<typeof JunosOspfAreasSchema>

export const JunosSnmpConfigSchema = Type.Object(
  {
    client_list: Type.Optional(
      Type.Array(
        Type.Object({
          client_list_name: Type.Optional(Type.String({ examples: ['clist-1'] })),
          clients: Type.Optional(Type.Array(Type.String({ examples: ['151.140.101.218/32'] }))),
        }),
      ),
    ),
    contact: Type.Optional(Type.String({ examples: ['cns@juniper.net'] })),
    description: Type.Optional(Type.String({ examples: ['Juniper QFX Series Switch - 1K_5LA'] })),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    engine_id: Type.Optional(
      Type.Union([
        Type.Literal('local'),
        Type.Literal('engine-id-suffix'),
        Type.Literal('use-default-ip-address'),
        Type.Literal('use-mac-address'),
      ]),
    ),
    location: Type.Optional(Type.String({ examples: ['Las Vegas, NV'] })),
    name: Type.Optional(Type.String({ examples: ['TGH-1K-QFX10K'] })),
    trap_groups: Type.Optional(
      Type.Array(
        Type.Object({
          categories: Type.Optional(Type.Array(Type.String({ examples: ['authentication'] }))),
          group_name: Type.Optional(
            Type.String({
              description:
                'Categories list can refer to https://www.juniper.net/documentation/software/topics/task/configuration/snmp-trap-groups-configuring-junos-nm.html',
              examples: ['profiler'],
            }),
          ),
          targets: Type.Optional(Type.Array(Type.String({ examples: ['172.29.158.19'] }))),
          version: Type.Optional(
            Type.Union([Type.Literal('v1'), Type.Literal('v2'), Type.Literal('all')], {
              default: 'v2',
            }),
          ),
        }),
      ),
    ),
    v2c_config: Type.Optional(
      Type.Array(
        Type.Object({
          authorization: Type.Optional(Type.String({ examples: ['read-only'] })),
          client_list_name: Type.Optional(
            Type.String({
              description: 'client_list_name here should refer to client_list above',
              examples: ['clist-1'],
            }),
          ),
          community_name: Type.Optional(Type.String({ examples: ['abc123'] })),
          view: Type.Optional(
            Type.String({
              description: 'view name here should be defined in views above',
              examples: ['all'],
            }),
          ),
        }),
      ),
    ),
    v3_config: Type.Optional(
      Type.Object({
        notify: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String()),
              tag: Type.Optional(Type.String()),
              type: Type.Optional(Type.Union([Type.Literal('trap'), Type.Literal('inform')])),
            }),
          ),
        ),
        notify_filter: Type.Optional(
          Type.Array(
            Type.Object({
              contents: Type.Optional(
                Type.Array(
                  Type.Object({
                    include: Type.Optional(Type.Boolean()),
                    oid: Type.Optional(Type.String({ examples: ['1.3.6.1.4.1'] })),
                  }),
                ),
              ),
              profile_name: Type.Optional(Type.String()),
            }),
          ),
        ),
        target_address: Type.Optional(
          Type.Array(
            Type.Object({
              address: Type.Optional(Type.String()),
              address_mask: Type.Optional(Type.String()),
              port: Type.Optional(Type.Integer({ default: 161 })),
              tag_list: Type.Optional(
                Type.String({ description: '<refer to notify tag, can be multiple with blank' }),
              ),
              target_address_name: Type.Optional(Type.String()),
              target_parameters: Type.Optional(
                Type.String({ description: 'refer to notify target parameters name' }),
              ),
            }),
          ),
        ),
        target_parameters: Type.Optional(
          Type.Array(
            Type.Object({
              message_processing_model: Type.Optional(
                Type.Union([Type.Literal('v1'), Type.Literal('v2c'), Type.Literal('v3')]),
              ),
              name: Type.Optional(Type.String()),
              notify_filter: Type.Optional(
                Type.String({ description: 'refer to profile-name in notify-filter' }),
              ),
              security_level: Type.Optional(
                Type.Union([
                  Type.Literal('authentication'),
                  Type.Literal('none'),
                  Type.Literal('privacy'),
                ]),
              ),
              security_model: Type.Optional(
                Type.Union([Type.Literal('usm'), Type.Literal('v1'), Type.Literal('v2c')]),
              ),
              security_name: Type.Optional(
                Type.String({ description: 'refer to security_name in usm', examples: ['m01620'] }),
              ),
            }),
          ),
        ),
        usm: Type.Optional(
          Type.Object({
            'engine-id': Type.Optional(
              Type.String({
                description: 'required only if `engine_type`==`remote_engine`',
                examples: ['00:00:00:0b:00:00:70:10:6f:08:b6:3f'],
              }),
            ),
            engine_type: Type.Optional(
              Type.Union([Type.Literal('remote_engine'), Type.Literal('local_engine')]),
            ),
            users: Type.Optional(
              Type.Array(
                Type.Object({
                  authentication_password: Type.Optional(
                    Type.String({
                      minLength: 7,
                      description:
                        'Not required if `authentication_type`==`authentication-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters. ',
                    }),
                  ),
                  authentication_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('authentication-md5'),
                        Type.Literal('authentication-sha'),
                        Type.Literal('authentication-sha224'),
                        Type.Literal('authentication-sha256'),
                        Type.Literal('authentication-sha384'),
                        Type.Literal('authentication-sha512'),
                        Type.Literal('authentication-none'),
                      ],
                      {
                        description:
                          'sha224, sha256, sha384, sha512 are supported in 21.1 and newer release',
                      },
                    ),
                  ),
                  encryption_password: Type.Optional(
                    Type.String({
                      minLength: 8,
                      description:
                        'Not required if `encryption_type`==`privacy-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters',
                    }),
                  ),
                  encryption_type: Type.Optional(
                    Type.Union([
                      Type.Literal('privacy-aes128'),
                      Type.Literal('privacy-des'),
                      Type.Literal('privacy-3des'),
                      Type.Literal('privacy-none'),
                    ]),
                  ),
                  name: Type.Optional(Type.String()),
                }),
              ),
            ),
          }),
        ),
        vacm: Type.Optional(
          Type.Object({
            access: Type.Optional(
              Type.Array(
                Type.Object({
                  group_name: Type.Optional(Type.String()),
                  prefix_list: Type.Optional(
                    Type.Array(
                      Type.Object({
                        context_prefix: Type.Optional(
                          Type.String({
                            description: 'only required if `type`==`context_prefix`',
                            examples: ['iil'],
                          }),
                        ),
                        notify_view: Type.Optional(
                          Type.String({ description: 'refer to view name', examples: ['all'] }),
                        ),
                        read_view: Type.Optional(
                          Type.String({ description: 'refer to view name', examples: ['all'] }),
                        ),
                        security_level: Type.Optional(
                          Type.Union([
                            Type.Literal('privacy'),
                            Type.Literal('authentication'),
                            Type.Literal('none'),
                          ]),
                        ),
                        security_model: Type.Optional(
                          Type.Union([
                            Type.Literal('any'),
                            Type.Literal('usm'),
                            Type.Literal('v1'),
                            Type.Literal('v2c'),
                          ]),
                        ),
                        type: Type.Optional(Type.Literal('default_context_prefix')),
                        write_view: Type.Optional(
                          Type.String({ description: 'refer to view name', examples: ['all'] }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
            security_to_group: Type.Optional(
              Type.Object({
                content: Type.Optional(
                  Type.Array(
                    Type.Object({
                      group: Type.Optional(
                        Type.String({ description: 'refer to group_name under access' }),
                      ),
                      security_name: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                security_model: Type.Optional(
                  Type.Union([Type.Literal('usm'), Type.Literal('v1'), Type.Literal('v2c')]),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    views: Type.Optional(
      Type.Object({
        include: Type.Optional(
          Type.Boolean({ description: 'if the root oid configured is included' }),
        ),
        oid: Type.Optional(Type.String({ examples: ['1.3.6.1'] })),
        view_name: Type.Optional(Type.String({ examples: ['all'] })),
      }),
    ),
  },
  { ref: 'junos_snmp_config' },
)

export type JunosSnmpConfig = Static<typeof JunosSnmpConfigSchema>

export const JunosVrfInstanceSchema = Type.Object(
  {
    extra_routes: Type.Record(
      Type.String(),
      Type.Object(
        { via: Type.Optional(Type.String({ format: 'ipv4' })) },
        { description: 'The property key is a CIDR' },
      ),
    ),
    networks: Type.Array(Type.String()),
  },
  { ref: 'junos_vrf_instance', description: '' },
)

export type JunosVrfInstance = Static<typeof JunosVrfInstanceSchema>

export const JunosVrrpGroupSchema = Type.Object(
  {
    auth_key: Type.Optional(Type.String({ description: 'if `auth_type`==`md5`' })),
    auth_password: Type.Optional(Type.String({ description: 'if `auth_type`==`simple`' })),
    auth_type: Type.Optional(
      Type.Union([Type.Literal('md5'), Type.Literal('simple')], { default: 'md5' }),
    ),
    networks: Type.Optional(
      Type.Record(Type.String(), Type.Object({ ip: Type.Optional(Type.String()) }), {
        description: 'The property key is the network name',
      }),
    ),
  },
  { ref: 'junos_vrrp_group', description: 'Junos VRRP group' },
)

export type JunosVrrpGroup = Static<typeof JunosVrrpGroupSchema>

export const LicenseSchema = Type.Object(
  {
    amendments: Type.Optional(
      Type.Array(
        Type.Object(
          {
            created_time: Type.Optional(Type.Number()),
            end_time: Type.Optional(Type.Integer({ readOnly: true })),
            id: Type.Optional(Type.String({ readOnly: true })),
            modified_time: Type.Optional(Type.Number()),
            quantity: Type.Optional(Type.Integer({ readOnly: true })),
            start_time: Type.Optional(Type.Integer({ readOnly: true })),
            subscription_id: Type.Optional(Type.String({ readOnly: true })),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('SUB-MAN'),
                  Type.Literal('SUB-AST'),
                  Type.Literal('SUB-VNA'),
                  Type.Literal('SUB-DATA'),
                  Type.Literal('SUB-ENG'),
                  Type.Literal('SUB-PMA'),
                  Type.Literal('SUB-EX12'),
                  Type.Literal('SUB-EX24'),
                  Type.Literal('SUB-EX48'),
                  Type.Literal('SUB-SVNA'),
                  Type.Literal('SUB-ME'),
                  Type.Literal('SUB-WAN1'),
                  Type.Literal('SUB-WAN2'),
                  Type.Literal('SUB-WVNA1'),
                  Type.Literal('SUB-WVNA2'),
                  Type.Literal('SUB-SRX1'),
                  Type.Literal('SUB-SRX2'),
                ],
                { readOnly: true },
              ),
            ),
          },
          { readOnly: true },
        ),
        { uniqueItems: true, readOnly: true },
      ),
    ),
    entitled: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'Property key is license type (e.g. SUB-MAN)  and Property value is the number of licenses entitled.',
        readOnly: true,
      }),
    ),
    licenses: Type.Optional(
      Type.Array(
        Type.Object(
          {
            created_time: Type.Optional(Type.Number()),
            end_time: Type.Optional(
              Type.Integer({ description: 'end date of the license term', readOnly: true }),
            ),
            id: Type.Optional(Type.String({ format: 'uuid' })),
            modified_time: Type.Optional(Type.Number()),
            order_id: Type.Optional(Type.String({ readOnly: true })),
            org_id: Type.Optional(Type.String({ format: 'uuid' })),
            quantity: Type.Optional(
              Type.Integer({
                description: 'number of devices entitled for this license',
                readOnly: true,
              }),
            ),
            remaining_quantity: Type.Optional(
              Type.Integer({ description: 'Number of licences left in this subscription' }),
            ),
            start_time: Type.Optional(
              Type.Integer({ description: 'start date of the license term', readOnly: true }),
            ),
            subscription_id: Type.Optional(Type.String({ readOnly: true })),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('SUB-MAN'),
                  Type.Literal('SUB-AST'),
                  Type.Literal('SUB-VNA'),
                  Type.Literal('SUB-DATA'),
                  Type.Literal('SUB-ENG'),
                  Type.Literal('SUB-PMA'),
                  Type.Literal('SUB-EX12'),
                  Type.Literal('SUB-EX24'),
                  Type.Literal('SUB-EX48'),
                  Type.Literal('SUB-SVNA'),
                  Type.Literal('SUB-ME'),
                  Type.Literal('SUB-WAN1'),
                  Type.Literal('SUB-WAN2'),
                  Type.Literal('SUB-WVNA1'),
                  Type.Literal('SUB-WVNA2'),
                  Type.Literal('SUB-SRX1'),
                  Type.Literal('SUB-SRX2'),
                ],
                { readOnly: true },
              ),
            ),
          },
          { readOnly: true },
        ),
        { uniqueItems: true, description: 'list of registered licenses', readOnly: true },
      ),
    ),
    summary: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'Property key is license type (e.g. SUB-MAN) and Property value is the number of licenses consumed.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'license', description: 'License' },
)

export type License = Static<typeof LicenseSchema>

export const MapNodeSchema = Type.Object(
  {
    edges: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.String(),
    position: Type.Optional(Type.Object({ x: Type.Number(), y: Type.Number() })),
  },
  { ref: 'map_node', description: 'Nodes on maps' },
)

export type MapNode = Static<typeof MapNodeSchema>

export const MapSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    flags: Type.Optional(
      Type.Object({}, { description: 'name/val pair objects for location engine to use' }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    height: Type.Optional(Type.Number({ description: 'when type=image, height of the image map' })),
    height_m: Type.Optional(Type.Number()),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    latlng_br: Type.Optional(
      Type.Object(
        { lat: Type.Optional(Type.String()), lng: Type.Optional(Type.String()) },
        { description: 'when type=google, latitude / longitude of the bottom-right corner' },
      ),
    ),
    latlng_tl: Type.Optional(
      Type.Object(
        { lat: Type.Optional(Type.String()), lng: Type.Optional(Type.String()) },
        { description: 'when type=google, latitude / longitude of the top-left corner' },
      ),
    ),
    locked: Type.Optional(
      Type.Boolean({ description: 'whether this map is considered locked down', default: false }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the map' })),
    occupancy_limit: Type.Optional(Type.Integer()),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    orientation: Type.Optional(
      Type.Number({
        description: 'orientation of the map, 0 means up is north, 90 means up is west',
        default: 0,
      }),
    ),
    origin_x: Type.Optional(Type.Number({ description: 'the user-annotated x origin, pixels' })),
    origin_y: Type.Optional(Type.Number({ description: 'the user-annotated y origin, pixels' })),
    ppm: Type.Optional(Type.Number({ description: 'when type=image, pixels per meter' })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    sitesurvey_path: Type.Optional(
      Type.Array(
        Type.Object({
          coordinate: Type.Optional(Type.String()),
          id: Type.Optional(Type.String({ format: 'uuid' })),
          name: Type.Optional(Type.String()),
          nodes: Type.Optional(Type.Array(MapNodeSchema, { minItems: 0 })),
        }),
        { minItems: 0, description: 'sitesurvey_path' },
      ),
    ),
    thumbnail_url: Type.Optional(
      Type.String({
        description: 'when type=image, the url for the thumbnail image / preview',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('image'), Type.Literal('google')], { default: 'image' }),
    ),
    url: Type.Optional(Type.String({ description: 'when type=image, the url', readOnly: true })),
    use_auto_orientation: Type.Optional(
      Type.Boolean({
        description: 'whether this map uses autooreintation values or ignores them',
        default: false,
      }),
    ),
    use_auto_placement: Type.Optional(
      Type.Boolean({
        description: 'whether this map uses autoplacement values or ignores them',
        default: false,
      }),
    ),
    view: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('roadmap'),
            Type.Literal('satellite'),
            Type.Literal('hybrid'),
            Type.Literal('terrain'),
          ],
          { description: 'when type=google' },
        ),
        Type.Null(),
      ]),
    ),
    wall_path: Type.Optional(
      Type.Object(
        {
          coordinate: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          nodes: Type.Optional(Type.Array(MapNodeSchema, { minItems: 0 })),
        },
        { description: 'a JSON blob for wall definition (same format as wayfinding_path)' },
      ),
    ),
    wayfinding: Type.Optional(
      Type.Object(
        {
          micello: Type.Optional(
            Type.Object({
              account_key: Type.Optional(Type.String()),
              default_level_id: Type.Optional(Type.Integer()),
              map_id: Type.Optional(Type.String({ format: 'uuid' })),
            }),
          ),
          snap_to_path: Type.Optional(Type.Boolean()),
        },
        { description: 'properties related to wayfinding' },
      ),
    ),
    wayfinding_path: Type.Optional(
      Type.Object(
        {
          coordinate: Type.Optional(Type.String()),
          nodes: Type.Optional(Type.Array(MapNodeSchema, { minItems: 0 })),
        },
        { description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' },
      ),
    ),
    width: Type.Optional(Type.Number({ description: 'when type=image, width of the image map' })),
    width_m: Type.Optional(Type.Number()),
  },
  { ref: 'map', description: 'Map' },
)

export type Map = Static<typeof MapSchema>

export const MxedgeDasSchema = Type.Object(
  {
    coa_servers: Type.Optional(
      Type.Array(
        Type.Object({
          disable_event_timestamp_check: Type.Optional(
            Type.Boolean({
              description: 'whether to disable Event-Timestamp Check',
              default: false,
            }),
          ),
          enabled: Type.Optional(Type.Boolean()),
          host: Type.Optional(
            Type.String({ description: 'this server configured to send CoA|DM to mist edges' }),
          ),
          port: Type.Optional(
            Type.Integer({
              description: 'mist edges will allow this host on this port',
              default: 3799,
            }),
          ),
          secret: Type.Optional(Type.String()),
        }),
        {
          description:
            'dynamic authorization clients configured to send CoA|DM to mist edges on port 3799',
        },
      ),
    ),
    enabled: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'mxedge_das',
    description:
      'configure cloud-assisted dynamic authorization service on this cluster of mist edges',
  },
)

export type MxedgeDas = Static<typeof MxedgeDasSchema>

export const MxclusterNacSchema = Type.Object(
  {
    acct_server_port: Type.Optional(Type.Integer({ default: 1813 })),
    auth_server_port: Type.Optional(Type.Integer({ default: 1812 })),
    client_ips: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            secret: Type.Optional(Type.String({ description: 'if different from above' })),
            site_id: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'present only for 3rd party clients',
                examples: ['00000000-0000-0000-1234-000000000000'],
              }),
            ),
            vendor: Type.Optional(
              Type.String({
                description: "if not specified, we'll try to determine it dynamically",
              }),
            ),
          },
          { description: 'Property key is the RADIUS Client IP/Subnet.' },
        ),
      ),
    ),
    enabled: Type.Optional(Type.Boolean()),
    secret: Type.Optional(Type.String({ examples: ['testing123'] })),
  },
  { ref: 'mxcluster_nac', description: '' },
)

export type MxclusterNac = Static<typeof MxclusterNacSchema>

export const MxclusterRadsecSchema = Type.Object(
  {
    acct_servers: Type.Optional(
      Type.Array(
        Type.Object({
          host: Type.Optional(Type.String({ description: 'ip / hostname of RADIUS server' })),
          port: Type.Optional(
            Type.Integer({ description: 'Acct port of RADIUS server', default: 1813 }),
          ),
          secret: Type.Optional(Type.String({ description: 'secret of RADIUS server' })),
          ssids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'list of ssids that will use this server if match_ssid is true and match is found',
            }),
          ),
        }),
        {
          uniqueItems: true,
          description:
            'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
        },
      ),
    ),
    auth_servers: Type.Optional(
      Type.Array(
        Type.Object({
          host: Type.Optional(Type.String({ description: 'ip / hostname of RADIUS server' })),
          keywrap_enabled: Type.Optional(
            Type.Boolean({
              description: 'if used for Mist APs, enable keywrap algorithm. Default is false',
            }),
          ),
          keywrap_format: Type.Optional(
            Type.Union([Type.Literal('hex'), Type.Literal('ascii')], {
              description: 'if used for Mist APs',
            }),
          ),
          keywrap_kek: Type.Optional(
            Type.String({ description: 'if used for Mist APs, encryption key' }),
          ),
          keywrap_mack: Type.Optional(
            Type.String({ description: 'if used for Mist APs, Message Authentication Code Key' }),
          ),
          port: Type.Optional(
            Type.Integer({ description: 'Auth port of RADIUS server', default: 1812 }),
          ),
          secret: Type.Optional(Type.String({ description: 'secret of RADIUS server' })),
          ssids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'list of ssids that will use this server if match_ssid is true and match is found',
            }),
          ),
        }),
        {
          uniqueItems: true,
          description:
            'list of RADIUS authentication servers, order matters where the first one is treated as primary',
        },
      ),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'whether to enable service on Mist Edge i.e. RADIUS proxy over TLS',
      }),
    ),
    match_ssid: Type.Optional(
      Type.Boolean({
        description:
          'whether to match ssid in request message to select from a subset of RADIUS servers',
      }),
    ),
    proxy_hosts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'hostnames or IPs for Mist AP to use as the TLS Server (i.e. they are reachable from AP) in addition to `tunterm_hosts`',
      }),
    ),
    server_selection: Type.Optional(
      Type.Union([Type.Literal('ordered'), Type.Literal('unordered')], {
        description:
          'ordered (default) / unordered. When ordered, Mist Edge will prefer and go back to the first radius server if possible',
        default: 'ordered',
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('tunnel'), Type.Literal('oob'), Type.Literal('any')], {
        description: 'Specify source address to use when connecting to RADIUS servers',
        default: 'any',
      }),
    ),
  },
  { ref: 'mxcluster_radsec', description: 'MxEdge Radsec Configuration' },
)

export type MxclusterRadsec = Static<typeof MxclusterRadsecSchema>

export const SiteTuntermMonitoringSchema = Type.Object(
  {
    host: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'can be ip, ipv6, hostname',
        examples: ['10.2.8.15'],
      }),
    ),
    port: Type.Optional(Type.Integer({ description: 'when `protocol`==`tcp`', examples: [80] })),
    protocol: Type.Optional(
      Type.Union([Type.Literal('arp'), Type.Literal('ping'), Type.Literal('tcp')], {
        examples: ['tcp'],
      }),
    ),
    timeout: Type.Optional(Type.Integer({ examples: [300], default: 300 })),
  },
  { ref: 'site_tunterm_monitoring' },
)

export type SiteTuntermMonitoring = Static<typeof SiteTuntermMonitoringSchema>

export const MxclusterSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mist_das: Type.Optional(MxedgeDasSchema),
    mist_nac: Type.Optional(MxclusterNacSchema),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String()),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    proxy: Type.Optional(
      Type.Object(
        { url: Type.Optional(Type.String({ examples: ['http://proxy.corp.com:8080/'] })) },
        { description: 'Proxy Configuration to talk to Mist' },
      ),
    ),
    radsec: Type.Optional(MxclusterRadsecSchema),
    radsec_tls: Type.Optional(Type.Object({ keypair: Type.Optional(Type.String()) })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    tunterm_ap_subnets: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of subnets where we allow AP to establish Mist Tunnels from',
      }),
    ),
    tunterm_dhcpd_config: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(Type.Boolean({ default: false })),
          servers: Type.Optional(Type.Array(Type.String())),
          type: Type.Optional(Type.Literal('relay', { default: 'relay' })),
        },
        {
          additionalProperties: Type.Object({
            enabled: Type.Optional(Type.Boolean({ default: false })),
            servers: Type.Optional(Type.Array(Type.String())),
            type: Type.Optional(Type.Literal('relay', { default: 'relay' })),
          }),
          description:
            'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
        },
      ),
    ),
    tunterm_extra_routes: Type.Optional(
      Type.Record(Type.String(), Type.Object({ via: Type.Optional(Type.String()) }), {
        description: 'extra routes for Mist Tunneled VLANs. The property key is a CIDR',
      }),
    ),
    tunterm_hosts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      }),
    ),
    tunterm_hosts_order: Type.Optional(
      Type.Array(Type.Integer(), { description: 'list of index of tunterm_hosts' }),
    ),
    tunterm_hosts_selection: Type.Optional(
      Type.Union(
        [Type.Literal('shuffle'), Type.Literal('shuffle-by-site'), Type.Literal('ordered')],
        {
          description:
            'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
          default: 'shuffle',
        },
      ),
    ),
    tunterm_monitoring: Type.Optional(Type.Array(SiteTuntermMonitoringSchema)),
    tunterm_monitoring_disabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'mxcluster', description: 'mxCluster' },
)

export type Mxcluster = Static<typeof MxclusterSchema>

export const MxedgeSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'],
        readOnly: true,
      }),
    ),
    magic: Type.Optional(
      Type.String({ examples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'], readOnly: true }),
    ),
    model: Type.String({ examples: ['ME-100'] }),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    mxagent_registered: Type.Optional(Type.Boolean({ readOnly: true })),
    mxcluster_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'MxCluster this MxEdge belongs to',
        examples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
      }),
    ),
    mxedge_mgmt: Type.Optional(
      Type.Object({
        mist_password: Type.Optional(Type.String({ examples: ['MIST_PASSWORD'] })),
        root_password: Type.Optional(Type.String({ examples: ['ROOT_PASSWORD'] })),
      }),
    ),
    name: Type.String({ examples: ['Guest'] }),
    ntp_servers: Type.Optional(Type.Array(Type.String())),
    oob_ip_config: Type.Optional(
      Type.Object(
        {
          dns: Type.Optional(
            Type.Array(Type.String({ examples: ['"8.8.8.8"'] }), {
              description: 'if `type`=`static`',
              default: ['8.8.8.8', '8.8.4.4'],
            }),
          ),
          gateway: Type.Optional(
            Type.String({ description: 'if `type`=`static`', examples: ['10.2.1.254'] }),
          ),
          ip: Type.Optional(
            Type.String({ description: 'if `type`=`static`', examples: ['10.2.1.2'] }),
          ),
          netmask: Type.Optional(
            Type.String({ description: 'if `type`=`static`', examples: ['255.255.255.0'] }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('static'), Type.Literal('dhcp')], {
              examples: ['static'],
              default: 'dhcp',
            }),
          ),
        },
        { description: 'ip configuration of the Mist Edge out-of-band management interface' },
      ),
    ),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    proxy: Type.Optional(
      Type.Object({
        url: Type.Optional(
          Type.String({
            description: 'Proxy Configuration to talk to Mist',
            examples: ['http://proxy.internal:8080/'],
          }),
        ),
      }),
    ),
    services: Type.Optional(
      Type.Array(Type.Optional(Type.String({ default: 'tunterm' })), {
        description: 'list of services to run, tunterm only for now',
      }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    tunterm_dhcpd_config: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(Type.Boolean({ default: false })),
          servers: Type.Optional(
            Type.Array(Type.String(), {
              description: 'list of DHCP servers; required if `type`==`relay`',
            }),
          ),
          type: Type.Optional(Type.Literal('relay', { default: 'relay' })),
        },
        {
          additionalProperties: Type.Object({
            enabled: Type.Optional(Type.Boolean({ default: false })),
            servers: Type.Optional(
              Type.Array(Type.String(), {
                description: 'list of DHCP servers; required if `type`==`relay`',
              }),
            ),
            type: Type.Optional(Type.Literal('relay', { default: 'relay' })),
          }),
          description: 'global and per-VLAN. The property key is the VLAN ID',
        },
      ),
    ),
    tunterm_extra_routes: Type.Optional(
      Type.Record(Type.String(), Type.Object({ via: Type.Optional(Type.String()) }), {
        description: 'The property key is a CIDR',
      }),
    ),
    tunterm_igmp_snooping_config: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean({ default: false })),
        querier: Type.Optional(
          Type.Object({
            max_response_time: Type.Optional(
              Type.Integer({
                description: 'querier’s query response interval, in tenths-of-seconds',
                examples: [10],
              }),
            ),
            mtu: Type.Optional(
              Type.Integer({
                description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
                examples: [1500],
              }),
            ),
            query_interval: Type.Optional(
              Type.Integer({
                description: 'querier’s query interval, in seconds',
                examples: [125],
              }),
            ),
            robustness: Type.Optional(
              Type.Integer({ minimum: 1, maximum: 7, description: 'querier’s robustness ' }),
            ),
            version: Type.Optional(
              Type.Integer({ description: 'querier’s maximum protocol version', examples: [3] }),
            ),
          }),
        ),
        vlan_ids: Type.Optional(
          Type.Array(Type.Integer({ examples: [2] }), {
            description: 'the list of vlans on which tunterm performs IGMP snooping',
          }),
        ),
      }),
    ),
    tunterm_ip_config: Type.Optional(
      Type.Object(
        {
          gateway: Type.String({ examples: ['10.2.1.254'] }),
          ip: Type.String({ description: 'untagged VLAN', examples: ['10.2.1.1'] }),
          netmask: Type.String({ examples: ['255.255.255.0'] }),
        },
        { description: 'ip configuration of the Mist Tunnel interface' },
      ),
    ),
    tunterm_monitoring: Type.Optional(Type.Array(SiteTuntermMonitoringSchema)),
    tunterm_other_ip_configs: Type.Optional(
      Type.Record(Type.String(), Type.Object({ ip: Type.String(), netmask: Type.String() }), {
        description: 'ip configs by VLAN ID. The property key is the VLAN ID',
      }),
    ),
    tunterm_port_config: Type.Optional(
      Type.Object(
        {
          downstream_ports: Type.Optional(
            Type.Array(Type.String(), {
              description: 'list of ports to be used for downstream (to AP) purpose',
            }),
          ),
          separate_upstream_downstream: Type.Optional(
            Type.Boolean({
              description:
                'weather to separate upstream / downstream ports. default is false where all ports will be used.',
              default: false,
            }),
          ),
          upstream_port_vlan_id: Type.Optional(
            Type.Integer({
              description: 'native VLAN id for upstream ports',
              examples: [30],
              default: 1,
            }),
          ),
          upstream_ports: Type.Optional(
            Type.Array(Type.String(), {
              description: 'list of ports to be used for upstrea purpose (to LAN)',
            }),
          ),
        },
        { description: 'ethernet port configurations' },
      ),
    ),
    tunterm_registered: Type.Optional(Type.Boolean({ readOnly: true })),
    tunterm_switch_config: Type.Optional(
      Type.Object(
        { enabled: Type.Optional(Type.Boolean()) },
        {
          additionalProperties: Type.Object({
            port_vlan_id: Type.Optional(Type.Integer()),
            vlan_ids: Type.Optional(Type.Array(Type.Union([Type.Integer(), Type.String()]))),
          }),
          description: 'if custom vlan settings are desired',
        },
      ),
    ),
    versions: Type.Optional(
      Type.Object({
        mxagent: Type.Optional(Type.String()),
        tuntnerm: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'mxedge', description: 'MxEdge' },
)

export type Mxedge = Static<typeof MxedgeSchema>

export const MxedgeMgmtSchema = Type.Object(
  { mist_password: Type.Optional(Type.String()), root_password: Type.Optional(Type.String()) },
  { ref: 'mxedge_mgmt' },
)

export type MxedgeMgmt = Static<typeof MxedgeMgmtSchema>

export const MxedgeUpgradeResponseSchema = Type.Object(
  {
    channel: Type.String({ minLength: 1 }),
    counts: Type.Object({
      failed: Type.Integer(),
      queued: Type.Integer(),
      success: Type.Integer(),
      upgrading: Type.Integer(),
    }),
    id: Type.String({ minLength: 1 }),
    status: Type.String({ minLength: 1 }),
    strategy: Type.String({ minLength: 1 }),
    versions: Type.Object({}),
  },
  { ref: 'mxedge_upgrade_response', description: '' },
)

export type MxedgeUpgradeResponse = Static<typeof MxedgeUpgradeResponseSchema>

export const MxtunnelSchema = Type.Object(
  {
    anchor_mxtunnel_ids: Type.Optional(
      Type.Array(
        Type.String({ format: 'uuid', examples: ['1e970fec-0a7a-4d73-a472-3ef3b6a456aa'] }),
        { description: 'list of anchor mxtunnels used for forming edge to edge tunnels' },
      ),
    ),
    auto_preemption: Type.Optional(
      Type.Object({
        day_of_week: Type.Optional(
          Type.Union([
            Type.Literal('any'),
            Type.Literal('mon'),
            Type.Literal('tue'),
            Type.Literal('wed'),
            Type.Literal('thu'),
            Type.Literal('fri'),
            Type.Literal('sat'),
            Type.Literal('sun'),
          ]),
        ),
        enabled: Type.Optional(
          Type.Boolean({ description: 'whether auto preemption should happen' }),
        ),
        time_of_day: Type.Optional(
          Type.String({
            description:
              'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
          }),
        ),
      }),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    hello_interval: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 300,
          description:
            'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
          default: 60,
        }),
        Type.Null(),
      ]),
    ),
    hello_retries: Type.Optional(
      Type.Union([Type.Integer({ minimum: 2, maximum: 30, default: 7 }), Type.Null()]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    ipsec: Type.Optional(
      Type.Object({
        dns_servers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        dns_suffix: Type.Optional(Type.Array(Type.String())),
        enabled: Type.Optional(Type.Boolean()),
        extra_routes: Type.Optional(
          Type.Array(
            Type.Object({
              dest: Type.Optional(Type.String()),
              next_hop: Type.Optional(Type.String({ format: 'ipv4' })),
            }),
          ),
        ),
        split_tunnel: Type.Optional(Type.Boolean()),
        use_mxedge: Type.Optional(Type.Boolean()),
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    mtu: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1500,
        description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        default: 0,
      }),
    ),
    mxcluster_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'list of mxclusters to deploy this tunnel to',
      }),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    protocol: Type.Optional(
      Type.Union([Type.Literal('udp'), Type.Literal('ip')], { default: 'udp' }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    vlan_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'list of vlan_ids that will be used' }),
    ),
  },
  { ref: 'mxtunnel', description: 'MxTunnel' },
)

export type Mxtunnel = Static<typeof MxtunnelSchema>

export const NacRuleMatchingSchema = Type.Object(
  {
    auth_type: Type.Optional(
      Type.Union(
        [Type.Literal('cert'), Type.Literal('idp'), Type.Literal('mab'), Type.Literal('psk')],
        { default: 'cert' },
      ),
    ),
    nactags: Type.Optional(Type.Array(Type.String())),
    port_types: Type.Optional(
      Type.Array(Type.Union([Type.Literal('wireless'), Type.Literal('wired')])),
    ),
    site_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), { description: 'list of site ids to match' }),
    ),
    sitegroup_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'list of sitegroup ids to match',
      }),
    ),
  },
  { ref: 'nac_rule_matching' },
)

export type NacRuleMatching = Static<typeof NacRuleMatchingSchema>

export const NacRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('allow'), Type.Literal('block')]),
    apply_tags: Type.Optional(
      Type.Array(Type.String(), { description: 'all optional, this goes into Access-Accept' }),
    ),
    created_time: Type.Optional(Type.Integer({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean({ description: 'enabled or not', default: true })),
    id: Type.Optional(Type.String({ format: 'uuid', minLength: 1, readOnly: true })),
    matching: Type.Optional(NacRuleMatchingSchema),
    modified_time: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String(),
    not_matching: Type.Optional(NacRuleMatchingSchema),
    order: Type.Optional(
      Type.Number({ description: 'the order of the rule, lower value implies higher priority' }),
    ),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  },
  { ref: 'nac_rule' },
)

export type NacRule = Static<typeof NacRuleSchema>

export const NacTagSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    gbp_tag: Type.Optional(Type.Integer({ description: 'if `type`==`gbp_tag`' })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    match: Type.Optional(
      Type.Union(
        [
          Type.Literal('vendor'),
          Type.Literal('idp_role'),
          Type.Literal('cert_cn'),
          Type.Literal('cert_sub'),
          Type.Literal('cert_serial'),
          Type.Literal('cert_issuer'),
          Type.Literal('cert_san'),
          Type.Literal('realm'),
          Type.Literal('user_name'),
          Type.Literal('ssid'),
          Type.Literal('client_mac'),
        ],
        { description: 'if `type`==`match`' },
      ),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ minLength: 1 }),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    radius_group: Type.Optional(Type.String({ description: 'if `type`==`radius_group`' })),
    type: Type.Union([
      Type.Literal('match'),
      Type.Literal('radius_group'),
      Type.Literal('vlan'),
      Type.Literal('gbp_tag'),
    ]),
    values: Type.Optional(Type.Array(Type.String(), { description: 'if `type`==`match`' })),
    vlan: Type.Optional(Type.String({ description: 'if `type`==`vlan`' })),
  },
  { ref: 'nac_tag' },
)

export type NacTag = Static<typeof NacTagSchema>

export const RemoteSyslogSchema = Type.Object(
  {
    archive: Type.Optional(
      Type.Object({
        files: Type.Optional(Type.Integer({ examples: [111] })),
        size: Type.Optional(Type.String({ examples: ['5m'] })),
      }),
    ),
    console: Type.Optional(
      Type.Object({
        contents: Type.Optional(
          Type.Array(
            Type.Object({
              facility: Type.Optional(
                Type.Union([
                  Type.Literal('any'),
                  Type.Literal('authorization'),
                  Type.Literal('conflict-log'),
                  Type.Literal('change-log'),
                  Type.Literal('daemon'),
                  Type.Literal('dfc'),
                  Type.Literal('kernel'),
                  Type.Literal('interactive-commands'),
                  Type.Literal('ftp'),
                  Type.Literal('firewall'),
                  Type.Literal('external'),
                  Type.Literal('pfe'),
                  Type.Literal('ntp'),
                  Type.Literal('security'),
                  Type.Literal('user'),
                ]),
              ),
              severity: Type.Optional(
                Type.Union([
                  Type.Literal('any'),
                  Type.Literal('alert'),
                  Type.Literal('emergency'),
                  Type.Literal('critical'),
                  Type.Literal('warning'),
                  Type.Literal('info'),
                  Type.Literal('notice'),
                  Type.Literal('error'),
                ]),
              ),
            }),
          ),
        ),
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ default: false })),
    files: Type.Optional(
      Type.Array(
        Type.Object({
          archive: Type.Optional(
            Type.Object({
              files: Type.Optional(Type.Integer({ examples: [10] })),
              size: Type.Optional(Type.String({ examples: ['5m'] })),
            }),
          ),
          contents: Type.Optional(
            Type.Array(
              Type.Object({
                facility: Type.Optional(
                  Type.Union([
                    Type.Literal('any'),
                    Type.Literal('authorization'),
                    Type.Literal('conflict-log'),
                    Type.Literal('change-log'),
                    Type.Literal('daemon'),
                    Type.Literal('dfc'),
                    Type.Literal('kernel'),
                    Type.Literal('interactive-commands'),
                    Type.Literal('ftp'),
                    Type.Literal('firewall'),
                    Type.Literal('external'),
                    Type.Literal('pfe'),
                    Type.Literal('ntp'),
                    Type.Literal('security'),
                    Type.Literal('user'),
                  ]),
                ),
                severity: Type.Optional(
                  Type.Union([
                    Type.Literal('any'),
                    Type.Literal('alert'),
                    Type.Literal('emergency'),
                    Type.Literal('critical'),
                    Type.Literal('warning'),
                    Type.Literal('info'),
                    Type.Literal('notice'),
                    Type.Literal('error'),
                  ]),
                ),
              }),
            ),
          ),
          explicit_priority: Type.Optional(Type.Boolean()),
          file: Type.Optional(Type.String({ examples: ['file-name'] })),
          match: Type.Optional(Type.String({ examples: ['!alarm|ntp|errors.crc_error[chan]'] })),
          structured_data: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'if source_address is configured, will use the vlan firstly otherwise use source_ip',
      }),
    ),
    send_to_all_servers: Type.Optional(Type.Boolean({ default: true })),
    servers: Type.Optional(
      Type.Array(
        Type.Object({
          contents: Type.Optional(
            Type.Array(
              Type.Object({
                facility: Type.Optional(
                  Type.Union([
                    Type.Literal('any'),
                    Type.Literal('authorization'),
                    Type.Literal('conflict-log'),
                    Type.Literal('change-log'),
                    Type.Literal('daemon'),
                    Type.Literal('dfc'),
                    Type.Literal('kernel'),
                    Type.Literal('interactive-commands'),
                    Type.Literal('ftp'),
                    Type.Literal('firewall'),
                    Type.Literal('external'),
                    Type.Literal('pfe'),
                    Type.Literal('ntp'),
                    Type.Literal('security'),
                    Type.Literal('user'),
                  ]),
                ),
                severity: Type.Optional(
                  Type.Union([
                    Type.Literal('any'),
                    Type.Literal('alert'),
                    Type.Literal('emergency'),
                    Type.Literal('critical'),
                    Type.Literal('warning'),
                    Type.Literal('info'),
                    Type.Literal('notice'),
                    Type.Literal('error'),
                  ]),
                ),
              }),
            ),
          ),
          explicit_priority: Type.Optional(Type.Boolean()),
          facility: Type.Optional(
            Type.Union([
              Type.Literal('any'),
              Type.Literal('authorization'),
              Type.Literal('conflict-log'),
              Type.Literal('change-log'),
              Type.Literal('daemon'),
              Type.Literal('dfc'),
              Type.Literal('kernel'),
              Type.Literal('interactive-commands'),
              Type.Literal('ftp'),
              Type.Literal('firewall'),
              Type.Literal('external'),
              Type.Literal('pfe'),
              Type.Literal('ntp'),
              Type.Literal('security'),
              Type.Literal('user'),
            ]),
          ),
          host: Type.Optional(Type.String({ examples: ['syslogd.internal'] })),
          match: Type.Optional(Type.String({ examples: ['!alarm|ntp|errors.crc_error[chan]'] })),
          port: Type.Optional(Type.Integer({ default: 514 })),
          protocol: Type.Optional(
            Type.Union([Type.Literal('udp'), Type.Literal('tcp')], { default: 'udp' }),
          ),
          routing_instance: Type.Optional(Type.String({ examples: ['routing-instance-name'] })),
          severity: Type.Optional(
            Type.Union([
              Type.Literal('any'),
              Type.Literal('alert'),
              Type.Literal('emergency'),
              Type.Literal('critical'),
              Type.Literal('warning'),
              Type.Literal('info'),
              Type.Literal('notice'),
              Type.Literal('error'),
            ]),
          ),
          source_address: Type.Optional(
            Type.String({
              description:
                'if source_address is configured, will use the vlan firstly otherwise use source_ip',
            }),
          ),
          structured_data: Type.Optional(Type.Boolean()),
          tag: Type.Optional(Type.String()),
        }),
      ),
    ),
    time_format: Type.Optional(
      Type.Union([
        Type.Literal('millisecond'),
        Type.Literal('year'),
        Type.Literal('year millisecond'),
      ]),
    ),
    users: Type.Optional(
      Type.Array(
        Type.Object({
          contents: Type.Optional(
            Type.Array(
              Type.Object({
                facility: Type.Optional(
                  Type.Union([
                    Type.Literal('any'),
                    Type.Literal('authorization'),
                    Type.Literal('conflict-log'),
                    Type.Literal('change-log'),
                    Type.Literal('daemon'),
                    Type.Literal('dfc'),
                    Type.Literal('kernel'),
                    Type.Literal('interactive-commands'),
                    Type.Literal('ftp'),
                    Type.Literal('firewall'),
                    Type.Literal('external'),
                    Type.Literal('pfe'),
                    Type.Literal('ntp'),
                    Type.Literal('security'),
                    Type.Literal('user'),
                  ]),
                ),
                severity: Type.Optional(
                  Type.Union([
                    Type.Literal('any'),
                    Type.Literal('alert'),
                    Type.Literal('emergency'),
                    Type.Literal('critical'),
                    Type.Literal('warning'),
                    Type.Literal('info'),
                    Type.Literal('notice'),
                    Type.Literal('error'),
                  ]),
                ),
              }),
            ),
          ),
          match: Type.Optional(Type.String({ examples: ['"!alarm|ntp|errors.crc_error[chan]"'] })),
          user: Type.Optional(Type.String({ examples: ['*'] })),
        }),
      ),
    ),
  },
  { ref: 'remote_syslog' },
)

export type RemoteSyslog = Static<typeof RemoteSyslogSchema>

export const TemplateSwitchMatchingSchema = Type.Object(
  {
    enable: Type.Optional(Type.Boolean()),
    rules: Type.Optional(
      Type.Array(
        Type.Object(
          {
            additional_config_cmds: Type.Optional(Type.Array(Type.String())),
            match_role: Type.Optional(Type.String({ description: 'role to match' })),
            name: Type.Optional(Type.String()),
            port_config: Type.Optional(Type.Record(Type.String(), JunosPortConfigSchema)),
            switch_mgmt: Type.Optional(
              Type.Object({
                ap_affinity_threshold: Type.Optional(Type.String({ examples: ['10'] })),
                config_revert_timer: Type.Optional(Type.Integer({ default: 10 })),
                dhcp_option_fqdn: Type.Optional(
                  Type.Boolean({
                    description: 'Enable to provide the FQDN with DHCP option 81',
                    default: false,
                  }),
                ),
                mxedge_proxy_host: Type.Optional(Type.String()),
                mxedge_proxy_port: Type.Optional(Type.Integer({ default: 2222 })),
                use_mxedge_proxy: Type.Optional(Type.Boolean({ default: false })),
              }),
            ),
          },
          {
            additionalProperties: Type.String({
              description:
                'property key define the type of matching, value is the string to match. e.g: `match_name[0:3]`, `match_name[2:6]`, `match_model`,  `match_model[0-6]`',
            }),
          },
        ),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { ref: 'template_switch.matching', description: 'Switch template' },
)

export type TemplateSwitchMatching = Static<typeof TemplateSwitchMatchingSchema>

export const NetworktemplateSchema = Type.Object(
  {
    additional_config_cmds: Type.Optional(Type.Array(Type.String())),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    dhcp_snooping: Type.Optional(JunosDhcpSnoopingSchema),
    dns_servers: Type.Optional(Type.Array(Type.String())),
    dns_suffix: Type.Optional(Type.Array(Type.String())),
    extra_routes: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          { via: Type.Optional(Type.String({ description: 'Next-hop address' })) },
          { description: 'Property key is the destination CIDR or network name' },
        ),
      ),
    ),
    group_tags: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mist_nac: Type.Optional(
      Type.Object(
        { enabled: Type.Optional(Type.Boolean()), network: Type.Optional(Type.String()) },
        { description: 'enable mist_nac to use radsec' },
      ),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String()),
    networks: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          subnet: Type.Optional(Type.String({ examples: ['192.168.1.0/24'] })),
          vlan_id: Type.Optional(Type.Integer({ examples: [10] })),
        }),
        { description: 'The property key is network name' },
      ),
    ),
    ntp_servers: Type.Optional(Type.Array(Type.String())),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    port_usages: Type.Optional(
      Type.Object(
        { dynamic: Type.Optional(JunosPortUsagesDynamicSchema) },
        {
          additionalProperties: JunosPortUsagesSchema,
          description: 'The property key is the port profile name',
        },
      ),
    ),
    radius_config: Type.Optional(JunosRadiusConfigSchema),
    remote_syslog: Type.Optional(RemoteSyslogSchema),
    snmp_config: Type.Optional(JunosSnmpConfigSchema),
    switch_matching: Type.Optional(TemplateSwitchMatchingSchema),
    switch_mgmt: Type.Optional(
      Type.Object({
        config_revert: Type.Optional(Type.Integer({ default: 10 })),
        protect_re: Type.Optional(
          Type.Object({ enabled: Type.Optional(Type.Boolean({ default: false })) }),
        ),
        root_password: Type.Optional(Type.String()),
        tacacs: Type.Optional(
          Type.Object({
            acct_servers: Type.Optional(
              Type.Array(
                Type.Object({
                  host: Type.Optional(Type.String()),
                  port: Type.Optional(Type.String()),
                  secret: Type.Optional(Type.String()),
                  timeout: Type.Optional(Type.Integer({ default: 10 })),
                }),
              ),
            ),
            enabled: Type.Optional(Type.Boolean()),
            network: Type.Optional(Type.String()),
            tacplus_servers: Type.Optional(
              Type.Array(
                Type.Object({
                  host: Type.Optional(Type.String()),
                  port: Type.Optional(Type.String()),
                  secret: Type.Optional(Type.String()),
                  timeout: Type.Optional(Type.Integer({ default: 10 })),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    vrf_config: Type.Optional(
      Type.Object({ enabled: Type.Optional(Type.Boolean({ default: false })) }),
    ),
    vrf_instances: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          extra_routes: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({ via: Type.Optional(Type.String({ description: 'Next-hop address' })) }),
              { description: 'Property key is the destination CIDR (e.g. "10.0.0.0/8")' },
            ),
          ),
          networks: Type.Optional(Type.Array(Type.String())),
        }),
        { description: 'Property key is the VRF name' },
      ),
    ),
  },
  { ref: 'networktemplate', description: 'Network Template' },
)

export type Networktemplate = Static<typeof NetworktemplateSchema>

export const NoteSchema = Type.Object(
  { note: Type.Optional(Type.String({ description: 'Some text note describing the intent' })) },
  { ref: 'note' },
)

export type Note = Static<typeof NoteSchema>

export const OauthAppStatusSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(
        Type.Object({
          account_id: Type.Optional(
            Type.String({ description: 'Linked apps(zoom/teams) account id' }),
          ),
          error: Type.Optional(
            Type.String({
              description:
                'This error is provided only when the apps(zoom) account refresh token fails in the backend',
            }),
          ),
          last_status: Type.Optional(
            Type.Union([Type.Integer(), Type.String()], {
              description:
                'Is the last data pull for apps(zoom/teams) account is successful or not',
            }),
          ),
          last_sync: Type.Optional(Type.Union([Type.Integer(), Type.String()])),
          linked_by: Type.Optional(
            Type.String({
              description: 'First name of the user who linked the apps(zoom/teams) account',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Name of the company whose (zoom/teams) account mist has subscribed to',
            }),
          ),
        }),
        { description: 'List of linked apps(zoom/teams) account details' },
      ),
    ),
    authorization_url: Type.Optional(
      Type.String({ description: 'Only if `forward_url` is set in the request' }),
    ),
    linked: Type.Optional(
      Type.Boolean({
        description:
          'OAuth application linked status, is mist portal authorized with the OAuth appliation',
      }),
    ),
  },
  { ref: 'oauth_app_status' },
)

export type OauthAppStatus = Static<typeof OauthAppStatusSchema>

export const OrgSchema = Type.Object(
  {
    alarmtemplate_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    allow_mist: Type.Optional(Type.Boolean({ default: true })),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    msp_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid', readOnly: true }), Type.Null()]),
    ),
    name: Type.String(),
    orggroup_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { default: [] })),
    session_expiry: Type.Optional(Type.Number({ default: 1440 })),
  },
  {
    ref: 'org',
    description:
      'An organization usualy represents a customer - which has inventories, licenses. An Organization can contain multiple sites. A site usually represents a deployment at the same location (a campus, an office).',
  },
)

export type Org = Static<typeof OrgSchema>

export const OrgAutoRulesSchema = Type.Object(
  {
    expression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '"[0:3]"            // "abcdef" -> "abc"\n"split(.)[1]"      // "a.b.c" -> "b"\n"split(-)[1][0:3]" // "a1234-b5678-c90" -> "b56"  ',
          examples: ['split(.)[1]'],
        }),
        Type.Null(),
      ]),
    ),
    model: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.Union([Type.String({ examples: ['XX-'] }), Type.Null()])),
    src: Type.Union([
      Type.Literal('name'),
      Type.Literal('subnet'),
      Type.Literal('lldp_system_name'),
      Type.Literal('dns_suffix'),
      Type.Literal('model'),
      Type.Literal('lldp_port_desc'),
    ]),
    subnet: Type.Optional(Type.String()),
    suffix: Type.Optional(Type.Union([Type.String({ examples: ['-YY'] }), Type.Null()])),
    value: Type.Optional(Type.String()),
  },
  { ref: 'org_auto_rules', description: 'auto_rules in org settings' },
)

export type OrgAutoRules = Static<typeof OrgAutoRulesSchema>

export const OrgDeviceUpgradeResponseSchema = Type.Object(
  {
    enable_p2p: Type.Optional(
      Type.Boolean({ description: 'whether to allow local AP-to-AP FW upgrade' }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description: 'whether to force upgrade when requested version is same as running version',
      }),
    ),
    id: Type.String({
      format: 'uuid',
      minLength: 1,
      description: 'unique id for the upgrade',
      readOnly: true,
    }),
    start_time: Type.Optional(Type.Number({ description: 'upgrade start time in epoch' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('created'),
          Type.Literal('in_progress'),
          Type.Literal('completed'),
          Type.Literal('canceled'),
        ],
        { description: 'status upgrade is in' },
      ),
    ),
    strategy: Type.Optional(
      Type.Literal('big_bang', { description: 'upgrade strategy', default: 'big_bang' }),
    ),
    target_version: Type.Optional(
      Type.String({ minLength: 1, description: 'version to upgrade to' }),
    ),
    upgrades: Type.Optional(
      Type.Array(
        Type.Object({
          site_id: Type.Optional(Type.String({ format: 'uuid' })),
          upgrade: Type.Optional(
            Type.Object({
              id: Type.Optional(Type.String({ format: 'uuid' })),
              start_time: Type.Optional(
                Type.Integer({ description: 'upgrade start time in epoch' }),
              ),
              status: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('created'),
                    Type.Literal('in_progress'),
                    Type.Literal('completed'),
                    Type.Literal('cancelled'),
                  ],
                  { description: 'status upgrade is in' },
                ),
              ),
              targets: Type.Optional(
                Type.Object({
                  downloaded: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid' }), {
                      description: 'devices which have the firmware downloaded',
                    }),
                  ),
                  failed: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid' }), {
                      description: 'devices which have the failed to upgrade',
                    }),
                  ),
                  reboot_in_progress: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid' }), {
                      description: 'devices which are rebooting',
                    }),
                  ),
                  rebooted: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid' }), {
                      description: 'devices which have rebooted successfully',
                    }),
                  ),
                  scheduled: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid' }), {
                      description: 'devices which cloud has scheduled an upgrade',
                    }),
                  ),
                  skipped: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid' }), {
                      description:
                        'devices which have skipped upgrade since requested version was same as running version. Use `force` to always upgrade',
                    }),
                  ),
                  upgraded: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid' }), {
                      description: 'devices which have upgraded successfully',
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'org_device_upgrade_response' },
)

export type OrgDeviceUpgradeResponse = Static<typeof OrgDeviceUpgradeResponseSchema>

export const OrgInfoSchema = Type.Object(
  {
    alarmtemplate_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    allow_mist: Type.Optional(Type.Boolean({ default: true })),
    created_time: Type.Optional(Type.Number({ examples: [1652905706], readOnly: true })),
    id: Type.String({
      format: 'uuid',
      examples: ['2818e386-8dec-2562-9ede-5b8a0fbbdc71'],
      readOnly: true,
    }),
    modified_time: Type.Optional(Type.Number({ examples: [1652905706], readOnly: true })),
    msp_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['b9d42c2e-88ee-41f8-b798-f009ce7fe909'] }),
    ),
    msp_logo_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'logo uploaded by the MSP with advanced tier, only present if provided',
        examples: ['https://.../logo/b9d42c2e-88ee-41f8-b798-f009ce7fe909.jpeg'],
        readOnly: true,
      }),
    ),
    msp_name: Type.Optional(
      Type.String({
        description: 'name of the msp the org belongs to',
        examples: ['MSP'],
        readOnly: true,
      }),
    ),
    name: Type.String({ examples: ['Org'] }),
    orggroup_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    session_expiry: Type.Optional(Type.Number({ examples: [1440], default: 1440 })),
  },
  { ref: 'org_info', description: '' },
)

export type OrgInfo = Static<typeof OrgInfoSchema>

export const TacacsSchema = Type.Object(
  {
    acct_servers: Type.Optional(
      Type.Array(
        Type.Object({
          host: Type.Optional(Type.String()),
          port: Type.Optional(Type.Integer()),
          secret: Type.Optional(Type.String()),
          timeout: Type.Optional(Type.Integer({ minimum: 1, maximum: 90, default: 10 })),
        }),
      ),
    ),
    enabled: Type.Optional(Type.Boolean()),
    network: Type.Optional(Type.String({ description: 'which network the TACACS server resides' })),
    tacplus_servers: Type.Optional(
      Type.Array(
        Type.Object({
          host: Type.Optional(Type.String()),
          port: Type.Optional(Type.Integer()),
          secret: Type.Optional(Type.String()),
          timeout: Type.Optional(Type.Integer({ minimum: 1, maximum: 90, default: 10 })),
        }),
      ),
    ),
  },
  { ref: 'tacacs' },
)

export type Tacacs = Static<typeof TacacsSchema>

export const SimpleAlertSchema = Type.Object(
  {
    arp_failure: Type.Optional(
      Type.Object({
        client_count: Type.Optional(Type.Integer({ default: 10 })),
        duration: Type.Optional(
          Type.Integer({
            minimum: 5,
            maximum: 60,
            description: 'failing within minutes',
            default: 20,
          }),
        ),
        incident_count: Type.Optional(Type.Integer({ default: 10 })),
      }),
    ),
    dhcp_failure: Type.Optional(
      Type.Object({
        client_count: Type.Optional(Type.Integer({ default: 10 })),
        duration: Type.Optional(
          Type.Integer({
            minimum: 5,
            maximum: 60,
            description: 'failing within minutes',
            default: 10,
          }),
        ),
        incident_count: Type.Optional(Type.Integer({ default: 20 })),
      }),
    ),
    dns_failure: Type.Optional(
      Type.Object({
        client_count: Type.Optional(Type.Integer({ default: 20 })),
        duration: Type.Optional(
          Type.Integer({
            minimum: 5,
            maximum: 60,
            description: 'failing within minutes',
            default: 10,
          }),
        ),
        incident_count: Type.Optional(Type.Integer({ default: 30 })),
      }),
    ),
  },
  {
    ref: 'simple_alert',
    description:
      'Set of heuristic rules will be enabled when marvis subscription is not available.\nIt triggers when, in a Z minute window, there are more than Y distinct client encountring over X failures',
  },
)

export type SimpleAlert = Static<typeof SimpleAlertSchema>

export const OrgSettingSchema = Type.Object(
  {
    auto_device_naming: Type.Optional(
      Type.Object({
        enable: Type.Optional(Type.Boolean()),
        rules: Type.Optional(Type.Union([Type.Array(OrgAutoRulesSchema), Type.Null()])),
      }),
    ),
    auto_deviceprofile_assignment: Type.Optional(
      Type.Object({
        enable: Type.Optional(Type.Boolean()),
        rules: Type.Optional(Type.Union([Type.Array(OrgAutoRulesSchema), Type.Null()])),
      }),
    ),
    auto_site_assignment: Type.Optional(
      Type.Object({
        enable: Type.Optional(Type.Boolean()),
        rules: Type.Optional(Type.Union([Type.Array(OrgAutoRulesSchema), Type.Null()])),
      }),
    ),
    blacklist_url: Type.Optional(
      Type.String({ examples: ['https://papi.s3.amazonaws.com/blacklist/xxx...'], readOnly: true }),
    ),
    cacerts: Type.Optional(
      Type.Array(
        Type.String({
          examples: [
            '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
          ],
        }),
        { description: 'list of PEM-encoded ca certs' },
      ),
    ),
    celona: Type.Optional(
      Type.Object({
        api_key: Type.Optional(
          Type.String({ examples: ['$2a$04$OkaLCoJn6rDjR8ha.oduQVDST3.kJNIrte'] }),
        ),
        api_prefix: Type.Optional(Type.String({ examples: ['cc3273fcb016470e'] })),
      }),
    ),
    cloudshark: Type.Optional(
      Type.Object({
        apitoken: Type.Optional(Type.String({ examples: ['accbd6f10c6d05c3'] })),
        url: Type.Optional(
          Type.String({
            description: 'if using CS Enteprise',
            examples: ['https://cloudshark.hosted.domain'],
          }),
        ),
      }),
    ),
    cradlepoint: Type.Optional(
      Type.Object({
        cp_api_id: Type.Optional(
          Type.String({ examples: ['84446d61-2206-4ea5-855a-0043f980be54'] }),
        ),
        cp_api_key: Type.Optional(Type.String({ examples: ['79c329da9893e34099c7d8ad5cb9c941'] })),
        ecm_api_id: Type.Optional(
          Type.String({ examples: ['73446d61-2206-4ea5-855a-0043f980be62'] }),
        ),
        ecm_api_key: Type.Optional(Type.String({ examples: ['68b329da9893e34099c7d8ad5cb9c940'] })),
      }),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    device_cert: Type.Optional(
      Type.Object(
        {
          cert: Type.Optional(
            Type.String({
              examples: [
                '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
              ],
            }),
          ),
          key: Type.Optional(Type.String({ examples: ['-----BEGIN PRI...'] })),
        },
        { description: 'common device cert, optional' },
      ),
    ),
    device_updown_threshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 30,
        description:
          'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
        default: 0,
      }),
    ),
    disable_pcap: Type.Optional(
      Type.Boolean({
        description:
          'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
        default: false,
      }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    gateway_mgmt: Type.Optional(
      Type.Object({
        app_probing: Type.Optional(
          Type.Object({
            apps: Type.Optional(
              Type.Array(Type.String(), {
                description: 'app-keys from /api/v1/const/applications',
              }),
            ),
          }),
        ),
        app_usage: Type.Optional(Type.Boolean()),
        tacacs: Type.Optional(TacacsSchema),
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    installer: Type.Optional(
      Type.Object({
        allow_all_devices: Type.Optional(Type.Boolean()),
        allow_all_sites: Type.Optional(Type.Boolean()),
        extra_site_ids: Type.Optional(
          Type.Array(
            Type.String({ format: 'uuid', examples: ['4ac1dcf4-9d8b-7211-65c4-057819f0862b'] }),
          ),
        ),
        grace_period: Type.Optional(Type.Number()),
      }),
    ),
    juniper: Type.Optional(
      Type.Object({
        accounts: Type.Optional(
          Type.Array(
            Type.Object({
              linked_by: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
            }),
          ),
        ),
        customer_name: Type.Optional(Type.String()),
        linked: Type.Optional(Type.Boolean()),
      }),
    ),
    mgmt: Type.Optional(
      Type.Object(
        {
          mxtunnel_ids: Type.Optional(
            Type.Array(
              Type.String({ format: 'uuid', examples: ['08cd7499-5841-51c8-e663-fb16b6f3b45e'] }),
              { description: 'list of Mist Tunnels' },
            ),
          ),
          use_mxtunnel: Type.Optional(
            Type.Boolean({
              description:
                'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
              default: false,
            }),
          ),
          use_wxtunnel: Type.Optional(
            Type.Boolean({
              description: 'whether to use wxtunnel for mgmt connectivity',
              default: false,
            }),
          ),
        },
        { description: 'management-related properties' },
      ),
    ),
    mist_nac: Type.Optional(
      Type.Object({
        cacerts: Type.Optional(
          Type.String({
            description: 'the CA certs we use to verify client certs',
            examples: [
              '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            ],
          }),
        ),
        default_idp_id: Type.Optional(
          Type.String({
            description:
              'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
          }),
        ),
        idps: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({ examples: ['4c441a74-d0de-32c4-78a7-a05e00d080ae'], readOnly: true }),
              ),
              realm: Type.Optional(
                Type.Array(Type.String({ examples: ['abc'] }), {
                  description:
                    'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
                }),
              ),
            }),
          ),
        ),
        server_cert: Type.Optional(
          Type.Object(
            {
              cert: Type.Optional(
                Type.String({
                  examples: [
                    '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                  ],
                }),
              ),
              key: Type.Optional(Type.String({ examples: ['-----BEGIN PRI...'] })),
            },
            { description: 'radius server cert to be presented in EAP TLS' },
          ),
        ),
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    msp_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mxedge_mgmt: Type.Optional(MxedgeMgmtSchema),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    password_policy: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'whether the policy is enabled', default: false }),
          ),
          freshness: Type.Optional(
            Type.Integer({
              description: 'days, required if password policy is enabled',
              examples: [60],
            }),
          ),
          min_length: Type.Optional(
            Type.Integer({ description: 'required password length', default: 8 }),
          ),
          requires_special_char: Type.Optional(
            Type.Boolean({ description: 'whether to require special character', default: false }),
          ),
          requires_two_factor_auth: Type.Optional(
            Type.Boolean({ description: 'whether to require two-factor auth', default: false }),
          ),
        },
        { description: 'password policy' },
      ),
    ),
    pcap: Type.Optional(
      Type.Object({
        bucket: Type.Optional(Type.String({ examples: ['myorg-pcap'] })),
        max_pkt_len: Type.Optional(
          Type.Integer({
            maximum: 128,
            description: 'max_len of non-management packets to capture',
            examples: [128],
            default: 128,
          }),
        ),
      }),
    ),
    pcap_bucket_verified: Type.Optional(Type.Boolean()),
    remote_syslog: Type.Optional(RemoteSyslogSchema),
    security: Type.Optional(
      Type.Object({
        disable_local_ssh: Type.Optional(
          Type.Boolean({
            description:
              'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
          }),
        ),
        fips_zeroize_password: Type.Optional(
          Type.String({
            description: 'password required to zeroize devices (FIPS) on site level',
            examples: ['NUKETHESITE'],
          }),
        ),
        limit_ssh_access: Type.Optional(
          Type.Boolean({
            description: 'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
            default: false,
          }),
        ),
      }),
    ),
    simple_alert: Type.Optional(SimpleAlertSchema),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    switch_mgmt: Type.Optional(
      Type.Object({
        ap_affinity_threshold: Type.Optional(
          Type.Integer({
            description:
              'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
            examples: [10],
            default: 12,
          }),
        ),
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'list of tags' })),
    ui_idle_timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 480,
        description:
          'automatically logout the user when UI session is inactive. `0` means disabled',
        examples: [10],
        default: 0,
      }),
    ),
    vpn_options: Type.Optional(
      Type.Object({ as_base: Type.Optional(Type.Integer({ minimum: 1, maximum: 4294967295 })) }),
    ),
  },
  { ref: 'org_setting', description: 'Org Settings' },
)

export type OrgSetting = Static<typeof OrgSettingSchema>

export const OrggroupSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    msp_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String(),
    org_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'orggroup', description: 'Organizations Group' },
)

export type Orggroup = Static<typeof OrggroupSchema>

export const PortalTemplateSchema = Type.Object(
  {
    accessCodeAlternateEmail: Type.Optional(
      Type.String({ description: '“Please provide valid alternate email”' }),
    ),
    alignment: Type.Optional(
      Type.String({ description: 'defines alignment on portal. “left” is default.' }),
    ),
    authButtonAmazon: Type.Optional(Type.String({ description: 'label for Amazon auth button' })),
    authButtonAzure: Type.Optional(Type.String({ description: 'label for Azure auth button' })),
    authButtonEmail: Type.Optional(Type.String({ description: 'label for Email auth button' })),
    authButtonFacebook: Type.Optional(
      Type.String({ description: 'label for Facebook auth button' }),
    ),
    authButtonGoogle: Type.Optional(Type.String({ description: 'label for Google auth button' })),
    authButtonMicrosoft: Type.Optional(
      Type.String({ description: 'label for Microsoft auth button' }),
    ),
    authButtonPassphrase: Type.Optional(
      Type.String({ description: 'label for passphrase auth button' }),
    ),
    authButtonSms: Type.Optional(Type.String({ description: 'label for SMS auth button' })),
    authButtonSponsor: Type.Optional(Type.String({ description: 'label for Sponsor auth button' })),
    authLabel: Type.Optional(Type.String({ description: '“Connect to WiFi with”' })),
    backLink: Type.Optional(Type.String({ description: 'label of the link to go back to /logon' })),
    color: Type.Optional(Type.String({ description: '“#1074bc”' })),
    colorDark: Type.Optional(Type.String({ description: '“#0b5183”' })),
    colorLight: Type.Optional(Type.String({ description: '“#3589c6”' })),
    company: Type.Optional(
      Type.Boolean({ description: 'whether company field is required', default: false }),
    ),
    companyError: Type.Optional(
      Type.String({ description: 'error message when company not provided' }),
    ),
    companyLabel: Type.Optional(Type.String({ description: 'label of company field' })),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    email: Type.Optional(
      Type.Boolean({ description: 'whether email field is required', default: false }),
    ),
    emailAccessDomainError: Type.Optional(
      Type.String({
        description:
          'error message when a user has valid social login but doesn’t match specified email domains.',
      }),
    ),
    emailCancel: Type.Optional(Type.String({ description: '“Cancel”' })),
    emailCodeError: Type.Optional(
      Type.String({ description: '“Please provide valid alternate email”' }),
    ),
    emailError: Type.Optional(
      Type.String({ description: 'error message when email not provided' }),
    ),
    emailFieldLabel: Type.Optional(Type.String({ description: '“Enter your email address”' })),
    emailLabel: Type.Optional(Type.String({ description: 'label of email field' })),
    emailMessage: Type.Optional(
      Type.String({
        description:
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      }),
    ),
    emailSubmit: Type.Optional(Type.String({ description: '“Send Access Code”' })),
    emailTitle: Type.Optional(Type.String({ description: '“Sign in with Email”' })),
    field1: Type.Optional(Type.Boolean({ description: 'whether to ask field1' })),
    field1Error: Type.Optional(
      Type.String({ description: 'error message when field1 not provided' }),
    ),
    field1Label: Type.Optional(Type.String({ description: 'label of field1' })),
    field1Required: Type.Optional(
      Type.Boolean({ description: 'whether field1 is required field' }),
    ),
    field2: Type.Optional(Type.Boolean({ description: 'whether to ask field2' })),
    field2Error: Type.Optional(
      Type.String({ description: 'error message when field2 not provided' }),
    ),
    field2Label: Type.Optional(Type.String({ description: 'label of field2' })),
    field2Required: Type.Optional(
      Type.Boolean({ description: 'whether field2 is required field' }),
    ),
    field3: Type.Optional(Type.Boolean({ description: 'whether to ask field3' })),
    field3Error: Type.Optional(
      Type.String({ description: 'error message when field3 not provided' }),
    ),
    field3Label: Type.Optional(Type.String({ description: 'label of field3' })),
    field3Required: Type.Optional(
      Type.Boolean({ description: 'whether field3 is required field' }),
    ),
    field4: Type.Optional(Type.Boolean({ description: 'whether to ask field4' })),
    field4Error: Type.Optional(
      Type.String({ description: 'error message when field4 not provided' }),
    ),
    field4Label: Type.Optional(Type.String({ description: 'label of field4' })),
    field4Required: Type.Optional(
      Type.Boolean({ description: 'whether field4 is required field' }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    message: Type.Optional(Type.String({ description: '“Please enjoy the complimentary Wifi”' })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(
      Type.Boolean({ description: 'whether name field is required', default: false }),
    ),
    nameError: Type.Optional(Type.String({ description: 'error message when name not provided' })),
    nameLabel: Type.Optional(Type.String({ description: 'label of name field' })),
    optout: Type.Optional(
      Type.Boolean({ description: 'whether to display “Do Not Store My Personal Information”' }),
    ),
    optoutLabel: Type.Optional(
      Type.String({ description: 'label for “Do Not Store My Personal Information”' }),
    ),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    pageTitle: Type.String({ description: '“Welcome”' }),
    passphraseCancel: Type.Optional(Type.String({ description: '“Cancel”' })),
    passphraseError: Type.Optional(
      Type.String({ description: 'error message when invalid passphrase is provided' }),
    ),
    passphraseLabel: Type.Optional(Type.String({ description: 'Passphrase' })),
    passphraseMessage: Type.Optional(Type.String({ description: '“Login using passphrase”' })),
    passphraseSubmit: Type.Optional(Type.String({ description: '“Sign in”' })),
    passphraseTitle: Type.Optional(
      Type.String({ description: 'Title for passphrase details page' }),
    ),
    poweredBy: Type.Optional(
      Type.Boolean({ description: 'whether to show “Powered by Mist”', default: true }),
    ),
    requiredFieldLabel: Type.Optional(
      Type.String({ description: 'label to denote required field' }),
    ),
    signInLabel: Type.Optional(Type.String({ description: 'label of the button to /signin' })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    smsCarrierDefault: Type.Optional(Type.String({ description: '“Please Select”' })),
    smsCarrierError: Type.Optional(
      Type.String({ description: '“Please select a mobile carrier”' }),
    ),
    smsCarrierFieldLabel: Type.Optional(
      Type.String({ description: 'label for mobile carrier drop-down list' }),
    ),
    smsCodeCancel: Type.Optional(
      Type.String({ description: 'Label for cancel confirmation code submission' }),
    ),
    smsCodeError: Type.Optional(
      Type.String({ description: 'error message when confirmation code is invalid' }),
    ),
    smsCodeFieldLabel: Type.Optional(Type.String({ description: '“Confirmation Code”' })),
    smsCodeMessage: Type.Optional(Type.String({ description: '“Enter the confirmation code”' })),
    smsCodeSubmit: Type.Optional(
      Type.String({ description: 'Label for confirmation code submit button' }),
    ),
    smsCodeTitle: Type.Optional(Type.String({ description: '“Access Code”' })),
    smsCountryFieldLabel: Type.Optional(Type.String({ description: '“Country Code”' })),
    smsCountryFormat: Type.Optional(Type.String({ description: '“+1”' })),
    smsHaveAccessCode: Type.Optional(
      Type.String({ description: 'Label for checkbox to specify that the user has access code' }),
    ),
    smsMessageFormat: Type.Optional(
      Type.String({
        description:
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      }),
    ),
    smsNumberCancel: Type.Optional(
      Type.String({ description: 'label for canceling mobile details for SMS auth' }),
    ),
    smsNumberError: Type.Optional(Type.String({ description: '“Invalid Mobile Number”' })),
    smsNumberFieldLabel: Type.Optional(
      Type.String({ description: 'label for field to provide mobile number' }),
    ),
    smsNumberFormat: Type.Optional(Type.String({ description: '“2125551212 (digits only)”' })),
    smsNumberMessage: Type.Optional(
      Type.String({
        description:
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      }),
    ),
    smsNumberSubmit: Type.Optional(
      Type.String({ description: 'label for submit button for code generation' }),
    ),
    smsNumberTitle: Type.Optional(Type.String({ description: 'Title for phone number details' })),
    smsUsernameFormat: Type.Optional(Type.String({ description: '“username”' })),
    smsValidityDuration: Type.Optional(
      Type.Number({
        description: 'how long confirmation code should be considered valid (in minutes)',
      }),
    ),
    sponsorBackLink: Type.Optional(Type.String({ description: '“Go back and edit request form”' })),
    sponsorCancel: Type.Optional(Type.String({ description: '“Cancel”' })),
    sponsorEmail: Type.Optional(Type.String({ description: 'label for Sponsor Email' })),
    sponsorEmailError: Type.Optional(
      Type.String({ description: '“Please provide valid sponsor email”' }),
    ),
    sponsorEmailTemplate: Type.Optional(
      Type.String({
        description: '“html template to replace/override default sponsor email template”',
      }),
    ),
    sponsorInfoApproved: Type.Optional(
      Type.String({ description: '“Your request was approved by”' }),
    ),
    sponsorInfoDenied: Type.Optional(Type.String({ description: '“Your request was denied by”' })),
    sponsorInfoPending: Type.Optional(
      Type.String({ description: '“Your notification has been sent to”' }),
    ),
    sponsorName: Type.Optional(Type.String({ description: 'label for Sponsor Name' })),
    sponsorNameError: Type.Optional(
      Type.String({ description: '“Please provide sponsor’s name”' }),
    ),
    sponsorNotePending: Type.Optional(
      Type.String({ description: '“Please wait for them to acknowledge.”' }),
    ),
    sponsorStatusApproved: Type.Optional(
      Type.String({ description: 'text to display if sponsor approves request' }),
    ),
    sponsorStatusDenied: Type.Optional(
      Type.String({ description: 'text to display when sponsor denies request' }),
    ),
    sponsorStatusPending: Type.Optional(
      Type.String({ description: 'text to display if request is still pending' }),
    ),
    sponsorSubmit: Type.Optional(
      Type.String({ description: 'submit button label to notify sponsor about guest request' }),
    ),
    tos: Type.Optional(Type.Boolean({ default: true })),
    tosAcceptLabel: Type.Optional(
      Type.String({ description: 'prefix of the label of the link to go to /tos' }),
    ),
    tosError: Type.Optional(Type.String({ description: 'error message when tos not accepted' })),
    tosLink: Type.Optional(Type.String({ description: 'label of the link to go to /tos' })),
    tosText: Type.Optional(Type.String({ description: 'text of the Terms of Service' })),
  },
  { ref: 'portal_template', description: 'Portal Template' },
)

export type PortalTemplate = Static<typeof PortalTemplateSchema>

export const PskSchema = Type.Object(
  {
    admin_sso_id: Type.Optional(
      Type.String({ description: 'sso id for psk created from psk portal', readOnly: true }),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    email: Type.Optional(
      Type.String({ description: 'email to send psk expiring notifications to' }),
    ),
    expire_time: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
          examples: [1614990263],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    expiry_notification_time: Type.Optional(
      Type.Integer({
        description:
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mac: Type.Optional(
      Type.String({
        description: 'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
      }),
    ),
    max_usage: Type.Optional(
      Type.Integer({
        description:
          'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
        default: 0,
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String(),
    note: Type.Optional(Type.String()),
    notify_expiry: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, reminder notification will be sent when psk is about to expire',
        default: false,
      }),
    ),
    notify_on_create_or_edit: Type.Optional(
      Type.Boolean({
        description: 'If set to true, notification will be sent when psk is created or edited',
      }),
    ),
    old_passphrase: Type.Optional(
      Type.String({ description: 'previous passphrase of the PSK if it has been rotated' }),
    ),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    passphrase: Type.String({
      minLength: 8,
      maxLength: 64,
      description: 'passphrase of the PSK (8-63 character or 64 in hex)',
    }),
    role: Type.Optional(Type.String({ minLength: 0, maxLength: 32 })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    ssid: Type.String({ description: 'SSID this PSK should be applicable to' }),
    usage: Type.Optional(
      Type.Union([Type.Literal('multi'), Type.Literal('single')], { default: 'multi' }),
    ),
    vlan_id: Type.Optional(Type.Integer({ description: 'VLAN for this PSK key' })),
  },
  { ref: 'psk', description: 'PSK' },
)

export type Psk = Static<typeof PskSchema>

export const PskPortalSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Union([Type.Literal('sso'), Type.Literal('sponsor')], {
        description: 'Note: `sponsor` not yet available',
        default: 'sso',
      }),
    ),
    bg_image_url: Type.Optional(Type.String()),
    cleanup_psk: Type.Optional(
      Type.Boolean({
        description: 'used to cleanup exited psk when portal delete or ssid changed',
        default: false,
      }),
    ),
    created_time: Type.Optional(Type.Integer({ readOnly: true })),
    expire_time: Type.Optional(Type.Integer({ description: 'unit min' })),
    expiry_notification_time: Type.Optional(
      Type.Integer({
        description:
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      }),
    ),
    hide_psks_created_by_other_admins: Type.Optional(
      Type.Boolean({ description: 'only if `type`==`admin`', default: false }),
    ),
    id: Type.Optional(Type.String({ readOnly: true })),
    max_usage: Type.Optional(
      Type.Integer({ description: '`max_usage`==`0` means unlimited', default: 0 }),
    ),
    modified_time: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String(),
    notify_expiry: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, reminder notification will be sent when psk is about to expire',
      }),
    ),
    notify_on_create_or_edit: Type.Optional(Type.Boolean({ default: false })),
    org_id: Type.Optional(Type.String({ readOnly: true })),
    passphrase_rules: Type.Optional(
      Type.Object({
        alphaberts_enabled: Type.Optional(Type.Boolean({ default: true })),
        length: Type.Optional(Type.Integer({ minimum: 8, maximum: 63 })),
        max_length: Type.Optional(
          Type.Integer({
            minimum: 8,
            maximum: 63,
            description:
              'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          }),
        ),
        min_length: Type.Optional(
          Type.Integer({
            minimum: 8,
            maximum: 63,
            description:
              'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          }),
        ),
        numerics_enabled: Type.Optional(Type.Boolean({ default: true })),
        symbols: Type.Optional(Type.String({ examples: ['()[]{}_%@#&$'] })),
        symbols_enabled: Type.Optional(Type.Boolean({ default: true })),
      }),
    ),
    required_fields: Type.Optional(
      Type.Array(Type.String(), {
        description: 'what information to ask for (email is required by default)',
      }),
    ),
    role: Type.Optional(Type.String()),
    ssid: Type.String({ description: 'intended SSID' }),
    sso: Type.Optional(
      Type.Object(
        {
          allowed_roles: Type.Optional(
            Type.Array(Type.String(), {
              description:
                '// allowed roles for accessing psk portal, if none, any role is permitted',
            }),
          ),
          idp_cert: Type.Optional(Type.String()),
          idp_sign_algo: Type.Optional(Type.String()),
          idp_sso_url: Type.Optional(Type.String()),
          issuer: Type.Optional(Type.String()),
          nameid_format: Type.Optional(Type.String()),
          role_mapping: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Property key is the role name, property value is the SSO Attribute',
            }),
          ),
          use_sso_role_for_psk_role: Type.Optional(
            Type.Boolean({ description: 'if enabled, the `role` above will be ignored' }),
          ),
        },
        { description: 'if `auth`==`sso`' },
      ),
    ),
    template_url: Type.Optional(Type.String({ description: 'UI customization' })),
    thumbnail_url: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('byod'), Type.Literal('admin')], {
        description: 'for personal psk portal',
      }),
    ),
    vlan_id: Type.Optional(Type.Integer()),
  },
  { ref: 'psk_portal' },
)

export type PskPortal = Static<typeof PskPortalSchema>

export const ResponseInventorySchema = Type.Object(
  {
    added: Type.Optional(Type.Array(Type.String())),
    duplicated: Type.Optional(Type.Array(Type.String())),
    error: Type.Optional(Type.Array(Type.String())),
    inventory_added: Type.Optional(
      Type.Array(
        Type.Object({
          mac: Type.String(),
          magic: Type.String(),
          model: Type.String(),
          serial: Type.String(),
          type: Type.String(),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    inventory_duplicated: Type.Optional(
      Type.Array(
        Type.Object({
          mac: Type.String(),
          magic: Type.String(),
          model: Type.String(),
          serial: Type.String(),
          type: Type.String(),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { ref: 'response_inventory', readOnly: true },
)

export type ResponseInventory = Static<typeof ResponseInventorySchema>

export const RfdiagSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.Integer({
        maximum: 180,
        description: 'recording length in seconds, max is 180. Default value is also 180.',
        default: 180,
      }),
    ),
    mac: Type.Optional(
      Type.String({ description: 'if `type`==`client` or `asset`, mac of the device' }),
    ),
    name: Type.String({
      description:
        'name of the recording, the name of the sdk client would be a good default choice',
    }),
    sdkclient_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'if `type`==`sdkclient`, sdkclient_id of this recording',
      }),
    ),
    type: Type.Union([Type.Literal('sdkclient'), Type.Literal('client'), Type.Literal('asset')], {
      description: 'sdkclient / client/ asset',
    }),
  },
  { ref: 'rfdiag', description: 'RF Diag' },
)

export type Rfdiag = Static<typeof RfdiagSchema>

export const RfdiagResponseSchema = Type.Array(
  Type.Object({
    asset_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'if `type`==`asset`, id of the asset' }),
    ),
    asset_name: Type.Optional(
      Type.String({ description: 'if `type`==`asset`, name of the asset' }),
    ),
    client_name: Type.Optional(
      Type.String({ description: 'if `type`==`client`, hostname of the client' }),
    ),
    duration: Type.Integer({ description: 'recording length in seconds, max is 120' }),
    end_time: Type.Integer({ description: 'timestamp of end of recording' }),
    frame_count: Type.Integer({ description: 'Number of frames in the output' }),
    id: Type.Optional(Type.String({ readOnly: true })),
    mac: Type.Optional(
      Type.String({ description: 'if `type`==`client` or `asset`, mac of the device' }),
    ),
    map_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    next: Type.Optional(
      Type.String({
        description: 'Optional. id of the next recoding if present. Only valid for site survey.',
      }),
    ),
    raw_events: Type.String({
      description: 'URL to a JSON file that contains array of raw location diag events',
    }),
    ready: Type.Boolean({ description: 'whether it’s ready for playback' }),
    sdkclient_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'if `type`==`sdkclient`, sdkclient_id of this recording',
      }),
    ),
    sdkclient_name: Type.Optional(
      Type.String({ description: 'if `type`==`sdkclient`, name of the sdkclient' }),
    ),
    sdkclient_uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'if `type`==`sdkclient`, device_id of sdkclient',
      }),
    ),
    start_time: Type.Integer({ description: 'timestamp of the recording (the start)' }),
    type: Type.Union([Type.Literal('sdkclient'), Type.Literal('client'), Type.Literal('asset')], {
      description: 'sdkclient / client / asset',
    }),
    url: Type.String({
      description:
        'URL to a JSON file that contains an array of frames, each frame is the same format',
    }),
  }),
  { ref: 'rfdiag.response', minItems: 1, uniqueItems: true, description: 'RF Diag response' },
)

export type RfdiagResponse = Static<typeof RfdiagResponseSchema>

export const RftemplateSchema = Type.Object(
  {
    ant_gain_24: Type.Optional(Type.Integer()),
    ant_gain_5: Type.Optional(Type.Integer()),
    band_24: Type.Optional(ApRadioBandSchema),
    band_24_usage: Type.Optional(
      Type.Union([Type.Literal('24'), Type.Literal('5'), Type.Literal('auto')], {
        description:
          'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
        default: '24',
      }),
    ),
    band_5: Type.Optional(ApRadioBandSchema),
    band_5_on_24_radio: Type.Optional(ApRadioBandSchema),
    country_code: Type.Optional(
      Type.String({
        description:
          'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
      }),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    model_specific: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          band_24: Type.Optional(ApRadioBandSchema),
          band_5: Type.Optional(ApRadioBandSchema),
        }),
        {
          description:
            'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
        },
      ),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ description: 'The name of the RF template' }),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    scanning_enabled: Type.Optional(
      Type.Boolean({ description: 'whether scanning radio is enabled' }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  },
  { ref: 'rftemplate', description: 'RF Template' },
)

export type Rftemplate = Static<typeof RftemplateSchema>

export const RrmBandSchema = Type.Object(
  {
    bandwidth: Type.Optional(
      Type.Union([Type.Literal(20), Type.Literal(40), Type.Literal(80), Type.Literal(160)], {
        description: 'proposed bandwidth',
      }),
    ),
    channel: Type.Optional(Type.Integer({ description: 'proposed channel' })),
    curr_bandwidht: Type.Optional(
      Type.Union([Type.Literal(20), Type.Literal(40), Type.Literal(80), Type.Literal(160)], {
        description: 'current bandwidth',
      }),
    ),
    curr_channel: Type.Optional(Type.Integer({ description: 'current channel' })),
    curr_power: Type.Optional(Type.Integer({ description: 'current tx power' })),
    curr_usage: Type.Optional(Type.String({ minLength: 1, description: 'current radio band' })),
    power: Type.Optional(Type.Integer({ description: 'proposed tx power' })),
    usage: Type.Optional(Type.String({ minLength: 1, description: 'proposed radio band' })),
  },
  { ref: 'rrm_band', description: '' },
)

export type RrmBand = Static<typeof RrmBandSchema>

export const RrmBandMetricSchema = Type.Object(
  {
    cochannel_neighbors: Type.Number({ description: 'average number of co-channel neighbors' }),
    density: Type.Number({
      minimum: 0,
      maximum: 1,
      description:
        'defined by how APs can hear from one and another, 0 - 1 (everyone can hear everyone)',
    }),
    neighbors: Type.Number({ description: 'average number of neighbors' }),
    noise: Type.Number({ description: 'average noise in dBm' }),
  },
  { ref: 'rrm_band_metric', description: '' },
)

export type RrmBandMetric = Static<typeof RrmBandMetricSchema>

export const RrmSchema = Type.Object(
  {
    band_24: Type.Record(Type.String(), RrmBandSchema, {
      description: 'proposal on band 2.4G, key is ap_id, value is the proposal',
    }),
    band_24_metric: RrmBandMetricSchema,
    band_5: Type.Record(Type.String(), RrmBandSchema, {
      description: 'proposal on band 5G, key is ap_id, value is the proposal',
    }),
    band_5_metric: RrmBandMetricSchema,
    band_6: Type.Optional(
      Type.Record(Type.String(), RrmBandSchema, {
        description: 'proposal on band 6G, key is ap_id, value is the proposal',
      }),
    ),
    band_6_metric: Type.Optional(RrmBandMetricSchema),
    rftemplate: RftemplateSchema,
    rftemplate_id: Type.String({ format: 'uuid' }),
    rftemplate_name: Type.String(),
    status: Type.Union([Type.Literal('unknown'), Type.Literal('updating'), Type.Literal('ready')]),
    timestamp: Type.Number({ description: 'time where the status was updated' }),
  },
  { ref: 'rrm', description: 'RRM' },
)

export type Rrm = Static<typeof RrmSchema>

export const RssizoneSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    devices: Type.Array(
      Type.Object({
        device_id: Type.String({ format: 'uuid' }),
        rssi: Type.Integer({ description: 'RSSI threshold' }),
      }),
      {
        uniqueItems: true,
        description: 'List of devices and the respective RSSI values to be considered in the zone',
      },
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the zone' })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  },
  { ref: 'rssizone', description: 'RSSI Zone' },
)

export type Rssizone = Static<typeof RssizoneSchema>

export const SdkinviteSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    expire_time: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ description: 'name, will show up in mobile' }),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    quota: Type.Optional(Type.Integer({ description: 'number of time this invite can be used' })),
    quota_limited: Type.Optional(
      Type.Boolean({ description: 'whether quota limiting is enabled', default: false }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  },
  { ref: 'sdkinvite', description: 'SDK invite' },
)

export type Sdkinvite = Static<typeof SdkinviteSchema>

export const SdktemplateSchema = Type.Object(
  {
    bg_image: Type.Optional(Type.String()),
    btn_flr_bgcolor: Type.Optional(Type.String()),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    default: Type.Optional(
      Type.Boolean({
        description: 'whether this is the default template when there are multiple templates',
      }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    header_txt: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ description: 'name for identification purpose' }),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    search_txtcolor: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    welcome_msg: Type.Optional(Type.String()),
  },
  { ref: 'sdktemplate', description: 'SDK Template' },
)

export type Sdktemplate = Static<typeof SdktemplateSchema>

export const WlanAirwatchSchema = Type.Object(
  {
    api_key: Type.Optional(Type.String({ description: 'API Key' })),
    console_url: Type.Optional(Type.String({ description: 'console URL' })),
    enabled: Type.Optional(Type.Boolean()),
    password: Type.Optional(Type.String({ description: 'password' })),
    username: Type.Optional(Type.String({ description: 'username' })),
  },
  { ref: 'wlan_airwatch', description: 'airwatch wlan settings' },
)

export type WlanAirwatch = Static<typeof WlanAirwatchSchema>

export const WlanAppQosSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Object({
        'skype-business-video': Type.Optional(
          Type.Object({
            dscp: Type.Optional(Type.Integer()),
            dst_subnet: Type.Optional(Type.String()),
            src_subnet: Type.Optional(Type.String()),
          }),
        ),
        'skype-business-voice': Type.Optional(Type.Object({ dscp: Type.Optional(Type.Integer()) })),
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    others: Type.Optional(
      Type.Array(
        Type.Object({
          dscp: Type.Optional(Type.Integer()),
          dst_subnet: Type.Optional(Type.String()),
          port_ranges: Type.Optional(Type.String()),
          protocol: Type.Optional(Type.String()),
          src_subnet: Type.Optional(Type.String()),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { ref: 'wlan_app_qos', description: 'app qos wlan settings' },
)

export type WlanAppQos = Static<typeof WlanAppQosSchema>

export const WlanAuthSchema = Type.Object(
  {
    anticlog_threshold: Type.Optional(
      Type.Integer({
        minimum: 16,
        maximum: 32,
        description: 'SAE anti-clogging token threshold',
        default: 16,
      }),
    ),
    eap_reauth: Type.Optional(
      Type.Boolean({
        description: 'whether to trigger EAP reauth when the session ends',
        default: false,
      }),
    ),
    enable_mac_auth: Type.Optional(
      Type.Boolean({
        description: 'whether to enable MAC Auth, uses the same auth_servers',
        default: false,
      }),
    ),
    key_idx: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 4, description: 'when type=wep', default: 1 }),
    ),
    keys: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description:
          'when type=wep, four 10-character or 26-character hex string, null can be used. All keys, if provided, have to be in the same length',
      }),
    ),
    multi_psk_only: Type.Optional(
      Type.Boolean({ description: 'whether to only use multi_psk', default: false }),
    ),
    owe: Type.Optional(Type.String()),
    pairwise: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description:
          'when type=psk / eap, one or more of wpa2-ccmp / wpa1-tkip / wpa1-ccmp / wpa2-tkip',
        default: ['wpa2-ccmp'],
      }),
    ),
    private_wlan: Type.Optional(
      Type.Boolean({
        description: 'whether private wlan is enabled. only applicable to multi_psk mode',
      }),
    ),
    psk: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 8,
          maxLength: 64,
          description: 'when type=psk, 8-64 characters, or 64 hex characters',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('open'),
          Type.Literal('psk'),
          Type.Literal('wep'),
          Type.Literal('eap'),
          Type.Literal('psk-tkip'),
          Type.Literal('psk-wpa2-tkip'),
        ],
        { default: 'open' },
      ),
    ),
    wep_as_secondary_auth: Type.Optional(
      Type.Boolean({ description: 'enable WEP as secondary auth' }),
    ),
  },
  { ref: 'wlan_auth', description: 'authentication wlan settings' },
)

export type WlanAuth = Static<typeof WlanAuthSchema>

export const WlanBonjourSchema = Type.Object(
  {
    additional_vlan_ids: Type.Array(Type.Integer(), {
      description:
        'additional VLAN IDs (on the LAN side or from other WLANs) should we be forwarding bonjour queries/responses',
    }),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'whether to enable bonjour for this WLAN. Once enabled, limit_bcast is assumed true, allow_mdns is assumed false',
        default: false,
      }),
    ),
    services: Type.Record(
      Type.String(),
      Type.Object({
        disable_local: Type.Optional(
          Type.Boolean({
            description:
              'whether to prevent wireless clients to discover bonjour devices on the same WLAN',
            default: false,
          }),
        ),
        radius_groups: Type.Optional(
          Type.Array(Type.String(), {
            description: 'optional, if the service is further restricted for certain RADIUS groups',
          }),
        ),
        scope: Type.Optional(
          Type.String({
            description:
              'how bonjour services should be discovered for the same WLAN, same_site (default) / same_map / same_ap',
          }),
        ),
      }),
      { description: 'what services are allowed' },
    ),
  },
  { ref: 'wlan_bonjour', description: 'bonjour gateway wlan settings' },
)

export type WlanBonjour = Static<typeof WlanBonjourSchema>

export const WlanCiscoCwaSchema = Type.Object(
  {
    allowed_hostnames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of hostnames without http(s):// (matched by substring)',
      }),
    ),
    allowed_subnets: Type.Optional(Type.Array(Type.String(), { description: 'list of CIDRs' })),
    blocked_subnets: Type.Optional(
      Type.Array(Type.String({ examples: ['192.168.0.0/16'] }), {
        description: 'list of blocked CIDRs',
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'wlan_cisco_cwa',
    description:
      'Cisco CWA (central web authentication) required RADIUS with COA in order to work. See CWA: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/115732-central-web-auth-00.html\n',
  },
)

export type WlanCiscoCwa = Static<typeof WlanCiscoCwaSchema>

export const WlanHotspot20Schema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'whether to enable hotspot 2.0 config' })),
    operators: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of operators to support, options: att, google, tmobile, charter, boingo, hughes_systique, single_digits, global_reach',
      }),
    ),
    venue_name: Type.Optional(Type.String({ description: 'venue name, default is site name' })),
  },
  { ref: 'wlan_hotspot_20', description: 'hostspot 2.0 wlan settings' },
)

export type WlanHotspot20 = Static<typeof WlanHotspot20Schema>

export const WlanPortalSchema = Type.Object(
  {
    amazon_client_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'amazon OAuth2 client id. This is optional. If not provided, it will use a default one.',
        }),
        Type.Null(),
      ]),
    ),
    amazon_client_secret: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'amazon OAuth2 client secret. If amazon_client_id was provided, provide a correspoinding value. Else leave blank.',
        }),
        Type.Null(),
      ]),
    ),
    amazon_email_domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      }),
    ),
    amazon_enabled: Type.Optional(
      Type.Boolean({ description: 'whether amazon is enabled as a login method' }),
    ),
    auth: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('none'),
            Type.Literal('email'),
            Type.Literal('external'),
            Type.Literal('sso'),
          ],
          { description: 'authentication scheme', default: 'none' },
        ),
        Type.Null(),
      ]),
    ),
    azure_client_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'azure active directory app client id' }),
        Type.Null(),
      ]),
    ),
    azure_client_secret: Type.Optional(
      Type.Union([
        Type.String({ description: 'azure active directory app client secret' }),
        Type.Null(),
      ]),
    ),
    azure_enabled: Type.Optional(
      Type.Boolean({ description: 'whether Azure Active Directory is enabled as a login method' }),
    ),
    azure_tenant_id: Type.Optional(
      Type.Union([Type.String({ description: 'azure active directory tenant id.' }), Type.Null()]),
    ),
    broadnet_password: Type.Optional(
      Type.String({ description: 'when `sms_provider`==`broadnet`' }),
    ),
    broadnet_sid: Type.Optional(Type.String({ description: 'when `sms_provider`==`broadnet`' })),
    broadnet_user_id: Type.Optional(
      Type.String({ description: 'when `sms_provider`==`broadnet`' }),
    ),
    bypass_when_cloud_down: Type.Optional(
      Type.Boolean({
        description:
          'whether to bypass the guest portal when cloud not reachable (and apply the default policies)',
        default: false,
      }),
    ),
    clickatell_api_key: Type.Optional(
      Type.String({ description: 'when `sms_provider`==`clickatell`' }),
    ),
    cross_site: Type.Optional(
      Type.Boolean({
        description:
          'whether to allow guest to roam between sites of same org without reauthentication',
        default: false,
      }),
    ),
    email_enabled: Type.Optional(
      Type.Boolean({
        description: 'whether email (access code verification) is enabled as a login method',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether guest portal is enabled', default: false }),
    ),
    expire: Type.Optional(
      Type.Number({ description: 'how long to remain authorized, in minutes', default: 1440 }),
    ),
    external_portal_url: Type.Optional(
      Type.String({
        description:
          'external portal URL (e.g. https://host/url) where we can append our query parameters to',
      }),
    ),
    facebook_client_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'facebook OAuth2 app id. This is optional. If not provided, it will use a default one.',
        }),
        Type.Null(),
      ]),
    ),
    facebook_client_secret: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'facebook OAuth2 app secret. If facebook_client_id was provided, provide a correspoinding value. Else leave blank.',
        }),
        Type.Null(),
      ]),
    ),
    facebook_email_domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      }),
    ),
    facebook_enabled: Type.Optional(
      Type.Boolean({ description: 'whether facebook is enabled as a login method' }),
    ),
    forward: Type.Optional(
      Type.Boolean({
        description: 'whether to forward the user to another URL after authorized',
        default: false,
      }),
    ),
    forward_url: Type.Optional(
      Type.Union([Type.String({ description: 'the URL to forward the user to' }), Type.Null()]),
    ),
    google_client_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Google OAuth2 app id. This is optional. If not provided, it will use a default one.',
        }),
        Type.Null(),
      ]),
    ),
    google_client_secret: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Google OAuth2 app secret. If google_client_id was provided, provide a correspoinding value. Else leave blank.',
        }),
        Type.Null(),
      ]),
    ),
    google_email_domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      }),
    ),
    google_enabled: Type.Optional(
      Type.Boolean({ description: 'whether google is enabled as login method' }),
    ),
    gupshup_password: Type.Optional(Type.String({ description: 'when `sms_provider`==`gupshup`' })),
    gupshup_userid: Type.Optional(Type.String({ description: 'when `sms_provider`==`gupshup`' })),
    microsoft_client_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'microsoft 365 OAuth2 client id. This is optional. If not provided, it will use a default one.',
        }),
        Type.Null(),
      ]),
    ),
    microsoft_client_secret: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'microsoft 365 OAuth2 client secret. If microsoft_client_id was provided, provide a correspoinding value. Else leave blank.',
        }),
        Type.Null(),
      ]),
    ),
    microsoft_email_domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      }),
    ),
    microsoft_enabled: Type.Optional(
      Type.Boolean({ description: 'whether microsoft 365 is enabled as a login method' }),
    ),
    passphrase_enabled: Type.Optional(Type.Boolean({ description: 'whether password is enabled' })),
    password: Type.Optional(Type.Union([Type.String({ description: 'passphrase' }), Type.Null()])),
    portal_allowed_hostnames: Type.Optional(
      Type.String({ description: 'list of hostnames without http(s):// (matched by substring)' }),
    ),
    portal_allowed_subnets: Type.Optional(Type.String({ description: 'list of CIDRs' })),
    portal_api_secret: Type.Optional(
      Type.String({
        description:
          'api secret (auto-generated) that can be used to sign guest authorization requests',
      }),
    ),
    portal_denied_hostnames: Type.Optional(
      Type.String({
        description:
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      }),
    ),
    portal_image: Type.Optional(Type.String({ description: 'Url of portal background image' })),
    portal_sso_url: Type.Optional(
      Type.String({ description: 'for SAML, this is used as the ACS URL' }),
    ),
    predefined_sponsors_enabled: Type.Optional(
      Type.Boolean({
        description:
          'whether to show list of sponsor emails mentioned in `sponsors` object as a dropdown. If both `sponsor_notify_all` and `predefined_sponsors_enabled` are false, behaviour is acc to `sponsor_email_domains\\',
        default: true,
      }),
    ),
    privacy: Type.Optional(Type.Boolean()),
    puzzel_password: Type.Optional(Type.String({ description: 'when `sms_provider`==`puzzel`' })),
    puzzel_service_id: Type.Optional(Type.String({ description: 'when `sms_provider`==`puzzel`' })),
    puzzel_username: Type.Optional(Type.String({ description: 'when `sms_provider`==`puzzel`' })),
    smsMessageFormat: Type.Optional(Type.String()),
    sms_enabled: Type.Optional(
      Type.Boolean({ description: 'whether sms is enabled as a login method' }),
    ),
    sms_provider: Type.Optional(
      Type.Union(
        [
          Type.Literal('manual'),
          Type.Literal('twilio'),
          Type.Literal('broadnet'),
          Type.Literal('clickatell'),
          Type.Literal('puzzel'),
          Type.Literal('gupshup'),
          Type.Literal('telstra'),
        ],
        { default: 'manual' },
      ),
    ),
    sponsor_auto_approve: Type.Optional(
      Type.Boolean({ description: 'if `sponsor_auto_approve`==`false', default: false }),
    ),
    sponsor_email_domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of domain allowed for sponsor email. Required if `sponsor_enabled` is `true` and `sponsors` is empty.',
      }),
    ),
    sponsor_enabled: Type.Optional(Type.Boolean({ description: 'whether sponsor is enabled' })),
    sponsor_link_validity_duration: Type.Optional(
      Type.String({
        description:
          'how long to remain valid sponsored guest request approve/deny link received in email, in minutes.',
      }),
    ),
    sponsor_notify_all: Type.Optional(
      Type.Boolean({
        description:
          'whether to notify all sponsors that are mentioned in `sponsors` object. Both `sponsor_notify_all` and `predefined_sponsors_enabled` should be true in order to notify sponsors. If true, email sent to 10 sponsors in no particular order.',
        default: false,
      }),
    ),
    sponsors: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'object of allowed sponsors email with name. Required if `sponsor_enabled` is `true` and `sponsor_email_domains` is empty.',
      }),
    ),
    sso_default_role: Type.Optional(
      Type.String({
        description:
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      }),
    ),
    sso_forced_role: Type.Optional(Type.String()),
    sso_idp_cert: Type.Optional(
      Type.String({ description: 'IDP Cert (used to verify the signed response)' }),
    ),
    sso_idp_sign_algo: Type.Optional(
      Type.String({ description: 'signing algorithm for SAML Assertion' }),
    ),
    sso_idp_sso_url: Type.Optional(Type.String({ description: 'IDP Single-Sign-On URL' })),
    sso_issuer: Type.Optional(Type.String({ description: 'IDP issuer URL' })),
    sso_nameid_format: Type.Optional(
      Type.Union([Type.Literal('email'), Type.Literal('unspecified')], { default: 'email' }),
    ),
    telstra_client_id: Type.Optional(
      Type.String({ description: 'when `sms_provider`==`telstra`, Client ID provided by Telstra' }),
    ),
    telstra_client_secret: Type.Optional(
      Type.String({
        description: 'when `sms_provider`==`telstra`, Client secret provided by Telstra',
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({ description: 'Url of portal background image thumbnail' }),
    ),
    twilio_auth_token: Type.Optional(
      Type.Union([
        Type.String({
          description: 'when `sms_provider`==`twilio`, Auth token account with twilio account',
        }),
        Type.Null(),
      ]),
    ),
    twilio_phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'when `sms_provider`==`twilio`, Twilio phone number associated with the account. See example for accepted format.',
        }),
        Type.Null(),
      ]),
    ),
    twilio_sid: Type.Optional(
      Type.Union([
        Type.String({
          description: 'when `sms_provider`==`twilio`, Account SID provided by Twilio',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'wlan_portal', description: 'portal wlan settings' },
)

export type WlanPortal = Static<typeof WlanPortalSchema>

export const WlanDataratesSchema = Type.Object(
  {
    ht: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 00ff 00f0 001f limits HT rates to MCS 0-7 for 1 stream, MCS 4-7 for 2 stream (i.e. MCS 12-15), MCS 1-5 for 3 stream (i.e. MCS 16-20)',
        }),
        Type.Null(),
      ]),
    ),
    legacy: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of supported rates (IE=1) and extended supported rates (IE=50) for custom template, append ‘b’ at the end to indicate a rate being basic/mandatory. If `template`==`custom` is configured and legacy does not define at least one basic rate, it will use `no-legacy` default values',
      }),
    ),
    min_rssi: Type.Optional(
      Type.Integer({ description: 'Minimum RSSI for client to connect, 0 means not enforcing' }),
    ),
    template: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '* `no-legacy`: no 11b\n* `compatible`: all, like before, default setting that Broadcom/Atheros used\n* `legacy-only`: disable 802.11n and 802.11ac \n* `high-density`: no 11b, no low rates\n* `custom`: user defined',
        }),
        Type.Null(),
      ]),
    ),
    vht: Type.Optional(
      Type.String({
        description:
          'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 03ff 01ff 00ff limits VHT rates to MCS 0-9 for 1 stream, MCS 0-8 for 2 streams, and MCS 0-7 for 3 streams.',
      }),
    ),
  },
  { ref: 'wlan_datarates', description: 'data rates wlan settings' },
)

export type WlanDatarates = Static<typeof WlanDataratesSchema>

export const WlanSchema = Type.Object(
  {
    acct_interim_interval: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 65535,
        description:
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
        default: 0,
      }),
    ),
    acct_servers: Type.Optional(
      Type.Array(AcctServerSchema, {
        description:
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
      }),
    ),
    airwatch: Type.Optional(WlanAirwatchSchema),
    allow_ipv6_ndp: Type.Optional(
      Type.Boolean({
        description:
          'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
        default: true,
      }),
    ),
    allow_mdns: Type.Optional(
      Type.Boolean({
        description:
          'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
        default: false,
      }),
    ),
    allow_ssdp: Type.Optional(
      Type.Boolean({
        description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
        default: false,
      }),
    ),
    ap_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), { description: 'list of device ids' }),
        Type.Null(),
      ]),
    ),
    app_limit: Type.Optional(
      Type.Object(
        {
          apps: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'map from app key to bandwidth in kbps. app key defined in Get Application List',
              },
            ),
          ),
          enabled: Type.Optional(Type.Boolean()),
          wxtag_ids: Type.Optional(
            Type.Object(
              {},
              { description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps' },
            ),
          ),
        },
        { description: 'bandwidth limiting for apps (applies to up/down)' },
      ),
    ),
    app_qos: Type.Optional(WlanAppQosSchema),
    apply_to: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('site'), Type.Literal('wxtags'), Type.Literal('aps')]),
        Type.Null(),
      ]),
    ),
    arp_filter: Type.Optional(
      Type.Boolean({ description: 'whether to enable smart arp filter', default: false }),
    ),
    auth: Type.Optional(WlanAuthSchema),
    auth_server_selection: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('ordered'), Type.Literal('unordered')], {
          description: 'When ordered, AP will prefer and go back to the first server if possible',
          default: 'ordered',
        }),
        Type.Null(),
      ]),
    ),
    auth_servers: Type.Optional(
      Type.Array(AuthServerSchema, {
        description:
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
      }),
    ),
    auth_servers_nas_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
        }),
        Type.Null(),
      ]),
    ),
    auth_servers_nas_ip: Type.Optional(
      Type.Union([Type.String({ description: 'optional, NAS-IP-ADDRESS to use' }), Type.Null()]),
    ),
    auth_servers_retries: Type.Optional(
      Type.Integer({ description: 'radius auth session retries', default: 2 }),
    ),
    auth_servers_timeout: Type.Optional(
      Type.Integer({ description: 'radius auth session timeout', default: 5 }),
    ),
    band: Type.Optional(
      Type.String({
        description: '`band` is deprecated and kept for backward compability. Use bands instead',
        deprecated: true,
      }),
    ),
    band_steer: Type.Optional(
      Type.Boolean({
        description: 'whether to enable band_steering, this works only when band==both',
        default: false,
      }),
    ),
    band_steer_force_band5: Type.Optional(
      Type.Boolean({
        description: 'force dual-band capable client to connect to 5G',
        default: false,
      }),
    ),
    bands: Type.Optional(
      Type.Array(Type.Union([Type.Literal('24'), Type.Literal('5'), Type.Literal('6')]), {
        description: 'list of radios that the wlan should apply to',
        default: ['24', '5'],
      }),
    ),
    block_blacklist_clients: Type.Optional(
      Type.Boolean({
        description: 'whether to block the clients in the blacklist (up to first 256 macs)',
      }),
    ),
    bonjour: Type.Optional(WlanBonjourSchema),
    cisco_cwa: Type.Optional(WlanCiscoCwaSchema),
    client_limit_down: Type.Optional(Type.Integer({ description: 'kbps' })),
    client_limit_down_enabled: Type.Optional(
      Type.Boolean({ description: 'if downlink limiting per-client is enabled', default: false }),
    ),
    client_limit_up: Type.Optional(Type.Integer({ description: 'kbps' })),
    client_limit_up_enabled: Type.Optional(
      Type.Boolean({ description: 'if uplink limiting per-client is enabled', default: false }),
    ),
    coa_servers: Type.Optional(
      Type.Union([
        Type.Array(CoaServerSchema, {
          description: 'list of COA (change of authorization) servers, optional',
        }),
        Type.Null(),
      ]),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    disable_11ax: Type.Optional(
      Type.Boolean({ description: 'some old WLAN drivers may not be compatible', default: false }),
    ),
    disable_ht_vht_rates: Type.Optional(
      Type.Boolean({ description: 'to disable ht or vht rates', default: false }),
    ),
    disable_uapsd: Type.Optional(
      Type.Boolean({ description: 'whether to disable U-APSD', default: false }),
    ),
    disable_v1_roam_notify: Type.Optional(
      Type.Boolean({ description: 'disable sending v2 roam notification messages', default: true }),
    ),
    disable_v2_roam_notify: Type.Optional(
      Type.Boolean({
        description: 'disable sending v2 roam notification messages',
        default: false,
      }),
    ),
    disable_wmm: Type.Optional(
      Type.Boolean({ description: 'whether to disable WMM', default: false }),
    ),
    dns_server_rewrite: Type.Optional(
      Type.Union([
        Type.Object(
          {
            enabled: Type.Optional(Type.Boolean()),
            radius_groups: Type.Optional(
              Type.Object(
                {},
                { description: 'map between radius_group and the desired DNS server (IPv4 only)' },
              ),
            ),
          },
          {
            description:
              'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          },
        ),
        Type.Null(),
      ]),
    ),
    dtim: Type.Optional(Type.Integer({ default: 2 })),
    dynamic_psk: Type.Optional(
      Type.Union([
        Type.Object(
          {
            default_psk: Type.Optional(
              Type.String({
                minLength: 8,
                maxLength: 63,
                description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
              }),
            ),
            default_vlan_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            enabled: Type.Optional(Type.Boolean()),
            source: Type.Optional(
              Type.Union([Type.Literal('radius'), Type.Literal('cloud_psks')], {
                default: 'radius',
              }),
            ),
            vlan_ids: Type.Optional(
              Type.Array(Type.Union([Type.Integer({ minimum: 1, maximum: 4094 }), Type.Null()])),
            ),
          },
          {
            description:
              'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          },
        ),
        Type.Null(),
      ]),
    ),
    dynamic_vlan: Type.Optional(
      Type.Union([
        Type.Object(
          {
            default_vlan_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 4094,
                  description: 'vlan_id to use when there’s no match from RADIUS',
                  default: 999,
                }),
                Type.Null(),
              ]),
            ),
            enabled: Type.Optional(
              Type.Boolean({ description: 'whether to enable dynamic vlan', default: false }),
            ),
            local_vlan_ids: Type.Optional(
              Type.Array(Type.Union([Type.Integer({ minimum: 1, maximum: 4094 }), Type.Null()]), {
                description: 'vlan_ids to be locally bridged',
              }),
            ),
            type: Type.Optional(
              Type.Union([
                Type.Union([Type.Literal('standard'), Type.Literal('airespace-interface-name')], {
                  description:
                    'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
                }),
                Type.Null(),
              ]),
            ),
            vlans: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
              }),
            ),
          },
          { description: 'for 802.1x' },
        ),
        Type.Null(),
      ]),
    ),
    enable_local_keycaching: Type.Optional(
      Type.Boolean({ description: 'enable AP-AP keycaching via multicast', default: false }),
    ),
    enable_wireless_bridging: Type.Optional(
      Type.Boolean({
        description:
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'if this wlan is enabled', default: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    hide_ssid: Type.Optional(
      Type.Boolean({ description: 'whether to hide SSID in beacon', default: false }),
    ),
    hostname_ie: Type.Optional(
      Type.Boolean({
        description: 'include hostname inside IE in AP beacons / probe responses',
        default: false,
      }),
    ),
    hotspot20: Type.Optional(WlanHotspot20Schema),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    interface: Type.Optional(
      Type.Union(
        [
          Type.Literal('all'),
          Type.Literal('eth0'),
          Type.Literal('eth1'),
          Type.Literal('eth2'),
          Type.Literal('eth3'),
          Type.Literal('wxtunnel'),
          Type.Literal('mxtunnel'),
          Type.Literal('site_mxedge'),
        ],
        { description: 'where this WLAN will be connected to', default: 'all' },
      ),
    ),
    isolation: Type.Optional(
      Type.Boolean({
        description: 'whether to allow clients to talk to each other',
        default: false,
      }),
    ),
    l2_isolation: Type.Optional(
      Type.Boolean({
        description: 'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
        default: false,
      }),
    ),
    legacy_overds: Type.Optional(
      Type.Boolean({
        description:
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
      }),
    ),
    limit_bcast: Type.Optional(
      Type.Boolean({
        description:
          'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
        default: false,
      }),
    ),
    limit_probe_response: Type.Optional(
      Type.Boolean({ description: 'limit probe response base on some heuristic rules' }),
    ),
    max_idletime: Type.Optional(
      Type.Integer({
        minimum: 60,
        maximum: 86400,
        description: 'max idle time in seconds',
        default: 1800,
      }),
    ),
    mist_nac: Type.Optional(
      Type.Object({
        enabled: Type.Optional(
          Type.Boolean({
            description:
              'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
          }),
        ),
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    msp_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mxtunnel: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
        },
      ),
    ),
    mxtunnel_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel',
        }),
        Type.Null(),
      ]),
    ),
    mxtunnel_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
          default: 'default',
        }),
        Type.Null(),
      ]),
    ),
    no_static_dns: Type.Optional(
      Type.Boolean({
        description:
          'whether to only allow client to use DNS that we’ve learned from DHCP response',
        default: false,
      }),
    ),
    no_static_ip: Type.Optional(
      Type.Boolean({
        description: 'whether to only allow client that we’ve learned from DHCP exchange to talk',
        default: false,
      }),
    ),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    portal: Type.Optional(WlanPortalSchema),
    portal_allowed_hostnames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of hostnames without http(s):// (matched by substring)',
      }),
    ),
    portal_allowed_subnets: Type.Optional(
      Type.Array(Type.String(), { description: 'list of CIDRs' }),
    ),
    portal_api_secret: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'api secret (auto-generated) that can be used to sign guest authorization requests',
        }),
        Type.Null(),
      ]),
    ),
    portal_denied_hostnames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      }),
    ),
    portal_image: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: 'Url of portal background image' }),
        Type.Null(),
      ]),
    ),
    portal_sso_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    portal_template_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
        }),
        Type.Null(),
      ]),
    ),
    qos: Type.Optional(
      Type.Object({
        class: Type.Optional(
          Type.Union(
            [
              Type.Literal('background'),
              Type.Literal('best_effort'),
              Type.Literal('video'),
              Type.Literal('voice'),
            ],
            { default: 'best_effort' },
          ),
        ),
        overwrite: Type.Optional(
          Type.Boolean({ description: 'whether to overwrite QoS', default: false }),
        ),
      }),
    ),
    radsec: Type.Optional(RadsecSchema),
    rateset: Type.Optional(
      Type.Object({
        '5': Type.Optional(WlanDataratesSchema),
        '24': Type.Optional(WlanDataratesSchema),
      }),
    ),
    roam_mode: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('none'), Type.Literal('NONE'), Type.Literal('OKC'), Type.Literal('11r')],
          { default: 'none' },
        ),
        Type.Null(),
      ]),
    ),
    schedule: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(Type.Boolean({ default: false })),
          hours: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
              },
            ),
          ),
        },
        { description: 'WLAN operating schedule, default is disabled' },
      ),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    sle_excluded: Type.Optional(
      Type.Boolean({
        description: 'whether to exclude this WLAN from SLE metrics',
        default: false,
      }),
    ),
    ssid: Type.String({ description: 'the name of the SSID' }),
    template_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    thumbnail: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: 'Url of portal background image thumbnail' }),
        Type.Null(),
      ]),
    ),
    use_eapol_v1: Type.Optional(
      Type.Boolean({
        description:
          'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
        default: false,
      }),
    ),
    vlan_enabled: Type.Optional(
      Type.Boolean({ description: 'if vlan tagging is enabled', default: false }),
    ),
    vlan_id: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 4094 }), Type.Null()])),
    vlan_ids: Type.Optional(
      Type.Array(Type.Union([Type.Integer({ minimum: 1, maximum: 4094 }), Type.Null()]), {
        description: 'list of VLAN ids',
      }),
    ),
    vlan_pooling: Type.Optional(
      Type.Boolean({
        description:
          'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
        default: false,
      }),
    ),
    wlan_limit_down: Type.Optional(Type.Integer({ description: 'kbps' })),
    wlan_limit_down_enabled: Type.Optional(
      Type.Boolean({
        description: 'if downlink limiting for whole wlan is enabled',
        default: false,
      }),
    ),
    wlan_limit_up: Type.Optional(Type.Integer({ description: 'kbps' })),
    wlan_limit_up_enabled: Type.Optional(
      Type.Boolean({ description: 'if uplink limiting for whole wlan is enabled', default: false }),
    ),
    wxtag_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), { description: 'list of wxtag_ids' }),
        Type.Null(),
      ]),
    ),
    wxtunnel_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel' }),
        Type.Null(),
      ]),
    ),
    wxtunnel_remote_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'when `interface`=`wxtunnel`, remote tunnel identifier' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'wlan',
    description:
      'WLAN\n\n**Note**: portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
  },
)

export type Wlan = Static<typeof WlanSchema>

export const SecpolicySchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String()),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    wlans: Type.Optional(Type.Array(WlanSchema, { minItems: 1, uniqueItems: true })),
  },
  {
    ref: 'secpolicy',
    description:
      'Security Policy is designed to audit / catch discripancies between “what’s intended to be running” versus “what’s actually running” in a network. Many big organizations have separated Security and IT team (for good reasons). Each site can be assigned a security policy. Whenever an AP is provisioned, the configuration will be checked against the security policy. Any violations will be flagged in Device Config History where you can search for the when and where the violation occurs.',
  },
)

export type Secpolicy = Static<typeof SecpolicySchema>

export const ServiceSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
      }),
    ),
    app_caetgories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of application categories are available through /api/v1/const/app_categories',
      }),
    ),
    apps: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
      }),
    ),
    created_time: Type.Optional(Type.Integer({ readOnly: true })),
    description: Type.Optional(Type.String()),
    dscp: Type.Optional(Type.Integer({ description: 'when `traffic_type`==`custom`' })),
    failover_policy: Type.Optional(
      Type.Union([Type.Literal('revertable'), Type.Literal('non-revertable')], {
        default: 'revertable',
      }),
    ),
    hostnames: Type.Optional(Type.Array(Type.String(), { description: 'if `type`==`custom`' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    max_jitter: Type.Optional(
      Type.Integer({ description: 'when `traffic_type`==`custom`, for uplink selection' }),
    ),
    max_latency: Type.Optional(
      Type.String({ description: 'when `traffic_type`==`custom`, for uplink selection' }),
    ),
    max_loss: Type.Optional(
      Type.Integer({ description: 'when `traffic_type`==`custom`, for uplink selection' }),
    ),
    modified_time: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String()),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    sle_enabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable measure SLE', default: false }),
    ),
    specs: Type.Optional(
      Type.Array(
        Type.Object({
          port_range: Type.Optional(Type.Integer()),
          protocol: Type.Optional(
            Type.String({
              description:
                '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
              default: 'any',
            }),
          ),
        }),
        { uniqueItems: true, description: 'when `type`==`addresses` or `type`==`hostnames`' },
      ),
    ),
    traffic_class: Type.Optional(
      Type.Union(
        [
          Type.Literal('best_effort'),
          Type.Literal('high'),
          Type.Literal('medium'),
          Type.Literal('low'),
        ],
        { description: 'when `traffic_type`==`custom`', default: 'best_effort' },
      ),
    ),
    traffic_type: Type.Optional(
      Type.String({
        description:
          "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
        default: 'data_best_effort',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('app'), Type.Literal('app_categories'), Type.Literal('custom')], {
        default: 'custom',
      }),
    ),
    vpn_name: Type.Optional(
      Type.Union([
        Type.Literal('addresses'),
        Type.Literal('apps'),
        Type.Literal('local'),
        Type.Literal('hostname'),
      ]),
    ),
  },
  { ref: 'service', description: 'WIP' },
)

export type Service = Static<typeof ServiceSchema>

export const ServicePolicySchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('allow'), Type.Literal('deny')], { default: 'allow' }),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String(),
    org_id: Type.Optional(Type.String({ readOnly: true })),
    services: Type.Array(Type.String()),
    tenants: Type.Array(Type.String()),
  },
  { ref: 'service_policy', description: '' },
)

export type ServicePolicy = Static<typeof ServicePolicySchema>

export const SiteSchema = Type.Object(
  {
    '': Type.Optional(Type.String({ format: 'uuid', description: 'Site Template ID' })),
    address: Type.Optional(
      Type.String({
        description: 'full address of the site',
        examples: ['1601 S. Deanza Blvd., Cupertino, CA, 95014'],
      }),
    ),
    alarmtemplate_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
          examples: ['684dfc5c-fe77-2290-eb1d-ef3d677fe168'],
        }),
        Type.Null(),
      ]),
    ),
    aptemplate_id: Type.Optional(
      Type.String({
        description: 'AP Template ID, used by APs',
        examples: ['16bdf952-ade2-4491-80b0-85ce506c760b'],
      }),
    ),
    country_code: Type.Optional(
      Type.String({
        description: 'country code for the site (for AP config generation), in two-character',
        examples: ['US'],
      }),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    gatewaytemplate_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Gateway Template ID, used by gateways',
          examples: ['6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    latlng: Type.Optional(
      Type.Object(
        {
          lat: Type.Optional(Type.Number({ description: 'latitude', examples: [37.295833] })),
          lng: Type.Optional(Type.Number({ description: 'longitude', examples: [-122.032946] })),
        },
        { description: 'site location' },
      ),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ examples: ['Mist Office'] }),
    networktemplate_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Network Template ID, this takes precedence over Site Settings',
          examples: ['12ae9bd2-e0ab-107b-72e8-a7a005565ec2'],
        }),
        Type.Null(),
      ]),
    ),
    notes: Type.Optional(Type.String({ description: 'optional, any notes about the site' })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    rftemplate_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'RF Template ID, this takes precedence over Site Settings',
          examples: ['bb8a9017-1e36-5d6c-6f2b-551abe8a76a2'],
        }),
        Type.Null(),
      ]),
    ),
    secpolicy_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'SecPolicy ID',
          examples: ['3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef'],
        }),
        Type.Null(),
      ]),
    ),
    sitegroup_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'sitegroups this site belongs to',
      }),
    ),
    timezone: Type.Optional(
      Type.String({ description: 'Timezone the site is at', examples: ['America/Los_Angeles'] }),
    ),
  },
  { ref: 'site', description: 'Site' },
)

export type Site = Static<typeof SiteSchema>

export const SiteAutoUpgradeSchema = Type.Object(
  {
    custom_versions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'custom versions for different models. The property key is the model name (e.g. "AP41")',
      }),
    ),
    day_of_week: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('any'),
          Type.Literal('mon'),
          Type.Literal('tue'),
          Type.Literal('wed'),
          Type.Literal('thu'),
          Type.Literal('fri'),
          Type.Literal('sat'),
          Type.Literal('sun'),
          Type.Literal(''),
        ]),
        Type.Null(),
      ]),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'whether auto upgrade should happen (Note that Mist may auto-upgrade if the version is not supported)',
        default: false,
      }),
    ),
    time_of_day: Type.Optional(
      Type.String({
        description:
          'any / HH:MM (24-hour format), upgrade will happen within up to 1-hour from this time',
      }),
    ),
    version: Type.Optional(
      Type.Union([Type.Literal('beta'), Type.Literal('stable'), Type.Literal('custom')], {
        description: 'desired version',
        default: 'stable',
      }),
    ),
  },
  { ref: 'site_auto_upgrade', description: 'Auto Upgrade Settings' },
)

export type SiteAutoUpgrade = Static<typeof SiteAutoUpgradeSchema>

export const SiteEngagementSchema = Type.Object(
  {
    dwell_tag_names: Type.Object({
      bounce: Type.String(),
      engaged: Type.String(),
      passerby: Type.String(),
      stationed: Type.String(),
    }),
    dwell_tags: Type.Optional(
      Type.Object(
        {
          bounce: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          engaged: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          passerby: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          stationed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        },
        {
          description:
            'add tags to visits within the duration (in seconds), available tags (passerby, bounce, engaged, stationed)',
        },
      ),
    ),
    hours: Type.Optional(
      Type.Object(
        {
          fri: Type.Optional(Type.String()),
          mon: Type.Optional(Type.String()),
          sta: Type.Optional(Type.String()),
          sun: Type.Optional(Type.String()),
          thu: Type.Optional(Type.String()),
          tue: Type.Optional(Type.String()),
          wed: Type.Optional(Type.String()),
        },
        {
          description:
            'hours of operation filter, the available days (mon, tue, wed, thu, fri, sat, sun). \n\n**Note**: If the dow is not defined then it’s treated as 00:00-23:59.',
        },
      ),
    ),
    max_dwell: Type.Optional(
      Type.Integer({
        maximum: 68400,
        description: 'max time, default is 43200(12h), max is 68400 (18h)',
        default: 43200,
      }),
    ),
    min_dwell: Type.Optional(Type.Integer({ minimum: 0, description: 'min time' })),
  },
  {
    ref: 'site_engagement',
    description:
      '**Note**: if hours does not exist, it’s treated as everyday of the week, 00:00-23:59. Currently we don’t allow multiple ranges for the same day\n\n**Note**: default values for `dwell_tags`: passerby (1,300) bounce (301, 14400) engaged (14401, 28800) stationed (28801, 42000)\n\n**Note**: default values for `dwell_tag_names`: passerby = “Passerby”, bounce = “Visitor”, engaged = “Associates”, stationed = “Assets”',
  },
)

export type SiteEngagement = Static<typeof SiteEngagementSchema>

export const SiteGatewaySchema = Type.Object(
  {
    admin_sshkeys: Type.Optional(
      Type.Array(Type.String(), {
        description: 'for SSR only, as direct root access is not allowed',
      }),
    ),
    app_probing: Type.Optional(
      Type.Object({
        apps: Type.Optional(Type.Array(Type.String())),
        custom_apps: Type.Optional(
          Type.Array(
            Type.Object({
              app_type: Type.Optional(Type.String()),
              hostname: Type.Optional(Type.Array(Type.String())),
              name: Type.Optional(Type.String()),
              protocol: Type.Optional(
                Type.Union([Type.Literal('http'), Type.Literal('tcp'), Type.Literal('udp')], {
                  default: 'http',
                }),
              ),
            }),
          ),
        ),
        enabled: Type.Optional(Type.Boolean()),
      }),
    ),
    app_usage: Type.Optional(
      Type.Boolean({ description: 'consumes uplink bandwidth, requires WA license' }),
    ),
    config_revert_timer: Type.Optional(
      Type.Number({
        minimum: 1,
        maximum: 30,
        description: 'he rollback timer for commit confirmed',
        default: 10,
      }),
    ),
    probe_hosts: Type.Optional(Type.Array(Type.String())),
    root_password: Type.Optional(Type.String({ description: 'for SRX only' })),
    security_log_source_address: Type.Optional(Type.String()),
    security_log_source_interface: Type.Optional(Type.String()),
  },
  { ref: 'site_gateway', description: 'Gateway Site settings' },
)

export type SiteGateway = Static<typeof SiteGatewaySchema>

export const SiteMxtunnelSchema = Type.Object(
  {
    ap_subnets: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of subnets where we allow AP to establish Mist Tunnels from',
      }),
    ),
    clusters: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(Type.String()),
          tunterm_hosts: Type.Optional(Type.Array(Type.String())),
        }),
        { description: 'for AP, how to connect to tunterm or radsecproxy' },
      ),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    hello_interval: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 300,
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries',
        default: 60,
      }),
    ),
    hello_retries: Type.Optional(Type.Integer({ minimum: 2, maximum: 30, default: 7 })),
    hosts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    mtu: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1500,
        description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        default: 0,
      }),
    ),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    protocol: Type.Optional(Type.Union([Type.Literal('udp'), Type.Literal('ip')])),
    radsec: Type.Optional(
      Type.Object({
        acct_servers: Type.Optional(Type.Array(AcctServerSchema)),
        auth_servers: Type.Optional(Type.Array(AuthServerSchema)),
        enabled: Type.Optional(Type.Boolean()),
        use_mxedge: Type.Optional(Type.Boolean()),
      }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    vlan_ids: Type.Optional(
      Type.Array(Type.Union([Type.Integer(), Type.String()]), {
        description: 'list of vlan_ids that will be use',
      }),
    ),
  },
  { ref: 'site_mxtunnel', description: 'Site MxTunnel' },
)

export type SiteMxtunnel = Static<typeof SiteMxtunnelSchema>

export const SiteOccupancyAnalyticsSchema = Type.Object(
  {
    assets_enabled: Type.Optional(
      Type.Boolean({
        description:
          'indicate whether named BLE assets should be included in the zone occupancy calculation',
        default: false,
      }),
    ),
    clients_enabled: Type.Optional(
      Type.Boolean({
        description:
          'indicate whether connected WiFi clients should be included in the zone occupancy calculation',
        default: true,
      }),
    ),
    min_duration: Type.Optional(Type.Integer({ description: 'minimum duration', default: 3000 })),
    sdkclients_enabled: Type.Optional(
      Type.Boolean({
        description:
          'indicate whether SDK clients should be included in the zone occupancy calculation',
        default: false,
      }),
    ),
    unconnected_clients_enabled: Type.Optional(
      Type.Boolean({
        description:
          'indicate whether unconnected WiFi clients should be included in the zone occupancy calculation',
        default: false,
      }),
    ),
  },
  { ref: 'site_occupancy_analytics', description: 'Occupancy Analytics settings' },
)

export type SiteOccupancyAnalytics = Static<typeof SiteOccupancyAnalyticsSchema>

export const SiteRogueSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether or not rogue detection is enabled' }),
    ),
    honeypot_enabled: Type.Optional(
      Type.Boolean({ description: 'whether or not honeypot detection is enabled' }),
    ),
    min_duration: Type.Optional(
      Type.Integer({
        maximum: 59,
        description: 'minimum duration for a bssid to be considered rogue',
        default: 10,
      }),
    ),
    min_rssi: Type.Optional(
      Type.Integer({
        minimum: -85,
        description: 'minimum RSSI for an AP to be considered rogue (ignoring APs that’s far away)',
        default: -80,
      }),
    ),
    whitelisted_bssids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of BSSIDs to whitelist. Ex: "cc-:8e-:6f-:d4-:bf-:16", "cc-8e-6f-d4-bf-16", "cc-73-*", "cc:82:*"',
      }),
    ),
    whitelisted_ssids: Type.Optional(
      Type.Array(Type.String(), { description: 'list of SSIDs to whitelist' }),
    ),
  },
  { ref: 'site_rogue', description: 'Rogue site settings' },
)

export type SiteRogue = Static<typeof SiteRogueSchema>

export const SiteSsrSchema = Type.Object(
  {
    conductor_hosts: Type.Optional(Type.Array(Type.String({ examples: ['"1.1.1.1", "2.2.2.2"'] }))),
    disable_stats: Type.Optional(Type.Boolean()),
  },
  { ref: 'site_ssr', description: '' },
)

export type SiteSsr = Static<typeof SiteSsrSchema>

export const SiteSwitchSchema = Type.Object(
  {
    ap_affinity_threshold: Type.Optional(
      Type.Integer({
        description:
          'ap_affinity_threshold ap_affinity_threshold can be added as a field under site/setting. By default this value is set to 12. If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
        default: 10,
      }),
    ),
    config_revert_timer: Type.Optional(
      Type.Number({
        minimum: 1,
        maximum: 30,
        description: 'the rollback timer for commit confirmed',
        default: 10,
      }),
    ),
    dhcp_option_fqdn: Type.Optional(
      Type.Boolean({
        description: 'Enable to provide the FQDN with DHCP option 81',
        default: false,
      }),
    ),
    mxedge_proxy_host: Type.Optional(Type.String()),
    mxedge_proxy_port: Type.Optional(Type.Integer({ default: 2222 })),
    protect_re: Type.Optional(
      Type.Object(
        {
          allowed_services: Type.Optional(
            Type.Array(Type.String({ examples: ['["snmp", "icmp"]'] }), {
              description: "optionally, services we'll allow",
            }),
          ),
          custom: Type.Optional(
            Type.Array(
              Type.Object({
                port_range: Type.Optional(
                  Type.String({
                    minLength: 0,
                    maxLength: 6553,
                    description: 'matched dst port, `0` means any',
                  }),
                ),
                protocol: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('tcp'),
                      Type.Literal('udp'),
                      Type.Literal('icmp'),
                      Type.Literal('any'),
                    ],
                    { default: 'any' },
                  ),
                ),
                subnets: Type.Optional(Type.Array(Type.String())),
              }),
            ),
          ),
          enabled: Type.Optional(
            Type.Boolean({
              description:
                'when enabled, all traffic that is not essential to our operation will be dropped\ne.g. ntp / dns / traffic to mist will be allowed by default',
            }),
          ),
          trusted_hosts: Type.Optional(
            Type.Array(Type.String({ examples: ['["10.242.3.0/24"]'] }), {
              description:
                "when `enabled`==`true`, all traffic that is not essential to our operation will be dropped (e.g. if dhcpd is enabled, we'll make sure it works)",
            }),
          ),
        },
        { description: 'restrict inbound-traffic to host  (draft)' },
      ),
    ),
    root_password: Type.Optional(Type.String()),
    use_mxedge_proxy: Type.Optional(Type.Boolean({ description: 'to use mxedge as proxy' })),
  },
  { ref: 'site_switch', description: 'Switch site settings' },
)

export type SiteSwitch = Static<typeof SiteSwitchSchema>

export const SiteWidsSchema = Type.Object(
  {
    repeated_auth_failures: Type.Optional(
      Type.Object({
        duration: Type.Optional(
          Type.Number({
            description:
              'window where a trigger will be detected and action to be taken (in seconds)',
          }),
        ),
        threshold: Type.Optional(Type.Integer({ description: 'count of events to trigger' })),
      }),
    ),
  },
  { ref: 'site_wids', description: 'WIDS site settings' },
)

export type SiteWids = Static<typeof SiteWidsSchema>

export const SiteWifiSchema = Type.Object(
  {
    cisco_enabled: Type.Optional(Type.Boolean()),
    disable_11k: Type.Optional(
      Type.Boolean({ description: 'whether to disable 11k', default: false }),
    ),
    disable_radios_when_power_constrained: Type.Optional(Type.Boolean()),
    enable_arp_spoof_check: Type.Optional(
      Type.Boolean({
        description: 'when proxy_arp is enabled, check for arp spoofing.',
        default: false,
      }),
    ),
    enable_channel_144: Type.Optional(
      Type.Boolean({
        description: 'whether to enable channel 144 (some older clients may not support it)',
        default: false,
      }),
    ),
    enable_shared_radio_scanning: Type.Optional(Type.Boolean()),
    enable_vna: Type.Optional(
      Type.Boolean({
        description: 'enable Virtual Network Assistant (using SUB-VNA license)',
        default: false,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'enable WIFI feature (using SUB-MAN license)', default: true }),
    ),
    locate_connected: Type.Optional(
      Type.Boolean({ description: 'whether to locate connected clients', default: false }),
    ),
    locate_unconnected: Type.Optional(
      Type.Boolean({ description: 'whether to locate unconnected clients', default: false }),
    ),
    mesh_allow_dfs: Type.Optional(
      Type.Boolean({
        description:
          'whether to allow Mesh to use DFS channels. For DFS channels, Remote Mesh AP would have to do CAC when scanning for new Base AP, which is slow and will distrupt the connection. If roaming is desired, keep it disabled.',
        default: false,
      }),
    ),
    mesh_enable_crm: Type.Optional(Type.Boolean({ description: 'used to enable/disable CRM' })),
    mesh_enabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable Mesh feature for the site', default: false }),
    ),
    mesh_psk: Type.Optional(
      Type.String({
        description: 'optional passphrase of mesh networking, default is generated randomly',
      }),
    ),
    mesh_ssid: Type.Optional(
      Type.String({ description: 'optional ssid of mesh networking, default is based on site_id' }),
    ),
    proxy_arp: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'default / enabled / disabled',
      }),
    ),
  },
  { ref: 'site_wifi', description: 'Wi-Fi site settings' },
)

export type SiteWifi = Static<typeof SiteWifiSchema>

export const SiteZoneOccupancyAlertSchema = Type.Object(
  {
    email_notifiers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of email addresses to send email notifications when the alert threshold is reached',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'indicate whether zone occupancy alert is enabled for the site',
        default: false,
      }),
    ),
    threshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 30,
        description:
          'sending zone-occupancy-alert webhook message only if a zone stays non-compliant (i.e. actual occupancy > occupancy_limit) for a minimum duration specified in the threshold, in minutes',
        default: 5,
      }),
    ),
  },
  { ref: 'site_zone_occupancy_alert', description: 'Zone Occupancy alert site settings' },
)

export type SiteZoneOccupancyAlert = Static<typeof SiteZoneOccupancyAlertSchema>

export const SiteSettingSchema = Type.Object(
  {
    additional_config_cmds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'additional CLI commands to append to the generated switches config ',
      }),
    ),
    analytic: Type.Optional(
      Type.Object({
        enabled: Type.Optional(
          Type.Boolean({
            description: 'enable Advanced Analytic feature (using SUB-ANA license)',
            default: false,
          }),
        ),
      }),
    ),
    ap_matching: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        rules: Type.Optional(
          Type.Array(
            Type.Object({
              match_model: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              port_config: Type.Optional(
                Type.Record(Type.String(), ApPortConfigSchema, {
                  description: 'The property key is the interface(s) (e.g. "eth1,eth2")',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    ap_port_config: Type.Optional(
      Type.Object({
        model_specific: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Record(Type.String(), ApPortConfigSchema, {
              description: 'the property key is the interface(s) (e.g. "eth1,eth2")',
            }),
            { description: 'the property key is the AP model (e.g "AP32")' },
          ),
        ),
      }),
    ),
    auto_placement: Type.Optional(
      Type.Object(
        {
          orientation: Type.Optional(Type.Number()),
          x: Type.Optional(Type.Number()),
          y: Type.Optional(Type.Number()),
        },
        { description: "if we're able to determine its x/y/orientation, this will be populated" },
      ),
    ),
    auto_preemption: Type.Optional(AutoPreemptionSchema),
    auto_upgrade: Type.Optional(SiteAutoUpgradeSchema),
    blacklist_url: Type.Optional(Type.String({ readOnly: true })),
    ble_config: Type.Optional(ApBleSchema),
    config_auto_revert: Type.Optional(
      Type.Boolean({ description: 'whether to enable ap auto config revert', default: false }),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    device_updown_threshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 30,
        description:
          'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
        default: 0,
      }),
    ),
    dns_servers: Type.Optional(Type.Array(Type.String(), { description: 'list of NTP servers' })),
    dns_suffix: Type.Optional(Type.Array(Type.String(), { description: 'list of NTP servers' })),
    enable_channel_144: Type.Optional(
      Type.Boolean({
        description: 'whether to enable channel 144 (some older clients may not support it)',
        default: false,
      }),
    ),
    engagement: Type.Optional(SiteEngagementSchema),
    evpn_options: Type.Optional(JunosEvpnOptionsSchema),
    flags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'name/val pair objects for location engine to use',
      }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    gateway_additional_config_cmds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
      }),
    ),
    gateway_mgmt: Type.Optional(SiteGatewaySchema),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    led: Type.Optional(ApLedSchema),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    mxedge: Type.Optional(
      Type.Object(
        { mist_das: Type.Optional(MxedgeDasSchema), radsec: Type.Optional(MxclusterRadsecSchema) },
        { description: 'site mist edges form a cluster of radsecproxy servers' },
      ),
    ),
    mxedge_mgmt: Type.Optional(MxedgeMgmtSchema),
    mxtunnels: Type.Optional(SiteMxtunnelSchema),
    networks: Type.Optional(
      Type.Record(Type.String(), JunosNetworksSchema, {
        description: 'the property key is the network name',
      }),
    ),
    ntp_servers: Type.Optional(Type.Array(Type.String(), { description: 'list of NTP servers' })),
    occupancy: Type.Optional(SiteOccupancyAnalyticsSchema),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    ospf_areas: Type.Optional(
      Type.Record(Type.String(), JunosOspfAreasSchema, {
        description: 'the property key is the OSPF area',
      }),
    ),
    persist_config_on_device: Type.Optional(
      Type.Boolean({ description: 'whether to store the config on AP', default: false }),
    ),
    port_usages: Type.Optional(
      Type.Object(
        { dynamic: Type.Optional(JunosPortUsagesDynamicSchema) },
        {
          additionalProperties: JunosPortUsagesSchema,
          description: 'the property key is the port usage name',
        },
      ),
    ),
    proxy: Type.Optional(
      Type.Object(
        { url: Type.Optional(Type.String()) },
        { description: 'Proxy Configuration for APs and Site Edges to talk to Mist' },
      ),
    ),
    radio_config: Type.Optional(ApRadioSchema),
    radius_config: Type.Optional(JunosRadiusConfigSchema),
    remote_syslog: Type.Optional(RemoteSyslogSchema),
    report_gatt: Type.Optional(
      Type.Boolean({
        description:
          'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
        default: false,
      }),
    ),
    rogue: Type.Optional(SiteRogueSchema),
    rtsa: Type.Optional(
      Type.Object(
        {
          app_waking: Type.Optional(Type.Boolean({ default: false })),
          disable_dead_reckoning: Type.Optional(Type.Boolean()),
          disable_pressure_sensor: Type.Optional(Type.Boolean()),
          enabled: Type.Optional(Type.Boolean()),
          track_asset: Type.Optional(Type.Boolean({ description: 'asset tracking related' })),
        },
        { description: 'managed mobility' },
      ),
    ),
    simple_alert: Type.Optional(SimpleAlertSchema),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    skyatp: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        send_ip_mac_mapping: Type.Optional(Type.Boolean()),
      }),
    ),
    srx_app: Type.Optional(
      Type.Object({ enabled: Type.Optional(Type.Boolean({ default: false })) }),
    ),
    ssh_keys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
      }),
    ),
    ssr: Type.Optional(SiteSsrSchema),
    status_portal: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        hostnames: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    switch_matching: Type.Optional(
      Type.Object({
        additional_config_cmds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'additional CLI commands to append if this rule matches\nNOTE: no check is done',
          }),
        ),
        enabled: Type.Optional(Type.Boolean({ default: false })),
        rules: Type.Optional(
          Type.Array(
            Type.Object({
              additionalProperty: Type.Optional(
                Type.String({
                  description:
                    'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
                }),
              ),
              match_model: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              port_config: Type.Optional(
                Type.Record(Type.String(), Type.Object({ usage: Type.Optional(Type.String()) }), {
                  description:
                    'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    switch_mgmt: Type.Optional(SiteSwitchSchema),
    track_anonymous_devices: Type.Optional(
      Type.Boolean({
        description: 'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
        default: false,
      }),
    ),
    tunterm_monitoring: Type.Optional(Type.Array(SiteTuntermMonitoringSchema)),
    tunterm_monitoring_disabled: Type.Optional(Type.Boolean()),
    vars: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'the property key is the var name' })),
    ),
    vna: Type.Optional(
      Type.Object({
        enabled: Type.Optional(
          Type.Boolean({
            description:
              'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
            default: false,
          }),
        ),
      }),
    ),
    vrf_instances: Type.Optional(
      Type.Record(Type.String(), JunosVrfInstanceSchema, {
        description: 'the property key is the network name',
      }),
    ),
    vrrp_groups: Type.Optional(
      Type.Record(Type.String(), JunosVrrpGroupSchema, {
        description: 'the property key is the vrrp group',
      }),
    ),
    wan_vna: Type.Optional(
      Type.Object({ enabled: Type.Optional(Type.Boolean({ default: false })) }),
    ),
    watched_station_url: Type.Optional(Type.String({ readOnly: true })),
    whitelist_url: Type.Optional(Type.String({ readOnly: true })),
    wids: Type.Optional(SiteWidsSchema),
    wifi: Type.Optional(SiteWifiSchema),
    wired_vna: Type.Optional(
      Type.Object({ enabled: Type.Optional(Type.Boolean({ default: false })) }),
    ),
    zone_occupancy_alert: Type.Optional(SiteZoneOccupancyAlertSchema),
  },
  { ref: 'site_setting', description: 'Site Settings' },
)

export type SiteSetting = Static<typeof SiteSettingSchema>

export const SitegroupSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String(),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    site_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'sitegroup', description: 'Sites Group' },
)

export type Sitegroup = Static<typeof SitegroupSchema>

export const SitetemplateSchema = Type.Object(
  {
    auto_upgrade: Type.Optional(
      Type.Object({
        day_of_week: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.Boolean()),
        time_of_day: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
      }),
    ),
    name: Type.Optional(Type.String()),
    vars: Type.Optional(
      Type.Object({
        SSID_STR: Type.Optional(Type.String()),
        VLAN_ID: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'sitetemplate' },
)

export type Sitetemplate = Static<typeof SitetemplateSchema>

export const SleClassifierSummarySchema = Type.Object(
  {
    classifier: Type.Object({
      impact: Type.Object({ num_aps: Type.Number(), num_users: Type.Number() }),
      interval: Type.Number(),
      name: Type.String({ minLength: 1 }),
      samples: Type.Object({
        degraded: Type.Array(Type.Number()),
        duration: Type.Array(Type.Number()),
        total: Type.Array(Type.Number()),
      }),
      x_label: Type.String({ minLength: 1 }),
      y_label: Type.String({ minLength: 1 }),
    }),
    end: Type.Number(),
    failures: Type.Array(Type.Object({})),
    impact: Type.Object({
      num_aps: Type.Number(),
      num_users: Type.Number(),
      total_aps: Type.Number(),
      total_users: Type.Number(),
    }),
    metric: Type.String({ minLength: 1 }),
    start: Type.Number(),
  },
  { ref: 'sle_classifier_summary', description: '' },
)

export type SleClassifierSummary = Static<typeof SleClassifierSummarySchema>

export const SleHistogramSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        range: Type.Optional(Type.Array(Type.Union([Type.Number(), Type.Null()]))),
        value: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    end: Type.Number(),
    metric: Type.String({ minLength: 1 }),
    start: Type.Number(),
    x_label: Type.String({ minLength: 1 }),
    y_label: Type.String({ minLength: 1 }),
  },
  { ref: 'sle_histogram', description: '' },
)

export type SleHistogram = Static<typeof SleHistogramSchema>

export const SleImpactSummarySchema = Type.Object(
  {
    ap: Type.Array(
      Type.Object({
        ap_mac: Type.String({ minLength: 1 }),
        degraded: Type.Number(),
        duration: Type.Number(),
        name: Type.String({ minLength: 1 }),
        total: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    band: Type.Array(
      Type.Object({
        band: Type.String({ minLength: 1 }),
        degraded: Type.Number(),
        duration: Type.Number(),
        name: Type.String({ minLength: 1 }),
        total: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    classifier: Type.String(),
    device_os: Type.Array(
      Type.Object({
        degraded: Type.Number(),
        device_os: Type.String(),
        duration: Type.Number(),
        name: Type.String({ minLength: 1 }),
        total: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    device_type: Type.Array(
      Type.Object({
        degraded: Type.Number(),
        device_type: Type.String(),
        duration: Type.Number(),
        name: Type.String({ minLength: 1 }),
        total: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    end: Type.Number(),
    failure: Type.String(),
    metric: Type.String({ minLength: 1 }),
    start: Type.Number(),
    wlan: Type.Array(
      Type.Object({
        degraded: Type.Number(),
        duration: Type.Number(),
        name: Type.String({ minLength: 1 }),
        total: Type.Number(),
        wlan_id: Type.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
  },
  { ref: 'sle_impact_summary', description: '' },
)

export type SleImpactSummary = Static<typeof SleImpactSummarySchema>

export const SleImpactedApplicationsSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Array(
        Type.Object({
          app: Type.Optional(Type.String()),
          degraded: Type.Optional(Type.Integer()),
          duration: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String()),
          threshold: Type.Optional(Type.Integer()),
          total: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    classifier: Type.Optional(Type.String()),
    end: Type.Optional(Type.Integer()),
    failure: Type.Optional(Type.String()),
    limit: Type.Optional(Type.String()),
    metric: Type.Optional(Type.String()),
    page: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'sle_impacted_applications' },
)

export type SleImpactedApplications = Static<typeof SleImpactedApplicationsSchema>

export const SleImpactedApsSchema = Type.Object(
  {
    aps: Type.Array(
      Type.Object({
        ap_mac: Type.String({ minLength: 1 }),
        degraded: Type.Number(),
        duration: Type.Number(),
        name: Type.String({ minLength: 1 }),
        total: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    classifier: Type.String(),
    end: Type.Number(),
    failure: Type.String(),
    limit: Type.Number(),
    metric: Type.String({ minLength: 1 }),
    page: Type.Number(),
    start: Type.Number(),
    total_count: Type.Number(),
  },
  { ref: 'sle_impacted_aps', description: '' },
)

export type SleImpactedAps = Static<typeof SleImpactedApsSchema>

export const SleImpactedChassisSchema = Type.Object(
  {
    chassis: Type.Optional(
      Type.Array(
        Type.Object({
          chassis: Type.Optional(Type.String()),
          degraded: Type.Optional(Type.Number()),
          duration: Type.Optional(Type.Number()),
          role: Type.Optional(Type.String()),
          switch_mac: Type.Optional(Type.String()),
          switch_name: Type.Optional(Type.String()),
          total: Type.Optional(Type.Number()),
        }),
      ),
    ),
    classifier: Type.Optional(Type.String()),
    end: Type.Optional(Type.Integer()),
    failure: Type.Optional(Type.String()),
    limit: Type.Optional(Type.Integer()),
    metric: Type.Optional(Type.String()),
    page: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'sle_impacted_chassis' },
)

export type SleImpactedChassis = Static<typeof SleImpactedChassisSchema>

export const SleImpactedClientsSchema = Type.Object(
  {
    classifier: Type.Optional(Type.String()),
    clients: Type.Optional(
      Type.Array(
        Type.Object({
          degraded: Type.Optional(Type.Integer()),
          duration: Type.Optional(Type.Integer()),
          mac: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          switches: Type.Optional(
            Type.Array(
              Type.Object({
                interfaces: Type.Optional(Type.Array(Type.String())),
                switch_mac: Type.Optional(Type.String()),
                switch_name: Type.Optional(Type.String()),
              }),
            ),
          ),
          total: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    end: Type.Optional(Type.Integer()),
    failure: Type.Optional(Type.String()),
    limit: Type.Optional(Type.Integer()),
    metric: Type.Optional(Type.String()),
    page: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'sle_impacted_clients' },
)

export type SleImpactedClients = Static<typeof SleImpactedClientsSchema>

export const SleImpactedGatewaysSchema = Type.Object(
  {
    classifier: Type.Optional(Type.String()),
    end: Type.Optional(Type.Integer()),
    failure: Type.Optional(Type.String()),
    gateways: Type.Optional(
      Type.Array(
        Type.Object({
          degraded: Type.Optional(Type.Number()),
          duration: Type.Optional(Type.Integer()),
          gateway_mac: Type.Optional(Type.String()),
          gateway_model: Type.Optional(Type.String()),
          gateway_version: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          total: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    limit: Type.Optional(Type.Integer()),
    metric: Type.Optional(Type.String()),
    page: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'sle_impacted_gateways' },
)

export type SleImpactedGateways = Static<typeof SleImpactedGatewaysSchema>

export const SleImpactedInterfacesSchema = Type.Object(
  {
    classifier: Type.Optional(Type.String()),
    end: Type.Optional(Type.Integer()),
    failure: Type.Optional(Type.String()),
    interfaces: Type.Optional(
      Type.Array(
        Type.Object({
          degraded: Type.Optional(Type.Number()),
          duration: Type.Optional(Type.Number()),
          interface_name: Type.Optional(Type.String()),
          switch_mac: Type.Optional(Type.String()),
          switch_name: Type.Optional(Type.String()),
          total: Type.Optional(Type.Number()),
        }),
      ),
    ),
    limit: Type.Optional(Type.Integer()),
    metric: Type.Optional(Type.String()),
    page: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'sle_impacted_interfaces' },
)

export type SleImpactedInterfaces = Static<typeof SleImpactedInterfacesSchema>

export const SleImpactedSwitchesSchema = Type.Object(
  {
    classifier: Type.Optional(Type.String()),
    end: Type.Optional(Type.Integer()),
    failure: Type.Optional(Type.String()),
    limit: Type.Optional(Type.Integer()),
    metric: Type.Optional(Type.String()),
    page: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    switches: Type.Optional(
      Type.Array(
        Type.Object({
          degraded: Type.Optional(Type.Number()),
          duration: Type.Optional(Type.Number()),
          interface: Type.Optional(Type.Array(Type.String())),
          name: Type.Optional(Type.String()),
          switch_mac: Type.Optional(Type.String()),
          switch_model: Type.Optional(Type.String()),
          switch_version: Type.Optional(Type.String()),
          total: Type.Optional(Type.Number()),
        }),
      ),
    ),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'sle_impacted_switches' },
)

export type SleImpactedSwitches = Static<typeof SleImpactedSwitchesSchema>

export const SleImpactedUsersSchema = Type.Object(
  {
    classifier: Type.String(),
    end: Type.Number(),
    failure: Type.String(),
    limit: Type.Number(),
    metric: Type.String({ minLength: 1 }),
    page: Type.Number(),
    start: Type.Number(),
    total_count: Type.Number(),
    users: Type.Array(
      Type.Object({
        ap_mac: Type.String({ minLength: 1 }),
        ap_name: Type.String({ minLength: 1 }),
        degraded: Type.Number(),
        device_os: Type.String({ minLength: 1 }),
        device_type: Type.String({ minLength: 1 }),
        duration: Type.Number(),
        mac: Type.String({ minLength: 1 }),
        name: Type.String({ minLength: 1 }),
        ssid: Type.String({ minLength: 1 }),
        total: Type.Number(),
        wlan_id: Type.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
  },
  { ref: 'sle_impacted_users', description: '' },
)

export type SleImpactedUsers = Static<typeof SleImpactedUsersSchema>

export const SleSummarySchema = Type.Object(
  {
    classifiers: Type.Array(
      Type.Object({
        impact: Type.Optional(
          Type.Object({
            num_aps: Type.Number(),
            num_users: Type.Number(),
            total_aps: Type.Number(),
            total_users: Type.Number(),
          }),
        ),
        interval: Type.Number(),
        name: Type.String({ minLength: 1 }),
        samples: Type.Optional(
          Type.Object({
            degraded: Type.Array(Type.Number()),
            duration: Type.Array(Type.Number()),
            total: Type.Array(Type.Number()),
          }),
        ),
        x_label: Type.String({ minLength: 1 }),
        y_label: Type.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    end: Type.Number(),
    events: Type.Array(Type.Object({})),
    impact: Type.Object({
      num_aps: Type.Number(),
      num_users: Type.Number(),
      total_aps: Type.Number(),
      total_users: Type.Number(),
    }),
    sle: Type.Object({
      interval: Type.Number(),
      name: Type.String({ minLength: 1 }),
      samples: Type.Object({
        degraded: Type.Array(Type.Number()),
        total: Type.Array(Type.Number()),
        value: Type.Array(Type.Number()),
      }),
      x_label: Type.String({ minLength: 1 }),
      y_label: Type.String({ minLength: 1 }),
    }),
    start: Type.Number(),
  },
  { ref: 'sle_summary', description: '' },
)

export type SleSummary = Static<typeof SleSummarySchema>

export const SleThresholdSchema = Type.Object(
  {
    default: Type.Optional(Type.Number({ readOnly: true })),
    direction: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    maximum: Type.Optional(Type.Number()),
    metric: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    minimum: Type.Optional(Type.Number()),
    threshold: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    units: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
  },
  { ref: 'sle_threshold', description: '' },
)

export type SleThreshold = Static<typeof SleThresholdSchema>

export const SsoSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    custom_logout_url: Type.Optional(
      Type.String({
        description:
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
      }),
    ),
    default_role: Type.Optional(
      Type.String({
        description:
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      }),
    ),
    domain: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    idp_cert: Type.Optional(
      Type.String({
        description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
      }),
    ),
    idp_sign_algo: Type.Optional(
      Type.String({ description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion' }),
    ),
    idp_sso_url: Type.Optional(Type.String({ description: 'IDP Single-Sign-On URL' })),
    idp_type: Type.Optional(
      Type.Union([Type.Literal('saml'), Type.Literal('ldap'), Type.Literal('oauth')], {
        default: 'saml',
      }),
    ),
    ignore_unmatched_roles: Type.Optional(
      Type.Boolean({
        description:
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
      }),
    ),
    issuer: Type.Optional(Type.String({ description: 'if `idp_type`==`saml`. IDP issuer URL' })),
    ldap_base_dn: Type.Optional(Type.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_bind_dn: Type.Optional(Type.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_bind_password: Type.Optional(Type.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_certs: Type.Optional(Type.Array(Type.String(), { description: 'if `idp_type`==`ldap`' })),
    ldap_client_cert: Type.Optional(Type.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_client_key: Type.Optional(Type.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_group_attr: Type.Optional(Type.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_group_dn: Type.Optional(Type.String({ description: 'if `ldap_type`==`custom`' })),
    ldap_group_filter: Type.Optional(Type.String({ description: 'if `ldap_type`==`custom`' })),
    ldap_server_hosts: Type.Optional(
      Type.Array(Type.String(), { description: 'if `idp_type`==`ldap`' }),
    ),
    ldap_type: Type.Optional(
      Type.Union([Type.Literal('ad'), Type.Literal('okta'), Type.Literal('custom')], {
        description: 'if `idp_type`==`ldap`',
        default: 'ad',
      }),
    ),
    ldap_user_filter: Type.Optional(
      Type.String({
        description:
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    msp_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ description: 'name' }),
    nameid_format: Type.Optional(
      Type.Union([Type.Literal('email'), Type.Literal('unspecified')], {
        description: 'if `idp_type`==`saml`',
        default: 'email',
      }),
    ),
    oauth_cc_client_id: Type.Optional(
      Type.String({
        description: 'if `oauth_type`==`okta`, Client Credentials',
        examples: ['e60da615-7def-4c5a-8196-43675f45e174'],
      }),
    ),
    oauth_cc_client_secret: Type.Optional(
      Type.String({
        description:
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
        examples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'],
      }),
    ),
    oauth_discovery_url: Type.Optional(Type.String({ description: 'if `idp_type`==`oauth`' })),
    oauth_ropc_client_id: Type.Optional(
      Type.String({
        description: 'ropc = Resource Owner Password Credentials',
        examples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'],
      }),
    ),
    oauth_ropc_secret: Type.Optional(
      Type.String({
        description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
        examples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'],
      }),
    ),
    oauth_tenant_id: Type.Optional(
      Type.String({
        description: 'if `oauth_type`==`okta`, oauth_tenant_id',
        examples: ['dev-88336535'],
      }),
    ),
    oauth_type: Type.Optional(
      Type.Union([Type.Literal('azure'), Type.Literal('okta')], { default: 'azure' }),
    ),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    role_attr_extraction: Type.Optional(
      Type.String({
        description:
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
      }),
    ),
    role_attr_from: Type.Optional(
      Type.String({
        description: ' name of the attribute in SAML Assertion to extract role from',
        default: 'role',
      }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    type: Type.Optional(Type.String()),
  },
  { ref: 'sso', description: 'SSO' },
)

export type Sso = Static<typeof SsoSchema>

export const SsoroleSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    msp_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String(),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    privileges: Type.Array(PrivilegesSchema, { minItems: 1, uniqueItems: true }),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  },
  { ref: 'ssorole', description: 'SSO Role response' },
)

export type Ssorole = Static<typeof SsoroleSchema>

export const SsrUpgradeResponseSchema = Type.Object(
  {
    channel: Type.String({ minLength: 1 }),
    counts: Type.Object({
      failed: Type.Integer(),
      queued: Type.Integer(),
      success: Type.Integer(),
      upgrading: Type.Integer(),
    }),
    device_type: Type.String(),
    id: Type.String({ minLength: 1 }),
    status: Type.String({ minLength: 1 }),
    strategy: Type.String({ minLength: 1 }),
    versions: Type.Object({}),
  },
  { ref: 'ssr_upgrade_response', description: '' },
)

export type SsrUpgradeResponse = Static<typeof SsrUpgradeResponseSchema>

export const StatsAssetSchema = Type.Object(
  {
    battery_voltage: Type.Optional(Type.Number({ description: 'battery voltage, in mV' })),
    eddystone_uid_instance: Type.Optional(Type.String()),
    eddystone_uid_namespace: Type.Optional(Type.String()),
    eddystone_url_url: Type.Optional(Type.String()),
    ibeacon_major: Type.Optional(Type.Integer()),
    ibeacon_minor: Type.Optional(Type.Integer()),
    ibeacon_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    last_seen: Type.Optional(Type.Number({ description: 'last seen timestamp' })),
    mac: Type.String({ description: 'bluetooth MAC' }),
    map_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'map where the device belongs to' }),
    ),
    name: Type.Optional(Type.String({ description: 'name / label of the device' })),
    rssizones: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ format: 'uuid' })),
          since: Type.Optional(Type.Number()),
        }),
        { description: 'only send this for individual asset stat' },
      ),
    ),
    x: Type.Optional(Type.Number({ description: 'x in pixel' })),
    y: Type.Optional(Type.Number({ description: 'y in pixel' })),
    zones: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ format: 'uuid' })),
          since: Type.Optional(Type.Number()),
        }),
        { description: 'only send this for individual asset stat' },
      ),
    ),
  },
  { ref: 'stats_asset', description: 'Asset statistics' },
)

export type StatsAsset = Static<typeof StatsAssetSchema>

export const StatsBeaconSchema = Type.Array(
  Type.Object({
    battery_voltage: Type.Optional(Type.Number({ description: 'battery voltage, in mV' })),
    eddystone_instance: Type.Optional(Type.String()),
    eddystone_namespace: Type.Optional(Type.String()),
    last_seen: Type.Number(),
    mac: Type.String(),
    map_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    power: Type.Integer(),
    type: Type.String(),
    x: Type.Number(),
    y: Type.Number(),
  }),
  { ref: 'stats_beacon', minItems: 1, uniqueItems: true, description: 'Beacon statistics' },
)

export type StatsBeacon = Static<typeof StatsBeaconSchema>

export const StatsBgpSchema = Type.Object(
  {
    for_overlay: Type.Optional(Type.Boolean({ description: 'if this is created for overlay' })),
    local_as: Type.Optional(Type.Integer({ description: 'AS' })),
    mac: Type.Optional(Type.String({ description: 'router mac address' })),
    neighbor: Type.Optional(Type.String()),
    neighbor_as: Type.Optional(Type.Integer()),
    neighbor_mac: Type.Optional(
      Type.String({ description: "if it's another device in the same org" }),
    ),
    org_id: Type.Optional(Type.String({ description: 'router org ID' })),
    rx_pkts: Type.Optional(Type.Integer()),
    rx_routes: Type.Optional(Type.Integer({ description: 'number of received routes' })),
    site_id: Type.Optional(Type.String({ description: 'router site ID' })),
    state: Type.Optional(
      Type.Union([
        Type.Literal('idle'),
        Type.Literal('connect'),
        Type.Literal('active'),
        Type.Literal('open_sent'),
        Type.Literal('open_config'),
        Type.Literal('established'),
      ]),
    ),
    timestamp: Type.Optional(Type.Number()),
    tx_pkts: Type.Optional(Type.Integer()),
    tx_routes: Type.Optional(Type.Integer()),
    up: Type.Optional(Type.Boolean()),
    uptime: Type.Optional(Type.Integer()),
    vrf_name: Type.Optional(Type.String()),
  },
  { ref: 'stats_bgp' },
)

export type StatsBgp = Static<typeof StatsBgpSchema>

export const StatsCallSchema = Type.Object(
  {
    app: Type.Optional(Type.String()),
    audio_quality: Type.Optional(Type.Integer()),
    end_time: Type.Optional(Type.Integer()),
    mac: Type.Optional(Type.String()),
    meeting_id: Type.Optional(Type.String()),
    org_id: Type.Optional(Type.String()),
    rating: Type.Optional(Type.Integer()),
    screen_share_quality: Type.Optional(Type.Integer()),
    site_id: Type.Optional(Type.String()),
    start_time: Type.Optional(Type.Integer()),
    video_quality: Type.Optional(Type.Integer()),
  },
  { ref: 'stats_call' },
)

export type StatsCall = Static<typeof StatsCallSchema>

export const StatsClientSchema = Type.Object(
  {
    _ttl: Type.Number({ description: 'TTL of the validity of the stat' }),
    accuracy: Type.Optional(
      Type.Integer({ description: 'estimated clinet location accuracy, in meter' }),
    ),
    airespace_ifname: Type.Optional(Type.String()),
    airwatch: Type.Optional(
      Type.Object(
        { authorized: Type.Boolean() },
        { description: 'information if airwatch enabled' },
      ),
    ),
    ap_id: Type.String({ format: 'uuid', description: 'AP ID the client is connected to' }),
    ap_mac: Type.String({ description: 'AP the client is connected to' }),
    band: Type.Union([Type.Literal('24'), Type.Literal('5')]),
    channel: Type.Integer({ description: 'current channel' }),
    dual_band: Type.Boolean({
      description:
        'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
    }),
    family: Type.String({
      description:
        'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
    }),
    guest: Type.Optional(
      Type.Object(
        {
          authorized: Type.Optional(
            Type.Boolean({ description: 'whether this guest is authorized', default: false }),
          ),
          authorized_expiring_time: Type.Number({
            description: 'when the guest authorization will expire',
          }),
          authorized_time: Type.Number({ description: 'when the guest is authorized' }),
          company: Type.String(),
          email: Type.String(),
          field1: Type.String(),
          name: Type.String(),
        },
        { description: 'information about this portal' },
      ),
    ),
    hostname: Type.String({ description: 'hostname that we learned from sniffing DHCP' }),
    idle_time: Type.Number({
      description: 'how long, in seconds, has the client been idle (since the last RX packet)',
    }),
    ip: Type.String({ format: 'ipv4' }),
    ip6: Type.Optional(Type.String({ format: 'ipv6' })),
    is_guest: Type.Optional(
      Type.Boolean({ description: 'whether this is a guest', default: false }),
    ),
    key_mgmt: Type.String({ description: 'e.g. WPA2-PSK/CCMP' }),
    last_seen: Type.Number({ description: 'last seen timestamp' }),
    mac: Type.String({ description: 'client mac' }),
    manufacture: Type.String({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'estimated client location - map_id' }),
    ),
    model: Type.String({ description: 'device model, may be available if we can identify them' }),
    num_locating_aps: Type.Optional(
      Type.Integer({ description: 'number of APs used to locate this client' }),
    ),
    os: Type.String({ description: 'device os, through fingerprinting' }),
    power_saving: Type.Boolean({ description: 'if it’s currently in power-save mode' }),
    proto: Type.Union([
      Type.Literal('a'),
      Type.Literal('b'),
      Type.Literal('g'),
      Type.Literal('n'),
      Type.Literal('ac'),
      Type.Literal('ax'),
    ]),
    psk_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'PSK id (if multi-psk is used)' }),
    ),
    rssi: Type.Number({ description: 'signal strength' }),
    rx_bps: Type.Number({
      description: 'rate of receiving traffic from the clients, bits/seconds, last known',
    }),
    rx_bytes: Type.Number({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_packets: Type.Number({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_rate: Type.Number({ description: 'RX Rate, Mbps' }),
    rx_retries: Type.Number({ description: 'amount of rx retries' }),
    snr: Type.Number({ description: 'signal over noise' }),
    ssid: Type.String({ description: 'SSID the client is connected to' }),
    tx_bps: Type.Number({
      description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
    }),
    tx_bytes: Type.Number({
      description: 'amount of traffic sent to client since client connects',
    }),
    tx_packets: Type.Number({
      description: 'amount of traffic sent to client since client connects',
    }),
    tx_rate: Type.Number({ description: 'TX Rate, Mbps' }),
    tx_retries: Type.Number({ description: 'amount of tx retries' }),
    type: Type.Optional(
      Type.String({
        description:
          'client’s type, regular / vip / resource / blocked (if client object is created)',
      }),
    ),
    uptime: Type.Number({ description: 'how long, in seconds, has the client been connected' }),
    username: Type.String({
      description: 'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
    }),
    vlan_id: Type.Optional(
      Type.Integer({ description: 'vlan id, could be empty (from older AP)' }),
    ),
    wlan_id: Type.String({ format: 'uuid', description: 'WLAN ID the client is connected to' }),
    x: Type.Optional(Type.Number({ description: 'estimated client location in pixels' })),
    x_m: Type.Optional(Type.Number({ description: 'estimated client location in meter' })),
    y: Type.Optional(Type.Number({ description: 'estimated client location in pixels' })),
    y_m: Type.Optional(Type.Number({ description: 'estimated client location in meter' })),
  },
  { ref: 'stats_client', description: 'Client statistics' },
)

export type StatsClient = Static<typeof StatsClientSchema>

export const StatsClientDetailSchema = Type.Array(
  Type.Object({
    _ttl: Type.Number({ description: 'TTL of the validity of the stat' }),
    accuracy: Type.Optional(
      Type.Integer({ description: 'estimated client location accuracy, in meter' }),
    ),
    airespace_ifname: Type.Optional(Type.String()),
    airwatch: Type.Optional(
      Type.Object(
        { authorized: Type.Boolean() },
        { description: 'information if airwatch enabled' },
      ),
    ),
    ap_id: Type.String({ format: 'uuid', description: 'AP ID the client is connected to' }),
    ap_mac: Type.String({ description: 'AP the client is connected to' }),
    band: Type.Union([Type.Literal('24'), Type.Literal('5')]),
    channel: Type.Integer({ description: 'current channel' }),
    dual_band: Type.Boolean({
      description:
        'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
    }),
    family: Type.String({
      description:
        'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
    }),
    guest: Type.Optional(
      Type.Object(
        {
          authorized: Type.Optional(
            Type.Boolean({ description: 'whether this guest is authorized', default: false }),
          ),
          authorized_expiring_time: Type.Number({
            description: 'when the guest authorization will expire',
          }),
          authorized_time: Type.Number({ description: 'when the guest is authorized' }),
          company: Type.String(),
          email: Type.String(),
          field1: Type.String(),
          name: Type.String(),
        },
        { description: 'information about this portal' },
      ),
    ),
    hostname: Type.String({ description: 'hostname that we learned from sniffing DHCP' }),
    idle_time: Type.Number({
      description: 'how long, in seconds, has the client been idle (since the last RX packet)',
    }),
    ip: Type.String(),
    is_guest: Type.Optional(
      Type.Boolean({ description: 'whether this is a guest', default: false }),
    ),
    key_mgmt: Type.String({ description: 'e.g. WPA2-PSK/CCMP' }),
    last_seen: Type.Number({ description: 'last seen timestamp' }),
    mac: Type.String({ description: 'client mac' }),
    manufacture: Type.String({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'estimated client location - map_id' }),
    ),
    model: Type.String({ description: 'device model, may be available if we can identify them' }),
    num_locating_aps: Type.Optional(
      Type.Integer({ description: 'number of APs used to locate this client' }),
    ),
    os: Type.String({ description: 'device os, through fingerprinting' }),
    power_saving: Type.Boolean({ description: 'if it’s currently in power-save mode' }),
    proto: Type.Union([
      Type.Literal('a'),
      Type.Literal('b'),
      Type.Literal('g'),
      Type.Literal('n'),
      Type.Literal('ac'),
      Type.Literal('ax'),
    ]),
    psk_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'PSK id (if multi-psk is used)' }),
    ),
    rssi: Type.Number({ description: 'signal strength' }),
    rssizones: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ format: 'uuid' })),
          since: Type.Optional(Type.Integer()),
        }),
        { description: 'list of rssizone_id’s where client is in and since when (if known)' },
      ),
    ),
    rx_bps: Type.Number({
      description: 'rate of receiving traffic from the clients, bits/seconds, last known',
    }),
    rx_bytes: Type.Number({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_packets: Type.Number({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_rate: Type.Number({ description: 'RX Rate, Mbps' }),
    rx_retries: Type.Number({ description: 'amount of rx retries' }),
    snr: Type.Number({ description: 'signal over noise' }),
    ssid: Type.String({ description: 'SSID the client is connected to' }),
    tx_bps: Type.Number({
      description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
    }),
    tx_bytes: Type.Number({
      description: 'amount of traffic sent to client since client connects',
    }),
    tx_packets: Type.Number({
      description: 'amount of traffic sent to client since client connects',
    }),
    tx_rate: Type.Number({ description: 'TX Rate, Mbps' }),
    tx_retries: Type.Number({ description: 'amount of tx retries' }),
    type: Type.Optional(
      Type.String({
        description:
          'client’s type, regular / vip / resource / blocked (if client object is created)',
      }),
    ),
    uptime: Type.Number({ description: 'how long, in seconds, has the client been connected' }),
    username: Type.String({
      description: 'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
    }),
    vbeacons: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ format: 'uuid' })),
          since: Type.Optional(Type.Integer()),
        }),
        { description: 'list of beacon_id’s where the client is in and since when (if known)' },
      ),
    ),
    vlan_id: Type.Optional(
      Type.Integer({ description: 'vlan id, could be empty (from older AP)' }),
    ),
    wlan_id: Type.String({ format: 'uuid', description: 'WLAN ID the client is connected to' }),
    wxrule_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'current WxlanRule using for a Client or an authorized Guest (portal user). null if default rule is matched.',
      }),
    ),
    wxrule_usage: Type.Optional(
      Type.Array(
        Type.Object({
          tag_id: Type.Optional(Type.String({ format: 'uuid' })),
          usage: Type.Optional(Type.Integer()),
        }),
        { description: 'current WxlanRule usage per tag_id' },
      ),
    ),
    x: Type.Optional(Type.Number({ description: 'estimated clinet location in pixels' })),
    x_m: Type.Optional(Type.Number({ description: 'estimated client location in meter' })),
    y: Type.Optional(Type.Number({ description: 'estimated clinet location in pixels' })),
    y_m: Type.Optional(Type.Number({ description: 'estimated client location in meter' })),
    zones: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ format: 'uuid' })),
          since: Type.Optional(Type.Integer()),
        }),
        { description: 'list of zone_id’s where client is in and since when (if known)' },
      ),
    ),
  }),
  { ref: 'stats_client_detail', minItems: 1, uniqueItems: true, description: 'Client statistics' },
)

export type StatsClientDetail = Static<typeof StatsClientDetailSchema>

export const StatsClientWiredSchema = Type.Object(
  {
    _id: Type.Optional(Type.String({ minLength: 1 })),
    _ttl: Type.Optional(Type.Number({ description: 'TTL of the validity of the stat' })),
    auth_state: Type.Optional(
      Type.String({ minLength: 1, description: 'client authorization status' }),
    ),
    device_id: Type.Optional(
      Type.String({ minLength: 1, description: 'Device ID the client is connected to' }),
    ),
    eth_port: Type.Optional(
      Type.String({ minLength: 1, description: 'port on AP where the wired client is connected' }),
    ),
    last_seen: Type.Optional(Type.Number({ description: 'time when last Tx/Rx observed' })),
    mac: Type.String({ minLength: 1, description: 'client mac' }),
    rx_bytes: Type.Optional(
      Type.Number({ description: 'amount of traffic sent to client since client connects' }),
    ),
    rx_pkts: Type.Optional(
      Type.Number({ description: 'amount of traffic sent to client since client connects' }),
    ),
    site_id: Type.Optional(Type.String({ minLength: 1 })),
    tx_bytes: Type.Optional(
      Type.Number({
        description: '\tamount of traffic received from client since client connects',
      }),
    ),
    tx_pkts: Type.Optional(
      Type.Number({ description: 'amount of traffic received from client since client connects' }),
    ),
    uptime: Type.Optional(
      Type.Number({ description: 'how long, in seconds, has the client been connected' }),
    ),
    vlan_id: Type.Optional(Type.Number({ description: 'vlan id, could be empty' })),
  },
  { ref: 'stats_client_wired', description: '' },
)

export type StatsClientWired = Static<typeof StatsClientWiredSchema>

export const StatsDeviceApSchema = Type.Object(
  {
    ble_config: Type.Optional(
      Type.Object({
        beacon_rate: Type.Optional(Type.Integer()),
        beacon_rate_model: Type.Optional(Type.String()),
        beam_disabled: Type.Optional(Type.Array(Type.Integer())),
        power: Type.Optional(Type.Integer()),
        power_mode: Type.Optional(Type.String()),
      }),
    ),
    ble_stat: Type.Optional(
      Type.Object({
        beacon_rate: Type.Optional(Type.Integer()),
        eddystone_uid_enabled: Type.Optional(Type.Boolean()),
        eddystone_uid_freq_msec: Type.Optional(Type.Integer()),
        eddystone_uid_instance: Type.Optional(Type.String()),
        eddystone_uid_namespace: Type.Optional(Type.String()),
        eddystone_url_enabled: Type.Optional(Type.Boolean()),
        eddystone_url_freq_msec: Type.Optional(
          Type.Integer({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' }),
        ),
        eddystone_url_url: Type.Optional(Type.String()),
        ibeacon_enabled: Type.Optional(Type.Boolean()),
        ibeacon_major: Type.Optional(Type.Integer()),
        ibeacon_minor: Type.Optional(Type.Integer()),
        ibeacon_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        major: Type.Optional(Type.Integer()),
        minors: Type.Optional(Type.Array(Type.Integer())),
        power: Type.Optional(Type.Integer()),
        rx_bytes: Type.Optional(Type.Integer()),
        rx_pkts: Type.Optional(Type.Integer()),
        tx_bytes: Type.Optional(Type.Integer()),
        tx_pkts: Type.Optional(Type.Integer()),
        tx_resets: Type.Optional(Type.Integer({ description: 'resets due to tx hung' })),
        uuid: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    cert_expiry: Type.Optional(Type.Number()),
    env_stat: Type.Optional(
      Type.Object(
        {
          accel_x: Type.Optional(Type.Number()),
          accel_y: Type.Optional(Type.Number()),
          accel_z: Type.Optional(Type.Number()),
          ambient_temp: Type.Optional(Type.Integer()),
          attitude: Type.Optional(Type.Integer()),
          cpu_temp: Type.Optional(Type.Integer()),
          humidity: Type.Optional(Type.Integer()),
          magne_x: Type.Optional(Type.Number()),
          magne_y: Type.Optional(Type.Number()),
          magne_z: Type.Optional(Type.Number()),
          pressure: Type.Optional(Type.Integer()),
          vcore_voltage: Type.Optional(Type.Number()),
        },
        {
          description:
            'device environment, including CPU temperature, Ambient temperature, Humidity, Attitude, Pressure, Accelerometers, Magnetometers and vCore Voltage',
        },
      ),
    ),
    ext_ip: Type.Optional(Type.String()),
    fwupdate: Type.Optional(
      Type.Object({
        progress: Type.Optional(Type.Integer()),
        status: Type.Optional(Type.String()),
        status_id: Type.Optional(Type.Integer()),
        timestamp: Type.Optional(Type.Integer()),
      }),
    ),
    iot_stat: Type.Optional(
      Type.Object({ DI2: Type.Optional(Type.Object({ value: Type.Optional(Type.Integer()) })) }),
    ),
    ip: Type.Optional(Type.String()),
    ip_config: Type.Optional(
      Type.Object({
        dns: Type.Optional(Type.Array(Type.String())),
        dns_suffix: Type.Optional(Type.Array(Type.String())),
        gateway: Type.Optional(Type.String()),
        ip: Type.Optional(Type.String()),
        netmask: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    ip_stat: Type.Optional(
      Type.Object({
        dns: Type.Optional(Type.Array(Type.String())),
        dns_suffix: Type.Optional(Type.Array(Type.String())),
        gateway: Type.Optional(Type.String()),
        gateway6: Type.Optional(Type.String()),
        ip: Type.Optional(Type.String()),
        ip6: Type.Optional(Type.String()),
        ips: Type.Optional(
          Type.Record(
            Type.String(),
            Type.String({ description: 'the property key is the VLAN name' }),
          ),
        ),
        netmask: Type.Optional(Type.String()),
        netmask6: Type.Optional(Type.String()),
      }),
    ),
    l2tp_stat: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            sessions: Type.Optional(
              Type.Array(
                Type.Object({
                  local_sid: Type.Optional(
                    Type.Integer({
                      description:
                        'remote sessions id (dynamically unless Tunnel is said to be static)',
                    }),
                  ),
                  remote_id: Type.Optional(
                    Type.String({ description: 'WxlanTunnel Remote ID (user-configured)' }),
                  ),
                  remote_sid: Type.Optional(
                    Type.Integer({
                      description:
                        'remote sessions id (dynamically unless Tunnel is said to be static)',
                    }),
                  ),
                  state: Type.Optional(Type.String()),
                }),
                { minItems: 1, uniqueItems: true, description: 'list of sessions' },
              ),
            ),
            state: Type.Optional(
              Type.String({
                description:
                  'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
              }),
            ),
            uptime: Type.Optional(Type.Integer({ description: 'uptime' })),
            wxtunnel_id: Type.Optional(
              Type.String({ format: 'uuid', description: 'WxlanTunnel ID' }),
            ),
          },
          { description: 'the property key is the L2TP tunnel id' },
        ),
        { description: 'l2tp tunnel status (key is the wxtunnel_id)' },
      ),
    ),
    last_seen: Type.Optional(Type.Number({ description: 'last seen timestamp' })),
    last_trouble: Type.Optional(Type.Object({ code: Type.String(), timestamp: Type.Integer() })),
    led: Type.Optional(
      Type.Object({
        brightness: Type.Optional(Type.Integer()),
        enabled: Type.Optional(Type.Boolean()),
      }),
    ),
    lldp_stat: Type.Optional(
      Type.Object(
        {
          chassis_id: Type.Optional(Type.String()),
          lldp_med_supported: Type.Optional(
            Type.Boolean({ description: 'whether it support LLDP-MED' }),
          ),
          mgmt_addr: Type.Optional(
            Type.String({
              description: 'switch’s management address (if advertised), can be IPv4, IPv6, or MAC',
            }),
          ),
          port_desc: Type.Optional(
            Type.String({ description: 'port description, e.g. “2/20”, “Port 2 on Switch0”' }),
          ),
          power_allocated: Type.Optional(
            Type.Number({ description: 'in mW, provided/allocated by PSE' }),
          ),
          power_draw: Type.Optional(
            Type.Number({ description: 'in mW, total power needed by PD' }),
          ),
          power_request_count: Type.Optional(
            Type.Integer({
              description:
                'number of negotiations, if it keeps increasing, we don’t have a stable power',
            }),
          ),
          power_requested: Type.Optional(
            Type.Number({ description: 'in mW, the current power requested by PD' }),
          ),
          system_desc: Type.Optional(
            Type.String({
              description: 'description provided by switch, e.g. “HP J9729A 2920-48G-POE+ Switch”',
            }),
          ),
          system_name: Type.Optional(
            Type.String({ description: 'name of the switch, e.g. “TC2-OWL-Stack-01”' }),
          ),
        },
        { description: 'LLDP Stat (neighbor information, power negotiations)' },
      ),
    ),
    locating: Type.Optional(Type.Boolean()),
    locked: Type.Optional(
      Type.Boolean({
        description:
          'whether this AP is considered locked (placement / orientation has been vetted)',
      }),
    ),
    mac: Type.String({ description: 'device mac' }),
    map_id: Type.Optional(Type.String({ format: 'uuid' })),
    mesh_downlinks: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            band: Type.Optional(Type.String()),
            channel: Type.Optional(Type.Integer()),
            idle_time: Type.Optional(Type.Integer()),
            last_seen: Type.Optional(Type.Integer()),
            proto: Type.Optional(Type.String()),
            rssi: Type.Optional(Type.Integer()),
            rx_bps: Type.Optional(Type.Integer()),
            rx_bytes: Type.Optional(Type.Integer()),
            rx_packets: Type.Optional(Type.Integer()),
            rx_rate: Type.Optional(Type.Integer()),
            rx_retries: Type.Optional(Type.Integer()),
            site_id: Type.Optional(Type.String({ format: 'uuid' })),
            snr: Type.Optional(Type.Integer()),
            tx_bps: Type.Optional(Type.Integer()),
            tx_bytes: Type.Optional(Type.Integer()),
            tx_packets: Type.Optional(Type.Integer()),
            tx_rate: Type.Optional(Type.Integer()),
            tx_retries: Type.Optional(Type.Integer()),
          },
          { description: 'the property key is the mesh downlink id' },
        ),
      ),
    ),
    mesh_uplink: Type.Optional(
      Type.Object({
        band: Type.Optional(Type.String()),
        channel: Type.Optional(Type.Integer()),
        idle_time: Type.Optional(Type.Integer()),
        last_seen: Type.Optional(Type.Integer()),
        proto: Type.Optional(Type.String()),
        rssi: Type.Optional(Type.Integer()),
        rx_bps: Type.Optional(Type.Integer()),
        rx_bytes: Type.Optional(Type.Integer()),
        rx_packets: Type.Optional(Type.Integer()),
        rx_rate: Type.Optional(Type.Integer()),
        rx_retries: Type.Optional(Type.Integer()),
        snr: Type.Optional(Type.Integer()),
        tx_bps: Type.Optional(Type.Integer()),
        tx_bytes: Type.Optional(Type.Integer()),
        tx_packets: Type.Optional(Type.Integer()),
        tx_rate: Type.Optional(Type.Integer()),
        tx_retries: Type.Optional(Type.Integer()),
        uplink_ap_id: Type.Optional(Type.String({ format: 'uuid' })),
        uplink_site_id: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    model: Type.String({ description: 'device model' }),
    mount: Type.Optional(Type.String({ examples: ['faceup'] })),
    name: Type.Optional(Type.String()),
    num_clients: Type.Optional(
      Type.Integer({ description: 'how many wireless clients are currently connected' }),
    ),
    port_stat: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          full_duplex: Type.Optional(Type.Boolean()),
          rx_bytes: Type.Optional(Type.Number()),
          rx_errors: Type.Optional(Type.Number()),
          rx_pkts: Type.Optional(Type.Number()),
          speed: Type.Optional(Type.Integer()),
          tx_bytes: Type.Optional(Type.Number()),
          tx_pkts: Type.Optional(Type.Number()),
          up: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    power_budget: Type.Optional(
      Type.Number({ description: 'in mW, surplus if positie or deficit if negative' }),
    ),
    power_src: Type.Optional(
      Type.String({ description: 'DC Input / PoE 802.3at / PoE 802.3af / LLDP / ? (unknown)' }),
    ),
    radio_config: Type.Optional(
      Type.Object({
        band_24: Type.Optional(
          Type.Object({
            bandwidth: Type.Optional(Type.Number()),
            channel: Type.Optional(Type.Integer()),
            dynamic_chaining_enabled: Type.Optional(Type.Boolean()),
            power: Type.Optional(Type.Number()),
            rx_chain: Type.Optional(Type.Integer()),
            tx_chain: Type.Optional(Type.Integer()),
          }),
        ),
        band_5: Type.Optional(
          Type.Object({
            bandwidth: Type.Optional(Type.Number()),
            channel: Type.Optional(Type.Integer()),
            dynamic_chaining_enabled: Type.Optional(Type.Boolean()),
            power: Type.Optional(Type.Number()),
            rx_chain: Type.Optional(Type.Integer()),
            tx_chain: Type.Optional(Type.Integer()),
          }),
        ),
        band_6: Type.Optional(
          Type.Object({
            bandwidth: Type.Optional(Type.Number()),
            channel: Type.Optional(Type.Integer()),
            dynamic_chaining_enabled: Type.Optional(Type.Boolean()),
            power: Type.Optional(Type.Number()),
            rx_chain: Type.Optional(Type.Integer()),
            tx_chain: Type.Optional(Type.Integer()),
          }),
        ),
        scanning_enabled: Type.Optional(Type.Boolean()),
      }),
    ),
    radio_stat: Type.Optional(
      Type.Object(
        {
          band_24: Type.Optional(
            Type.Object(
              {
                bandwidth: Type.Optional(
                  Type.Union([Type.Literal(20), Type.Literal(40)], {
                    description: 'current channel bandwidth',
                  }),
                ),
                channel: Type.Optional(
                  Type.Integer({ description: 'current channel the radio is running on' }),
                ),
                dynamic_chaining_enalbed: Type.Optional(
                  Type.Boolean({ description: 'Use dynamic chaining for downlink' }),
                ),
                mac: Type.Optional(
                  Type.String({
                    description:
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                  }),
                ),
                num_clients: Type.Optional(Type.Integer({ description: 'number of clients' })),
                power: Type.Optional(Type.Integer({ description: 'transmit power (in dBm)' })),
                rx_bytes: Type.Optional(Type.Number()),
                rx_pkts: Type.Optional(Type.Number()),
                tx_bytes: Type.Optional(Type.Number()),
                tx_pkts: Type.Optional(Type.Number()),
                util_all: Type.Optional(
                  Type.Integer({ description: 'all utilization in percentage' }),
                ),
                util_non_wifi: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                  }),
                ),
                util_rx_in_bss: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                  }),
                ),
                util_rx_other_bss: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                  }),
                ),
                util_tx: Type.Optional(
                  Type.Integer({ description: 'transmission utilization in percentage' }),
                ),
                util_unknown_wifi: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
                  }),
                ),
              },
              { description: 'radio stat of 2.4G radio' },
            ),
          ),
          band_5: Type.Optional(
            Type.Object(
              {
                bandwidth: Type.Optional(
                  Type.Union([Type.Literal(20), Type.Literal(40), Type.Literal(80)], {
                    description: 'current channel bandwidth',
                  }),
                ),
                channel: Type.Optional(
                  Type.Integer({ description: 'current channel the radio is running on' }),
                ),
                dynamic_chaining_enalbed: Type.Optional(
                  Type.Boolean({ description: 'Use dynamic chaining for downlink' }),
                ),
                mac: Type.Optional(
                  Type.String({
                    description:
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                  }),
                ),
                num_clients: Type.Optional(Type.Number()),
                power: Type.Optional(Type.Integer({ description: 'transmit power (in dBm)' })),
                rx_bytes: Type.Optional(Type.Number()),
                rx_pkts: Type.Optional(Type.Number()),
                tx_bytes: Type.Optional(Type.Number()),
                tx_pkts: Type.Optional(Type.Number()),
                util_all: Type.Optional(
                  Type.Integer({ description: 'all utilization in percentage' }),
                ),
                util_non_wifi: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                  }),
                ),
                util_rx_in_bss: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                  }),
                ),
                util_rx_other_bss: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                  }),
                ),
                util_tx: Type.Optional(
                  Type.Integer({ description: 'transmission utilization in percentage' }),
                ),
                util_unknown_wifi: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
                  }),
                ),
              },
              { description: 'radio stat of 5G radio' },
            ),
          ),
          band_6: Type.Optional(
            Type.Object(
              {
                bandwidth: Type.Optional(
                  Type.Union(
                    [Type.Literal(20), Type.Literal(40), Type.Literal(80), Type.Literal(160)],
                    { description: 'current channel bandwidth' },
                  ),
                ),
                channel: Type.Optional(
                  Type.Integer({ description: 'current channel the radio is running on' }),
                ),
                dynamic_chaining_enalbed: Type.Optional(
                  Type.Boolean({ description: 'Use dynamic chaining for downlink' }),
                ),
                mac: Type.Optional(
                  Type.String({
                    description:
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                  }),
                ),
                num_clients: Type.Optional(Type.Number()),
                power: Type.Optional(Type.Integer({ description: 'transmit power (in dBm)' })),
                rx_bytes: Type.Optional(Type.Number()),
                rx_pkts: Type.Optional(Type.Number()),
                tx_bytes: Type.Optional(Type.Number()),
                tx_pkts: Type.Optional(Type.Number()),
                util_all: Type.Optional(
                  Type.Integer({ description: 'all utilization in percentage' }),
                ),
                util_non_wifi: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                  }),
                ),
                util_rx_in_bss: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                  }),
                ),
                util_rx_other_bss: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                  }),
                ),
                util_tx: Type.Optional(
                  Type.Integer({ description: 'transmission utilization in percentage' }),
                ),
                util_unknown_wifi: Type.Optional(
                  Type.Integer({
                    description:
                      'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
                  }),
                ),
              },
              { description: 'radio stat of 6G radio' },
            ),
          ),
        },
        { description: 'a map of radio stats, key can be band_24 / band_5' },
      ),
    ),
    rx_bps: Type.Optional(Type.Number()),
    rx_bytes: Type.Optional(Type.Integer()),
    rx_pkts: Type.Optional(Type.Integer()),
    serial: Type.Optional(Type.String({ description: 'serial' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('connected'),
        Type.Literal('disconnected'),
        Type.Literal('restarting'),
        Type.Literal('upgrading'),
      ]),
    ),
    tx_bps: Type.Optional(Type.Number()),
    tx_bytes: Type.Optional(Type.Number()),
    tx_pkts: Type.Optional(Type.Number()),
    type: Type.Optional(Type.String({ description: 'device type, ap / ble' })),
    uptime: Type.Optional(
      Type.Number({ description: 'how long, in seconds, has the device been up (or rebooted)' }),
    ),
    usb_stat: Type.Optional(
      Type.Object({
        channel: Type.Optional(Type.Integer()),
        connected: Type.Optional(Type.Boolean()),
        last_activity: Type.Optional(Type.Integer()),
        type: Type.Optional(Type.String()),
        up: Type.Optional(Type.Boolean()),
      }),
    ),
    version: Type.Optional(Type.String()),
    x: Type.Optional(Type.Number()),
    y: Type.Optional(Type.Number()),
  },
  { ref: 'stats_device_ap', description: 'AP statistics' },
)

export type StatsDeviceAp = Static<typeof StatsDeviceApSchema>

export const StatsDeviceGatewaySchema = Type.Object(
  {
    cluster_stat: Type.Optional(
      Type.Record(Type.String(), Type.Object({ status: Type.Optional(Type.String()) })),
    ),
    cpu2_stat: Type.Optional(Type.String()),
    cpu_stat: Type.Optional(
      Type.Object({
        idle: Type.Optional(Type.Number()),
        interrupt: Type.Optional(Type.Number()),
        load_avg: Type.Optional(Type.Array(Type.Object({}))),
        system: Type.Optional(Type.Number()),
        user: Type.Optional(Type.Number()),
      }),
    ),
    hostname: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String({ description: 'IP address' })),
    ip_stat: Type.Optional(
      Type.Object({
        dns: Type.Optional(Type.Array(Type.Object({}))),
        dns_suffix: Type.Optional(Type.Array(Type.Object({}))),
        gateway: Type.Optional(Type.String()),
        gateway6: Type.Optional(Type.String()),
        ip: Type.Optional(Type.String()),
        ip6: Type.Optional(Type.String()),
        ips: Type.Optional(Type.Object({ '{vlan}': Type.Optional(Type.String()) })),
        netmask: Type.Optional(Type.String()),
        netmask6: Type.Optional(Type.String()),
      }),
    ),
    last_seen: Type.Optional(Type.Number({ description: 'last seen timestamp' })),
    mac: Type.String({ description: 'device mac' }),
    memory_stat: Type.Optional(Type.Object({ usage: Type.Number() })),
    model: Type.Optional(Type.String({ description: 'device model' })),
    module2_stat: Type.Optional(Type.String()),
    module_stat: Type.Optional(
      Type.Array(
        Type.Object({
          fans: Type.Optional(
            Type.Array(
              Type.Object({
                airflow: Type.Optional(Type.String()),
                name: Type.Optional(Type.String()),
                status: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          model: Type.Optional(Type.String()),
          poe: Type.Optional(
            Type.Object({
              max_power: Type.Optional(Type.Number()),
              power_draw: Type.Optional(Type.Number()),
            }),
          ),
          psus: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String()),
                status: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          serial: Type.Optional(Type.String()),
          temperatures: Type.Optional(
            Type.Array(
              Type.Object({
                celsius: Type.Optional(Type.Number()),
                name: Type.Optional(Type.String()),
                status: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          vc_links: Type.Optional(
            Type.Array(
              Type.Object({
                neighbor_module_idx: Type.Optional(Type.Integer()),
                neighbor_port_id: Type.Optional(Type.String()),
                port_id: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          vc_role: Type.Optional(Type.String()),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    name: Type.Optional(Type.String()),
    serial: Type.Optional(Type.String({ description: 'serial' })),
    spu2_stat: Type.Optional(Type.String()),
    spu_stat: Type.Optional(
      Type.Object({
        cpu: Type.Optional(Type.Number()),
        memory: Type.Optional(Type.Number()),
        sessions: Type.Optional(
          Type.Object({
            current: Type.Optional(Type.Number()),
            max: Type.Optional(Type.Number()),
            pending: Type.Optional(Type.Number()),
            valid: Type.Optional(Type.Number()),
          }),
        ),
      }),
    ),
    status: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    uptime: Type.Optional(Type.Number()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'stats_device_gateway', description: 'Gateway statistics' },
)

export type StatsDeviceGateway = Static<typeof StatsDeviceGatewaySchema>

export const StatsDeviceOtherSchema = Type.Object(
  {
    last_config: Type.Optional(Type.Integer()),
    last_seen: Type.Optional(Type.Integer()),
    mac: Type.Optional(Type.String()),
    uptime: Type.Optional(Type.Integer()),
    vendor: Type.Optional(Type.String()),
    vendor_specific: Type.Optional(Type.Object({})),
    version: Type.Optional(Type.String()),
  },
  { ref: 'stats_device_other' },
)

export type StatsDeviceOther = Static<typeof StatsDeviceOtherSchema>

export const StatsDeviceSwitchSchema = Type.Object(
  {
    cpu_stat: Type.Optional(
      Type.Object({
        idle: Type.Optional(Type.Integer({ description: 'Percentage of CPU time that is idle' })),
        interrupt: Type.Optional(
          Type.Integer({ description: 'Percentage of CPU time being used by interrupts' }),
        ),
        load_avg: Type.Optional(
          Type.Array(Type.Object({}), {
            description: 'Load averages for the last 1, 5, and 15 minutes',
          }),
        ),
        system: Type.Optional(
          Type.Integer({ description: 'Percentage of CPU time being used by system processes' }),
        ),
        user: Type.Optional(
          Type.Integer({ description: 'Percentage of CPU time being used by user processe' }),
        ),
      }),
    ),
    hostname: Type.Optional(Type.String()),
    if_stat: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          ips: Type.Optional(Type.Array(Type.String())),
          port_id: Type.Optional(Type.String()),
          rx_bytes: Type.Optional(Type.Integer()),
          rx_pkts: Type.Optional(Type.Integer()),
          tx_bytes: Type.Optional(Type.Integer()),
          tx_pkts: Type.Optional(Type.Integer()),
          up: Type.Optional(Type.Boolean()),
        }),
        { description: 'Property key is the interface name' },
      ),
    ),
    ip: Type.Optional(Type.String()),
    ip_stat: Type.Optional(
      Type.Object({
        dns: Type.Optional(Type.Array(Type.Object({}))),
        dns_suffix: Type.Optional(Type.Array(Type.Object({}))),
        gateway: Type.Optional(Type.String()),
        gateway6: Type.Optional(Type.String()),
        ip: Type.Optional(Type.String()),
        ip6: Type.Optional(Type.String()),
        ips: Type.Optional(
          Type.Object({
            vlan1: Type.Optional(Type.String()),
            vlan193: Type.Optional(Type.String()),
            vlan3157: Type.Optional(Type.String()),
          }),
        ),
        netmask: Type.Optional(Type.String()),
        netmask6: Type.Optional(Type.String()),
      }),
    ),
    last_seen: Type.Optional(Type.Number()),
    last_trouble: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description:
                'Codes:\n- 102   No DHCP lease received on any interface\n- 103   No default gateway\n- 104   Gateway unreachable\n- 105   No DNS server\n- 106   DNS lookup failed\n- 108   Agent cannot connect to controller\n- 109   Authentication failed\n- 110   Underlying service (i.e. Netconf/SSH/HTTPS) is down\n- 113   DNS failure with Mist cloud\n- 114   Empty DNS response with Mist cloud',
            }),
          ),
          timestamp: Type.Optional(Type.Integer()),
        },
        { description: 'last trouble code of switch' },
      ),
    ),
    mac: Type.Optional(Type.String()),
    memory_stat: Type.Optional(
      Type.Object(
        { usage: Type.Optional(Type.Number()) },
        { description: 'memory usage stat (for virtual chassis, memory usage of master RE)' },
      ),
    ),
    model: Type.Optional(Type.String()),
    module_stat: Type.Optional(
      Type.Array(
        Type.Object({
          fans: Type.Optional(
            Type.Array(
              Type.Object({
                airflow: Type.Optional(Type.String()),
                name: Type.Optional(Type.String()),
                status: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          model: Type.Optional(Type.String()),
          pics: Type.Optional(
            Type.Object({
              idx: Type.Optional(Type.Integer()),
              port_groups: Type.Optional(
                Type.Array(
                  Type.Object({
                    count: Type.Optional(Type.Integer()),
                    type: Type.Optional(Type.String()),
                  }),
                ),
              ),
            }),
          ),
          poe: Type.Optional(
            Type.Object({
              max_power: Type.Optional(Type.Number()),
              power_draw: Type.Optional(Type.Number()),
            }),
          ),
          psus: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String()),
                status: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          serial: Type.Optional(Type.String()),
          temperatures: Type.Optional(
            Type.Array(
              Type.Object({
                celsius: Type.Optional(Type.Number()),
                name: Type.Optional(Type.String()),
                status: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          vc_links: Type.Optional(
            Type.Array(
              Type.Object({
                neighbor_module_idx: Type.Optional(Type.Integer()),
                neighbor_port_id: Type.Optional(Type.String()),
                port_id: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          vc_role: Type.Optional(Type.String()),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    name: Type.Optional(Type.String()),
    serial: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    uptime: Type.Optional(Type.Number()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'stats_device_switch', description: 'Switch statistics' },
)

export type StatsDeviceSwitch = Static<typeof StatsDeviceSwitchSchema>

export const StatsMxedgeSchema = Type.Object(
  {
    cpu_stat: Type.Optional(
      Type.Object(
        {
          cpus: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({
                idle: Type.Optional(Type.Integer()),
                interrupt: Type.Optional(Type.Integer()),
                system: Type.Optional(Type.Integer()),
                usage: Type.Optional(Type.Integer()),
                user: Type.Optional(Type.Integer()),
              }),
            ),
          ),
          idle: Type.Optional(
            Type.Integer({
              description: 'percentage of Idle, Idle/(Idle + Busy) since last sampling',
            }),
          ),
          interrupt: Type.Optional(
            Type.Integer({
              description:
                'percentage of Interrupt, (Irq + SoftIrq)/(Idle + Busy) since last sampling',
            }),
          ),
          system: Type.Optional(
            Type.Integer({
              description: 'percentage of System, System/(Idle + Busy) since last sampling',
            }),
          ),
          usage: Type.Optional(
            Type.Integer({
              description: 'percentage of load, Busy/(Idle + Busy) since last sampling',
            }),
          ),
          user: Type.Optional(
            Type.Integer({
              description: 'percentage of User, User/(Idle + Busy) since last sampling',
            }),
          ),
        },
        { description: 'CPU/core stats list' },
      ),
    ),
    created_time: Type.Optional(Type.Integer()),
    for_site: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    ip_stat: Type.Optional(
      Type.Object(
        {
          ip: Type.Optional(Type.String()),
          ips: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Property key is the interface name. IPs for each net interface',
            }),
          ),
          macs: Type.Optional(
            Type.Record(
              Type.String(),
              Type.String({ description: 'MAC addresses for each net interface' }),
              { description: 'Property key is the interface name. MAC for each net interface' },
            ),
          ),
        },
        { description: 'OOBM IP stats' },
      ),
    ),
    lag_stat: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          active_ports: Type.Optional(
            Type.Array(Type.String(), {
              description: 'list of ports active on the LAG defined by the LACP',
            }),
          ),
        }),
        { description: 'Stat for LAG (Link Aggregation Group). Property key is the LAG name' },
      ),
    ),
    last_seen: Type.Optional(Type.Integer()),
    mac: Type.Optional(Type.String()),
    memory_stat: Type.Optional(
      Type.Object(
        {
          active: Type.Optional(
            Type.Integer({
              description:
                'The amount of memory, in kibibytes, that has been used more recently and is usually not reclaimed unless absolutely necessary.',
            }),
          ),
          available: Type.Optional(
            Type.Integer({
              description:
                'An estimate of how much memory is available for starting new applications, without swapping.',
            }),
          ),
          buffers: Type.Optional(
            Type.Integer({
              description: 'The amount, in kibibytes, of temporary storage for raw disk blocks.',
            }),
          ),
          cached: Type.Optional(
            Type.Integer({
              description: 'The amount of physical RAM, in kibibytes, used as cache memory.',
            }),
          ),
          free: Type.Optional(
            Type.Integer({
              description: 'The amount of physical RAM, in kibibytes, left unused by the system',
            }),
          ),
          inactive: Type.Optional(
            Type.Integer({
              description:
                'The amount of memory, in kibibytes, that has been used less recently and is more eligible to be reclaimed for other purposes.',
            }),
          ),
          swap_cached: Type.Optional(
            Type.Integer({
              description:
                'The amount of memory, in kibibytes, that has once been moved into swap, then back into the main memory, but still also remains in the swapfile.',
            }),
          ),
          swap_free: Type.Optional(
            Type.Integer({ description: 'The total amount of swap free, in kibibytes.' }),
          ),
          swap_total: Type.Optional(
            Type.Integer({ description: 'The total amount of swap available, in kibibytes.' }),
          ),
          total: Type.Optional(
            Type.Integer({
              description:
                'Total amount of usable RAM, in kibibytes, which is physical RAM minus a number of reserved bits and the kernel binary code',
            }),
          ),
          usage: Type.Optional(Type.Integer()),
        },
        { description: 'Memory usage' },
      ),
    ),
    model: Type.Optional(Type.String()),
    modified_time: Type.Optional(Type.Integer()),
    mxagent_registered: Type.Optional(Type.Boolean()),
    mxcluster_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ description: 'The name of the tunnel' })),
    num_tunnels: Type.Optional(Type.Integer()),
    org_id: Type.Optional(Type.String({ format: 'uuid' })),
    port_stat: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          full_duplex: Type.Optional(Type.Boolean()),
          mac: Type.Optional(Type.String()),
          rx_bytes: Type.Optional(Type.Number()),
          rx_errors: Type.Optional(Type.Integer()),
          rx_pkts: Type.Optional(Type.Integer()),
          speed: Type.Optional(Type.Integer()),
          state: Type.Optional(Type.String()),
          tx_bytes: Type.Optional(Type.Integer()),
          tx_errors: Type.Optional(Type.Integer()),
          tx_pkts: Type.Optional(Type.Integer()),
          up: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    sensor_stat: Type.Optional(Type.Object({})),
    service_stat: Type.Optional(
      Type.Object(
        {
          mxagent: Type.Optional(
            Type.Object({
              ext_ip: Type.Optional(
                Type.String({
                  description:
                    'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
                }),
              ),
              last_seen: Type.Optional(
                Type.Integer({
                  description:
                    'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
                }),
              ),
              package_state: Type.Optional(
                Type.String({ description: 'package/service installation state.' }),
              ),
              package_version: Type.Optional(
                Type.String({ description: 'package/service installation state.' }),
              ),
              running_state: Type.Optional(Type.String({ description: 'service running state.' })),
              uptime: Type.Optional(Type.Integer({ description: 'service uptime.' })),
            }),
          ),
          tunterm: Type.Optional(
            Type.Object({
              ext_ip: Type.Optional(
                Type.String({
                  description:
                    'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
                }),
              ),
              last_seen: Type.Optional(
                Type.Integer({
                  description:
                    'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
                }),
              ),
              package_state: Type.Optional(
                Type.String({ description: 'package/service installation state.' }),
              ),
              package_version: Type.Optional(
                Type.String({ description: 'package/service installation state.' }),
              ),
              running_state: Type.Optional(Type.String({ description: 'service running state.' })),
              uptime: Type.Optional(Type.Integer({ description: 'service uptime.' })),
            }),
          ),
        },
        { description: 'stat for each services' },
      ),
    ),
    services: Type.Optional(Type.Array(Type.Object({}))),
    site_id: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.Optional(Type.String()),
    tunterm_id: Type.Optional(Type.String({ format: 'uuid' })),
    tunterm_ip_config: Type.Optional(
      Type.Object({
        gateway: Type.Optional(Type.String()),
        ip: Type.Optional(Type.String()),
        netmask: Type.Optional(Type.String()),
      }),
    ),
    tunterm_port_config: Type.Optional(
      Type.Object({
        downstream_ports: Type.Optional(Type.Array(Type.Object({}))),
        separate_upstream_downstream: Type.Optional(Type.Boolean()),
        upstream_ports: Type.Optional(Type.Array(Type.Object({}))),
      }),
    ),
    tunterm_registered: Type.Optional(Type.Boolean()),
    tunterm_stat: Type.Optional(Type.Object({ monitoring_failed: Type.Optional(Type.Boolean()) })),
    uptime: Type.Optional(Type.Integer()),
    virtualization_type: Type.Optional(Type.String({ description: 'Virtualization environment' })),
  },
  { ref: 'stats_mxedge', description: '' },
)

export type StatsMxedge = Static<typeof StatsMxedgeSchema>

export const StatsMxtunnelSchema = Type.Object(
  {
    ap: Type.Optional(Type.String({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    last_seen: Type.Optional(Type.Integer({ readOnly: true })),
    mxcluster_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mxedge_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    mxtunnel_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    peer_mxedge_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'MxEdge ID of the peer(mist edge to mist edge tunnel)',
        readOnly: true,
      }),
    ),
    remote_ip: Type.Optional(Type.String({ readOnly: true })),
    remote_port: Type.Optional(Type.Integer({ readOnly: true })),
    rx_control_pkts: Type.Optional(Type.Integer({ readOnly: true })),
    sessions: Type.Optional(
      Type.Array(
        Type.Object({
          local_sid: Type.Integer({
            description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
          }),
          remote_id: Type.String({ description: 'WxlanTunnel Remote ID' }),
          remote_sid: Type.Integer({
            description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
          }),
          state: Type.String(),
        }),
        { minItems: 1, uniqueItems: true, description: 'list of sessions\n', readOnly: true },
      ),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('idle'),
          Type.Literal('wait-ctrl-reply'),
          Type.Literal('wait-ctrl-conn'),
          Type.Literal('established'),
          Type.Literal('established_with_session'),
        ],
        {
          description:
            'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
          readOnly: true,
        },
      ),
    ),
    tx_control_pkts: Type.Optional(Type.Integer({ readOnly: true })),
    uptime: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'stats_mxtunnel', description: 'MxTunnels statistics ' },
)

export type StatsMxtunnel = Static<typeof StatsMxtunnelSchema>

export const StatsOrgSchema = Type.Object(
  {
    alarmtemplate_id: Type.String({ format: 'uuid' }),
    allow_mist: Type.Boolean(),
    created_time: Type.Number(),
    id: Type.String({ format: 'uuid' }),
    modified_time: Type.Number(),
    msp_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    num_devices: Type.Integer(),
    num_devices_connected: Type.Integer(),
    num_devices_disconnected: Type.Integer(),
    num_inventory: Type.Integer(),
    num_sites: Type.Integer(),
    orggroup_ids: Type.Array(Type.String({ format: 'uuid' })),
    session_expiry: Type.Integer(),
    sle: Type.Array(
      Type.Object({
        path: Type.String(),
        user_minutes: Type.Optional(Type.Object({ ok: Type.Number(), total: Type.Number() })),
      }),
      { minItems: 1, uniqueItems: true },
    ),
  },
  { ref: 'stats_org', description: 'Org statistics' },
)

export type StatsOrg = Static<typeof StatsOrgSchema>

export const StatsSdkclientSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    last_seen: Type.Number({ description: 'last seen timestamp' }),
    map_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'map_id of the sdk client (if known), or null',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: 'name of the sdk client (if provided)' })),
    network_connection: Type.Object(
      { mac: Type.String(), rssi: Type.Number(), signal_level: Type.Number(), type: Type.String() },
      {
        description:
          'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
      },
    ),
    uuid: Type.String({ format: 'uuid', description: 'uuid of the sdk client' }),
    x: Type.Optional(
      Type.Number({ description: 'x (in pixels) of user location on the map (if known)' }),
    ),
    y: Type.Optional(
      Type.Number({ description: 'y (in pixels) of user location on the map (if known)' }),
    ),
  },
  { ref: 'stats_sdkclient', description: 'SDK Client statistics' },
)

export type StatsSdkclient = Static<typeof StatsSdkclientSchema>

export const StatsSdkclientDetailsSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    last_seen: Type.Number({ description: 'last seen timestamp' }),
    map_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'map_id of the sdk client (if known), or null',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: 'name of the sdk client (if provided)' })),
    network_connection: Type.Optional(
      Type.Object(
        {
          mac: Type.String(),
          rssi: Type.Number(),
          signal_level: Type.Number(),
          type: Type.String(),
        },
        {
          description:
            'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
        },
      ),
    ),
    uuid: Type.String({ format: 'uuid', description: 'uuid of the sdk client' }),
    vbeacons: Type.Optional(
      Type.Array(Type.Object({ id: Type.String({ format: 'uuid' }), since: Type.Number() }), {
        minItems: 1,
        uniqueItems: true,
        description: 'list of beacon_id’s of the sdk client is in and since when (if known)',
      }),
    ),
    x: Type.Optional(
      Type.Number({ description: 'x (in pixels) of user location on the map (if known)' }),
    ),
    y: Type.Optional(
      Type.Number({ description: 'y (in pixels) of user location on the map (if known)' }),
    ),
    zones: Type.Optional(
      Type.Array(Type.Object({ id: Type.String({ format: 'uuid' }), since: Type.Number() }), {
        minItems: 1,
        uniqueItems: true,
        description: 'list of zone_id’s of the sdk client is in and since when (if known)',
      }),
    ),
  },
  { ref: 'stats_sdkclient_details', description: 'SDK Client Details statistics' },
)

export type StatsSdkclientDetails = Static<typeof StatsSdkclientDetailsSchema>

export const StatsSiteSchema = Type.Object(
  {
    address: Type.String(),
    alarmtemplate_id: Type.String({ format: 'uuid' }),
    country_code: Type.String(),
    created_time: Type.Number(),
    id: Type.String({ format: 'uuid' }),
    lat: Type.Number(),
    latlng: Type.Object({ lat: Type.Number(), lng: Type.Number() }),
    lng: Type.Number(),
    modified_time: Type.Number(),
    msp_id: Type.String(),
    name: Type.String(),
    networktemplate_id: Type.String({ format: 'uuid' }),
    num_ap: Type.Integer(),
    num_ap_connected: Type.Integer(),
    num_clients: Type.Integer(),
    num_devices: Type.Integer(),
    num_devices_connected: Type.Integer(),
    num_gateway: Type.Integer(),
    num_gateway_connected: Type.Integer(),
    num_switch: Type.Integer(),
    num_switch_connected: Type.Integer(),
    org_id: Type.String({ format: 'uuid' }),
    rftemplate_id: Type.String({ format: 'uuid' }),
    secpolicy_id: Type.Optional(Type.Any()),
    sitegroup_ids: Type.Array(Type.String({ format: 'uuid' })),
    timezone: Type.String(),
    tzoffset: Type.Integer(),
  },
  { ref: 'stats_site', description: 'Site statistics' },
)

export type StatsSite = Static<typeof StatsSiteSchema>

export const StatsSwitchPortSchema = Type.Object(
  {
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    mac: Type.String({ readOnly: true }),
    neighbor_mac: Type.String({
      description: 'chassis identifier of the chassis type listed',
      readOnly: true,
    }),
    neighbor_port_desc: Type.Optional(
      Type.String({
        description:
          'description supplied by the system on the interface E.g. “GigabitEthernet2/0/39”',
        readOnly: true,
      }),
    ),
    neighbor_system_name: Type.Optional(
      Type.String({
        description:
          'name supplied by the system on the interface E.g. neighbor system name E.g. “Kumar-Acc-SW.mist.local”',
        readOnly: true,
      }),
    ),
    org_id: Type.String({ format: 'uuid', readOnly: true }),
    poe_disabled: Type.Optional(
      Type.Boolean({ description: 'is the POE configured not be disabled.', readOnly: true }),
    ),
    port_id: Type.String({ readOnly: true }),
    port_mac: Type.String({ description: 'interface mac address', readOnly: true }),
    rx_bytes: Type.Integer({ description: 'rx bytes', readOnly: true }),
    rx_pkts: Type.Integer({ description: 'rx packets', readOnly: true }),
    site_id: Type.String({ format: 'uuid', readOnly: true }),
    speed: Type.Optional(Type.Integer({ description: 'port speed', readOnly: true })),
    tx_bytes: Type.Integer({ description: 'tx bytes', readOnly: true }),
    tx_pkts: Type.Integer({ description: 'tx packets', readOnly: true }),
    up: Type.Optional(
      Type.Boolean({ description: 'indicates if interface is up', readOnly: true }),
    ),
    xcvr_part_number: Type.Optional(Type.String()),
  },
  { ref: 'stats_switch_port', description: 'Switch port statistics' },
)

export type StatsSwitchPort = Static<typeof StatsSwitchPortSchema>

export const StatsUnconnectedClientsSchema = Type.Object(
  {
    ap_mac: Type.String({ description: 'mac address of the AP that heard the client' }),
    last_seen: Type.Number({ description: 'last seen timestamp' }),
    mac: Type.String({ description: 'mac address of the (unconnected) client' }),
    manufacture: Type.String({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'map_id of the client (if known), or null' }),
        Type.Null(),
      ]),
    ),
    rssi: Type.Integer({
      description: 'client RSSI observered by the AP that heard the client (in dBm)',
    }),
    x: Type.Optional(
      Type.Integer({ description: 'x (in pixels) of user location on the map (if known)' }),
    ),
    y: Type.Integer({ description: 'y (in pixels) of user location on the map (if known)' }),
  },
  { ref: 'stats_unconnected_clients', description: 'Unconnected clients statistics' },
)

export type StatsUnconnectedClients = Static<typeof StatsUnconnectedClientsSchema>

export const StatsWantunnelSchema = Type.Object(
  {
    auth_algo: Type.Optional(Type.String({ description: 'authentication algorithm' })),
    encrypt_algo: Type.Optional(Type.String({ description: 'encryption algorithm' })),
    ike_version: Type.Optional(Type.String({ description: 'ike version' })),
    ip: Type.Optional(Type.String({ description: 'ip address' })),
    last_event: Type.Optional(Type.String({ description: 'reason of why the tunnel is down' })),
    mac: Type.Optional(Type.String({ description: 'router mac address' })),
    node: Type.Optional(Type.String({ description: 'node0/node1' })),
    org_id: Type.Optional(Type.String()),
    peer_host: Type.Optional(Type.String({ description: 'peer host' })),
    peer_ip: Type.Optional(Type.String({ description: 'peer ip address' })),
    protocol: Type.Optional(Type.Union([Type.Literal('ipsec'), Type.Literal('gre')])),
    rx_bytes: Type.Optional(Type.Integer()),
    rx_pkts: Type.Optional(Type.Integer()),
    site_id: Type.Optional(Type.String()),
    tunnel_name: Type.Optional(Type.String({ description: 'Mist Tunnel Name' })),
    tx_bytes: Type.Optional(Type.Integer()),
    tx_pkts: Type.Optional(Type.Integer()),
    up: Type.Optional(Type.Boolean()),
    uptime: Type.Optional(
      Type.Integer({ description: 'duration from first (or last) SA was established' }),
    ),
  },
  { ref: 'stats_wantunnel' },
)

export type StatsWantunnel = Static<typeof StatsWantunnelSchema>

export const StatsWxruleSchema = Type.Object(
  {
    action: Type.String(),
    client_mac: Type.Array(Type.String()),
    dst_allow_wxtags: Type.Array(Type.String()),
    dst_deny_wxtags: Type.Array(Type.String()),
    dst_wxtags: Type.Array(Type.String()),
    name: Type.String(),
    order: Type.Integer(),
    src_wxtags: Type.Array(Type.String()),
    usage: Type.Object({}),
  },
  { ref: 'stats_wxrule', description: 'Wxrule statistics' },
)

export type StatsWxrule = Static<typeof StatsWxruleSchema>

export const StatsZoneSchema = Type.Object(
  {
    assets_waits: Type.Optional(
      Type.Object(
        {
          avg: Type.Number({ description: 'average wait time in seconds' }),
          max: Type.Number({ description: 'longest wait time in seconds' }),
          min: Type.Number({ description: 'shortest wait time in seconds' }),
          p95: Type.Number({ description: '95th percentile of all the wait time(s)' }),
        },
        { description: 'ble asset wait time right now' },
      ),
    ),
    clients_waits: Type.Optional(
      Type.Object(
        {
          avg: Type.Number({ description: 'average wait time in seconds' }),
          max: Type.Number({ description: 'longest wait time in seconds' }),
          min: Type.Number({ description: 'shortest wait time in seconds' }),
          p95: Type.Number({ description: '95th percentile of all the wait time(s)' }),
        },
        { description: 'client wait time right now' },
      ),
    ),
    id: Type.String({ format: 'uuid', description: 'id of the zone' }),
    map_id: Type.String({ format: 'uuid', description: 'map_id of the zone' }),
    name: Type.String({ description: 'name of the zone' }),
    num_assets: Type.Optional(Type.Integer({ description: 'number of assets' })),
    num_clients: Type.Optional(
      Type.Integer({ description: 'number of wifi clients (unconnected + connected)' }),
    ),
    num_sdkclients: Type.Integer({ description: 'number of sdk clients' }),
    sdkclients_waits: Type.Optional(
      Type.Object(
        {
          avg: Type.Number({ description: 'average wait time in seconds' }),
          max: Type.Number({ description: 'longest wait time in seconds' }),
          min: Type.Number({ description: 'shortest wait time in seconds' }),
          p95: Type.Number({ description: '95th percentile of all the wait time(s)' }),
        },
        { description: 'sdkclient wait time right now' },
      ),
    ),
  },
  { ref: 'stats_zone', description: 'Zone statistics' },
)

export type StatsZone = Static<typeof StatsZoneSchema>

export const StatsZoneDetailsSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of ble assets currently in the zone and when they entered',
      }),
    ),
    client_waits: Type.Object(
      {
        avg: Type.Integer({ description: 'average wait time in seconds' }),
        max: Type.Integer({ description: 'longest wait time in seconds' }),
        min: Type.Integer({ description: 'shortest wait time in seconds' }),
        p95: Type.Integer({ description: '95th percentile of all the wait time(s)' }),
      },
      { description: 'client wait time right now' },
    ),
    clients: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of clients currently in the zone and when they entered',
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'id of the zone' }),
    map_id: Type.String({ format: 'uuid', description: 'map_id of the zone' }),
    name: Type.String({ description: 'name of the zone' }),
    num_clients: Type.Integer(),
    num_sdkclients: Type.Integer({ description: 'sdkclient wait time right now' }),
    sdkclients: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of sdkclients currently in the zone and when they entered',
      }),
    ),
  },
  { ref: 'stats_zone_details', description: 'Zone details statistics' },
)

export type StatsZoneDetails = Static<typeof StatsZoneDetailsSchema>

export const TemplateSchema = Type.Object(
  {
    applies: Type.Optional(
      Type.Object(
        {
          org_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
            }),
          ),
          site_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { description: 'list of site ids' }),
          ),
          sitegroup_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { description: 'list of sitegroup ids' }),
          ),
        },
        {
          description:
            'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
        },
      ),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    deviceprofile_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), { description: 'list of Device Profile ids' }),
    ),
    exceptions: Type.Optional(
      Type.Object(
        {
          site_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { description: 'list of site ids' }),
          ),
          sitegroup_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { description: 'list of sitegroup ids' }),
          ),
        },
        { description: 'where this template should not be applied to (takes precedence)' },
      ),
    ),
    filter_by_deviceprofile: Type.Optional(
      Type.Boolean({ description: 'whether to further filter by Device Profile' }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String(),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  },
  { ref: 'template', description: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TicketSchema = Type.Object(
  {
    case_number: Type.Optional(Type.String({ readOnly: true })),
    comments: Type.Optional(
      Type.Array(
        Type.Object({
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                content_type: Type.Optional(Type.String()),
                content_url: Type.Optional(Type.String()),
                size: Type.Optional(Type.Integer()),
              }),
            ),
          ),
          author: Type.String(),
          comment: Type.String(),
          created_at: Type.Integer(),
        }),
      ),
    ),
    created_at: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    requester: Type.Optional(Type.String({ readOnly: true })),
    requester_email: Type.Optional(
      Type.String({ format: 'email', description: 'email of the requester' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('open'),
          Type.Literal('pending'),
          Type.Literal('solved'),
          Type.Literal('closed'),
        ],
        {
          description:
            'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
        },
      ),
    ),
    subject: Type.String(),
    type: Type.String({ description: 'question (default) / bug / critical' }),
    updated_at: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'ticket', description: 'Support Ticket' },
)

export type Ticket = Static<typeof TicketSchema>

export const VbeaconSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    major: Type.Optional(Type.Integer({ description: 'bluetooth tag major' })),
    map_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'map where the device belongs to' }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'a message that can be displayed when the sdkclient gets near the vbeacon',
      }),
    ),
    minor: Type.Optional(Type.Integer({ description: 'bluetooth tag minor' })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String({ description: 'name / label of the device' })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    power: Type.Optional(
      Type.Integer({
        minimum: -30,
        maximum: 100,
        description:
          'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
        default: 4,
      }),
    ),
    power_mode: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('custom')], {
        description: 'default / custom',
        default: 'default',
      }),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    url: Type.Optional(Type.String({ description: 'URL to show, optional' })),
    uuid: Type.Optional(Type.String({ format: 'uuid', description: 'bluetooth tag UUID' })),
    wayfinding_nodename: Type.Optional(
      Type.String({
        description: 'the name to be used in wayfinding_path or wayfinding_grid blob',
      }),
    ),
    x: Type.Optional(Type.Number({ description: 'x in pixel' })),
    y: Type.Optional(Type.Number({ description: 'y in pixel' })),
  },
  { ref: 'vbeacon', description: 'vBeacon' },
)

export type Vbeacon = Static<typeof VbeaconSchema>

export const VpnSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1 }),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    paths: Type.Record(
      Type.String(),
      Type.Object({
        bfd_profile: Type.Optional(
          Type.Union([Type.Literal('broadband'), Type.Literal('lte')], { default: 'broadband' }),
        ),
        ip: Type.Optional(
          Type.String({ minLength: 1, description: 'if different from the wan port' }),
        ),
      }),
    ),
  },
  { ref: 'vpn', description: '' },
)

export type Vpn = Static<typeof VpnSchema>

export const WebhookSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    enabled: Type.Optional(
      Type.Boolean({ description: 'whether webhook is enabled', default: true }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    headers: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          },
        ),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'name of the webhook' }), Type.Null()]),
    ),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    secret: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
        }),
        Type.Null(),
      ]),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    splunk_token: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
        }),
        Type.Null(),
      ]),
    ),
    topics: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('alarms'),
          Type.Literal('asset-raw'),
          Type.Literal('asset-raw-rssi'),
          Type.Literal('audits'),
          Type.Literal('client-join'),
          Type.Literal('client-sessions'),
          Type.Literal('device-events'),
          Type.Literal('device-updowns'),
          Type.Literal('discovered-raw-rssi'),
          Type.Literal('location'),
          Type.Literal('mxedge-events'),
          Type.Literal('nac-sessions'),
          Type.Literal('occupancy-alerts'),
          Type.Literal('rssizone'),
          Type.Literal('sdkclient-scan-data'),
          Type.Literal('vbeacon'),
          Type.Literal('wifi-conn-raw'),
          Type.Literal('wifi-unconn-raw'),
          Type.Literal('zone'),
        ]),
        {
          description:
            'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          default: [],
        },
      ),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('http-post'), Type.Literal('splunk')], {
          description: 'http-post (default) / splunk / google-pubsub / aws-sns',
        }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    verify_cert: Type.Optional(
      Type.Boolean({
        description: 'when url uses HTTPS, whether to verify the certificate',
        default: false,
      }),
    ),
  },
  { ref: 'webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookAlarmsSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        aps: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
        bssids: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
        count: Type.Optional(
          Type.Integer({
            description:
              'If present, represents number of events of given type occurred in current interval, default=1',
            readOnly: true,
          }),
        ),
        event_id: Type.Optional(
          Type.String({ format: 'uuid', description: 'event id', readOnly: true }),
        ),
        for_site: Type.Optional(Type.Boolean({ readOnly: true })),
        id: Type.String({ format: 'uuid', readOnly: true }),
        last_seen: Type.Number({ readOnly: true }),
        org_id: Type.String({ format: 'uuid', description: 'org id', readOnly: true }),
        site_id: Type.String({ format: 'uuid', description: 'site id', readOnly: true }),
        ssids: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
        timestamp: Type.Integer({ readOnly: true }),
        type: Type.String({ description: 'event type', readOnly: true }),
        update: Type.Optional(
          Type.Boolean({
            description:
              'If presents, represents that this is an update to event with given id sent earlier. default=false',
            readOnly: true,
          }),
        ),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: Type.Optional(Type.String({ description: 'topic subscribed to', default: 'alarms' })),
  },
  {
    ref: 'webhook_alarms',
    description:
      '**N.B.**: Fields like `aps`, `bssids`, `ssids` are event specific. They are relevant to this event type ( rogue-ap-detected). For a different event type, different fields may be sent. These don’t contain all affected entities and are representative samples of entities (capped at 10). For marvis action related events, we expose `details` to include more event specific details.\n\nEvents specific fields for other alarm event type can be found with API https://api.mist.com/api/v1/const/alarm_defs, under “fields” array of /alarm_defs response object.',
  },
)

export type WebhookAlarms = Static<typeof WebhookAlarmsSchema>

export const WebhookAssetRawSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        asset_id: Type.String({ format: 'uuid', description: 'asset id' }),
        beam: Type.Integer({
          description: 'antenna index, from 1-8, clock-wise starting from the LED',
        }),
        device_id: Type.String({
          format: 'uuid',
          description: 'device where the asset reading is from',
        }),
        ibeacon_major: Type.Optional(Type.Integer({ description: 'iBeacon major' })),
        ibeacon_minor: Type.Optional(Type.Integer({ description: 'iBeacon minor' })),
        ibeacon_uuid: Type.Optional(Type.String({ format: 'uuid', description: 'iBeacon UUID' })),
        mac: Type.String({ description: 'MAC of the beacon' }),
        map_id: Type.String({ format: 'uuid', description: 'map id' }),
        mfg_company_id: Type.Number({ description: 'optional, BLE manufacturing company ID' }),
        mfg_data: Type.String({
          description:
            'optional, BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
        }),
        rssi: Type.Number({ description: 'signal strength' }),
        service_data_data: Type.Optional(
          Type.String({ description: 'optional, data from service data' }),
        ),
        service_data_last_rx_time: Type.Optional(
          Type.Integer({ description: 'optional, last data transmit time from service data' }),
        ),
        service_data_rx_cnt: Type.Optional(
          Type.Integer({ description: 'optional, data transmit count from service data' }),
        ),
        service_data_uuid: Type.Optional(
          Type.String({ format: 'uuid', description: 'optional, UUID from service data' }),
        ),
        service_packets: Type.Optional(
          Type.Array(
            Type.Object({
              service_data: Type.Optional(Type.String({ description: 'ata from service data' })),
              service_uuid: Type.Optional(Type.String({ description: 'UUID from service data' })),
            }),
            { description: 'list of service data packets heard from the asset/ beacon' },
          ),
        ),
        site_id: Type.String({ format: 'uuid', description: 'site id' }),
        timestamp: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: Type.Optional(Type.String({ description: 'topic subscribed to', default: 'asset-raw' })),
  },
  { ref: 'webhook_asset_raw', description: 'asset raw webhook' },
)

export type WebhookAssetRaw = Static<typeof WebhookAssetRawSchema>

export const WebhookAuditsSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        admin_name: Type.String(),
        device_id: Type.String({ format: 'uuid' }),
        id: Type.String({ format: 'uuid' }),
        message: Type.String(),
        org_id: Type.String({ format: 'uuid' }),
        site_id: Type.String({ format: 'uuid' }),
        src_ip: Type.String(),
        timestamp: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: Type.Optional(Type.String({ default: 'audits' })),
  },
  { ref: 'webhook_audits', description: 'audit webhook' },
)

export type WebhookAudits = Static<typeof WebhookAuditsSchema>

export const WebhookClientJoinSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        ap: Type.String({ description: 'mac address of the AP the client connected to' }),
        ap_name: Type.String({
          description: 'user-friendly name of the AP the client connected to.',
        }),
        band: Type.String({ description: '5GHz or 2.4GHz band' }),
        bssid: Type.String(),
        connect: Type.Integer({ description: 'time when the user connects' }),
        connect_float: Type.Number({
          description: 'floating point connect timestamp with millisecond precision',
        }),
        mac: Type.String({ description: 'the client’s mac' }),
        org_id: Type.String({ format: 'uuid' }),
        rssi: Type.Number({ description: 'RSSI when the client associated' }),
        site_id: Type.String({ format: 'uuid' }),
        site_name: Type.String(),
        ssid: Type.String({ description: 'ESSID' }),
        timestamp: Type.Number(),
        version: Type.Number({ description: 'schema version of this message' }),
        wlan_id: Type.String({ format: 'uuid' }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: Type.Optional(Type.String({ default: 'client-join' })),
  },
  { ref: 'webhook_client_join', description: 'client join webhook' },
)

export type WebhookClientJoin = Static<typeof WebhookClientJoinSchema>

export const WebhookClientSessionsSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        ap: Type.String({
          description: 'mac address of the AP the client roamed or disconnected from',
        }),
        ap_name: Type.String({
          description: 'user-friendly name of the AP the client roamed or disconnected from.',
        }),
        band: Type.String({ description: '5GHz or 2.4GHz band' }),
        bssid: Type.String(),
        client_family: Type.String({
          description: 'device family E.g. “Mac”, “iPhone”, “Apple watch”',
        }),
        client_manufacture: Type.String({ description: 'device manufacturer E.g. “Apple”' }),
        client_model: Type.String({ description: 'device model E.g. “8+”, “XS”' }),
        client_os: Type.String({
          description: 'device operating system E.g. “Mojave”, “Windows 10”, “Linux”',
        }),
        connect: Type.Integer({ description: 'time when the user connects' }),
        connect_float: Type.Number({
          description: 'floating point connect timestamp with millisecond precision',
        }),
        disconnect: Type.Integer({ description: 'time when the user disconnects' }),
        disconnect_float: Type.Number({
          description: 'floating point disconnect timestamp with millisecond precision',
        }),
        duration: Type.Integer({
          description:
            'the duration of the roamed or complete session indicated by termination_reason field.',
        }),
        mac: Type.String({ description: 'the client’s mac' }),
        next_ap: Type.String({ description: 'the AP the client has roamed to.' }),
        org_id: Type.String({ format: 'uuid' }),
        rssi: Type.Number({ description: 'latest average RSSI before the user disconnects' }),
        site_id: Type.String({ format: 'uuid' }),
        site_name: Type.String(),
        ssid: Type.String(),
        termination_reason: Type.Integer({
          description:
            '1 disassociate - when the client disassociates. 2 inactive - when the client is timeout. 3 roamed - when the client is roamed between APs',
        }),
        timestamp: Type.Number(),
        version: Type.Number({ description: 'schema version of this message' }),
        wlan_id: Type.String({ format: 'uuid' }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: Type.Optional(Type.String({ default: 'client-sessions' })),
  },
  { ref: 'webhook_client_sessions', description: 'client session webhook' },
)

export type WebhookClientSessions = Static<typeof WebhookClientSessionsSchema>

export const WebhookDeviceEventsSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        ap: Type.Optional(
          Type.String({ description: '(will be deprecated soon; please use mac instead) ap mac' }),
        ),
        ap_name: Type.Optional(
          Type.String({
            description: '(will be deprecated soon; please use device_name instead) ap name',
          }),
        ),
        audit_id: Type.Optional(
          Type.String({ format: 'uuid', description: '(optional) audit id' }),
        ),
        device_name: Type.String({ description: 'device name' }),
        device_type: Type.Union(
          [Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')],
          { description: 'device type (ap/switch/gateway)' },
        ),
        ev_type: Type.Union([Type.Literal('notice'), Type.Literal('warn')], {
          description: '(optional) event advisory (notice/warn)',
        }),
        mac: Type.String({ description: 'device mac' }),
        org_id: Type.String({ format: 'uuid', description: 'org id' }),
        reason: Type.Optional(Type.String({ description: '(optional) event reason' })),
        site_id: Type.Optional(Type.String({ format: 'uuid', description: 'site id' })),
        site_name: Type.Optional(Type.String({ description: 'site name' })),
        text: Type.Optional(Type.String({ description: '(optional) event description' })),
        timestamp: Type.Integer({ description: 'time the event occurred e.g. 1565987313' }),
        type: Type.String({ description: 'event type' }),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: Type.Optional(
      Type.String({ description: 'topic subscribed to', default: 'device-events' }),
    ),
  },
  { ref: 'webhook_device_events', description: 'device event  webhook' },
)

export type WebhookDeviceEvents = Static<typeof WebhookDeviceEventsSchema>

export const WebhookDeviceUpdownsSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        ap: Type.String({ readOnly: true }),
        ap_name: Type.String({ readOnly: true }),
        for_site: Type.Optional(Type.Boolean({ readOnly: true })),
        org_id: Type.String({ format: 'uuid', readOnly: true }),
        site_id: Type.String({ format: 'uuid', readOnly: true }),
        site_name: Type.String({ readOnly: true }),
        timestamp: Type.Number(),
        type: Type.String({ readOnly: true }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: Type.Optional(Type.String({ default: 'device-updowns' })),
  },
  { ref: 'webhook_device_updowns', description: 'device up/down webhook' },
)

export type WebhookDeviceUpdowns = Static<typeof WebhookDeviceUpdownsSchema>

export const WebhookDiscoveredRawRssiSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Array(
        Type.Object({
          ap_loc: Type.Optional(
            Type.Array(Type.Number(), {
              description: 'coordinates (if any) of reporting AP (updated once in 60s per client)',
            }),
          ),
          beam: Type.Integer({
            description: 'antenna index, from 1-8, clock-wise starting from the LED',
          }),
          device_id: Type.String({ format: 'uuid', description: 'device id of the reporting AP' }),
          ibeacon_major: Type.Optional(Type.Integer()),
          ibeacon_minor: Type.Optional(Type.Integer()),
          ibeacon_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          is_asset: Type.Optional(Type.Boolean()),
          mac: Type.String({ description: 'MAC of the asset/ beacon' }),
          map_id: Type.String({ format: 'uuid' }),
          mfg_company_id: Type.Optional(
            Type.String({ description: 'BLE manufacturing company ID' }),
          ),
          mfg_data: Type.Optional(
            Type.String({
              description: 'BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
            }),
          ),
          org_id: Type.String({ format: 'uuid' }),
          rssi: Type.Number({ description: 'signal strength' }),
          service_packets: Type.Optional(
            Type.Array(
              Type.Object({
                service_data: Type.Optional(Type.String()),
                service_uuid: Type.Optional(Type.String({ format: 'uuid' })),
              }),
            ),
          ),
          site_id: Type.String({ format: 'uuid' }),
          timestamp: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    topic: Type.String(),
  },
  { ref: 'webhook_discovered_raw_rssi' },
)

export type WebhookDiscoveredRawRssi = Static<typeof WebhookDiscoveredRawRssiSchema>

export const WebhookLocationSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        battery_voltage: Type.Optional(Type.Integer()),
        eddystone_uid_instance: Type.Optional(Type.String()),
        eddystone_uid_namespace: Type.Optional(Type.String()),
        eddystone_url_url: Type.Optional(Type.String()),
        ibeacon_major: Type.Optional(Type.Integer()),
        ibeacon_minor: Type.Optional(Type.Integer()),
        ibeacon_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        id: Type.String({
          format: 'uuid',
          description:
            'unique id of the client (a client would have different id for different org)',
        }),
        mac: Type.Optional(Type.String()),
        map_id: Type.String({ format: 'uuid', description: 'map id' }),
        mfg_company_id: Type.Optional(
          Type.Integer({ description: 'optional, BLE manufacturing company ID' }),
        ),
        mfg_data: Type.Optional(
          Type.String({
            description:
              'optional, BLE manufacturing data in hex byte-string format (ie "112233AABBCC")',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'name of the client, may be empty' })),
        site_id: Type.String({ format: 'uuid' }),
        timestamp: Type.Integer({ description: 'timestamp of the event, epoch' }),
        type: Type.String(),
        wifi_beacon_extended_info: Type.Optional(
          Type.Array(
            Type.Object({
              frame_ctrl: Type.Optional(
                Type.Integer({ description: 'frame control field of 802.11 header' }),
              ),
              payload: Type.Optional(
                Type.String({ description: 'Extended Info Payload associated with frame' }),
              ),
              seq_ctrl: Type.Optional(
                Type.Integer({ description: 'sequence control field of 802.11 header' }),
              ),
            }),
            {
              description:
                'optional, list of extended beacon info packets heard from the client, frame and sequence control included with the payload',
            },
          ),
        ),
        x: Type.Integer({ description: 'x, in meter' }),
        y: Type.Integer({ description: 'y, in meter' }),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: Type.Optional(Type.String({ description: 'topic subscribed to', default: 'location' })),
  },
  { ref: 'webhook_location', description: 'location  webhook' },
)

export type WebhookLocation = Static<typeof WebhookLocationSchema>

export const WebhookOccupancyAlertsSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        alert_events: Type.Optional(
          Type.Array(
            Type.Object({
              current_occupancy: Type.Integer(),
              map_id: Type.String({ format: 'uuid' }),
              occupancy_limit: Type.Integer(),
              org_id: Type.String({ format: 'uuid' }),
              timestamp: Type.Number(),
              type: Type.Union(
                [Type.Literal('COMPLIANCE-VIOLATION'), Type.Literal('COMPLIANCE-OK')],
                { description: 'event type (COMPLIANCE-VIOLATION / COMPLIANCE-OK)' },
              ),
              zone_id: Type.String({ format: 'uuid' }),
              zone_name: Type.String(),
            }),
            {
              minItems: 1,
              uniqueItems: true,
              description:
                'list of occupancy alerts for non-compliance zones within the site detected around the same time',
              readOnly: true,
            },
          ),
        ),
        for_site: Type.Optional(Type.Boolean({ readOnly: true })),
        site_id: Type.String({ format: 'uuid', readOnly: true }),
        site_name: Type.String({ readOnly: true }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: Type.Optional(Type.String({ default: 'occupancy-alerts' })),
  },
  { ref: 'webhook_occupancy_alerts', description: 'occupancy alert  webhook' },
)

export type WebhookOccupancyAlerts = Static<typeof WebhookOccupancyAlertsSchema>

export const WebhookPingSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        name: Type.String(),
        site_id: Type.String({ format: 'uuid' }),
        timestamp: Type.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: Type.Optional(Type.String({ default: 'ping' })),
  },
  { ref: 'webhook_ping', description: 'ping webhook' },
)

export type WebhookPing = Static<typeof WebhookPingSchema>

export const WebhookSdkclientScanDataSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        connection_ap: Type.String({
          minLength: 1,
          description: 'mac address of the AP the client is connected to',
        }),
        connection_band: Type.String({
          minLength: 1,
          description: '5GHz or 2.4GHz band, of the BSSID the client is connected to',
        }),
        connection_bssid: Type.String({
          minLength: 1,
          description: 'BSSID of the AP the client is connected to',
        }),
        connection_channel: Type.Integer({
          description: 'channel of the band the client is connected to',
        }),
        connection_rssi: Type.Number({
          description: 'RSSI of the client’s connection to the AP/BSSID',
        }),
        last_seen: Type.Number({ description: 'time client last seen with scan data' }),
        mac: Type.String({ minLength: 1, description: 'the client’s mac' }),
        scan_data: Type.Optional(
          Type.Array(
            Type.Object({
              ap: Type.String({
                minLength: 1,
                description: 'mac address of the AP associated with the BSSID scanned',
              }),
              band: Type.Union([Type.Literal('2.4'), Type.Literal('5')], {
                description: '5GHz or 2.4GHz band, associated with the BSSID scanned',
              }),
              bssid: Type.String({
                minLength: 1,
                description: 'BSSID found during client’s background scan for wifi',
              }),
              channel: Type.Integer({ description: 'channel of the band found in the scan' }),
              rssi: Type.Number({ description: 'client’s RSSI relative to the BSSID scanned' }),
              ssid: Type.String({
                minLength: 1,
                description: 'ESSID containing the BSSID scanned',
              }),
              timestamp: Type.Number({
                description: 'time the scan of the particular BSSID occurred',
              }),
            }),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        site_id: Type.String({ minLength: 1, description: 'Site ID' }),
      }),
      { minItems: 1, uniqueItems: true, readOnly: true },
    ),
    topic: Type.Optional(Type.Literal('sdkclient-scan-data', { default: 'sdkclient-scan-data' })),
  },
  { ref: 'webhook_sdkclient-scan-data', description: '' },
)

export type WebhookSdkclientScanData = Static<typeof WebhookSdkclientScanDataSchema>

export const WebhookZoneSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        asset_id: Type.Optional(
          Type.String({ format: 'uuid', description: 'uuid of named asset' }),
        ),
        id: Type.String({ format: 'uuid', description: 'uuid of SDK-client' }),
        mac: Type.Optional(Type.String({ description: 'mac address of wifi client or asset' })),
        map_id: Type.String({ format: 'uuid', description: 'map id' }),
        name: Type.Optional(Type.String({ description: 'name of the client, may be empty' })),
        site_id: Type.String({ format: 'uuid', description: 'site id' }),
        timestamp: Type.Integer({ description: 'timestamp of the event, epoch' }),
        trigger: Type.Union([Type.Literal('enter'), Type.Literal('exit')], {
          description: 'enter / exit',
        }),
        type: Type.String(),
        zone_id: Type.String({ format: 'uuid', description: 'zone id' }),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: Type.Optional(Type.String({ description: 'topic subscribed to', default: 'zone' })),
  },
  { ref: 'webhook_zone', description: 'zone webhook' },
)

export type WebhookZone = Static<typeof WebhookZoneSchema>

export const WiredClientResponseSchema = Type.Object(
  {
    device_mac: Type.Optional(Type.Array(Type.String({ readOnly: true }), { readOnly: true })),
    device_mac_port: Type.Optional(
      Type.Array(
        Type.Object(
          {
            device_mac: Type.Optional(Type.String({ minLength: 1 })),
            ip: Type.Optional(Type.String({ readOnly: true })),
            port_id: Type.Optional(Type.String({ readOnly: true })),
            port_parent: Type.Optional(Type.String()),
            start: Type.Optional(Type.String({ readOnly: true })),
            vlan: Type.Optional(Type.Integer({ readOnly: true })),
            when: Type.Optional(Type.String({ readOnly: true })),
          },
          { readOnly: true },
        ),
        { minItems: 1, uniqueItems: true, readOnly: true },
      ),
    ),
    ip: Type.Optional(Type.Array(Type.String({ readOnly: true }), { readOnly: true })),
    mac: Type.Optional(Type.String({ readOnly: true })),
    org_id: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    port_id: Type.Optional(Type.Array(Type.String({ readOnly: true }), { readOnly: true })),
    site_id: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    timestamp: Type.Optional(Type.Number({ readOnly: true })),
    vlan: Type.Optional(Type.Array(Type.Integer({ readOnly: true }), { readOnly: true })),
  },
  { ref: 'wired_client.response', description: '' },
)

export type WiredClientResponse = Static<typeof WiredClientResponseSchema>

export const WlanPortalTemplateSchema = Type.Object(
  {
    accessCodeAlternateEmail: Type.Optional(
      Type.String({ description: '“Please provide valid alternate email”' }),
    ),
    alignment: Type.Optional(
      Type.String({ description: 'defines alignment on portal. “left” is default.' }),
    ),
    authButtonAmazon: Type.Optional(Type.String({ description: 'label for Amazon auth button' })),
    authButtonAzure: Type.Optional(Type.String({ description: 'label for Azure auth button' })),
    authButtonEmail: Type.Optional(Type.String({ description: 'label for Email auth button' })),
    authButtonFacebook: Type.Optional(
      Type.String({ description: 'label for Facebook auth button' }),
    ),
    authButtonGoogle: Type.Optional(Type.String({ description: 'label for Google auth button' })),
    authButtonMicrosoft: Type.Optional(
      Type.String({ description: 'label for Microsoft auth button' }),
    ),
    authButtonPassphrase: Type.Optional(
      Type.String({ description: 'label for passphrase auth button' }),
    ),
    authButtonSms: Type.Optional(Type.String({ description: 'label for SMS auth button' })),
    authButtonSponsor: Type.Optional(Type.String({ description: 'label for Sponsor auth button' })),
    authLabel: Type.Optional(Type.String({ description: '“Connect to WiFi with”' })),
    backLink: Type.Optional(Type.String({ description: 'label of the link to go back to /logon' })),
    color: Type.Optional(Type.String({ description: '“#1074bc”' })),
    colorDark: Type.Optional(Type.String({ description: '“#0b5183”' })),
    colorLight: Type.Optional(Type.String({ description: '“#3589c6”' })),
    company: Type.Optional(
      Type.Boolean({ description: 'whether company field is required', default: false }),
    ),
    companyError: Type.Optional(
      Type.String({ description: 'error message when company not provided' }),
    ),
    companyLabel: Type.Optional(Type.String({ description: 'label of company field' })),
    email: Type.Optional(
      Type.Boolean({ description: 'whether email field is required', default: false }),
    ),
    emailAccessDomainError: Type.Optional(
      Type.String({
        description:
          'error message when a user has valid social login but doesn’t match specified email domains.',
      }),
    ),
    emailCancel: Type.Optional(
      Type.String({
        description: 'Label for cancel confirmation code submission using email auth',
      }),
    ),
    emailCodeCancel: Type.Optional(Type.String()),
    emailCodeError: Type.Optional(
      Type.String({ description: '“Please provide valid alternate email”' }),
    ),
    emailCodeFieldLabel: Type.Optional(Type.String({ description: '“Confirmation Code”' })),
    emailCodeMessage: Type.Optional(
      Type.String({
        description: '“Enter the access number that was sent to your email address.”',
      }),
    ),
    emailCodeSubmit: Type.Optional(Type.String({ description: '“Sign In' })),
    emailCodeTitle: Type.Optional(Type.String({ description: '“Access Code”' })),
    emailError: Type.Optional(
      Type.String({ description: 'error message when email not provided' }),
    ),
    emailFieldLabel: Type.Optional(Type.String({ description: '“Enter your email address”' })),
    emailLabel: Type.Optional(Type.String({ description: 'label of email field' })),
    emailMessage: Type.Optional(
      Type.String({
        description:
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      }),
    ),
    emailSubmit: Type.Optional(
      Type.String({ description: 'Label for confirmation code submit button using email auth' }),
    ),
    emailTitle: Type.Optional(Type.String({ description: '“Sign in with Email”' })),
    field1: Type.Optional(Type.Boolean({ description: 'whether to ask field1' })),
    field1Error: Type.Optional(
      Type.String({ description: 'error message when field1 not provided' }),
    ),
    field1Label: Type.Optional(Type.String({ description: 'label of field1' })),
    field1Required: Type.Optional(
      Type.Boolean({ description: 'whether field1 is required field' }),
    ),
    field2: Type.Optional(Type.Boolean({ description: 'whether to ask field2' })),
    field2Error: Type.Optional(
      Type.String({ description: 'error message when field2 not provided' }),
    ),
    field2Label: Type.Optional(Type.String({ description: 'label of field2' })),
    field2Required: Type.Optional(
      Type.Boolean({ description: 'whether field2 is required field' }),
    ),
    field3: Type.Optional(Type.Boolean({ description: 'whether to ask field3' })),
    field3Error: Type.Optional(
      Type.String({ description: 'error message when field3 not provided' }),
    ),
    field3Label: Type.Optional(Type.String({ description: 'label of field3' })),
    field3Required: Type.Optional(
      Type.Boolean({ description: 'whether field3 is required field' }),
    ),
    field4: Type.Optional(Type.Boolean({ description: 'whether to ask field4' })),
    field4Error: Type.Optional(
      Type.String({ description: 'error message when field4 not provided' }),
    ),
    field4Label: Type.Optional(Type.String({ description: 'label of field4' })),
    field4Required: Type.Optional(
      Type.Boolean({ description: 'whether field4 is required field' }),
    ),
    message: Type.Optional(Type.String({ description: '“Please enjoy the complimentary Wifi”' })),
    name: Type.Optional(
      Type.Boolean({ description: 'whether name field is required', default: false }),
    ),
    nameError: Type.Optional(Type.String({ description: 'error message when name not provided' })),
    nameLabel: Type.Optional(Type.String({ description: 'label of name field' })),
    optout: Type.Optional(
      Type.Boolean({ description: 'whether to display “Do Not Store My Personal Information”' }),
    ),
    optoutLabel: Type.Optional(
      Type.String({ description: 'label for “Do Not Store My Personal Information”' }),
    ),
    pageTitle: Type.String({ description: '“Welcome”' }),
    passphraseCancel: Type.Optional(Type.String({ description: '“Cancel”' })),
    passphraseError: Type.Optional(
      Type.String({ description: 'error message when invalid passphrase is provided' }),
    ),
    passphraseLabel: Type.Optional(Type.String({ description: 'Passphrase' })),
    passphraseMessage: Type.Optional(Type.String({ description: '“Login using passphrase”' })),
    passphraseSubmit: Type.Optional(Type.String({ description: '“Sign in”' })),
    passphraseTitle: Type.Optional(
      Type.String({ description: 'Title for passphrase details page' }),
    ),
    poweredBy: Type.Optional(
      Type.Boolean({ description: 'whether to show “Powered by Mist”', default: true }),
    ),
    requiredFieldLabel: Type.Optional(
      Type.String({ description: 'label to denote required field' }),
    ),
    signInLabel: Type.Optional(Type.String({ description: 'label of the button to /signin' })),
    smsCarrierDefault: Type.Optional(Type.String({ description: '“Please Select”' })),
    smsCarrierError: Type.Optional(
      Type.String({ description: '“Please select a mobile carrier”' }),
    ),
    smsCarrierFieldLabel: Type.Optional(
      Type.String({ description: 'label for mobile carrier drop-down list' }),
    ),
    smsCodeCancel: Type.Optional(
      Type.String({ description: 'Label for cancel confirmation code submission' }),
    ),
    smsCodeError: Type.Optional(
      Type.String({ description: 'error message when confirmation code is invalid' }),
    ),
    smsCodeFieldLabel: Type.Optional(Type.String({ description: '“Confirmation Code”' })),
    smsCodeMessage: Type.Optional(Type.String({ description: '“Enter the confirmation code”' })),
    smsCodeSubmit: Type.Optional(
      Type.String({ description: 'Label for confirmation code submit button' }),
    ),
    smsCodeTitle: Type.Optional(Type.String({ description: '“Access Code”' })),
    smsCountryFieldLabel: Type.Optional(Type.String({ description: '“Country Code”' })),
    smsCountryFormat: Type.Optional(Type.String({ description: '“+1”' })),
    smsHaveAccessCode: Type.Optional(
      Type.String({ description: 'Label for checkbox to specify that the user has access code' }),
    ),
    smsMessageFormat: Type.Optional(
      Type.String({
        description:
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      }),
    ),
    smsNumberCancel: Type.Optional(
      Type.String({ description: 'label for canceling mobile details for SMS auth' }),
    ),
    smsNumberError: Type.Optional(Type.String({ description: '“Invalid Mobile Number”' })),
    smsNumberFieldLabel: Type.Optional(
      Type.String({ description: 'label for field to provide mobile number' }),
    ),
    smsNumberFormat: Type.Optional(Type.String({ description: '“2125551212 (digits only)”' })),
    smsNumberMessage: Type.Optional(
      Type.String({
        description:
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      }),
    ),
    smsNumberSubmit: Type.Optional(
      Type.String({ description: 'label for submit button for code generation' }),
    ),
    smsNumberTitle: Type.Optional(Type.String({ description: 'Title for phone number details' })),
    smsUsernameFormat: Type.Optional(Type.String({ description: '“username”' })),
    smsValidityDuration: Type.Optional(
      Type.Integer({
        description: 'how long confirmation code should be considered valid (in minutes)',
      }),
    ),
    sponsorBackLink: Type.Optional(Type.String({ description: '“Go back and edit request form”' })),
    sponsorCancel: Type.Optional(Type.String({ description: '“Cancel”' })),
    sponsorEmail: Type.Optional(Type.String({ description: 'label for Sponsor Email' })),
    sponsorEmailError: Type.Optional(
      Type.String({ description: '“Please provide valid sponsor email”' }),
    ),
    sponsorEmailTemplate: Type.Optional(
      Type.String({
        description:
          'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
      }),
    ),
    sponsorInfoApproved: Type.Optional(
      Type.String({ description: '“Your request was approved by”' }),
    ),
    sponsorInfoDenied: Type.Optional(Type.String({ description: '“Your request was denied by”' })),
    sponsorInfoPending: Type.Optional(
      Type.String({ description: '“Your notification has been sent to”' }),
    ),
    sponsorName: Type.Optional(Type.String({ description: 'label for Sponsor Name' })),
    sponsorNameError: Type.Optional(
      Type.String({ description: '“Please provide sponsor’s name”' }),
    ),
    sponsorNotePending: Type.Optional(
      Type.String({ description: '“Please wait for them to acknowledge.”' }),
    ),
    sponsorRequestAccess: Type.Optional(
      Type.String({
        description:
          '‘submit button label request Wifi Access and notify sponsor about guest request',
      }),
    ),
    sponsorSelectEmail: Type.Optional(Type.String({ description: '“Select Sponsor”' })),
    sponsorStatusApproved: Type.Optional(
      Type.String({ description: 'text to display if sponsor approves request' }),
    ),
    sponsorStatusDenied: Type.Optional(
      Type.String({ description: 'text to display when sponsor denies request' }),
    ),
    sponsorStatusPending: Type.Optional(
      Type.String({ description: 'text to display if request is still pending' }),
    ),
    sponsorSubmit: Type.Optional(
      Type.String({ description: 'submit button label to notify sponsor about guest request' }),
    ),
    sponsorsError: Type.Optional(Type.String({ description: '“Please select a sponsor”' })),
    sponsorsInfoApproved: Type.Optional(
      Type.String({ description: '“Your request was approved”' }),
    ),
    sponsorsInfoDenied: Type.Optional(Type.String({ description: '“Your request was denied”' })),
    sponsorsInfoPending: Type.Optional(
      Type.String({ description: '“Your notification has been sent to the sponsors”' }),
    ),
    tos: Type.Optional(Type.Boolean({ default: true })),
    tosAcceptLabel: Type.Optional(
      Type.String({ description: 'prefix of the label of the link to go to /tos' }),
    ),
    tosError: Type.Optional(Type.String({ description: 'error message when tos not accepted' })),
    tosLink: Type.Optional(Type.String({ description: 'label of the link to go to /tos' })),
    tosText: Type.Optional(Type.String({ description: 'text of the Terms of Service' })),
  },
  { ref: 'wlan_portal_template', description: 'portal template wlan settings' },
)

export type WlanPortalTemplate = Static<typeof WlanPortalTemplateSchema>

export const WxlanRuleSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('allow'), Type.Literal('block')], {
        description: 'type of action, allow / block',
      }),
    ),
    blocked_apps: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
      }),
    ),
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    dst_allow_wxtags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'tag list to indicate these tags are allowed access',
      }),
    ),
    dst_deny_wxtags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'tag list to indicate these tags are blocked access',
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    order: Type.Number({
      description:
        'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
    }),
    org_id: Type.Optional(Type.String({ format: 'uuid' })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    src_wxtags: Type.Array(Type.String(), {
      description: 'tag list to determine if this rule would match',
    }),
  },
  { ref: 'wxlan_rule', description: 'WXlan' },
)

export type WxlanRule = Static<typeof WxlanRuleSchema>

export const WxlanTagSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    last_ips: Type.Optional(Type.Array(Type.String())),
    mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    match: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('ap_id'),
          Type.Literal('app'),
          Type.Literal('asset_mac'),
          Type.Literal('client_mac'),
          Type.Literal('hostname'),
          Type.Literal('ip_range_subnet'),
          Type.Literal('port'),
          Type.Literal('radius_attr'),
          Type.Literal('radius_group'),
          Type.Literal('radius_username'),
          Type.Literal('wlan_id'),
          Type.Literal('psk_name'),
          Type.Literal('psk_rule'),
        ]),
        Type.Null(),
      ]),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ description: 'The name' }),
    op: Type.Optional(Type.Union([Type.Literal('in'), Type.Literal('not_in')], { default: 'in' })),
    org_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    resource_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    services: Type.Optional(Type.Array(Type.String())),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    specs: Type.Optional(
      Type.Array(
        Type.Object({
          port_range: Type.Optional(
            Type.String({ description: 'matched dst port, "0" means any', default: '0' }),
          ),
          protocol: Type.Optional(
            Type.String({
              description:
                'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
              default: 'any',
            }),
          ),
          subnets: Type.Optional(
            Type.Array(Type.String(), {
              description: 'matched dst subnet',
              default: ['0.0.0.0/0'],
            }),
          ),
        }),
      ),
    ),
    subnet: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('match'),
      Type.Literal('client'),
      Type.Literal('resource'),
      Type.Literal('subnet'),
      Type.Literal('spec'),
    ]),
    values: Type.Optional(Type.Array(Type.String(), { description: 'list of values to match' })),
  },
  {
    ref: 'wxlan_tag',
    description:
      'WxLAN Tag\n* type:\n** client: created manually (e.g. on wireless client table, when they spot a device of interest, they can create an wxlan tag for it\n** resource: created automatically when we discover a network resource\n** subnet: create automatically when a subnet is discovered\n\n* match:\n** wlan_id, ap_id: values are a list of Wlan / Device ids\n** client_mac: values are a list of MAC addresses\n\n* radius_group: this is a smart tag that matches RADIUS-Filter-ID, Airespace-ACL-Name (VendorID=14179, VendorType=6) / Aruba-User-Role (VendorID=14823, VendorType=1)\n* radius_username: this matches the ATTR-User-Name(1)\n* radius_class: thie matches the ATTR-Class(25)\n* radius_attr: the values are [ “6=1”, “26=10.2.3.4” ], this support other RADIUS attributes where we know the type\n* radius_vendor: the values are [ “14179.10=1”, “14178.16=1.2.3.4” ], this matches vendor attributes and will be dynamically evaluated',
  },
)

export type WxlanTag = Static<typeof WxlanTagSchema>

export const WxlanTunnelSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    dmvpn: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'whether DMVPN is enabled', default: false }),
          ),
          holding_time: Type.Optional(
            Type.Integer({
              description:
                'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
            }),
          ),
          host_routes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
            }),
          ),
        },
        { description: 'Dynamic Multipoint VPN configurations' },
      ),
    ),
    for_mgmt: Type.Optional(
      Type.Boolean({
        description:
          'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
        default: false,
      }),
    ),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    hello_interval: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 300,
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
        default: 60,
      }),
    ),
    hello_retries: Type.Optional(Type.Integer({ minimum: 2, maximum: 30, default: 7 })),
    hostname: Type.Optional(
      Type.String({
        description:
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    ipsec: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({
              description: 'whether ipsec is enabled, requires DMVPN be enabled',
              default: false,
            }),
          ),
          psk: Type.String({ description: 'ipsec pre-shared key' }),
        },
        { description: 'IPSec-related configurations; requires DMVPN be enabled' },
      ),
    ),
    is_static: Type.Optional(
      Type.Boolean({
        description:
          'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
        default: false,
      }),
    ),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    mtu: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1500,
        description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        default: 0,
      }),
    ),
    name: Type.String({ description: 'The name of the tunnel' }),
    org_id: Type.Optional(Type.String({ format: 'uuid' })),
    peers: Type.Optional(
      Type.Array(Type.String(), { description: 'list of remote peers’ IP or hostname' }),
    ),
    router_id: Type.Optional(
      Type.String({
        description:
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
      }),
    ),
    secret: Type.Optional(Type.String({ description: 'secret, ‘’ if no auth is used' })),
    sessions: Type.Optional(
      Type.Array(
        Type.Object({
          ap_as_session_id: Type.Optional(
            Type.String({
              description:
                'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
            }),
          ),
          comment: Type.Optional(
            Type.String({ description: 'optional, user-specified string for display purpose' }),
          ),
          enable_cookie: Type.Optional(Type.Boolean()),
          ethertype: Type.Optional(Type.Union([Type.Literal('ethernet'), Type.Literal('vlan')])),
          local_session_id: Type.Optional(
            Type.Integer({ minimum: 1, maximum: 4294967295, description: '1-4294967295' }),
          ),
          'pseudo_802.1ad_enabled': Type.Optional(
            Type.Boolean({
              description:
                'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
              default: false,
            }),
          ),
          remote_id: Type.Optional(
            Type.String({
              description: 'remote-id of the session, has to be unique in the same tunnel',
            }),
          ),
          remote_session_id: Type.Optional(
            Type.Integer({ minimum: 1, maximum: 4294967295, description: '1-4294967295' }),
          ),
          use_ap_as_session_ids: Type.Optional(
            Type.Boolean({
              description: 'whether to use AP (last 4 bytes of MAC currently) as session ids',
              default: false,
            }),
          ),
        }),
        {
          minItems: 1,
          uniqueItems: true,
          description:
            'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
        },
      ),
    ),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    udp_port: Type.Optional(Type.Integer({ description: 'udp port if `use_udp`==`true`' })),
    use_udp: Type.Optional(
      Type.Boolean({
        description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
        default: false,
      }),
    ),
  },
  { ref: 'wxlan_tunnel', description: 'WxLAn Tunnel' },
)

export type WxlanTunnel = Static<typeof WxlanTunnelSchema>

export const ZoneSchema = Type.Object(
  {
    created_time: Type.Optional(Type.Number({ readOnly: true })),
    for_site: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    map_id: Type.String({ format: 'uuid', description: 'map where this zone is defined' }),
    modified_time: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.String({ description: 'The name of the zone' }),
    org_id: Type.Optional(Type.String({ format: 'uuid' })),
    site_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    vertices: Type.Array(
      Type.Object({
        x: Type.Number({ description: 'x in pixel' }),
        y: Type.Number({ description: 'y in pixel' }),
      }),
      {
        uniqueItems: true,
        description:
          'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
      },
    ),
  },
  { ref: 'zone', description: 'Zone' },
)

export type Zone = Static<typeof ZoneSchema>

export const AdminIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const AlarmIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const AlarmtemplateIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const ApitokenIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const AptemplateIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const AssetIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const AssetfilterIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const BeaconIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const ClientMacParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] })),
)
export const CountryCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z]{2}$', examples: ['US'] })),
)
export const DeviceIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const DeviceMacParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] })),
)
export const DeviceprofileIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const DurationParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ examples: ['10m'], default: '1d' }))),
)
export const EndParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const EvpnTopologyIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const GatewaytemplateIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const GuestMacParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] })),
)
export const ImageNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IntervalParamsSchema = resolver(toStandardSchemaV1(Type.String({ examples: ['10m'] })))
export const InviteIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const IpParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const MapIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const MetricParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MspIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const MxclusterIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const MxedgeIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const MxtunnelIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const NacruleIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const NactagIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const NameParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '' }))),
)
export const NetworkIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const NetworktemplateIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const OrgIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const OrggroupIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const PskIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const PskIdQueryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const PskportalIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const QParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ examples: ['search'], default: '' }))),
)
export const ResolutionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('fine')], { default: 'default' }),
    ),
  ),
)
export const RfdiagIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const RftemplateIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const RogueBssidParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] })),
)
export const RogueTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('honeypot'),
      Type.Literal('lan'),
      Type.Literal('others'),
      Type.Literal('spoof'),
    ]),
  ),
)
export const RssizoneIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SdkclientIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SdkinviteIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SdktemplateIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SecpolicyIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SecretParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServiceIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const ServicepolicyIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SiteIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SiteNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SitegroupIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SitetemplateIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SsoIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const SsoroleIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const StartParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const TemplateIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const TicketIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const TokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UisettingIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const UpgradeIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const VbeaconIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const VpnIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const WebhookIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const WlanIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const WxrulesIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const WxtagIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const WxtunnelIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const ZoneIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
  ),
)
export const ZoneTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('zones'), Type.Literal('rssizones')])),
)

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
      schema: resolver(toStandardSchemaV1(AdminSchema)),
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
        toStandardSchemaV1(Type.Array(AdminSchema, { minItems: 0, uniqueItems: true })),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(AlarmSchema, { minItems: 1, uniqueItems: true }),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(AlarmtemplateSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(AlarmtemplateSchema))),
    },
  },
  description: 'OK',
}
export const AnomalyMetricsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            page: Type.Integer(),
            results: Type.Array(AnomalySchema, { minItems: 1, uniqueItems: true }),
            start: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(ApitokenSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(ApitokenSchema))),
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
      schema: resolver(toStandardSchemaV1(AptemplateSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(AptemplateSchema))),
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
      schema: resolver(toStandardSchemaV1(AssetSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(AssetOfInterestSchema))),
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
      schema: resolver(toStandardSchemaV1(StatsAssetSchema)),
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
      schema: resolver(toStandardSchemaV1(AssetFilterSchema)),
    },
  },
  description: 'OK',
}
export const AssetfiltersArrayResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AssetFilterSchema))) },
  },
  description: 'OK',
}
export const AssetsArrayResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AssetSchema))) },
  },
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
      schema: resolver(toStandardSchemaV1(Type.Array(StatsAssetSchema))),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(StatsAssetSchema, { minItems: 1, uniqueItems: true }),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(BeaconSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(BeaconSchema, { minItems: 0 }))),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Optional(Type.Number()),
            limit: Type.Optional(Type.Integer()),
            results: Type.Optional(Type.Array(StatsBgpSchema)),
            start: Type.Optional(Type.Number()),
            total: Type.Optional(Type.Integer()),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Optional(Type.Integer()),
            limit: Type.Optional(Type.Integer()),
            results: Type.Optional(Type.Array(EventCallSchema)),
            start: Type.Optional(Type.Integer()),
            total: Type.Optional(Type.Integer()),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Optional(Type.Number()),
            limit: Type.Optional(Type.Integer()),
            next: Type.Optional(Type.String()),
            results: Type.Optional(Type.Array(StatsCallSchema)),
            start: Type.Optional(Type.Number()),
            total: Type.Optional(Type.Integer()),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(Type.Object({ cert: Type.String() }))),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(
              Type.Object({
                ap: Type.String({ readOnly: true }),
                band: Type.String({ readOnly: true }),
                client_manufacture: Type.String({ readOnly: true }),
                connect: Type.Number({ readOnly: true }),
                disconnect: Type.Number({ readOnly: true }),
                duration: Type.Number({ readOnly: true }),
                mac: Type.String({ readOnly: true }),
                org_id: Type.String({ format: 'uuid', readOnly: true }),
                site_id: Type.String({ format: 'uuid', readOnly: true }),
                ssid: Type.String({ readOnly: true }),
                tags: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
                timestamp: Type.Number(),
                wlan_id: Type.String({ format: 'uuid' }),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(
              Type.Object({
                channel_24: Type.Integer(),
                channel_5: Type.Integer(),
                radio_macs: Type.Optional(Type.Array(Type.String())),
                radios: Type.Optional(
                  Type.Array(Type.Object({ band: Type.String(), channel: Type.Integer() }), {
                    minItems: 1,
                    uniqueItems: true,
                  }),
                ),
                secpolicy_violated: Type.Boolean(),
                ssids: Type.Optional(Type.Array(Type.String())),
                ssids_24: Type.Optional(Type.Array(Type.String())),
                ssids_5: Type.Optional(Type.Array(Type.String())),
                timestamp: Type.Number(),
                version: Type.String(),
                wlans: Type.Optional(
                  Type.Array(
                    Type.Object({
                      auth: Type.String(),
                      bands: Type.Optional(Type.Array(Type.String())),
                      id: Type.String({ format: 'uuid' }),
                      ssid: Type.String(),
                      vlan_ids: Type.Optional(Type.Array(Type.String())),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
                ),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              app_id: Type.Optional(Type.Boolean()),
              app_image_url: Type.Optional(Type.String()),
              app_probe: Type.Optional(Type.Boolean()),
              group: Type.Optional(Type.String()),
              key: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              signature_based: Type.Optional(Type.Boolean()),
              ssr_app_id: Type.Optional(Type.Boolean()),
            }),
          ),
        ),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Union([
              ConstDeviceApSchema,
              ConstDeviceSwitchSchema,
              ConstDeviceGatewaySchema,
              ConstDeviceUnknownSchema,
            ]),
          ),
        ),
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
      schema: resolver(
        toStandardSchemaV1(Type.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema])),
      ),
    },
  },
  description: 'OK',
}
export const DeviceConfigCmdResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { cli: ['set system hostname corp-a135'] } } },
      schema: resolver(toStandardSchemaV1(Type.Object({ cli: Type.Array(Type.String()) }))),
    },
  },
  description: 'OK',
}
export const DeviceIotResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { A1: 1, DO: 0 } } },
      schema: resolver(
        toStandardSchemaV1(
          Type.Record(Type.String(), Type.Integer(), {
            description: 'The property key is the IoT port name (e.g. "A1")',
          }),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            interval: Type.Integer(),
            results: Type.Array(Type.Union([Type.String(), Type.Integer()])),
            rt: Type.Optional(Type.Array(Type.String())),
            start: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(DeviceOtherSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(DeviceOtherSchema))),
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
      schema: resolver(toStandardSchemaV1(StatsDeviceOtherSchema)),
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
        toStandardSchemaV1(
          Type.Object({
            band24_40mhz_allowed: Type.Boolean(),
            band24_channels: Type.Object({}),
            band24_enabled: Type.Boolean(),
            band5_channels: Type.Object({}),
            band5_enabled: Type.Boolean(),
            certified: Type.Boolean(),
            code: Type.Integer(),
            dfs_ok: Type.Boolean(),
            key: Type.String(),
            name: Type.String(),
            uses: Type.String(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(DeviceUpgradeResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(DeviceUpgradeResponseSchema))),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              model: Type.String({ description: 'AP model (as seen in the device stats)' }),
              tag: Type.Optional(
                Type.String({
                  description:
                    'annotation, stable / beta / alpha. Or it can be empty or nothing which is likely a dev build',
                }),
              ),
              version: Type.String({ description: 'firmware version' }),
            }),
            { minItems: 1, uniqueItems: true },
          ),
        ),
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
      schema: resolver(toStandardSchemaV1(DeviceprofileSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(DeviceprofileSchema))),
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
        toStandardSchemaV1(
          Type.Array(Type.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema])),
        ),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Union([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema]),
          ),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(EventsDeviceApSchema, { minItems: 1, uniqueItems: true }),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(
              Type.Union([DeviceSearchApSchema, DeviceSearchSwitchGatewaySchema]),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(
              Type.String({
                description:
                  'the link to query next set of results. value is null if no next page exists.',
              }),
            ),
            results: Type.Array(
              Type.Object({
                ap_mac: Type.String(),
                client_mac: Type.String(),
                fromap: Type.String(),
                latency: Type.Number(),
                ssid: Type.String(),
                subtype: Type.Optional(Type.String()),
                timestamp: Type.Number({ description: 'timestamp of the event in nsec' }),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('success'),
                      Type.Literal('fail'),
                      Type.Literal('none'),
                      Type.Literal('poor'),
                      Type.Literal('pingpong'),
                      Type.Literal('slow'),
                    ],
                    { description: 'success / fail / none / poor/ pingpong / slow' },
                  ),
                ),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            page: Type.Integer(),
            results: Type.Array(
              Type.Object({
                ap_id: Type.String({ format: 'uuid' }),
                band: Type.Integer(),
                channel_util: Type.Number(),
                channels: Type.Optional(Type.Array(Type.Integer())),
                rssi: Type.Number(),
                source: Type.String(),
                timestamp: Type.Number(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(JunosEvpnTopologySchema)),
    },
  },
  description: 'Example response',
}
export const FileResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.String({ description: 'File' }))),
    },
  },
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
      schema: resolver(toStandardSchemaV1(GatewaytemplateSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(GatewaytemplateSchema))),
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
      schema: resolver(toStandardSchemaV1(GuestSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(GuestSchema))),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.String(),
            results: Type.Array(
              Type.Object({
                ap: Type.String(),
                auth_method: Type.String(),
                authorized_expiring_time: Type.Number(),
                authorized_time: Type.Number(),
                company: Type.String(),
                email: Type.String(),
                name: Type.String(),
                ssid: Type.String(),
                timestamp: Type.Number(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
      ),
    },
  },
  description: 'OK',
}
export const IdResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { id: '470f6eca-6276-4993-bfeb-53cbbbba6f48' } } },
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })) }),
        ),
      ),
    },
  },
  description: 'OK',
}
export const InsightMetricResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { end: 0, interval: 0, results: [{}], start: 0 } } },
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            interval: Type.Integer(),
            results: Type.Array(Type.Object({}), {
              minItems: 1,
              uniqueItems: true,
              description: 'results depends on the `metric`',
            }),
            start: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(
              Type.String({
                description:
                  'link to next set of results. If more results aren’t present, next is null.',
              }),
            ),
            results: Type.Array(
              Type.Object({
                ap_mac: Type.String({
                  description:
                    'mac of the device that had strongest signal strength for ssid/bssid pair',
                }),
                avg_rssi: Type.Number({
                  description: 'average signal strength of ap_mac for ssid/bssid pair',
                }),
                bssid: Type.String({ description: 'bssid of the network detected as threat' }),
                channel: Type.String({
                  description: 'channel over which ap_mac heard ssid/bssid pair',
                }),
                delta_x: Type.Optional(
                  Type.Number({
                    description: 'X position relative to the reporting AP (`ap_mac`)',
                  }),
                ),
                delta_y: Type.Optional(
                  Type.Number({
                    description: 'Y position relative to the reporting AP (`ap_mac`)',
                  }),
                ),
                num_aps: Type.Integer({ description: 'num of aps that heard the ssid/bssid pair' }),
                seen_on_lan: Type.Optional(
                  Type.Boolean({
                    description:
                      'whether the reporting AP see a wireless client (on LAN) connecting to it',
                  }),
                ),
                ssid: Type.Optional(
                  Type.String({ description: 'ssid of the network detected as threat' }),
                ),
                times_heard: Type.Optional(
                  Type.Integer({
                    description:
                      'represents number of times the pair was heard in the interval. Each count roughly corresponds to a minute.',
                  }),
                ),
              }),
              { minItems: 0, uniqueItems: true },
            ),
            start: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.String(),
            results: Type.Array(
              Type.Object({
                annotation: Type.String(),
                ap_mac: Type.String(),
                avg_rssi: Type.Number(),
                band: Type.String(),
                bssid: Type.String(),
                client_mac: Type.String(),
                num_aps: Type.Integer(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(LicenseSchema)),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              for_site: Type.Optional(Type.Boolean({ readOnly: true })),
              fully_loaded: Type.Optional(
                Type.Record(Type.String(), Type.Integer({ readOnly: true }), {
                  description: 'The property key is the service name (e.g. "SUB-MAN")',
                  readOnly: true,
                }),
              ),
              num_devices: Type.Integer({ readOnly: true }),
              site_id: Type.String({ format: 'uuid', readOnly: true }),
              usages: Type.Record(Type.String(), Type.Integer({ readOnly: true }), {
                description:
                  'subscriptions and their quantities. The property key is the service name (e.g. "SUB-MAN")',
                readOnly: true,
              }),
            }),
            { minItems: 1, uniqueItems: true },
          ),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(
              Type.Object({
                admin_id: Type.Union([
                  Type.String({ format: 'uuid', description: 'admin id', readOnly: true }),
                  Type.Null(),
                ]),
                admin_name: Type.Union([
                  Type.String({
                    description: 'name of the admin that performs the action',
                    readOnly: true,
                  }),
                  Type.Null(),
                ]),
                after: Type.Optional(
                  Type.Object({}, { description: 'field values after the change', readOnly: true }),
                ),
                before: Type.Optional(
                  Type.Object(
                    {},
                    { description: 'field values prior to the change', readOnly: true },
                  ),
                ),
                for_site: Type.Optional(Type.Boolean({ readOnly: true })),
                id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
                message: Type.String({ description: 'log message', readOnly: true }),
                org_id: Type.String({ format: 'uuid', description: 'org id', readOnly: true }),
                site_id: Type.String({ format: 'uuid', description: 'site id', readOnly: true }),
                timestamp: Type.Number({ description: 'start time, in epoch', readOnly: true }),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
      ),
    },
  },
  description: 'OK',
}
export const MacsArrayResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { macs: ['18-65-90-de-f4-c6', '84-89-ad-5d-69-0d'] } } },
      schema: resolver(
        toStandardSchemaV1(Type.Object({ macs: Type.Optional(Type.Array(Type.String())) })),
      ),
    },
  },
  description: 'OK',
}
export const MapResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MapSchema)) } },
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
        toStandardSchemaV1(
          Type.Object({
            aps: Type.Array(
              Type.Object({
                action: Type.Union([
                  Type.Literal('placed'),
                  Type.Literal('assigned-placed'),
                  Type.Literal('named-placed'),
                  Type.Literal('assigned-named-placed'),
                  Type.Literal('ignored'),
                ]),
                floorplan_id: Type.String({ format: 'uuid' }),
                height: Type.Optional(Type.Number()),
                mac: Type.String(),
                map_id: Type.String({ format: 'uuid' }),
                orientation: Type.Number(),
                reason: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            floorplans: Type.Array(
              Type.Object({
                action: Type.String(),
                id: Type.String({ format: 'uuid' }),
                map_id: Type.String({ format: 'uuid' }),
                name: Type.String(),
                reason: Type.Optional(Type.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            for_site: Type.Optional(Type.Boolean({ readOnly: true })),
            site_id: Type.String({ format: 'uuid' }),
            summary: Type.Object({
              num_ap_assigned: Type.Integer(),
              num_inv_assigned: Type.Integer(),
              num_map_assigned: Type.Integer(),
            }),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(Type.Array(MapSchema))),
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
        toStandardSchemaV1(Type.Array(Type.Object({}), { minItems: 1, uniqueItems: true })),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            interval: Type.Integer(),
            start: Type.Integer(),
            updates: Type.Array(
              Type.Object({
                client_type: Type.String(),
                completed: Type.Number(),
                int: Type.Number(),
                level: Type.Number(),
                ple: Type.Number(),
                timestamp: Type.Number(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(MspSchema)),
    },
  },
  description: 'OK',
}
export const MxEdgeUpgradeResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(MxedgeUpgradeResponseSchema)) },
  },
  description: 'Example response',
}
export const MxEdgeUpgradesArrayResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(MxedgeUpgradeResponseSchema))),
    },
  },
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
      schema: resolver(toStandardSchemaV1(MxclusterSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(MxclusterSchema))),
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
      schema: resolver(toStandardSchemaV1(MxedgeSchema)),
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
      schema: resolver(toStandardSchemaV1(StatsMxedgeSchema)),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              default: Type.Optional(Type.Boolean()),
              package: Type.String(),
              version: Type.String(),
            }),
            { minItems: 1, uniqueItems: true },
          ),
        ),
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
      schema: resolver(toStandardSchemaV1(Type.Array(MxedgeSchema))),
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
      schema: resolver(toStandardSchemaV1(Type.Array(StatsMxedgeSchema))),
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
      schema: resolver(toStandardSchemaV1(MxtunnelSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(MxtunnelSchema))),
    },
  },
  description: 'OK',
}
export const NacRuleResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NacRuleSchema)) } },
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
      schema: resolver(toStandardSchemaV1(Type.Array(NacRuleSchema))),
    },
  },
  description: 'Example response',
}
export const NacTagResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NacTagSchema)) } },
  description: 'Example response',
}
export const NacTagsArrayResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NacTagSchema))) },
  },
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
      schema: resolver(toStandardSchemaV1(NetworkSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(NetworkSchema))),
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
      schema: resolver(toStandardSchemaV1(NetworktemplateSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(NetworktemplateSchema))),
    },
  },
  description: 'OK',
}
export const OKResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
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
      schema: resolver(toStandardSchemaV1(OauthAppStatusSchema)),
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
      schema: resolver(toStandardSchemaV1(OrgSchema)),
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
      schema: resolver(toStandardSchemaV1(OrgDeviceUpgradeResponseSchema)),
    },
  },
  description: 'OK',
}
export const OrgDevicesResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { results: [{ mac: 'string', name: 'string' }] } } },
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            results: Type.Array(Type.Object({ mac: Type.String(), name: Type.String() }), {
              minItems: 1,
              uniqueItems: true,
            }),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(Type.Array(InventorySchema))),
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
      schema: resolver(toStandardSchemaV1(ResponseInventorySchema)),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Array(Type.String()),
            op: Type.Union([Type.Literal('delete'), Type.Literal('assign')]),
            success: Type.Array(Type.String()),
          }),
        ),
      ),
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
      schema: resolver(toStandardSchemaV1(OrgSettingSchema)),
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
        toStandardSchemaV1(
          Type.Union([
            OrgSiteSleWifiResponseSchema,
            OrgSiteSleWiredResponseSchema,
            OrgSiteSleWanResponseSchema,
          ]),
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
      schema: resolver(toStandardSchemaV1(StatsOrgSchema)),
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
      schema: resolver(toStandardSchemaV1(OrggroupSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(OrggroupSchema))),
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
        toStandardSchemaV1(
          Type.Object({
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            page: Type.Integer(),
            results: Type.Array(
              Type.Object({
                id: Type.String({ format: 'uuid' }),
                text: Type.String(),
                type: Type.String(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            total: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(Type.Array(OrgSchema))),
    },
  },
  description: 'OK',
}
export const OrgsArrayStatsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(StatsOrgSchema))) },
  },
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Number({ readOnly: true }),
            limit: Type.Integer({ readOnly: true }),
            next: Type.Optional(Type.String()),
            results: Type.Array(
              Type.Object({
                msp_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
                name: Type.Optional(Type.String({ description: 'org name', readOnly: true })),
                num_aps: Type.Optional(Type.Integer({ readOnly: true })),
                num_gateways: Type.Optional(Type.Integer({ readOnly: true })),
                num_sites: Type.Optional(Type.Integer({ readOnly: true })),
                num_switches: Type.Optional(Type.Integer({ readOnly: true })),
                num_unassigned_aps: Type.Optional(Type.Integer({ readOnly: true })),
                org_id: Type.Optional(
                  Type.String({ format: 'uuid', description: 'org id', readOnly: true }),
                ),
                sub_ana_entitled: Type.Optional(Type.Integer({ readOnly: true })),
                sub_ana_required: Type.Optional(Type.Integer({ readOnly: true })),
                sub_ast_entitled: Type.Optional(Type.Integer({ readOnly: true })),
                sub_ast_required: Type.Optional(Type.Integer({ readOnly: true })),
                sub_eng_entitled: Type.Optional(Type.Integer({ readOnly: true })),
                sub_eng_required: Type.Optional(Type.Integer({ readOnly: true })),
                sub_ex12_required: Type.Optional(Type.Integer({ readOnly: true })),
                sub_insufficient: Type.Optional(
                  Type.Boolean({
                    description: 'if this org has sufficient subscription',
                    readOnly: true,
                  }),
                ),
                sub_man_entitled: Type.Optional(Type.Integer({ readOnly: true })),
                sub_man_required: Type.Optional(Type.Integer({ readOnly: true })),
                sub_me_entitled: Type.Optional(Type.Integer({ readOnly: true })),
                sub_vna_entitled: Type.Optional(Type.Integer({ readOnly: true })),
                sub_vna_required: Type.Optional(Type.Integer({ readOnly: true })),
                timestamp: Type.Optional(Type.Number({ readOnly: true })),
                trial_enabled: Type.Optional(
                  Type.Boolean({
                    description: 'if this org is under trial period',
                    readOnly: true,
                  }),
                ),
                usage_types: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'a list of types that enabled by usage',
                    readOnly: true,
                  }),
                ),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Number({ readOnly: true }),
            total: Type.Integer({ readOnly: true }),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object(
            {
              ap_count: Type.Optional(Type.Integer()),
              aps: Type.Optional(Type.Array(Type.String())),
              client_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              duration: Type.Optional(Type.Number()),
              enabled: Type.Optional(Type.Boolean()),
              expiry: Type.Optional(Type.Number()),
              format: Type.Optional(Type.String()),
              id: Type.String({ format: 'uuid' }),
              include_mcast: Type.Optional(Type.Boolean()),
              invalid_aps: Type.Optional(Type.Object({})),
              max_pkt_len: Type.Optional(Type.Integer()),
              num_packets: Type.Optional(Type.Integer()),
              org_id: Type.String({ format: 'uuid' }),
              raw: Type.Optional(Type.Boolean()),
              site_id: Type.String({ format: 'uuid' }),
              ssid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              tcpdump_parser_expression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              timestamp: Type.Number(),
              type: Type.String(),
            },
            { description: '' },
          ),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            ap_mac: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            aps: Type.Optional(
              Type.Array(Type.String(), { description: 'List of target APs to capture packets' }),
            ),
            client_mac: Type.Optional(
              Type.Union([Type.String({ examples: ['60a10a773412'] }), Type.Null()]),
            ),
            duration: Type.Optional(Type.Integer({ examples: [300] })),
            failed: Type.Optional(
              Type.Array(Type.String(), {
                description: 'List of APs where configuration attempt failed',
              }),
            ),
            gateways: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'List of target Gateways to capture packets if a gateway capture type is specified',
              }),
            ),
            id: Type.String({ format: 'uuid', description: 'unique id for the capture' }),
            includes_mcast: Type.Optional(Type.Boolean()),
            max_num_packets: Type.Optional(
              Type.Integer({
                description: 'max number of packets configured by user',
                examples: [1000],
              }),
            ),
            max_pkt_len: Type.Optional(Type.Integer({ examples: [128] })),
            num_packets: Type.Optional(
              Type.Integer({
                description:
                  'total number of packets captured by all AP, not applicable for type [client, new_assoc]',
              }),
            ),
            ok: Type.Optional(
              Type.Array(Type.String(), {
                description: 'List of target APs successfully configured to capture packets',
              }),
            ),
            radiotap_tcpdump_expression: Type.Optional(
              Type.String({
                description:
                  'when `type`==`radiotap`, radiotap_tcpdump_expression expression provided by the user',
              }),
            ),
            scan_tcpdump_expression: Type.Optional(
              Type.String({
                description: 'when `type`==`scan`, scan_tcpdump_expression provided by the user',
              }),
            ),
            ssid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            started_time: Type.Optional(Type.Integer({ examples: [1435080709] })),
            tcpdump_expression: Type.Optional(
              Type.String({ description: 'tcpdump expression provided by the user (common)' }),
            ),
            type: Type.Union(
              [
                Type.Literal('new_assoc'),
                Type.Literal('client'),
                Type.Literal('wired'),
                Type.Literal('wireless'),
                Type.Literal('radiotap'),
                Type.Literal('gateway'),
              ],
              { examples: ['client'] },
            ),
            wired_tcpdump_expression: Type.Optional(
              Type.String({
                description: 'when `type`==`wired`, wired_tcpdump_expression provided by the user',
              }),
            ),
            wireless_tcpdump_expression: Type.Optional(
              Type.String({
                description:
                  'when `type`==`‘wireless’`, wireless_tcpdump_expression provided by the user',
              }),
            ),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.String(),
            results: Type.Array(
              Type.Object({
                ap_macs: Type.Optional(Type.Array(Type.String())),
                timestamp: Type.Number(),
                type: Type.String(),
                url: Type.String(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
            total: Type.Optional(Type.Integer()),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(PortalTemplateSchema)),
    },
  },
  description: 'OK',
}
export const PskResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PskSchema)) } },
  description: 'OK',
}
export const PskPortalResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PskPortalSchema)) } },
  description: 'Example response',
}
export const PskPortalsArrayResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PskPortalSchema))) },
  },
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
      schema: resolver(toStandardSchemaV1(Type.Array(PskSchema))),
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
      schema: resolver(toStandardSchemaV1(RfdiagResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(RfdiagResponseSchema))),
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
      schema: resolver(toStandardSchemaV1(RftemplateSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(RftemplateSchema))),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(EventsRogueSchema, { minItems: 1, uniqueItems: true }),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(RrmSchema)),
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
        toStandardSchemaV1(
          Type.Object({
            results: Type.Array(
              Type.Object({
                channel: Type.Integer(),
                noise: Type.Number(),
                other_rssi: Type.Optional(
                  Type.Number({
                    description:
                      'the avg RSSI heard from other APs (that does NOT belongs to the same site)',
                  }),
                ),
                other_ssid: Type.Optional(
                  Type.String({
                    description: 'SSID from other AP that we heard from with the max RSSI',
                  }),
                ),
                util_score: Type.Number({
                  description: 'utilization score, 0-1, lower means less utilization (cleaner RF)',
                }),
                util_score_non_wifi: Type.Number({
                  description:
                    'non-wifi utilization score, 0-1, lower means less utilization (cleaner RF)',
                }),
                util_score_other: Type.Number({
                  description:
                    'other utilization score, 0-1, lower means less utilization (cleaner RF)',
                }),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(
              Type.String({
                description:
                  'the link to query next set of results. value is null if no next page exists.',
              }),
            ),
            results: Type.Array(
              Type.Object({
                ap_id: Type.String({ format: 'uuid' }),
                band: Type.Union([Type.Literal('24'), Type.Literal('5'), Type.Literal('6')], {
                  description: '',
                }),
                bandwidth: Type.Union(
                  [Type.Literal(20), Type.Literal(40), Type.Literal(80), Type.Literal(160)],
                  { description: 'channel width for the band' },
                ),
                channel: Type.Integer({ description: 'channel for the band from rrm' }),
                event: Type.Union(
                  [
                    Type.Literal('triggered-site-rrm'),
                    Type.Literal('interference-ap-co-channel'),
                    Type.Literal('rrm-radar'),
                    Type.Literal('scheduled-site-rrm'),
                    Type.Literal('interference-ap-non-wifi'),
                    Type.Literal('radar-detected'),
                    Type.Literal('neighbor-ap-down'),
                    Type.Literal('neighbor-ap-recovered'),
                  ],
                  {
                    description:
                      'schedule-site-rrm / triggered-site-rrm / interference-ap-co-channel / rrm-radar',
                  },
                ),
                power: Type.Integer({ description: 'tx power of the radio' }),
                pre_bandwidth: Type.Union(
                  [
                    Type.Literal(0),
                    Type.Literal(20),
                    Type.Literal(40),
                    Type.Literal(80),
                    Type.Literal(160),
                  ],
                  {
                    description:
                      '(previously) channel width for the band , 0 means no previously available',
                  },
                ),
                pre_channel: Type.Integer({
                  description: '(previously) channel for the band, 0 means no previously available',
                }),
                pre_power: Type.Number({
                  description:
                    '(previously) tx power of the radio, 0 means no previously available',
                }),
                pre_usage: Type.String(),
                timestamp: Type.Number({ description: 'timestamp of the event' }),
                usage: Type.String(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(RssizoneSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(RssizoneSchema))),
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
      schema: resolver(toStandardSchemaV1(SdkinviteSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(SdkinviteSchema))),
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
      schema: resolver(toStandardSchemaV1(SdktemplateSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(SdktemplateSchema))),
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
      schema: resolver(toStandardSchemaV1(Type.Array(SecpolicySchema))),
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
      schema: resolver(toStandardSchemaV1(SecpolicySchema)),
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
      schema: resolver(toStandardSchemaV1(ServiceSchema)),
    },
  },
  description: 'OK',
}
export const ServicePoliciesArrayResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ServicePolicySchema))) },
  },
  description: 'Example response',
}
export const ServicePolicyResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServicePolicySchema)) } },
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
      schema: resolver(toStandardSchemaV1(Type.Array(ServiceSchema))),
    },
  },
  description: 'OK',
}
export const SessionResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { session: 'session_id' } } },
      schema: resolver(toStandardSchemaV1(Type.Object({ session: Type.String() }))),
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
      schema: resolver(toStandardSchemaV1(SiteSchema)),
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
      schema: resolver(toStandardSchemaV1(SiteSettingSchema)),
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
      schema: resolver(toStandardSchemaV1(SitetemplateSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(SitetemplateSchema))),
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
      schema: resolver(toStandardSchemaV1(SitegroupSchema)),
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
        toStandardSchemaV1(Type.Array(SitegroupSchema, { minItems: 1, uniqueItems: true })),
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
      schema: resolver(toStandardSchemaV1(Type.Array(SiteSchema))),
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
        toStandardSchemaV1(
          Type.Object(
            {
              end: Type.Integer(),
              limit: Type.Integer(),
              next: Type.Optional(Type.String()),
              results: Type.Array(
                Type.Object({
                  auto_upgrade_enabled: Type.Boolean(),
                  auto_upgrade_version: Type.String({ readOnly: true }),
                  country_code: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
                  honeypot_enabled: Type.Boolean(),
                  id: Type.String({ format: 'uuid', readOnly: true }),
                  name: Type.String({ readOnly: true }),
                  org_id: Type.String({ format: 'uuid', readOnly: true }),
                  site_id: Type.String({ format: 'uuid', readOnly: true }),
                  timestamp: Type.Number({ readOnly: true }),
                  timezone: Type.String({ readOnly: true }),
                  vna_enabled: Type.Boolean(),
                  wifi_enabled: Type.Boolean(),
                }),
                { minItems: 1, uniqueItems: true },
              ),
              start: Type.Integer(),
              total: Type.Integer(),
            },
            { description: '' },
          ),
        ),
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
      schema: resolver(toStandardSchemaV1(SleClassifierSummarySchema)),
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
      schema: resolver(toStandardSchemaV1(SleHistogramSchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactSummarySchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactedApplicationsSchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactedApsSchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactedChassisSchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactedClientsSchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactedGatewaysSchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactedInterfacesSchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactedSwitchesSchema)),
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
      schema: resolver(toStandardSchemaV1(SleImpactedUsersSchema)),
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
      schema: resolver(toStandardSchemaV1(SleSummarySchema)),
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
      schema: resolver(toStandardSchemaV1(SleThresholdSchema)),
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
      schema: resolver(toStandardSchemaV1(SsoSchema)),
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
        toStandardSchemaV1(
          Type.Object({
            results: Type.Array(
              Type.Object({
                detail: Type.String(),
                saml_assertion_xml: Type.String(),
                timestamp: Type.Number(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            acs_url: Type.String({
              examples: ['https://api.mist.com/api/v1/saml/llDfa13f/login'],
              readOnly: true,
            }),
            entity_id: Type.String({
              examples: ['https://api.mist.com/api/v1/saml/llDfa13f/login'],
              readOnly: true,
            }),
            logout_url: Type.String({
              examples: ['https://api.mist.com/api/v1/saml/llDfa13f/logout'],
              readOnly: true,
            }),
            metadata_xml: Type.String({
              examples: [
                '<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/llDfa13f/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol"><md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat><md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/llDfa13f/login" index="0" isDefault="true"/></md:SPSSODescriptor></md:EntityDescriptor>',
              ],
              readOnly: true,
            }),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(SsoroleSchema)),
    },
  },
  description: 'OK',
}
export const SsorolesArrayResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SsoroleSchema))) },
  },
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
      schema: resolver(toStandardSchemaV1(Type.Array(SsoSchema))),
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
      schema: resolver(toStandardSchemaV1(SsrUpgradeResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(SsrUpgradeResponseSchema))),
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
      schema: resolver(toStandardSchemaV1(TemplateSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(TemplateSchema))),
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
      schema: resolver(toStandardSchemaV1(TicketSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(TicketSchema))),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Integer(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(Type.Union([StatsMxtunnelSchema, StatsWantunnelSchema])),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            status: Type.Union([
              Type.Literal('starting'),
              Type.Literal('inprogress'),
              Type.Literal('success'),
              Type.Literal('error'),
              Type.Literal('scheduled'),
            ]),
            status_id: Type.Integer({ description: 'the internal status id' }),
            timestamp: Type.Number({ description: 'timestamp' }),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(VbeaconSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(VbeaconSchema))),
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
      schema: resolver(
        toStandardSchemaV1(Type.Object({ id: Type.Optional(DeviceSwitchVcSchema) })),
      ),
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
      schema: resolver(toStandardSchemaV1(VpnSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(VpnSchema))),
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
      schema: resolver(toStandardSchemaV1(WebhookSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(WebhookSchema))),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Number(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(WiredClientResponseSchema, { minItems: 1, uniqueItems: true }),
            start: Type.Number(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            end: Type.Number(),
            limit: Type.Integer(),
            next: Type.Optional(Type.String()),
            results: Type.Array(
              Type.Object({
                ap: Type.String({ readOnly: true }),
                band: Type.String({ readOnly: true }),
                client_manufacture: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
                connect: Type.Integer({ readOnly: true }),
                disconnect: Type.Integer({ readOnly: true }),
                duration: Type.Number({ readOnly: true }),
                for_site: Type.Optional(Type.Boolean({ readOnly: true })),
                mac: Type.String({ readOnly: true }),
                org_id: Type.String({ format: 'uuid', readOnly: true }),
                site_id: Type.String({ format: 'uuid', readOnly: true }),
                ssid: Type.String({ readOnly: true }),
                tags: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
                timestamp: Type.Number({ readOnly: true }),
                wlan_id: Type.String({ format: 'uuid', readOnly: true }),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Number(),
            total: Type.Integer(),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(WlanSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(WlanSchema))),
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
      schema: resolver(toStandardSchemaV1(WxlanRuleSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(WxlanRuleSchema))),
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
      schema: resolver(toStandardSchemaV1(WxlanTagSchema)),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({ group: Type.String(), key: Type.String(), name: Type.String() }),
            { minItems: 1, uniqueItems: true },
          ),
        ),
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
      schema: resolver(toStandardSchemaV1(Type.Array(WxlanTagSchema))),
    },
  },
  description: 'OK',
}
export const WxtagClientsResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: [{ mac: '5684dae9ac8b', since: 1428939600 }] } },
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(Type.Object({ mac: Type.String(), since: Type.Number() }), {
            minItems: 1,
            uniqueItems: true,
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(WxlanTunnelSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(WxlanTunnelSchema, { minItems: 0 }))),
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
      schema: resolver(toStandardSchemaV1(ZoneSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Array(ZoneSchema))),
    },
  },
  description: 'OK',
}
export const AssignSuccessResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { success: ['5c5b350e0001'] } } },
      schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Array(Type.String()) }))),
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
        toStandardSchemaV1(
          Type.Object({
            inventory_added: Type.Array(
              Type.Object({
                mac: Type.String(),
                magic: Type.String(),
                model: Type.String(),
                serial: Type.String(),
                type: Type.String(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            inventory_duplicated: Type.Array(
              Type.Object({
                mac: Type.String(),
                magic: Type.String(),
                model: Type.String(),
                serial: Type.String(),
                type: Type.String(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            license_added: Type.Array(
              Type.Object({
                end: Type.Integer(),
                quantity: Type.Integer(),
                start: Type.Integer(),
                type: Type.String(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            license_duplicated: Type.Array(
              Type.Object({
                end: Type.Integer(),
                quantity: Type.Integer(),
                start: Type.Integer(),
                type: Type.String(),
              }),
              { minItems: 1, uniqueItems: true },
            ),
            license_error: Type.Array(
              Type.Object({ order: Type.String(), reason: Type.String() }),
              { minItems: 1, uniqueItems: true },
            ),
          }),
        ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { id: Type.String({ format: 'uuid' }), magic: Type.String() },
            { description: '' },
          ),
        ),
      ),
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
        toStandardSchemaV1(
          Type.Object({
            distinct: Type.String(),
            end: Type.Integer(),
            limit: Type.Integer(),
            results: Type.Array(
              Type.Object({ count: Type.Integer() }, { additionalProperties: Type.String() }),
              { minItems: 1, uniqueItems: true },
            ),
            start: Type.Integer(),
            total: Type.Integer(),
          }),
        ),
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
        toStandardSchemaV1(
          Type.Object({
            org_entitled: Type.Record(Type.String(), Type.Integer(), {
              description: 'license entitlement for the entire org',
            }),
            svna_enabled: Type.Boolean({
              description: 'license entitlement for the Switch device whether SVNA enabled',
            }),
            trial_enabled: Type.Boolean(),
            usages: Type.Record(Type.String(), Type.Integer(), {
              description: 'subscriptions and their quantities',
            }),
            vna_enabled: Type.Boolean({
              description: 'license entitlement for the AP device whether VNA enabled',
            }),
            wvna_enabled: Type.Boolean({
              description: 'license entitlement for the Gateway device whether WVNA enabled',
            }),
          }),
        ),
      ),
    },
  },
  description: 'OK',
}
