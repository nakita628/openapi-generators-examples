import { t } from 'elysia'

export const AssetOfInterestSchema = t.Object(
  {
    _checkpoint_prep: t.Optional(t.Number()),
    _checkpoint_preparer: t.Optional(t.Number()),
    _checkpoint_scan: t.Optional(t.Number()),
    _id: t.Optional(t.String({ minLength: 1 })),
    _timestamp: t.Optional(t.Number()),
    _ttl: t.Optional(t.Number()),
    ap_mac: t.Optional(t.String({ minLength: 1 })),
    beam: t.Optional(t.Number()),
    by: t.Optional(t.String({ minLength: 1 })),
    curr_site: t.Optional(t.String({ minLength: 1 })),
    device_name: t.Optional(t.String()),
    id: t.Optional(t.String({ minLength: 1 })),
    last_seen: t.Optional(t.Number()),
    mac: t.Optional(t.String({ minLength: 1 })),
    manufacture: t.Optional(t.String({ minLength: 1 })),
    map_id: t.Optional(t.String({ minLength: 1 })),
    name: t.Optional(t.String({ minLength: 1 })),
    rssi: t.Optional(t.Number()),
  },
  { description: '' },
)

export const InstallerDevicesSchema = t.Object(
  {
    deviceprofile_name: t.Optional(t.String()),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    height: t.Optional(t.Number()),
    map_id: t.Optional(t.String({ format: 'uuid' })),
    name: t.String(),
    orientation: t.Optional(t.Number()),
    replacing_mac: t.Optional(
      t.String({ description: 'Onlif this is to replace an existing device' }),
    ),
    role: t.Optional(t.String({ description: 'optional role for switch / gateway' })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    site_name: t.Optional(t.String()),
    x: t.Optional(t.Number()),
    y: t.Optional(t.Number()),
  },
  { title: 'Installer_devices' },
)

export const ModelArrayStringSchema = t.Array(t.String(), {
  title: 'Model_array_string',
  description: 'Claim Code',
})

export const ModelMlSchema = t.Record(
  t.String(),
  t.Object({
    int: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ple: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  { title: 'Model_ml' },
)

export const ModelObjectDeviceIdSchema = t.Object(
  { device_id: t.String({ format: 'uuid' }) },
  { title: 'Model_object_device_id' },
)

export const ModelObjectEmailSchema = t.Object(
  { email: t.String({ format: 'email' }) },
  { title: 'Model_object_email' },
)

export const ModelObjectMacsArrayStringSchema = t.Object(
  { macs: t.Array(t.String()) },
  { title: 'Model_object_macs_array_string' },
)

export const MspSchema = t.Object({
  allow_mist: t.Optional(t.Boolean()),
  created_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  id: t.Optional(t.String({ format: 'uuid' })),
  logo_url: t.Optional(t.String({ description: 'For advanced tier (uMSPs) only' })),
  name: t.Optional(t.String()),
  tier: t.Optional(t.UnionEnum(['base', 'advanced'], { default: 'base' })),
  url: t.Optional(t.String({ description: 'For advanced tier (uMSPs) only' })),
})

export const OrgSiteSleWanResponseSchema = t.Object(
  {
    end: t.Number(),
    interval: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    page: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({
        'application-health': t.Optional(t.Number()),
        'gateway-health': t.Optional(t.Number()),
        num_clients: t.Optional(t.Number()),
        num_gateways: t.Optional(t.Number()),
        site_id: t.String({ format: 'uuid', minLength: 1 }),
        'wan-link-health': t.Optional(t.Number()),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: '' },
)

export const OrgSiteSleWifiResponseSchema = t.Object(
  {
    end: t.Number(),
    interval: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    page: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({
        'ap-availability': t.Optional(t.Number()),
        'ap-health': t.Optional(t.Number()),
        capacity: t.Optional(t.Number()),
        coverage: t.Optional(t.Number()),
        num_aps: t.Optional(t.Number()),
        num_clients: t.Optional(t.Number()),
        roaming: t.Optional(t.Number()),
        site_id: t.String({ format: 'uuid', minLength: 1 }),
        'successful-connect': t.Optional(t.Number()),
        throughput: t.Optional(t.Number()),
        'time-to-connect': t.Optional(t.Number()),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: '' },
)

export const OrgSiteSleWiredResponseSchema = t.Object(
  {
    end: t.Number(),
    interval: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    page: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({
        num_clients: t.Optional(t.Number()),
        num_switches: t.Optional(t.Number()),
        site_id: t.String({ format: 'uuid', minLength: 1 }),
        'switch-health': t.Optional(t.Number()),
        'switch-stc': t.Optional(t.Number()),
        'switch-throughput': t.Optional(t.Number()),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: '' },
)

export const AcctServerSchema = t.Object(
  {
    host: t.String({ description: 'ip / hostname of RADIUS server' }),
    keywrap_enabled: t.Optional(t.Boolean()),
    keywrap_format: t.Optional(t.String()),
    keywrap_kek: t.Optional(t.String()),
    keywrap_mack: t.Optional(t.String()),
    port: t.Integer({
      maximum: 9007199254740991,
      description: 'Acct port of RADIUS server',
      default: 1813,
    }),
    secret: t.String({ description: 'secret of RADIUS server' }),
  },
  { description: '' },
)

export const PrivilegesSchema = t.Object(
  {
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    msp_id: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'id of the MSP (if the org belongs to an MSP)' }),
        t.Null(),
      ]),
    ),
    msp_logo_url: t.Optional(
      t.String({ description: 'logo of the MSP (if the MSP belongs to an Advanced tier)' }),
    ),
    msp_name: t.Optional(
      t.Union([
        t.String({ description: 'name of the MSP (if the org belongs to an MSP)' }),
        t.Null(),
      ]),
    ),
    msp_url: t.Optional(
      t.String({ description: 'custom url of the MSP (if the MSP belongs to an Advanced tier)' }),
    ),
    name: t.Optional(
      t.String({ description: 'name of the org/site/MSP depending on object scope' }),
    ),
    org_id: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'id of the org' }), t.Null()]),
    ),
    org_name: t.Optional(
      t.String({ description: 'name of the org (for a site belonging to org)' }),
    ),
    orggroup_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'list of orggroup ids (if the org belongs to an MSP)',
      }),
    ),
    role: t.UnionEnum(['admin', 'write', 'read', 'helpdesk', 'installer'], {
      description: 'access permissions',
      default: undefined,
    }),
    scope: t.UnionEnum(['org', 'site', 'msp', 'orggroup'], {
      description: 'list of privileges the admin has on the MSP / OrgGroups / Orgs / Sites',
      default: undefined,
    }),
    site_id: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'id of the site' }), t.Null()]),
    ),
    sitegroup_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { description: 'list of sitegroup ids' }),
    ),
    views: t.Optional(
      t.Array(t.String(), {
        description:
          'Custom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify view along with role when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\nCustom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify `view` along with `role` when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\n\n| UI View | Description |\n| --- | --- |\n| `reporting` | full access to all analytics tools |\n| `marketing` | can view analytics and location maps |\n| `location` | can view and manage location maps |\n| `security` | can view and manage WLAN, rogues and authentication |\n| `switch_admin` | can view and manage Switch ports |\n| `mxedge_admin` | can view and manage Mist edges and Mist tunnels |\n| `lobby_admin` | full access to Org and Site Pre-shared keys |',
      }),
    ),
  },
  { title: '', description: 'Privilieges settings' },
)

export const AdminSchema = t.Object(
  {
    admin_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    email: t.String({ format: 'email' }),
    enable_two_factor: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    first_name: t.String({ description: 'for an invite, this is the original first name used' }),
    hours: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 168,
        description: 'how long the invite should be valid',
        default: 24,
      }),
    ),
    last_name: t.String({ description: 'for an invite, this is the original last name used' }),
    oauth_google: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    phone: t.Optional(
      t.String({ description: 'phone number (numbers only, including country code)' }),
    ),
    phone2: t.Optional(
      t.String({ description: 'secondary phone number (numbers only, including country code)' }),
    ),
    privileges: t.ReadonlyOptional(
      t.Array(PrivilegesSchema, {
        minItems: 1,
        uniqueItems: true,
        description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
        readOnly: true,
      }),
    ),
    session_expiry: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    tags: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
    two_factor_verified: t.ReadonlyOptional(
      t.Boolean({ description: 'two factor status', readOnly: true }),
    ),
    via_sso: t.ReadonlyOptional(
      t.String({
        description:
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        readOnly: true,
      }),
    ),
  },
  { description: 'Admin' },
)

export const AlarmSchema = t.Object(
  {
    ack_admin_id: t.Optional(
      t.String({ format: 'uuid', description: 'UUID of the admin who acked the alarm' }),
    ),
    ack_admin_name: t.Optional(
      t.String({ description: 'Name & Email ID of the admin who acked the alarm' }),
    ),
    acked: t.Optional(t.Boolean({ description: 'Whether the alarm is acked or not' })),
    acked_time: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Epoch (seconds) when the alarm was acked',
        readOnly: true,
      }),
    ),
    aps: t.Optional(
      t.Array(t.String(), {
        description:
          'additional information: List of MACs of the APs e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      }),
    ),
    bssids: t.Optional(t.Array(t.String(), { description: 'List of BSSIDs' })),
    count: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of incident within an alarm window',
        readOnly: true,
      }),
    ),
    gateways: t.Optional(
      t.Array(t.String(), {
        description:
          'additional information: List of MACs of the gateways e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      }),
    ),
    group: t.String({ description: 'Group of the alarm' }),
    hostnames: t.Optional(
      t.Array(t.String(), {
        description: 'additional information: List of Hostnames of the devices (AP/Switch/Gateway)',
      }),
    ),
    id: t.Readonly(t.String({ format: 'uuid', description: 'UUID of the alarm', readOnly: true })),
    last_seen: t.Integer({
      maximum: 9007199254740991,
      description: 'Epoch (seconds) of the last incident/alarm within an alarm window',
    }),
    note: t.Optional(t.String({ description: 'Text describing the alarm' })),
    org_id: t.Optional(t.String({ format: 'uuid', description: 'UUID of the org' })),
    severity: t.String({ description: 'Severity of the alarm' }),
    site_id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'UUID of the site', readOnly: true }),
    ),
    ssids: t.Optional(t.Array(t.String(), { description: 'List of SSIDs' })),
    switches: t.Optional(
      t.Array(t.String(), {
        description:
          'additional information: List of MACs of the switches e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      }),
    ),
    timestamp: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Epoch (seconds) of the first incident/alarm',
        readOnly: true,
      }),
    ),
    type: t.Readonly(t.String({ description: 'Key-name of the alarm type', readOnly: true })),
  },
  { description: 'additional information per alarm type    ' },
)

export const DeliverySchema = t.Object(
  {
    additional_emails: t.Optional(
      t.Array(t.String(), {
        description: 'List of additional email string to deliver the alarms via emails',
      }),
    ),
    enabled: t.Boolean({ description: 'Whether to enable the alarm delivery via emails or not' }),
    to_org_admins: t.Optional(
      t.Boolean({ description: 'Whether to deliver the alarms via emails to Org admins or not' }),
    ),
    to_site_admins: t.Optional(
      t.Boolean({ description: 'Whether to deliver the alarms via emails to Site admins or not' }),
    ),
  },
  { description: 'Delivery object to configure the alarm delivery' },
)

export const AlarmtemplateSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    delivery: DeliverySchema,
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String({ description: 'Some string to name the alarm template' })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    rules: t.Record(
      t.String(),
      t.Object({ delivery: t.Optional(DeliverySchema), enabled: t.Optional(t.Boolean()) }),
      {
        description:
          'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
      },
    ),
  },
  { description: 'Alarm Template' },
)

export const AnomalySchema = t.Object(
  {
    events: t.Readonly(t.Array(t.Object({}, { readOnly: true }), { readOnly: true })),
    since: t.ReadonlyOptional(t.Number({ readOnly: true })),
    sle_baseline: t.Readonly(t.Number({ readOnly: true })),
    sle_deviation: t.Readonly(t.Number({ readOnly: true })),
    timestamp: t.Readonly(t.Number({ readOnly: true })),
  },
  { description: 'Anomaly' },
)

export const ApAeroscoutSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'whether to enable aeroscout config', default: false }),
    ),
    host: t.Optional(
      t.Union([t.String({ description: 'required if enabled, aeroscout server host' }), t.Null()]),
    ),
    locate_connected: t.Optional(
      t.Boolean({
        description:
          'whether to enable the feature to allow wireless clients data received and sent to AES server for location calculation',
      }),
    ),
  },
  { description: 'Aeroscout AP settings' },
)

export const ApBleSchema = t.Object(
  {
    beacon_enabled: t.Optional(
      t.Boolean({ description: 'whether Mist beacons is enabled', default: true }),
    ),
    beacon_rate: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'required if `beacon_rate_mode`==`custom`, 1-10, in number-beacons-per-second',
      }),
    ),
    beacon_rate_mode: t.Optional(t.UnionEnum(['default', 'custom'], { default: 'default' })),
    beam_disabled: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'list of AP BLE location beam numbers (1-8) which should be disabled at the AP and not transmit location information (where beam 1 is oriented at the top the AP, growing counter-clock-wise, with 9 being the omni BLE beam)',
      }),
    ),
    eddystone_uid_adv_power: t.Optional(
      t.Integer({
        minimum: -100,
        maximum: 20,
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      }),
    ),
    eddystone_uid_beams: t.Optional(t.String()),
    eddystone_uid_enabled: t.Optional(
      t.Boolean({
        description: 'only if `beacon_enabled`==`false`, Whether Eddystone-UID beacon is enabled',
      }),
    ),
    eddystone_uid_freq_msec: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Frequency (msec) of data emmit by Eddystone-UID beacon',
      }),
    ),
    eddystone_uid_instance: t.Optional(
      t.String({ description: 'Eddystone-UID instance for the device' }),
    ),
    eddystone_uid_namespace: t.Optional(t.String({ description: 'Eddystone-UID namespace' })),
    eddystone_url_adv_power: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      }),
    ),
    eddystone_url_beams: t.Optional(t.String()),
    eddystone_url_enabled: t.Optional(
      t.Boolean({
        description: 'only if `beacon_enabled`==`false`, Whether Eddystone-URL beacon is enabled',
      }),
    ),
    eddystone_url_freq_msec: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Frequency (msec) of data emmit by Eddystone-UID beacon',
      }),
    ),
    eddystone_url_url: t.Optional(t.String({ description: 'URL pointed by Eddystone-URL beacon' })),
    ibeacon_adv_power: t.Optional(
      t.Integer({
        minimum: -100,
        maximum: 20,
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      }),
    ),
    ibeacon_beams: t.Optional(t.String()),
    ibeacon_enabled: t.Optional(
      t.Boolean({
        description: 'can be enabled if `beacon_enabled`==`true`, whether to send iBeacon',
        default: false,
      }),
    ),
    ibeacon_freq_msec: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Frequency (msec) of data emmit for iBeacon',
      }),
    ),
    ibeacon_major: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Major number for iBeacon' }),
    ),
    ibeacon_minor: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Minor number for iBeacon' }),
    ),
    ibeacon_uuid: t.Optional(
      t.String({
        format: 'uuid',
        description: 'optional, if not specified, the same UUID as the beacon will be used',
      }),
    ),
    power: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        description: 'required if `power_mode`==`custom`',
        default: 9,
      }),
    ),
    power_mode: t.Optional(t.String({ description: 'default / custom' })),
  },
  { description: 'BLE AP settings' },
)

export const ApClientBridgeSchema = t.Object(
  {
    auth: t.Optional(
      t.Object({
        psk: t.Optional(t.String({ minLength: 1 })),
        type: t.Optional(
          t.UnionEnum(['open', 'psk'], {
            description: 'wpa2-AES/CCMPp is assumed when `type`==`psk`',
            default: 'psk',
          }),
        ),
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'when acted as client bridge:\n* only 5G radio can be used\n* will not serve as AP on any radios',
      }),
    ),
    ssid: t.Optional(t.String({ minLength: 1 })),
  },
  { description: '' },
)

export const ApIotOutputSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'whether to enable a pin', default: false })),
    name: t.Optional(t.String({ description: 'optional; descriptive pin name' })),
    output: t.Optional(
      t.Boolean({
        description:
          'whether the pin is configured as an output. DO and A1-A4 can be repurposed by changing',
      }),
    ),
    pullup: t.Optional(
      t.UnionEnum(['internal', 'external', 'none'], {
        description: 'the type of pull-up the pin uses (internal, external, none), default none',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'output pin signal level, default 0' }),
    ),
  },
  { description: 'IoT output AP settings' },
)

export const ApIotInputSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'whether to enable a pin', default: false })),
    name: t.Optional(t.String({ description: 'optional; descriptive pin name' })),
    pullup: t.Optional(
      t.UnionEnum(['internal', 'external', 'none'], {
        description: 'the type of pull-up the pin uses (internal, external, none), default none',
        default: undefined,
      }),
    ),
  },
  { description: 'IoT Input AP settings' },
)

export const ApIotSchema = t.Object(
  {
    A1: t.Optional(ApIotOutputSchema),
    A2: t.Optional(ApIotOutputSchema),
    A3: t.Optional(ApIotOutputSchema),
    A4: t.Optional(ApIotOutputSchema),
    DI1: t.Optional(ApIotInputSchema),
    DI2: t.Optional(ApIotInputSchema),
    DO: t.Optional(ApIotOutputSchema),
  },
  { description: 'IoT AP settings' },
)

export const ApIpSchema = t.Object(
  {
    dns: t.Optional(t.Array(t.String(), { description: 'if `type`==`static`' })),
    dns_suffix: t.Optional(t.Array(t.String(), { description: 'required if `type`==`static`' })),
    gateway: t.Optional(t.String({ format: 'ipv4', description: 'required if `type`==`static`' })),
    gateway6: t.Optional(t.String({ format: 'ipv6' })),
    ip: t.Optional(t.String({ format: 'ipv4', description: 'required if `type`==`static`' })),
    ip6: t.Optional(t.String({ format: 'ipv6' })),
    mtu: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netmask: t.Optional(t.String({ format: 'ipv4', description: 'required if `type`==`static`' })),
    netmask6: t.Optional(t.String({ format: 'ipv6' })),
    type: t.Optional(
      t.UnionEnum(['static', 'dhcp'], {
        description: 'static / dhcp (default)',
        default: undefined,
      }),
    ),
    type6: t.Optional(t.UnionEnum(['static', 'dhcp'], { default: undefined })),
    vlan_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'management vlan id, default is 1 (untagged)',
        default: 1,
      }),
    ),
  },
  { description: 'IP AP settings' },
)

export const ApLedSchema = t.Object(
  {
    brightness: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'LED AP settings' },
)

export const ApMeshSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'whether mesh is enabled on this AP', default: false }),
    ),
    group: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'mesh group, base AP(s) will only allow remote AP(s) in the same mesh group to join, 1-9, optional',
        }),
        t.Null(),
      ]),
    ),
    role: t.Optional(
      t.UnionEnum(['base', 'remote'], { description: 'base / remote', default: undefined }),
    ),
  },
  { description: 'Mesh AP settings' },
)

export const AuthServerSchema = t.Object(
  {
    host: t.String({ description: 'ip / hostname of RADIUS server' }),
    keywrap_enabled: t.Optional(t.Boolean()),
    keywrap_format: t.Optional(t.String()),
    keywrap_kek: t.Optional(t.String()),
    keywrap_mack: t.Optional(t.String()),
    port: t.Integer({
      maximum: 9007199254740991,
      description: 'Auth port of RADIUS server',
      default: 1812,
    }),
    secret: t.String({ description: 'secret of RADIUS server' }),
  },
  { description: 'Authentication Server' },
)

export const JunosRadiusConfigSchema = t.Object(
  {
    acct_interim_interval: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 65535,
        description:
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
        default: 0,
      }),
    ),
    acct_servers: t.Optional(t.Array(AcctServerSchema, { minItems: 1, uniqueItems: true })),
    auth_servers: t.Optional(t.Array(AuthServerSchema, { minItems: 1, uniqueItems: true })),
    auth_servers_retries: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'radius auth session retries',
        default: 3,
      }),
    ),
    auth_servers_timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'radius auth session timeout',
        default: 5,
      }),
    ),
    coa_enabled: t.Optional(t.Boolean({ default: false })),
    coa_port: t.Optional(t.Integer({ maximum: 9007199254740991, default: 3799 })),
    network: t.Optional(
      t.String({
        description:
          "use `network`or `source_ip`\nwhich network the RADIUS server resides, if there's static IP for this network, we'd use it as source-ip",
      }),
    ),
    source_ip: t.Optional(t.String({ description: 'use `network`or `source_ip`' })),
  },
  { description: 'Junos Radius config' },
)

export const RadsecSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean()),
    idle_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mxcluster_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'To use Org mxedges when this WLAN does not use mxtunnel, specify their mxcluster_ids.\nOrg mxedge(s) identified by mxcluster_ids',
      }),
    ),
    server_name: t.Optional(
      t.String({
        description:
          'name of the server to verify (against the cacerts in Org Setting). Only if not Mist Edge.',
      }),
    ),
    servers: t.Optional(
      t.Array(
        t.Object({
          host: t.Optional(t.String()),
          port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        { uniqueItems: true, description: 'List of Radsec Servers. Only if not Mist Edge.' },
      ),
    ),
    use_mxedge: t.Optional(t.Boolean({ description: 'use mxedge(s) as radsecproxy' })),
    use_site_mxedge: t.Optional(
      t.Boolean({
        description: 'To use Site mxedges when this WLAN does not use mxtunnel',
        default: false,
      }),
    ),
  },
  { description: 'Radsec settings' },
)

export const ApPortConfigSchema = t.Object(
  {
    additional_vlan_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'additional VLAN IDs, only valid in mesh base mode',
      }),
    ),
    disabled: t.Optional(t.Boolean()),
    dynamic_vlan: t.Optional(
      t.Object(
        {
          default_vlan_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          enabled: t.Optional(t.Boolean()),
          type: t.Optional(t.String()),
          vlans: t.Optional(t.Record(t.String(), t.String())),
        },
        { description: 'optional dynamic vlan' },
      ),
    ),
    enable_mac_auth: t.Optional(t.Boolean({ description: '' })),
    forwarding: t.Optional(
      t.UnionEnum(['all', 'limited', 'wxtunnel', 'mxtunnel', 'site_mxedge'], { default: 'all' }),
    ),
    mx_tunnel_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'if `forwarding`==`mxtunnel`, vlan_ids comes from mxtunnel',
      }),
    ),
    mxtunnel_name: t.Optional(
      t.String({
        description:
          'if `forwarding`==`site_mxedge`, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
      }),
    ),
    port_auth: t.Optional(
      t.UnionEnum(['none', 'dot1x'], { description: 'When doing port auth', default: 'none' }),
    ),
    port_vlan_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'if `forwrding`==`limited`' }),
    ),
    radius_config: t.Optional(JunosRadiusConfigSchema),
    radsec: t.Optional(RadsecSchema),
    vlan_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'optional to specify the vlan id for a tunnel if forwarding is for `wxtunnel`, `mxtunnel` or `site_mxedge`.\n* if vlan_id is not specified then it will use first one in vlan_ids[] of the mxtunnel.\n* if forwarding == site_mxedge, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
      }),
    ),
    vland_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'if `forwrding`==`limited`',
      }),
    ),
    wxtunnel_id: t.Optional(
      t.String({
        description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
      }),
    ),
    wxtunnel_remote_id: t.Optional(
      t.String({
        description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
      }),
    ),
  },
  { title: 'ap_port_config', description: '' },
)

export const ApRadioBandSchema = t.Object(
  {
    allow_rrm_disable: t.Optional(t.Boolean()),
    ant_gain: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    antenna_mode: t.Optional(
      t.UnionEnum(['default', '1x1', '2x2', '3x3', '4x4'], { default: 'default' }),
    ),
    bandwidth: t.Optional(
      t.UnionEnum([20, 40, 80], {
        description:
          'channel width for the band, 20 / 40 / 80 / 160, 80 is only applicable for band_5 and 160 is only for band_6, ignored if channel is 0',
        default: undefined,
      }),
    ),
    channel: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'For Device. (primary) channel for the band, 0 means using the Site Setting',
        }),
        t.Null(),
      ]),
    ),
    channels: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description: 'For RFTemplates. List of channels, null or empty array means auto',
        }),
        t.Null(),
      ]),
    ),
    disabled: t.Optional(t.Boolean({ description: 'whether to disable the radio' })),
    power: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'TX power of the radio. For Devices, 0 mean using the Site Setting',
        }),
        t.Null(),
      ]),
    ),
    power_max: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'when power=0, max tx power to use, HW-specific values will be used if not set',
        }),
        t.Null(),
      ]),
    ),
    power_min: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'when power=0, min tx power to use, HW-specific values will be used if not set',
        }),
        t.Null(),
      ]),
    ),
    preamble: t.Optional(t.UnionEnum(['short', 'long', 'auto'], { default: 'short' })),
    usage: t.Optional(
      t.UnionEnum(['24', '5', 'rrm'], { description: 'for band_24 radio', default: '24' }),
    ),
  },
  { description: 'Radio Band AP settings' },
)

export const ApRadioSchema = t.Object(
  {
    allow_rrm_disable: t.Optional(t.Boolean({ default: false })),
    ant_gain_24: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'antenna gain for 2.4G - for models with external antenna only',
      }),
    ),
    ant_gain_5: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'antenna gain for 5G - for models with external antenna only',
      }),
    ),
    ant_gain_6: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'antenna gain for 6G - for models with external antenna only',
      }),
    ),
    antenna_mode: t.Optional(
      t.UnionEnum(['default', '1x1', '2x2', '3x3', '4x4'], { default: 'default' }),
    ),
    band_24: t.Optional(ApRadioBandSchema),
    band_24_usage: t.Optional(
      t.UnionEnum(['24', '5', 'auto'], {
        description:
          'if `band_24_usage`==`5`, by default, band_5 properties is used, if specific channel/bandwidth/power/... is desired, use the "band_5_on_24_radio"',
        default: '24',
      }),
    ),
    band_5: t.Optional(ApRadioBandSchema),
    band_5_on_24_radio: t.Optional(ApRadioBandSchema),
    band_6: t.Optional(ApRadioBandSchema),
    scanning_enabled: t.Optional(t.Boolean({ description: 'whether scanning radio is enabled' })),
  },
  { description: 'Radio AP settings' },
)

export const ApSwitchSettingSchema = t.Object(
  {
    additional_vlan_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'additional VLAN IDs, only valid in mesh base mode',
      }),
    ),
    enable_vlan: t.Optional(t.Boolean()),
    port_vlan_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
        description: 'native VLAN id, optional',
      }),
    ),
    vlan_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'list of VLAN ids this' }),
    ),
  },
  { title: 'ap_switch_setting' },
)

export const ApSwitchSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ default: false })),
    eth0: t.Optional(ApSwitchSettingSchema),
    eth1: t.Optional(ApSwitchSettingSchema),
    eth2: t.Optional(ApSwitchSettingSchema),
    eth3: t.Optional(ApSwitchSettingSchema),
    module: t.Optional(ApSwitchSettingSchema),
    wds: t.Optional(ApSwitchSettingSchema),
  },
  { description: 'for people who want to fully control the vlans (advanced)', deprecated: true },
)

export const ApUsbSchema = t.Object(
  {
    cacert: t.Optional(
      t.Union([t.String({ description: 'only if `type`==`imagotag`' }), t.Null()]),
    ),
    channel: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'only if `type`==`imagotag`\nchannel selection, not needed by default, required for manual channel override only',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'whether to enable any usb config' })),
    host: t.Optional(t.String({ description: 'only if `type`==`imagotag`' })),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'only if `type`==`imagotag`',
        default: 0,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['imagotag', 'solum', 'hanshow'], {
        description: 'usb config type',
        default: undefined,
      }),
    ),
    verify_cert: t.Optional(
      t.Boolean({ description: 'only if `type`==`imagotag`, whether to turn on SSL verification' }),
    ),
    vlan_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'only if `type`==`solum` or `type`==`hanshow`',
        default: 1,
      }),
    ),
  },
  { description: 'USB AP settings' },
)

export const ApitokenSchema = t.Object(
  {
    created_by: t.Optional(
      t.Union([
        t.String({
          description:
            'for Org token only. email of the token creator / null if creator is deleted',
        }),
        t.Null(),
      ]),
    ),
    created_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    key: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_used: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    name: t.Optional(t.String({ description: 'name of the token' })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    privileges: t.Optional(
      t.Array(PrivilegesSchema, {
        minItems: 1,
        uniqueItems: true,
        description: 'list of privileges the token has on the orgs/sites',
      }),
    ),
  },
  { description: 'API Token' },
)

export const AptemplateSchema = t.Object(
  {
    ap_matching: t.Object({
      enabled: t.Optional(t.Boolean()),
      rules: t.Optional(
        t.Array(
          t.Object({
            match_model: t.Optional(t.String({ minLength: 1 })),
            name: t.Optional(t.String({ minLength: 1 })),
            port_config: t.Optional(
              t.Record(t.String(), ApPortConfigSchema, {
                description: 'The property key is the interface(s) name (e.g. "eth1,eth2")',
              }),
            ),
          }),
          { minItems: 1, uniqueItems: true },
        ),
      ),
    }),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    wifi: t.Optional(
      t.Object({
        cisco_enabled: t.Optional(t.Boolean()),
        disable_11k: t.Optional(t.Boolean({ default: false })),
        disable_radios_when_power_constrained: t.Optional(t.Boolean()),
        enable_arp_spoof: t.Optional(t.Boolean()),
        enable_shared_radio_scanning: t.Optional(t.Boolean({ default: false })),
        enabled: t.Optional(t.Boolean({ default: true })),
        locate_connected: t.Optional(t.Boolean({ default: false })),
        locate_unconnected: t.Optional(t.Boolean({ default: false })),
        mesh_allow_dfs: t.Optional(t.Boolean({ default: false })),
        mesh_enable_crm: t.Optional(t.Boolean()),
        mesh_enabled: t.Optional(t.Boolean()),
        proxy_arp: t.Optional(t.Boolean({ default: false })),
      }),
    ),
  },
  { description: '' },
)

export const AssetSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mac: t.String({ description: 'bluetooth MAC' }),
    map_id: t.Optional(t.String({ format: 'uuid' })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String({ description: 'name / label of the device' }),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    tag_id: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'Asset' },
)

export const AssetFilterSchema = t.Object(
  {
    ap_mac: t.Optional(t.String()),
    beam: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    disasbled: t.Optional(t.Boolean({ description: 'whether the asset filter is disabled' })),
    eddystone_uid_namespace: t.Optional(
      t.String({
        example: '2818e3868dec25629ede',
        description: 'eddystone uid namespace used to filter assets',
      }),
    ),
    eddystone_url: t.Optional(
      t.String({
        example: 'https://www.abc.com',
        description: 'eddystone url used to filter assets',
      }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    ibeacon_major: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 13,
        description: 'ibeacon major value used to filter assets',
      }),
    ),
    ibeacon_uuid: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f3f17139-704a-f03a-2786-0400279e37c3',
        description: 'ibeacon uuid used to filter assets',
      }),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mfg_company_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 935,
        description: 'ble manufacturing-specific company-id used to filter assets',
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String({ example: 'Visitor Tags' }),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    rssi: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    service_uuid: t.Optional(
      t.String({
        format: 'uuid',
        example: '0000fe6a-0000-1000-8000-0030459b3cfb',
        description: 'ble service data uuid used to filter assets',
      }),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  },
  { description: 'Asset Filter' },
)

export const AutoPreemptionSchema = t.Object(
  {
    day_of_week: t.Optional(
      t.UnionEnum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], { default: undefined }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'whether auto preemption should happen', default: false }),
    ),
    time_of_day: t.Optional(
      t.String({ description: 'any / HH:MM (24-hour format)', default: 'any' }),
    ),
  },
  { description: 'schedule to preempt ap’s which are not connected to preferred peer' },
)

export const BeaconSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    eddystone_instance: t.Optional(
      t.String({ description: 'Eddystone-UID instance (6 bytes) in hexstring format' }),
    ),
    eddystone_namespace: t.Optional(
      t.String({ description: 'Eddystone-UID namespace (10 bytes) in hexstring format' }),
    ),
    eddystone_url: t.Optional(t.String({ description: 'Eddystone-URL url' })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    ibeacon_major: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'bluetooth tag major' }),
    ),
    ibeacon_minor: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'bluetooth tag minor' }),
    ),
    ibeacon_uuid: t.Optional(t.String({ format: 'uuid', description: 'bluetooth tag UUID' })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mac: t.Optional(
      t.String({
        description: 'optiona, MAC of the beacon, currently used only to identify battery voltage',
      }),
    ),
    map_id: t.Optional(
      t.String({ format: 'uuid', description: 'map where the device belongs to' }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String({ description: 'name / label of the device' })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    power: t.Optional(
      t.Integer({ minimum: -12, maximum: 100, description: 'in dBm', default: -12 }),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    type: t.Optional(
      t.UnionEnum(['ibeacon', 'eddystone-uid', 'eddystone-url'], { default: 'eddystone-uid' }),
    ),
    x: t.Optional(t.Number({ description: 'x in pixel' })),
    y: t.Optional(t.Number({ description: 'y in pixel' })),
  },
  { description: 'Beacon' },
)

export const CaptureSchema = t.Union(
  [
    t.Object(
      {
        ap_mac: t.Optional(t.Union([t.String(), t.Null()])),
        client_mac: t.Optional(
          t.Union([
            t.String({
              description: 'client mac, required if `type`==`client`; optional otherwise',
            }),
            t.Null(),
          ]),
        ),
        duration: t.Optional(
          t.Integer({
            maximum: 86400,
            description: 'duration of the capture, in seconds',
            default: 600,
          }),
        ),
        includes_mcast: t.Optional(t.Boolean()),
        max_pkt_len: t.Optional(t.Integer({ maximum: 2048, default: 128 })),
        num_packets: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'number of packets to capture, 0 for unlimited, default is 1024 for client-capture',
            default: 1024,
          }),
        ),
        ssid: t.Optional(t.Union([t.String({ description: 'optional filter by ssid' }), t.Null()])),
        type: t.Literal('client', { description: 'client', default: 'client' }),
      },
      { description: 'Initiate a Client Packet Capture' },
    ),
    t.Object(
      {
        ap_mac: t.Optional(t.Union([t.String(), t.Null()])),
        client_mac: t.Optional(
          t.Union([
            t.String({
              description: 'client mac, required if `type`==`client`; optional otherwise',
            }),
            t.Null(),
          ]),
        ),
        duration: t.Optional(
          t.Integer({
            maximum: 86400,
            description: 'duration of the capture, in seconds',
            default: 600,
          }),
        ),
        includes_mcast: t.Optional(t.Boolean()),
        max_pkt_len: t.Optional(t.Integer({ maximum: 2048, default: 128 })),
        num_packets: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'number of packets to capture, 0 for unlimited',
            default: 100,
          }),
        ),
        ssid: t.Optional(t.Union([t.String({ description: 'optional filter by ssid' }), t.Null()])),
        type: t.Literal('new_assoc', { description: 'new-assoc', default: 'new_assoc' }),
      },
      { description: 'Initiate a packet Capture for New Wireless Client Associations' },
    ),
    t.Object(
      {
        ap_mac: t.Optional(t.Union([t.String(), t.Null()])),
        duration: t.Optional(
          t.Integer({
            maximum: 86400,
            description: 'duration of the capture, in seconds',
            default: 600,
          }),
        ),
        format: t.Optional(
          t.UnionEnum(['pcap', 'string'], { description: 'pcap format', default: 'pcap' }),
        ),
        max_pkt_len: t.Optional(
          t.Integer({
            maximum: 2048,
            description: 'max_len of each packet to capture',
            default: 128,
          }),
        ),
        num_packets: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'number of packets to capture, 0 for unlimited',
            default: 1024,
          }),
        ),
        tcpdump_expression: t.Optional(t.String({ description: 'tcpdump expression' })),
        type: t.Literal('wired', { description: 'wired', default: 'wired' }),
      },
      { description: 'Initiate a Wired Packet Capture' },
    ),
    t.Object(
      {
        ap_mac: t.Optional(t.Union([t.String(), t.Null()])),
        band: t.Optional(t.UnionEnum(['24', '5', '6', '24,5,6'], { default: '24' })),
        duration: t.Optional(
          t.Integer({
            maximum: 86400,
            description: 'duration of the cpture, in seconds',
            default: 600,
          }),
        ),
        format: t.Optional(
          t.UnionEnum(['pcap', 'string'], { description: 'pcap format', default: 'pcap' }),
        ),
        max_pkt_len: t.Optional(
          t.Integer({
            maximum: 2048,
            description: 'max_len of each packet to capture',
            default: 128,
          }),
        ),
        num_packets: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'number of packets to capture, 0 for unlimited',
            default: 1024,
          }),
        ),
        ssid: t.Optional(t.String()),
        type: t.Literal('wlan', { description: 'wlan', default: 'wlan' }),
        wlan_id: t.Optional(t.String({ format: 'uuid', description: 'WLAN ID' })),
      },
      { description: 'Initiate a WLAN Packet Capture' },
    ),
    t.Object(
      {
        ap_mac: t.Optional(t.Union([t.String(), t.Null()])),
        band: t.Optional(
          t.UnionEnum(['24', '5', '6', '24,5,6'], {
            description: 'only used for radiotap',
            default: '24',
          }),
        ),
        client_mac: t.Optional(t.Union([t.String(), t.Null()])),
        duration: t.Optional(
          t.Integer({
            maximum: 86400,
            description: 'duration of the cpture, in seconds',
            default: 600,
          }),
        ),
        format: t.Optional(t.UnionEnum(['pcap', 'stream'], { default: 'pcap' })),
        max_pkt_len: t.Optional(
          t.Integer({
            maximum: 2048,
            description: 'max_len of each packet to capture',
            default: 128,
          }),
        ),
        num_packets: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description: 'number of packets to capture, 0 for unlimited',
            default: 1024,
          }),
        ),
        radiotap_tcpdump_expression: t.Optional(
          t.String({
            description: 'tcpdump expression for radiotap interface (802.11 + radio headers)',
          }),
        ),
        ssid: t.Optional(t.Union([t.String(), t.Null()])),
        tcpdump_expression: t.Optional(
          t.String({ description: 'tcpdump expression common for wired,radiotap' }),
        ),
        type: t.Literal('radiotap,wired', {
          example: 'radiotap,wired',
          description: 'radiotap,wired',
          default: 'radiotap,wired',
        }),
        wired_tcpdump_expression: t.Optional(
          t.String({ description: 'tcpdump expression for wired' }),
        ),
        wireless_tcpdump_expression: t.Optional(
          t.String({ description: 'tcpdump expression for radiotap interface (802.11)' }),
        ),
        wlan_id: t.Optional(
          t.String({ description: 'wlan id associated with the respective ssid.' }),
        ),
      },
      { description: 'Initiate a Radiotap Packet Capture and Wired Packet Capture' },
    ),
    t.Object(
      {
        ap_mac: t.Optional(t.Union([t.String(), t.Null()])),
        band: t.Optional(t.UnionEnum(['24', '5', '6', '24,5,6'], { default: '24' })),
        client_mac: t.Optional(t.Union([t.String(), t.Null()])),
        duration: t.Optional(
          t.Integer({
            maximum: 86400,
            description: 'duration of the cpture, in seconds',
            default: 600,
          }),
        ),
        format: t.Optional(t.UnionEnum(['pcap', 'stream'], { default: 'pcap' })),
        max_pkt_len: t.Optional(
          t.Integer({
            maximum: 2048,
            description: 'max_len of each packet to capture',
            default: 128,
          }),
        ),
        num_packets: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description: 'number of packets to capture, 0 for unlimited',
            default: 1024,
          }),
        ),
        ssid: t.Optional(t.String()),
        tcpdump_expression: t.Optional(
          t.String({ description: 'tcpdump expression specific to radiotap' }),
        ),
        type: t.Literal('radiotap', {
          example: 'radiotap',
          description: 'radiotap',
          default: 'radiotap',
        }),
        wlan_id: t.Optional(
          t.String({ description: 'wlan id associated with the respective ssid.' }),
        ),
      },
      { description: 'Initiate a Radiotap Packet Capture' },
    ),
    t.Object({
      duration: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 86400,
          example: 600,
          description: 'duration of the cpture, in seconds',
          default: 600,
        }),
      ),
      format: t.Optional(t.UnionEnum(['stream', 'pcap'], { example: 'stream', default: 'pcap' })),
      gateways: t.Optional(
        t.Record(
          t.String(),
          t.Object({
            ports: t.Optional(
              t.Record(
                t.String(),
                t.Object({
                  tcpdump_expression: t.Optional(
                    t.String({ description: 'tcpdump expression per port' }),
                  ),
                }),
                { description: 'Property key is the port ID' },
              ),
            ),
          }),
          { description: 'List of SSRs. Property key is the SSR MAC' },
        ),
      ),
      max_pkt_len: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 2048,
          example: 1500,
          description: 'max_len of each packet to capture',
          default: 128,
        }),
      ),
      num_packets: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'number of packets to capture, 0 for unlimited',
          default: 1024,
        }),
      ),
      type: t.Literal('gateway', { example: 'gateway', default: 'gateway' }),
    }),
    t.Object({
      ap_mac: t.Optional(t.Union([t.String({ description: 'filter by ap_mac' }), t.Null()])),
      band: t.Optional(
        t.UnionEnum(['24', '5', '6'], { description: 'Only Single value allowed', default: '24' }),
      ),
      channel: t.Optional(
        t.String({ description: 'specify the channel value where scan PCAP has to be started' }),
      ),
      client_mac: t.Optional(t.String({ description: 'filter by client mac' })),
      duration: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 86400,
          description: 'duration of the capture, in seconds',
          default: 600,
        }),
      ),
      format: t.Optional(t.UnionEnum(['pcap', 'stream'], { default: 'pcap' })),
      max_pkt_len: t.Optional(
        t.Integer({
          minimum: 128,
          maximum: 2048,
          description: 'max_len of each packet to capture',
          default: 512,
        }),
      ),
      num_packets: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'number of packets to capture, 0 for unlimited',
          default: 1024,
        }),
      ),
      tcpdump_expression: t.Optional(
        t.String({
          description:
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
        }),
      ),
      type: t.String({ default: 'scan' }),
      width: t.Optional(
        t.String({ description: 'specify the bandwidth value with respect to the channel.' }),
      ),
    }),
    t.Object({
      duration: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 86400,
          description: 'duration of the capture, in seconds',
          default: 600,
        }),
      ),
      format: t.Optional(t.UnionEnum(['pcap', 'stream'], { default: 'pcap' })),
      max_pkt_len: t.Optional(
        t.Integer({
          minimum: 128,
          maximum: 2048,
          description: 'max_len of each packet to capture',
          default: 512,
        }),
      ),
      num_packets: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'number of packets to capture, 0 for unlimited',
          default: 1024,
        }),
      ),
      switches: t.Optional(
        t.Record(
          t.String(),
          t.Object({
            ports: t.Optional(
              t.Record(t.String(), t.Union([t.Object({}), t.Null()]), {
                description: 'Property key is the interface name',
              }),
            ),
          }),
          { description: 'Property key is the switch mac' },
        ),
      ),
      tcpdump_expression: t.Optional(
        t.String({
          description:
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
        }),
      ),
      type: t.Optional(t.Literal('switch')),
    }),
  ],
  { description: '' },
)

export const CoaServerSchema = t.Object(
  {
    disable_event_timestamp_check: t.Boolean(),
    enabled: t.Boolean(),
    ip: t.String({ format: 'ipv4' }),
    port: t.String(),
    secret: t.String(),
  },
  { description: 'CoA Server' },
)

export const ConstDeviceApSchema = t.Object(
  {
    ap_type: t.Optional(t.String()),
    band24: t.Optional(
      t.Object({
        max_clients: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        max_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        min_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    band5: t.Optional(
      t.Object({
        max_clients: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        max_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        min_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    band6: t.Optional(
      t.Object({
        max_clients: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        max_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        min_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    ce_dfs_ok: t.Optional(t.Boolean()),
    cisco_pace: t.Optional(t.Boolean()),
    description: t.Optional(t.String()),
    disallowed_channels: t.Optional(
      t.Record(
        t.String(),
        t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 })), {
          description: 'Property key is the RF band (e.g. "band5")',
        }),
        { description: 'Property key is a list of country codes (e.g. "GB, DE")' },
      ),
    ),
    display: t.Optional(t.String()),
    extio: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          default_dir: t.Optional(t.UnionEnum(['IN', 'OUT'], { default: undefined })),
          input: t.Optional(t.Boolean()),
          output: t.Optional(t.Boolean()),
        }),
        { description: 'Property key is the GPIO port name (e.g. "D0", "A1")' },
      ),
    ),
    fcc_dfs_ok: t.Optional(t.Boolean()),
    has_11ax: t.Optional(t.Boolean()),
    has_compass: t.Optional(t.Boolean()),
    has_ext_ant: t.Optional(t.Boolean()),
    has_extio: t.Optional(t.Boolean()),
    has_height: t.Optional(t.Boolean()),
    has_module_port: t.Optional(t.Boolean()),
    has_poe_out: t.Optional(t.Boolean()),
    has_scanning_radio: t.Optional(t.Boolean()),
    has_selectable_radio: t.Optional(t.Boolean()),
    has_usb: t.Optional(t.Boolean()),
    has_vble: t.Optional(t.Boolean()),
    has_wifi_band24: t.Optional(t.Boolean()),
    has_wifi_band5: t.Optional(t.Boolean()),
    has_wifi_band6: t.Optional(t.Boolean()),
    max_poe_out: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_wlans: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    model: t.Optional(t.String()),
    other_dfs_ok: t.Optional(t.Boolean()),
    outdoor: t.Optional(t.Boolean()),
    radios: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Property key is the radio number (e.g. r0, r1, ...). Property value is the RF band (e.g. "24", "5", ...)',
      }),
    ),
    shared_scanning_radio: t.Optional(t.Boolean()),
    type: t.Optional(t.Literal('ap')),
    unmanaged: t.Optional(t.Boolean()),
    vble: t.Optional(
      t.Object({
        beacon_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        beams: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  },
  { title: 'const_device_ap', description: '' },
)

export const ConstDeviceGatewaySchema = t.Object(
  {
    defaults: t.Optional(
      t.Record(
        t.String(),
        t.String({ description: 'list of interfaces names (e.g. "ge-0/0/3,ge-1/0/3")' }),
        {
          description: 'Object Key is the interface type name (e.g. "lan_ports", "wan_ports", ...)',
        },
      ),
    ),
    description: t.Optional(t.String()),
    experimental: t.Optional(t.Boolean({ default: false })),
    fans_pluggable: t.Optional(t.Boolean({ default: true })),
    ha_node0_fpc: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ha_node1_fpc: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    has_bgp: t.Optional(t.Boolean({ default: false })),
    has_fxp0: t.Optional(t.Boolean({ default: true })),
    has_ha_control: t.Optional(t.Boolean({ default: false })),
    has_ha_data: t.Optional(t.Boolean({ default: false })),
    has_irb: t.Optional(t.Boolean({ default: false })),
    has_poe_out: t.Optional(t.Boolean({ default: true })),
    has_snapshot: t.Optional(t.Boolean({ default: true })),
    irb_disabled_by_default: t.Optional(t.Boolean({ default: false })),
    model: t.Optional(t.String()),
    number_fans: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    oc_device: t.Optional(t.Boolean({ default: false })),
    pic: t.Optional(
      t.Record(
        t.String(),
        t.String({ description: 'list of type and number of ports (e.g. "mge*8, ge*16")' }),
        { description: 'Object Key is the PIC number' },
      ),
    ),
    ports: t.Optional(
      t.Object(
        {
          display: t.Optional(t.String()),
          pci_address: t.Optional(t.String()),
          speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        { description: 'Object Key is the interface name (e.g. "ge-0/0/1", ...)' },
      ),
    ),
    sub_required: t.Optional(t.String()),
    t128_device: t.Optional(t.Boolean({ default: false })),
    type: t.Optional(t.Literal('gateway')),
  },
  { title: 'const_device_gateway' },
)

export const ConstDeviceSwitchSchema = t.Object(
  {
    alias: t.Optional(t.String()),
    defaults: t.Optional(t.Object({ _ports: t.Optional(t.String()) })),
    description: t.Optional(t.String()),
    display: t.Optional(t.String()),
    evolved_os: t.Optional(t.Boolean({ default: false })),
    evpn_ri_type: t.Optional(t.String()),
    experimental: t.Optional(t.Boolean({ default: false })),
    fans_pluggable: t.Optional(t.Boolean({ default: false })),
    has_bgp: t.Optional(t.Boolean({ default: false })),
    has_ets: t.Optional(t.Boolean({ default: false })),
    has_evpn: t.Optional(t.Boolean({ default: false })),
    has_irb: t.Optional(t.Boolean({ default: false })),
    has_poe_out: t.Optional(t.Boolean({ default: false })),
    has_snapshot: t.Optional(t.Boolean({ default: true })),
    has_vc: t.Optional(t.Boolean({ default: true })),
    model: t.Optional(t.String()),
    modular: t.Optional(t.Boolean({ default: false })),
    no_shaping_rate: t.Optional(t.Boolean({ default: false })),
    number_fans: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    oc_device: t.Optional(t.Boolean({ default: false })),
    oob_interface: t.Optional(t.String()),
    packet_action_drop_only: t.Optional(t.Boolean({ default: false })),
    pic: t.Optional(
      t.Record(
        t.String(),
        t.String({ description: 'list of type and number of ports (e.g. "mge*8, ge*16")' }),
        { description: 'Object Key is the PIC number' },
      ),
    ),
    sub_required: t.Optional(t.String()),
    type: t.Optional(t.Literal('switch')),
  },
  { title: 'const_device_switch' },
)

export const ConstDeviceUnknownSchema = t.Object({
  ap_type: t.Optional(t.String()),
  description: t.Optional(t.String()),
  display: t.Optional(t.String()),
  has_extio: t.Optional(t.Boolean()),
  has_vble: t.Optional(t.Boolean()),
  has_wifi_band24: t.Optional(t.Boolean()),
  has_wifi_band5: t.Optional(t.Boolean()),
  model: t.Optional(t.String()),
  unmanaged: t.Optional(t.Boolean()),
})

export const CurdUiSettingsSchema = t.Object(
  {
    created_time: t.Readonly(t.Number({ readOnly: true })),
    defaultScopeId: t.Optional(t.String()),
    defaultScopeType: t.Optional(t.String()),
    defaultTimeRange: t.Optional(
      t.Object({
        end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        endDate: t.Optional(t.String()),
        interval: t.Optional(t.String()),
        name: t.Optional(t.String()),
        shortName: t.Optional(t.String()),
        start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usePreset: t.Optional(t.Boolean()),
      }),
    ),
    description: t.String(),
    for_site: t.Readonly(t.Boolean({ readOnly: true })),
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    isCustomDataboard: t.Optional(t.Boolean()),
    isScopeLinked: t.Optional(t.Boolean()),
    isTimeRangeLinked: t.Optional(t.Boolean()),
    modified_time: t.Readonly(t.Number({ readOnly: true })),
    name: t.Optional(t.String()),
    org_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    purpose: t.String(),
    site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    tiles: t.Optional(
      t.Array(
        t.Object({
          chartBand: t.Optional(t.String()),
          chartColor: t.Optional(t.String()),
          chartDirection: t.Optional(t.String()),
          chartRankBy: t.Optional(t.String()),
          chartType: t.Optional(t.String()),
          colspan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          column: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          hideEmptyRows: t.Optional(t.Boolean()),
          id: t.Optional(t.String()),
          metric: t.Optional(t.Object({ apiName: t.Optional(t.String()) })),
          name: t.Optional(t.String()),
          row: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          rowspan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          scopeId: t.Optional(t.String()),
          scopeType: t.Optional(t.String()),
          sortedColumns: t.Optional(t.Unknown()),
          timeRange: t.Optional(
            t.Object({
              end: t.Optional(t.Number()),
              endDate: t.Optional(t.String()),
              interval: t.Optional(t.String()),
              name: t.Optional(t.String()),
              shortName: t.Optional(t.String()),
              start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              usePreset: t.Optional(t.Boolean()),
            }),
          ),
          trendType: t.Optional(t.String()),
          vizType: t.Optional(t.String()),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { description: 'CURD UI Settings' },
)

export const DeviceApSchema = t.Object(
  {
    aeroscout: t.Optional(ApAeroscoutSchema),
    ble_config: t.Optional(ApBleSchema),
    centrak: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
    client_bridge: t.Optional(ApClientBridgeSchema),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    deviceprofile_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    disable_eth1: t.Optional(
      t.Boolean({ description: 'whether to disable eth1 port', default: false }),
    ),
    disable_eth2: t.Optional(
      t.Boolean({ description: 'whether to disable eth2 port', default: false }),
    ),
    disable_eth3: t.Optional(
      t.Boolean({ description: 'whether to disable eth3 port', default: false }),
    ),
    disable_module: t.Optional(
      t.Boolean({ description: 'whether to disable module port', default: false }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    height: t.Optional(t.Number({ description: 'height, in meters, optional' })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    image1_url: t.Optional(t.Union([t.String(), t.Null()])),
    image2_url: t.Optional(t.Union([t.String(), t.Null()])),
    image3_url: t.Optional(t.Union([t.String(), t.Null()])),
    iot_config: t.Optional(ApIotSchema),
    ip_config: t.Optional(ApIpSchema),
    led: t.Optional(ApLedSchema),
    locked: t.Optional(t.Boolean({ description: 'whether this map is considered locked down' })),
    map_id: t.Optional(
      t.String({ format: 'uuid', description: 'map where the device belongs to' }),
    ),
    mesh: t.Optional(ApMeshSchema),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String()),
    notes: t.Optional(t.String({ description: 'any notes about this AP' })),
    ntp_servers: t.Optional(t.Array(t.String())),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    orientation: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 359,
        description: 'orientation, 0-359, in degrees, up is 0, right is 90.',
      }),
    ),
    poe_passthrough: t.Optional(
      t.Boolean({
        description:
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
        default: false,
      }),
    ),
    port_config: t.Optional(
      t.Record(t.String(), ApPortConfigSchema, {
        description:
          'eth0 is allowed in mesh relay mode, otherwise eth0 is not allowed here. \nThe property key is the interface(s) name (e.g. "eth1" or"eth1,eth2")',
      }),
    ),
    pwr_config: t.Optional(
      t.Object(
        {
          base: t.Optional(
            t.Number({
              description:
                'additional power to request during negotiating with PSE over PoE, in mW',
              default: 0,
            }),
          ),
          prefer_usb_over_wifi: t.Optional(
            t.Boolean({
              description:
                'whether to enable power out to peripheral, meanwhile will reduce power to wifi (only for AP45 at power mode)',
              default: false,
            }),
          ),
        },
        { description: 'power related configs' },
      ),
    ),
    radio_config: t.Optional(ApRadioSchema),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    uplink_port_config: t.Optional(
      t.Object({
        dot1x: t.Optional(
          t.Boolean({
            description:
              "Whether to do 802.1x against uplink switch. When enaled, AP cert will be used to do EAP-TLS and the Org's CA Cert has to be provisioned at the switch",
            default: false,
          }),
        ),
      }),
    ),
    usb_config: t.Optional(ApUsbSchema),
    vars: t.Optional(
      t.Object(
        {},
        {
          description:
            'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        },
      ),
    ),
    x: t.Optional(t.Number({ description: 'x in pixel' })),
    y: t.Optional(t.Number({ description: 'y in pixel' })),
  },
  { description: 'AP' },
)

export const JunosDhcpdSchema = t.Object(
  { enabled: t.Optional(t.Boolean()) },
  {
    additionalProperties: t.Object({
      dns_servers: t.Optional(
        t.Array(t.String(), {
          description: 'if `type`==`local` - optional, if not defined, system one will be used',
        }),
      ),
      dns_suffix: t.Optional(
        t.Array(t.String(), {
          description: 'if `type`==`local` - optional, if not defined, system one will be used',
        }),
      ),
      fixed_bindings: t.Optional(
        t.Record(
          t.String(),
          t.Object({ ip: t.Optional(t.String()), name: t.Optional(t.String()) }),
          { description: 'The property key is the MAC Address' },
        ),
      ),
      gateway: t.Optional(
        t.String({
          description: 'if `type`==`local` - optional, `ip` will be used if not provided',
        }),
      ),
      ip_end: t.Optional(t.String({ description: 'if `type`==`local`' })),
      ip_start: t.Optional(t.String({ description: 'if `type`==`local`' })),
      options: t.Optional(
        t.Record(
          t.String(),
          t.Object({
            type: t.Optional(
              t.UnionEnum(
                ['string', 'boolean', 'ip', 'hex', 'int16', 'int32', 'uint16', 'uint32'],
                { default: undefined },
              ),
            ),
            value: t.Optional(t.String()),
          }),
          { description: 'Property key is the DHCP option number' },
        ),
      ),
      servers: t.Optional(t.Array(t.String(), { description: 'if `type`==`relay`' })),
      type: t.Optional(
        t.UnionEnum(['local', 'relay'], {
          description: 'DHCP Server (local) or DHCP Relay (relay)',
          default: 'local',
        }),
      ),
      vendor_encapulated: t.Optional(
        t.Record(
          t.String(),
          t.Object({
            type: t.Optional(
              t.UnionEnum(
                ['string', 'boolean', 'ip', 'hex', 'int16', 'int32', 'uint16', 'uint32'],
                { default: undefined },
              ),
            ),
            value: t.Optional(t.String()),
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

export const JunosIpConfigSchema = t.Object(
  {
    dns: t.Optional(t.Array(t.String())),
    dns_suffix: t.Optional(t.Array(t.String())),
    gateway: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    netmask: t.Optional(
      t.String({ description: 'used only if `subnet` is not specified in `networks`' }),
    ),
    network: t.Optional(
      t.String({
        description:
          'the network where this mgmt IP reside, this will be used as default network for outbound-ssh, dns, ntp, dns, tacplus, radius, syslog, snmp',
      }),
    ),
    type: t.Optional(t.UnionEnum(['static', 'dynamic'], { default: 'dynamic' })),
    use_mgmt_vrf: t.Optional(
      t.Boolean({
        description: 'for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP)',
        default: false,
      }),
    ),
  },
  { description: 'Junos IP Config' },
)

export const JunosOobIpConfigSchema = t.Object(
  {
    dns: t.Optional(t.Array(t.String())),
    dns_suffix: t.Optional(t.Array(t.String())),
    gateway: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    netmask: t.Optional(
      t.String({ description: 'used only if `subnet` is not specified in `networks`' }),
    ),
    network: t.Optional(t.String({ description: 'optional, the network to be used for mgmt' })),
    type: t.Optional(t.UnionEnum(['static', 'dynamic'], { default: 'dynamic' })),
    use_mgmt_vrf: t.Optional(
      t.Boolean({
        description:
          'if supported on the platform. If enabled, DNS will be using this routing-instance, too',
        default: false,
      }),
    ),
    use_mgmt_vrf_for_host_out: t.Optional(
      t.Boolean({
        description:
          'whether to use `mgmt_junos` for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP), if alternative service is desired',
        default: false,
      }),
    ),
  },
  {
    additionalProperties: t.Object(
      {
        ip: t.Optional(t.String()),
        netmask: t.Optional(
          t.String({ description: 'used only if `subnet` is not specified in `networks`' }),
        ),
        network: t.Optional(t.String({ description: 'optional, the network to be used for mgmt' })),
        type: t.Optional(t.UnionEnum(['static', 'dynamic'], { default: 'dynamic' })),
      },
      {
        description:
          '- If HA configuration: key parameter will be nodeX (eg: node1)\n- If there are 2 routing engines, re1 mgmt IP has to be set separately (if desired): key parameter = `re1`',
      },
    ),
    description: 'Junos out-of-band (vme/em0/fxp0) IP config',
  },
)

export const JunosIpConfigGatewaySchema = t.Object(
  {
    dns: t.Optional(
      t.Array(t.String(), { description: 'except for out-of-band interface (vme/em0/fxp0)' }),
    ),
    dns_suffix: t.Optional(
      t.Array(t.String(), { description: 'except for out-of-band interface (vme/em0/fxp0)' }),
    ),
    gateway: t.Optional(
      t.String({ description: 'except for out-of-band interface (vme/em0/fxp0)' }),
    ),
    ip: t.Optional(t.String()),
    netmask: t.Optional(
      t.String({ description: 'used only if `subnet` is not specified in `networks`' }),
    ),
    network: t.Optional(t.String({ description: 'optional, the network to be used for mgmt' })),
    poser_password: t.Optional(t.String({ description: 'if `type`==`pppoe`' })),
    ppoe_username: t.Optional(t.String({ description: 'if `type`==`pppoe`' })),
    pppoe_auth: t.Optional(
      t.UnionEnum(['none', 'chap', 'pap'], { description: 'if `type`==`pppoe`', default: 'none' }),
    ),
    type: t.Optional(t.UnionEnum(['dhcp', 'static', 'ppoe'], { default: 'dhcp' })),
  },
  { description: 'Junos IP Config' },
)

export const JunosPortConfigGatewaySchema = t.Object(
  {
    description: t.Optional(t.String()),
    disable_autoneg: t.Optional(t.Boolean({ default: false })),
    dsl_config: t.Optional(
      t.Object(
        {
          ppoe_auth: t.Optional(t.UnionEnum(['none', 'chap', 'pap'], { default: 'none' })),
          ppoe_password: t.Optional(t.String()),
          ppoe_username: t.Optional(t.String()),
        },
        { description: 'if `wan_type`==`dsl`' },
      ),
    ),
    duplex: t.Optional(t.UnionEnum(['half', 'full', 'auto'], { example: 'full', default: 'auto' })),
    ip_config: t.Optional(JunosIpConfigGatewaySchema),
    lte_apn: t.Optional(t.String({ description: 'if `wan_type`==`lte`' })),
    lte_auth: t.Optional(
      t.UnionEnum(['none', 'chap', 'pap'], {
        description: 'if `wan_type`==`lte`',
        default: 'none',
      }),
    ),
    lte_backup: t.Optional(t.Boolean()),
    lte_password: t.Optional(t.String({ description: 'if `wan_type`==`lte`' })),
    lte_username: t.Optional(t.String({ description: 'if `wan_type`==`lte`' })),
    mtu: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String({ description: "name that we'll use to derive config" })),
    networks: t.Optional(t.Array(t.String(), { description: 'if `usage`==`lan`' })),
    outer_vlan_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'for Q-in-Q' })),
    pci_address: t.Optional(t.String({ example: '0000:02:00.0', description: 'For 128T only' })),
    poe_disabled: t.Optional(t.Boolean({ default: false })),
    port_network: t.Optional(t.String({ description: 'if `usage`==`lan`' })),
    preserve_dscp: t.Optional(
      t.Boolean({
        description: 'whether to preserve dscp when sending traffic over VPN (SSR-only)',
        default: true,
      }),
    ),
    redundant: t.Optional(t.Boolean({ description: 'if HA mode' })),
    reth_idx: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'if HA mode' })),
    reth_node: t.Optional(t.String({ description: 'if HA mode' })),
    speed: t.Optional(t.String({ example: '1g', default: 'auto' })),
    svr_port_range: t.Optional(t.String({ example: '60000-60005', description: 'For 128T only' })),
    traffic_shaping: t.Optional(
      t.Object({
        class_percentages: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description:
              'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
          }),
        ),
        enabled: t.Optional(t.Boolean({ default: false })),
      }),
    ),
    usage: t.UnionEnum(['lan', 'wan', 'ha_data', 'ha_control'], {
      description: 'port usage name',
      default: undefined,
    }),
    vlan_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'if WAN interface is on a VLAN' }),
    ),
    vpn_paths: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          bfd_profile: t.Optional(t.UnionEnum(['lte', 'broadband'], { default: 'broadband' })),
          bfd_udp_transform: t.Optional(t.Boolean({ default: false })),
          role: t.Optional(t.UnionEnum(['spoke', 'hub'], { default: 'spoke' })),
          traffic_shaping: t.Optional(
            t.Object({
              class_percentage: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
                }),
              ),
              enabled: t.Optional(t.Boolean()),
              max_tx_kbps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        }),
      ),
    ),
    wan_ext_ip: t.Optional(
      t.String({ description: 'optional, if spoke should reach this port by a different IP' }),
    ),
    wan_source_nat: t.Optional(
      t.Object(
        {
          disabled: t.Optional(
            t.Boolean({ description: 'or to disable the source-nat', default: false }),
          ),
          nat_pool: t.Optional(
            t.String({ example: '64.2.4.0/30', description: 'if alternative nat_pool is desired' }),
          ),
        },
        {
          description:
            'optional, by default, source-NAT is performed on all WAN Ports using the interface-ip',
        },
      ),
    ),
    wan_type: t.Optional(
      t.UnionEnum(['broadband', 'dsl', 'lte'], {
        description: 'if `usage`==`wan`',
        default: 'broadband',
      }),
    ),
  },
  { description: 'Gateway port config' },
)

export const DeviceGatewaySchema = t.Object(
  {
    additional_config_cmds: t.Optional(t.Array(t.String())),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    deviceprofile_id: t.Optional(t.String({ format: 'uuid' })),
    dhcpd_config: t.Optional(JunosDhcpdSchema),
    extra_routes: t.Optional(
      t.Record(t.String(), t.Object({ via: t.Optional(t.String()) }), {
        minProperties: 0,
        description: 'The property key is the destination',
      }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    image1_url: t.Optional(t.String()),
    image2_url: t.Optional(t.String()),
    image3_url: t.Optional(t.String()),
    ip_config: t.Optional(JunosIpConfigSchema),
    managed: t.Optional(t.Boolean()),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    msp_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    name: t.Optional(t.String()),
    networks: t.Optional(
      t.Record(
        t.String(),
        t.Object({ vlan_id: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
        { minProperties: 0, description: 'The property key is the network name or a CIDR' },
      ),
    ),
    ntp_servers: t.Optional(t.Array(t.String())),
    oob_ip_config: t.Optional(JunosOobIpConfigSchema),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    port_config: t.Optional(
      t.Record(t.String(), JunosPortConfigGatewaySchema, {
        description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")',
      }),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    vars: t.Optional(t.Object({}, { minProperties: 0 })),
  },
  { description: 'device gateway' },
)

export const DeviceOtherSchema = t.Object({
  created_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  device_mac: t.Optional(t.String()),
  id: t.Optional(t.String()),
  mac: t.Optional(t.String()),
  model: t.Optional(t.String()),
  modified_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  org_id: t.Optional(t.String()),
  serial: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  vendor: t.Optional(t.String()),
})

export const DeviceSearchApSchema = t.Object(
  {
    band_24_bandwith: t.Optional(t.String({ description: 'Bandwith of band_24' })),
    band_24_channel: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Channel of band_24' }),
    ),
    band_24_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_5_bandwith: t.Optional(t.String({ description: 'Bandwith of band_5' })),
    band_5_channel: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Channel of band_5' }),
    ),
    band_5_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_6_bandwith: t.Optional(t.String()),
    band_6_channel: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Channel of band_6' }),
    ),
    band_6_power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    eth0_port_speed: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Port speed of eth0' }),
    ),
    ext_ip: t.Optional(t.String()),
    hostname: t.Optional(t.Array(t.String(), { description: 'partial / full hostname' })),
    ip: t.Optional(t.String({ description: 'ip address' })),
    lldp_mgmt_addr: t.Optional(t.String({ description: 'LLDP management ip address' })),
    lldp_port_desc: t.Optional(t.String()),
    lldp_port_id: t.Optional(t.String({ description: 'LLDP port id' })),
    lldp_power_allocated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lldp_power_draw: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lldp_system_desc: t.Optional(t.String({ description: 'LLDP system description' })),
    lldp_system_name: t.Optional(t.String({ description: 'LLDP system name' })),
    mac: t.Optional(t.String({ description: 'device model' })),
    model: t.Optional(t.String()),
    mxedge_id: t.Optional(
      t.String({ description: 'Mist Edge id, if AP is connecting to a Mist Edge' }),
    ),
    mxtunnel_status: t.Optional(t.String({ description: 'MxTunnel status' })),
    org_id: t.Optional(t.String()),
    power_constrained: t.Optional(t.Boolean()),
    site_id: t.Optional(t.String({ description: 'site id' })),
    sku: t.Optional(t.String()),
    timestamp: t.Optional(t.Number()),
    uptime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    version: t.Optional(t.String({ description: 'version' })),
  },
  { description: '' },
)

export const DeviceSearchSwitchGatewaySchema = t.Object({
  ext_ip: t.Optional(t.String()),
  hostname: t.Optional(t.Array(t.String())),
  ip: t.Optional(t.String()),
  last_hostname: t.Optional(t.String()),
  mac: t.Optional(t.String()),
  model: t.Optional(t.String()),
  num_members: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  org_id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  timestamp: t.Optional(t.Number()),
  type: t.Optional(t.String()),
  uptime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  version: t.Optional(t.String()),
})

export const JunosAclPoliciesSchema = t.Object(
  {
    allow_dst_tags: t.Optional(
      t.Array(t.String(), {
        description:
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
      }),
    ),
    deny_dst_tags: t.Optional(
      t.Array(t.String(), {
        description:
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
      }),
    ),
    name: t.Optional(t.String()),
    src_tags: t.Optional(t.Array(t.String())),
  },
  {
    description:
      '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  },
)

export const JunosAclTagsSchema = t.Object({
  gbp_tag: t.Optional(
    t.Number({
      description:
        'required if\n- `type`==`dynamic_gbp` (gbp_tag received from RADIUS)\n- `type`==`static_gbp` (applying gbp tag against matching conditions)',
    }),
  ),
  macs: t.Optional(
    t.Array(t.String(), {
      description: 'required if \n- `type`==`mac`\n- `type`==`static_gbp` if from matching mac',
    }),
  ),
  network: t.Optional(
    t.String({
      description:
        'if:\n- `type`==`mac` (optional. default is `any`)\n- `type`==`subnet` (optional. default is `any`)\n- `type`==`network`\n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching network (vlan)',
    }),
  ),
  radius_group: t.Optional(
    t.String({
      description:
        'required if \n- `type`==`radius_group` \n- `type`==`static_gbp` if from matching radius_group',
    }),
  ),
  specs: t.Optional(
    t.Array(
      t.Object({
        port_range: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'matched dst port, "0" means any',
            default: 0,
          }),
        ),
        protocol: t.Optional(
          t.String({
            description:
              '`tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`. `protocol_number` is between 1-254',
            default: 'any',
          }),
        ),
      }),
      { description: 'if `type`==`resource`\nempty means unrestricted, i.e. any' },
    ),
  ),
  subnets: t.Optional(
    t.Array(t.String(), {
      description:
        'if \n- `type`==`subnet` \n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching subnet',
    }),
  ),
  type: t.UnionEnum(
    ['mac', 'subnet', 'network', 'radius_group', 'any', 'resource', 'dynamic_gbp', 'static_gbp'],
    { default: undefined },
  ),
})

export const JunosDhcpSnoopingSchema = t.Object(
  {
    all_networks: t.Optional(t.Boolean()),
    enable_arp_spoof_check: t.Optional(
      t.Boolean({ description: 'Enable for dynamic ARP inspection check ' }),
    ),
    enable_ip_source_guard: t.Optional(
      t.Boolean({ description: 'Enable for check for forging source IP address' }),
    ),
    enabled: t.Optional(t.Boolean()),
    networks: t.Optional(
      t.Array(t.String(), {
        description: 'if `all_networks`==`false`, list of network with DHCP snooping enabled',
      }),
    ),
  },
  { description: '' },
)

export const JunosEvpnConfigSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean()),
    role: t.Optional(t.UnionEnum(['core', 'distribution', 'access'], { default: undefined })),
  },
  { description: 'EVPN Junos settings' },
)

export const JunosNetworksSchema = t.Object(
  {
    dns: t.Optional(t.Array(t.String())),
    dns_suffix: t.Optional(t.Array(t.String())),
    gateway: t.Optional(t.String()),
    ospf_interface_type: t.Optional(t.String()),
    subnet: t.Optional(
      t.String({
        description: 'optional for pure switching, required when L3 / routing features are used',
      }),
    ),
    vlan_id: t.Integer({ maximum: 9007199254740991 }),
    zone: t.Optional(t.String({ description: 'used for gateway' })),
  },
  {
    description:
      'A network represents a network segment. It can either represent a VLAN (then usually ties to a L3 subnet), optionally associate it with a subnet which can later be used to create addition routes. Used for ports doing `family ethernet-switching`. It can also be a pure L3-subnet that can then be used against a port that with `family inet`.',
  },
)

export const JunosOspfConfigSchema = t.Object(
  {
    areas: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          no_summary: t.Optional(
            t.Boolean({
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
    enabled: t.Optional(t.Boolean({ description: 'whether to rung OSPF on this device' })),
  },
  { description: 'Junos OSPF config' },
)

export const JunosOtherIpConfigsSchema = t.Object(
  {
    evpn_anycast: t.Optional(
      t.Boolean({ description: 'for EVPN, if anycast is desired', default: false }),
    ),
    ip: t.Optional(t.String({ description: 'required if `type`==`static`' })),
    netmask: t.Optional(
      t.String({
        description: 'optional, `subnet` from `network` definition will be used if defined  ',
      }),
    ),
    type: t.Optional(t.UnionEnum(['static', 'dhcp'], { default: 'dhcp' })),
  },
  { description: "optional, if it's required to have switch's L3 presense on a network/vlan" },
)

export const JunosPortConfigSchema = t.Object(
  {
    ae_disable_lacp: t.Optional(
      t.Boolean({ description: 'To disable LACP support for the AE interface' }),
    ),
    ae_idx: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Users could force to use the designated AE name',
      }),
    ),
    aggregated: t.Optional(t.Boolean({ default: false })),
    critical: t.Optional(t.Boolean({ description: 'if want to generate port up/down alarm' })),
    description: t.Optional(t.String()),
    disable_autoneg: t.Optional(
      t.Boolean({
        description: 'if `speed` and `duplex` are specified, whether to disable autonegotiation',
        default: false,
      }),
    ),
    duplex: t.Optional(t.UnionEnum(['auto', 'full', 'half'], { default: 'auto' })),
    dynamic_usage: t.Optional(
      t.Union([
        t.String({
          description: 'Enable dynamic usage for this port. Set to `dynamic` to enable.',
        }),
        t.Null(),
      ]),
    ),
    esilag: t.Optional(t.Boolean()),
    mtu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
        default: 1514,
      }),
    ),
    no_local_overwrite: t.Optional(
      t.Boolean({ description: 'prevent helpdesk to override the port config' }),
    ),
    poe_disabled: t.Optional(t.Boolean({ default: false })),
    speed: t.Optional(
      t.UnionEnum(['auto', '10m', '100m', '1g', '2.5g', '5g'], { default: 'auto' }),
    ),
    usage: t.String({
      description: 'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
    }),
  },
  { description: 'Switch port config' },
)

export const JunosPortMirrorSchema = t.Object({
  egress_port_ids: t.Optional(
    t.Array(t.String({ example: 'ge-0/0/3' }), {
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    }),
  ),
  filter: t.Optional(t.Object({})),
  ingress_networks: t.Optional(
    t.Array(t.String({ example: 'corp' }), {
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    }),
  ),
  ingress_port_ids: t.Optional(
    t.Array(t.String({ example: 'ge-0/0/3' }), {
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    }),
  ),
  output_network: t.Optional(t.String({ example: 'analyze' })),
  output_port_id: t.Optional(
    t.String({
      example: 'ge-0/0/5',
      description: 'only one of of `output_port_id` or `output_network` should be specified',
    }),
  ),
})

export const JunosPortUsagesDynamicSchema = t.Object(
  {
    mode: t.Literal('dynamic', { default: 'dynamic' }),
    reset_default_when: t.Optional(
      t.UnionEnum(['none', 'link_down'], {
        description:
          'Control when the DPC port should be changed to the default port usage\nConfiguring to none will let the DPC port keep at the current port usage.',
        default: 'link_down',
      }),
    ),
    rules: t.Optional(
      t.Array(
        t.Object({
          equals: t.Optional(t.String()),
          equals_any: t.Optional(
            t.Array(t.String(), { description: 'use `equals_any` to match any item in a list' }),
          ),
          expression: t.Optional(
            t.String({
              description:
                '"[0:3]":"abcdef" -> "abc"\n"split(.)[1]": "a.b.c" -> "b"\n"split(-)[1][0:3]: "a1234-b5678-c90" -> "b56"',
            }),
          ),
          src: t.UnionEnum(
            [
              'lldp_chassis_id',
              'lldp_system_name',
              'lldp_serial_number',
              'lldp_hardware_revision',
              'lldp_manufacturer_name',
              'lldp_oui',
              'radius_username',
              'radius_usermac',
              'radius_dynamicfilter',
              'link_peermac',
            ],
            { default: undefined },
          ),
          usage: t.Optional(t.String({ description: '`port_usage` name' })),
        }),
      ),
    ),
  },
  {
    title: '',
    description:
      'This is a special mode where the actually usage is determined by a set of rules the port will start with `access` mode and isolated depending on the rules, if resolved, the port will have the resolved usage applied.',
  },
)

export const JunosStormControlSchema = t.Object(
  {
    no_broadcast: t.Optional(
      t.Boolean({
        description: 'whether to disable storm control on broadcast traffic',
        default: false,
      }),
    ),
    no_multicast: t.Optional(
      t.Boolean({
        description: 'whether to disable storm control on multicast traffic',
        default: false,
      }),
    ),
    no_registered_multicast: t.Optional(
      t.Boolean({
        description: 'whether to disable storm control on registered multicast traffic',
        default: false,
      }),
    ),
    no_unknown_unicast: t.Optional(
      t.Boolean({
        description: 'whether to disable storm control on unknown unicast traffic',
        default: false,
      }),
    ),
    percentage: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'bandwidth-percentage, configures the storm control level as a percentage of the available bandwidth',
        default: 80,
      }),
    ),
  },
  { description: 'Switch storm control' },
)

export const JunosPortUsagesSchema = t.Object(
  {
    all_networks: t.Optional(
      t.Boolean({
        description: 'if `mode`==`trunk`, whether to trunk all network/vlans',
        default: false,
      }),
    ),
    allow_dhcpd: t.Optional(
      t.Boolean({
        description:
          'if DHCP snooping is enabled, whether DHCP server is allowed on the interfaces with. All the interfaces from port configs using this port usage are effected. Please notice that allow_dhcpd is a tri-state.\n\nWhen it is not defined, it means using the system’s default setting which depends on whether the port is a access or trunk port.',
      }),
    ),
    bypass_auth_when_server_down: t.Optional(
      t.Boolean({
        description:
          'if `port_auth`==`dot1x`, whether to allow the device to connect if RADIUS server is down',
      }),
    ),
    description: t.Optional(t.String({ description: 'description' })),
    disable_autoneg: t.Optional(
      t.Boolean({
        description: 'if speed and duplex are specified, whether to disable autonegotiation',
        default: false,
      }),
    ),
    disabled: t.Optional(
      t.Boolean({ description: 'whether the port is disabled', default: false }),
    ),
    duplex: t.Optional(
      t.UnionEnum(['half', 'full', 'auto'], {
        description: 'link connection mode, choices are auto (default), full, and half',
        default: 'auto',
      }),
    ),
    enable_mac_auth: t.Optional(
      t.Boolean({ description: 'if `port_auth`==`dot1x`, whether to enable MAC Auth' }),
    ),
    enable_qos: t.Optional(t.Boolean()),
    guest_network: t.Optional(
      t.String({
        description:
          'if `port_auth`==`dot1x`, which network to put the device into if the device cannot do dot1x. default is null (i.e. not allowed)',
      }),
    ),
    mac_auth_only: t.Optional(
      t.Boolean({ description: 'only effect once `enable_mac_auth`==`true`' }),
    ),
    mac_limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'max number of mac addresses, default is 0 for unlimited, otherwise range is 1 or higher, with upper bound constrained by platform',
        default: 0,
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['access', 'trunk', 'inet', 'wan'], {
        description: 'access (default) / trunk',
        default: undefined,
      }),
    ),
    mtu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation. The default value is 1514.',
      }),
    ),
    networks: t.Optional(
      t.Array(t.String(), { description: 'if `mode`==`trunk`, the list of network/vlans' }),
    ),
    persist_mac: t.Optional(
      t.Boolean({
        description:
          'if `mode`==`access` and `port_auth`!=`dot1x`, whether the port should retain dynamically learned MAC addresses',
        default: false,
      }),
    ),
    poe_disabled: t.Optional(
      t.Boolean({
        description: 'whether PoE capabilities are disabled for a port',
        default: false,
      }),
    ),
    port_auth: t.Optional(t.String({ description: 'if dot1x is desired, set to dot1x' })),
    port_network: t.Optional(t.String({ description: 'native network/vlan for untagged traffic' })),
    rejected_network: t.Optional(
      t.Boolean({ description: 'if `port_auth`==`dot1x`, when radius server reject / fails' }),
    ),
    speed: t.Optional(
      t.String({ description: 'speed, default is auto to automatically negotiate speed' }),
    ),
    storm_control: t.Optional(JunosStormControlSchema),
    stp_edge: t.Optional(
      t.Boolean({ description: 'when enabled, the port is not expected to receive BPDU frames' }),
    ),
    voip_network: t.Optional(
      t.String({
        description:
          'network/vlan for voip traffic, must also set port_network. to authenticate device, set port_auth',
      }),
    ),
  },
  { description: 'Junos port usages' },
)

export const JunosVrfConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'whether to enable VRF (when supported on the device)' }),
    ),
  },
  { title: 'junos_vrf_config' },
)

export const JunosVrrpConfigSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean()),
    groups: t.Optional(
      t.Object({
        '{vrrp_group}': t.Optional(
          t.Object({ priority: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
        ),
      }),
    ),
  },
  { description: 'Junos VRRP config' },
)

export const DeviceSwitchSchema = t.Object(
  {
    acl_policies: t.Optional(t.Array(JunosAclPoliciesSchema)),
    acl_tags: t.Optional(
      t.Object(
        {
          any: t.Optional(
            t.Object(
              { type: t.Optional(t.String({ default: 'a' })) },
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
    additional_config_cmds: t.Optional(t.Array(t.String())),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    deviceprofile_id: t.Optional(t.String({ format: 'uuid' })),
    dhcp_config: t.Optional(JunosDhcpdSchema),
    dhcp_snooping: t.Optional(JunosDhcpSnoopingSchema),
    disable_auto_config: t.Optional(
      t.Boolean({
        description:
          'for a claimed switch, we control the configs by default. This option (disables the behavior)',
        default: false,
      }),
    ),
    dns_servers: t.Optional(
      t.Array(t.String(), {
        description:
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
      }),
    ),
    dns_suffix: t.Optional(
      t.Array(t.String(), {
        description:
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
      }),
    ),
    evpn_config: t.Optional(JunosEvpnConfigSchema),
    extra_routes: t.Optional(
      t.Record(
        t.String(),
        t.Object({ via: t.Optional(t.String({ description: 'next-hop IP Address' })) }),
        { description: 'The property key is the network name or a CIDR' },
      ),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    image1_url: t.Optional(t.Union([t.String(), t.Null()])),
    image2_url: t.Optional(t.Union([t.String(), t.Null()])),
    image3_url: t.Optional(t.Union([t.String(), t.Null()])),
    ip_config: t.Optional(JunosIpConfigSchema),
    managed: t.Optional(
      t.Boolean({
        description:
          'for an adopted switch, we don’t overwrite their existing configs automatically',
        default: false,
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String()),
    networks: t.Optional(JunosNetworksSchema),
    notes: t.Optional(t.String()),
    ntp_servers: t.Optional(
      t.Array(t.String(), {
        description:
          'list of NTP servers specific to this device. By default, those in Site Settings will be used',
      }),
    ),
    oob_ip_config: t.Optional(JunosOobIpConfigSchema),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    ospf_config: t.Optional(JunosOspfConfigSchema),
    other_ip_configs: t.Optional(
      t.Record(t.String(), JunosOtherIpConfigsSchema, {
        description: 'The property key is the network name',
      }),
    ),
    port_config: t.Optional(
      t.Record(t.String(), JunosPortConfigSchema, {
        description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")',
      }),
    ),
    port_mirroring: t.Optional(t.Object({ port_mirror: t.Optional(JunosPortMirrorSchema) })),
    port_usages: t.Optional(
      t.Object(
        { dynamic: t.Optional(JunosPortUsagesDynamicSchema) },
        {
          additionalProperties: JunosPortUsagesSchema,
          description: 'The property key is the port profile name',
        },
      ),
    ),
    radius_config: t.Optional(JunosRadiusConfigSchema),
    role: t.Optional(t.UnionEnum(['access', 'aggregation'], { default: 'access' })),
    router_id: t.Optional(t.String({ description: 'used for OSPF / BGP / EVPN' })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    vars: t.Optional(
      t.Object(
        {},
        {
          description:
            'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        },
      ),
    ),
    virtual_chassis: t.Optional(
      t.Object(
        {
          members: t.Optional(
            t.Array(
              t.Object({
                mac: t.Optional(
                  t.String({
                    example: 'aff827549235',
                    description: 'fpc0, same as the mac of device_id',
                  }),
                ),
                vc_role: t.Optional(
                  t.UnionEnum(['master', 'linecard', 'backup'], {
                    description:
                      'Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'list of Virtual Chassis mem' },
            ),
          ),
          preprovisioned: t.Optional(
            t.Boolean({
              description: 'to configure whether the VC is preprovisioned or nonprovisioned',
              default: false,
            }),
          ),
        },
        { description: 'required for preprovisioned Virtual Chassis' },
      ),
    ),
    vrf_config: t.Optional(JunosVrfConfigSchema),
    vrrp_config: t.Optional(JunosVrrpConfigSchema),
  },
  {
    description:
      'Switch Configuration\nYou can configure `port_usages` and `networks` settings at the device level, but most of the time it\'s better use the Site Setting to achieve better consistency and be able to re-use the same settings across switches entries defined here will "replace" those defined in Site Setting/Network Template',
  },
)

export const DeviceSwitchVcSchema = t.Object(
  {
    member: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Only if `op`==`renumber`' }),
    ),
    members: t.Optional(
      t.Array(
        t.Object({
          mac: t.Optional(
            t.String({ description: 'same as the mac of device_id. Required if `op`==`add`' }),
          ),
          member: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Required if `op`==`remove`. Optional if `op`==`add`',
            }),
          ),
          vc_ports: t.Optional(
            t.Array(t.String(), { description: 'Optional. Only if `op`==`add`' }),
          ),
          vc_role: t.Optional(
            t.UnionEnum(['master', 'backup', 'linecard'], {
              description: 'Optional. Only if `op`==`add`',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    'new-member': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Only if `op`==`renumber`' }),
    ),
    op: t.Optional(t.UnionEnum(['add', 'remove', 'renumber'], { default: undefined })),
  },
  { title: '', description: 'Virtual Chassis' },
)

export const DeviceUpgradeSchema = t.Object(
  {
    canary_phases: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
        default: [1, 10, 50, 100],
      }),
    ),
    device_ids: t.Optional(t.Array(t.String())),
    enable_p2p: t.Optional(
      t.Boolean({ description: 'whether to allow local AP-to-AP FW upgrade' }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'true will force upgrade when requested version is same as running version',
        default: false,
      }),
    ),
    max_failure_percentage: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 100,
        description:
          'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
        default: 5,
      }),
    ),
    max_failures: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
      }),
    ),
    models: t.Optional(t.Array(t.String())),
    p2p_cluster_size: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 0, default: 10 }),
    ),
    p2p_parallelism: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'number of parallel p2p download batches to creat',
      }),
    ),
    reboot: t.Optional(
      t.Boolean({
        description:
          'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
        default: false,
      }),
    ),
    reboot_at: t.Optional(
      t.Number({
        example: 1624399840,
        description: 'reboot start time in epoch seconds, default is `start_time`',
      }),
    ),
    rrm_first_batch_percentage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'percentage of AP’s that need to be present in the first rrm batch',
      }),
    ),
    rrm_max_batch_percentage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'max percentage of AP’s that need to be present in each rrm batch',
      }),
    ),
    rrm_mesh_upgrade: t.Optional(
      t.String({
        description:
          'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
      }),
    ),
    rrm_node_order: t.Optional(
      t.UnionEnum(['fringe_to_center', 'center_to_fringe'], {
        description: 'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
        default: 'fringe_to_center',
      }),
    ),
    rrm_slow_ramp: t.Optional(
      t.Boolean({ description: 'true will make rrm batch sizes slowly ramp up' }),
    ),
    snapshot: t.Optional(
      t.Boolean({
        description:
          'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
        default: false,
      }),
    ),
    start_time: t.Optional(
      t.Number({
        example: 1624399840,
        description: 'upgrade start time in epoch seconds, default is now',
      }),
    ),
    strategy: t.Optional(
      t.UnionEnum(['big_bang', 'canary', 'serial', 'rrm'], {
        description:
          '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
        default: 'big_bang',
      }),
    ),
    version: t.Optional(t.String({ minLength: 1, example: '3.1.5', default: 'stable' })),
  },
  { title: 'device_upgrade', description: '' },
)

export const DeviceUpgradeResponseSchema = t.Object(
  {
    counts: t.ReadonlyOptional(
      t.Object(
        {
          download_requested: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'count of devices which cloud has requested to download firmware',
            }),
          ),
          downloaded: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'count of ap’s which have the firmware downloaded',
            }),
          ),
          failed: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'count of devices which have failed to upgrade',
            }),
          ),
          reboot_in_progress: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'count of devices which are rebooting',
            }),
          ),
          rebooted: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'count of devices which have rebooted successfully',
            }),
          ),
          scheduled: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'count of devices which cloud has scheduled an upgrade for',
            }),
          ),
          skipped: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'count of devices which skipped upgrade since requested version was same as running version. Use force to always upgrade',
            }),
          ),
          total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'count of devices part of this upgrade',
            }),
          ),
          upgraded: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'count of devices which have upgraded successfully',
            }),
          ),
        },
        { readOnly: true },
      ),
    ),
    current_phase: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'current canary or rrm phase in progress',
      }),
    ),
    enable_p2p: t.Optional(
      t.Boolean({ description: 'whether to allow local AP-to-AP FW upgrade' }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'whether to force upgrade when requested version is same as running version',
      }),
    ),
    id: t.Readonly(
      t.String({
        format: 'uuid',
        minLength: 1,
        description: 'unique id for the upgrade',
        readOnly: true,
      }),
    ),
    max_failure_percentage: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'percentage of failures allowed' }),
    ),
    max_failures: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'number of failures allowed within a canary phase or serial rollout',
      }),
    ),
    reboot_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'reboot start time in epoch' }),
    ),
    start_time: t.Optional(t.Number({ description: 'firmware download start time in epoch' })),
    status: t.Optional(
      t.UnionEnum(['created', 'completed', 'canceled', 'downloading'], {
        description: 'status upgrade is in',
        default: undefined,
      }),
    ),
    strategy: t.Optional(
      t.Literal('big_bang', { description: 'upgrade strategy', default: 'big_bang' }),
    ),
    target_version: t.Optional(t.String({ minLength: 1, description: 'version to upgrade to' })),
    upgrade_plan: t.Optional(
      t.Object(
        {},
        { description: 'a dictionary of rrm phase number to devices part of that phase' },
      ),
    ),
  },
  { title: 'device_upgrade_response', description: '' },
)

export const DeviceprofileSchema = t.Object(
  {
    aeroscout: t.Optional(ApAeroscoutSchema),
    ble_config: t.Optional(ApBleSchema),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    disable_eth1: t.Optional(
      t.Boolean({ description: 'whether to disable eth1 port', default: false }),
    ),
    disable_eth2: t.Optional(
      t.Boolean({ description: 'whether to disable eth2 port', default: false }),
    ),
    disable_eth3: t.Optional(
      t.Boolean({ description: 'whether to disable eth3 port', default: false }),
    ),
    disable_module: t.Optional(
      t.Boolean({ description: 'whether to disable module port', default: false }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    height: t.Optional(
      t.Union([t.Number({ description: 'Device Only. Height, in meters, optional' }), t.Null()]),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    iot_config: t.Optional(ApIotSchema),
    ip_config: t.Optional(ApIpSchema),
    led: t.Optional(ApLedSchema),
    map_id: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Device Only.. Map where the device belongs to' }),
        t.Null(),
      ]),
    ),
    mesh: t.Optional(ApMeshSchema),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    notes: t.Optional(
      t.Union([t.String({ description: 'Device Only. Any notes about this AP' }), t.Null()]),
    ),
    ntp_servers: t.Optional(t.Array(t.String())),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    orientation: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 359,
        description: 'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
      }),
    ),
    orientation_overwrite: t.Optional(
      t.Boolean({ description: 'whether the user overwrite the orientation' }),
    ),
    poe_passthrough: t.Optional(
      t.Boolean({
        description:
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
        default: false,
      }),
    ),
    port_config: t.Optional(
      t.Record(t.String(), ApPortConfigSchema, {
        description: 'The property key is the interface(s) name (e.g. "eth1,eth2")',
      }),
    ),
    pwr_config: t.Optional(
      t.Object(
        {
          base: t.Optional(
            t.Number({
              description:
                'additional power to request during negotiating with PSE over PoE, in mW',
              default: 0,
            }),
          ),
        },
        { description: 'power related configs' },
      ),
    ),
    radio_config: t.Optional(ApRadioSchema),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    switch_config: t.Optional(ApSwitchSchema),
    type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: 'ap' })),
    usb_config: t.Optional(ApUsbSchema),
    vars: t.Optional(
      t.Object(
        {},
        {
          description:
            'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        },
      ),
    ),
    x: t.Optional(t.Union([t.Number({ description: 'Device Only. x in pixel' }), t.Null()])),
    y: t.Optional(t.Union([t.Number({ description: 'Device Only. y in pixel' }), t.Null()])),
  },
  { description: 'Device Profile' },
)

export const EventCallSchema = t.Object({
  app: t.Optional(t.String()),
  audio_quality: t.Optional(t.String()),
  meeting_id: t.Optional(t.String()),
  org_id: t.Optional(t.String()),
  reason: t.Optional(t.String()),
  screen_share_quality: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
  video_quality: t.Optional(t.String()),
  wcid: t.Optional(t.String()),
})

export const EventsClientSchema = t.Object(
  {
    ap: t.Optional(t.String()),
    band: t.UnionEnum(['24', '5'], { default: undefined }),
    bssid: t.Optional(t.String()),
    channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    proto: t.UnionEnum(['a', 'b', 'g', 'n', 'ac', 'ax'], {
      description: 'b / g / n / a / ac',
      default: undefined,
    }),
    ssid: t.Optional(t.String()),
    text: t.Optional(t.String()),
    timestamp: t.Number(),
    type: t.Optional(t.String({ description: 'event type, e.g. MARVIS_EVENT_CLIENT_FBT_FAILURE' })),
    type_code: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'for assoc/disassoc events' }),
    ),
    wlan_id: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'client events' },
)

export const EventsDeviceApSchema = t.Object(
  {
    last_reboot_time: t.Optional(t.Number()),
    text: t.Optional(t.String()),
    timestamp: t.Number(),
    type: t.Optional(t.String()),
    type_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'ap events' },
)

export const EventsRogueSchema = t.Object(
  {
    ap: t.String(),
    bssid: t.String(),
    channel: t.Integer({ maximum: 9007199254740991 }),
    rssi: t.Integer({ maximum: 9007199254740991 }),
    ssid: t.String(),
    timestamp: t.Number(),
  },
  { description: 'rogue events' },
)

export const EventsSkyatpSchema = t.Object(
  {
    device_mac: t.Readonly(t.String({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    ip: t.Readonly(t.String({ readOnly: true })),
    mac: t.Readonly(t.String({ readOnly: true })),
    org_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    threat_level: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    timestamp: t.Readonly(t.Number({ readOnly: true })),
    type: t.Readonly(t.String({ readOnly: true })),
  },
  { description: 'SkyATP events' },
)

export const JunosBgpConfigSchema = t.Object({
  auth_key: t.Optional(t.String()),
  bfd_minimum_interval: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 255000,
      description: 'default:\n* 1000 if `type`==`external``\n* 350  `type`==`internal`',
      default: 0,
    }),
  ),
  communities: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String()),
        local_preference: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        vpn_name: t.Optional(t.String()),
      }),
    ),
  ),
  disable_bfd: t.Optional(
    t.Boolean({
      description: 'BFD provides faster path failure detection and is enabled by default',
      default: false,
    }),
  ),
  export: t.Optional(t.String()),
  export_policy: t.Optional(
    t.String({ description: 'default export policies if no per-neighbor policies defined' }),
  ),
  graceful_restart_time: t.Optional(
    t.Integer({ minimum: 0, maximum: 4095, description: '`0` means disable', default: 0 }),
  ),
  hold_time: t.Optional(t.Integer({ minimum: 0, maximum: 65535, default: 90 })),
  import: t.Optional(t.String()),
  import_policy: t.Optional(
    t.String({ description: 'default import policies if no per-neighbor policies defined' }),
  ),
  local_as: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  neighbor_as: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  neighbors: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        export_policy: t.Optional(t.String()),
        hold_time: t.Optional(t.Integer({ minimum: 0, maximum: 65535, default: 90 })),
        import_policy: t.Optional(t.String()),
        multihop_ttl: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 255,
            description: 'assuming BGP neighbor is directly connected',
          }),
        ),
        neighbor_as: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      { description: 'if per-neighbor as is desired. Property key is the neighbor address' },
    ),
  ),
  networks: t.Optional(
    t.Array(t.String(), {
      description:
        'if `type`!=`external`or `via`==`wan`networks where we expect BGP neighbor to connect to/from',
    }),
  ),
  type: t.Optional(t.UnionEnum(['internal', 'external'], { default: undefined })),
  via: t.Optional(t.UnionEnum(['lan', 'wan'], { description: 'network name', default: 'lan' })),
  vpn_name: t.Optional(t.String()),
  wan_name: t.Optional(t.String({ description: 'if `via`==`wan`' })),
})

export const TemplateGatewayMatchingSchema = t.Object(
  {
    enable: t.Optional(t.Boolean()),
    rules: t.Optional(
      t.Array(
        t.Object(
          {
            additional_config_cmds: t.Optional(t.Array(t.String())),
            name: t.Optional(t.String()),
            port_config: t.Optional(t.Record(t.String(), JunosPortConfigSchema)),
          },
          {
            additionalProperties: t.String({
              description:
                'property key define the type of matchine. e.g: `match_name[0:3]`, `match_model[0-6]` or   `match_role`',
            }),
          },
        ),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { description: 'Gateway matching' },
)

export const NetworkSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    disallow_mist_services: t.Optional(
      t.Boolean({ description: 'whether to disallow Mist Devices in the network', default: false }),
    ),
    gateway: t.Optional(t.String({ format: 'ipv4', example: '192.168.70.1' })),
    hosts: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          external_ips: t.Optional(t.String({ example: '172.16.10.32-172.16.10.35' })),
          ips: t.Optional(t.String({ example: '192.168.70.32-192.168.70.35' })),
        }),
      ),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    internal_access: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
    internet_access: t.Optional(
      t.Object(
        {
          create_simple_service_policy: t.Optional(t.Boolean({ default: false })),
          destination_nat: t.Optional(
            t.Record(
              t.String(),
              t.Object({
                internal_ip: t.Optional(t.String()),
                name: t.Optional(t.String()),
                port: t.Optional(t.String()),
              }),
              {
                description:
                  'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              },
            ),
          ),
          enabled: t.Optional(t.Boolean()),
          restricted: t.Optional(
            t.Boolean({
              description:
                'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
              default: false,
            }),
          ),
          static_nat: t.Optional(
            t.Record(
              t.String(),
              t.Object({ internal_ip: t.Optional(t.String()), name: t.Optional(t.String()) }),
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
    isolation: t.Optional(
      t.Boolean({ description: 'whether to allow clients in the network to talk to each other' }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String()),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    subnet: t.Optional(t.String({ example: '192.168.70.0/24' })),
    tenants: t.Optional(t.Record(t.String(), t.Object({ addresses: t.Optional(t.String()) }))),
    vlan_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vpn_access: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          allow_ping: t.Optional(
            t.Boolean({ description: 'whether to allow ping from vpn into this routed network' }),
          ),
          destination_nat: t.Optional(
            t.Record(
              t.String(),
              t.Object({
                name: t.Optional(t.String()),
                port: t.Optional(t.String()),
                to: t.Optional(t.String()),
              }),
              {
                description:
                  'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
              },
            ),
          ),
          nat_pool: t.Optional(
            t.String({
              description:
                'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            }),
          ),
          routed: t.Optional(t.Boolean({ description: 'whether this network is routable' })),
          source_nat: t.Optional(
            t.Object(
              {
                exteral_ip: t.Optional(
                  t.String({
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
          static_nat: t.Optional(
            t.Record(
              t.String(),
              t.Object({ name: t.Optional(t.String()), to: t.Optional(t.String()) }),
              {
                description:
                  'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
              },
            ),
          ),
          summarized_nat_pool: t.Optional(t.String()),
        }),
        { description: 'whether this network can be accessed from vpn' },
      ),
    ),
  },
  {
    description:
      'Networks are usually subnets that have cross-site significance. `networks`in Org Settings will got merged into `networks`in Site Setting. For gateways, they can be used to define Service Routes.',
  },
)

export const JunosRoutingPolicySchema = t.Object({
  terms: t.Optional(
    t.Array(
      t.Object({
        action: t.Optional(
          t.Object(
            {
              accept: t.Optional(t.Boolean()),
              community: t.Optional(
                t.Array(t.String({ example: '65003:10' }), {
                  description: 'when used as export policy, optional',
                }),
              ),
              exclude_as_path: t.Optional(
                t.Array(t.String({ example: '65002' }), {
                  description: 'when used as export policy, optional. To exclude certain AS ',
                }),
              ),
              export_communitites: t.Optional(
                t.Array(t.String(), { description: 'when used as export policy, optional' }),
              ),
              local_preference: t.Optional(
                t.String({
                  description: 'optional, for an import policy, local_preference can be changed',
                }),
              ),
              prepend_as_path: t.Optional(
                t.Array(t.String({ example: '65003' }), {
                  description:
                    'when used as export policy, optional. By default, the local AS will be prepended, to change it',
                }),
              ),
              summarize: t.Optional(
                t.String({
                  example: '192.168.0.0/16',
                  description: 'for an export policy, summarization/aggregation can be added',
                }),
              ),
            },
            { description: 'when used as import policy' },
          ),
        ),
        matching: t.Optional(
          t.Object(
            {
              as_path: t.Optional(
                t.Array(t.String({ example: '65001' }), {
                  description: 'takes regular expression',
                }),
              ),
              community: t.Optional(t.Array(t.String({ example: '65001:2' }))),
              network: t.Optional(t.Array(t.String())),
              prefix: t.Optional(
                t.Array(t.String({ example: '192.168.0.0/16-30' }), {
                  description:
                    'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
                }),
              ),
              protocol: t.Optional(
                t.Array(t.String({ example: 'direct' }), {
                  description: '`direct`, `bgp`, `osp`, ...',
                }),
              ),
              route_exists: t.Optional(
                t.Object({
                  route: t.Optional(t.String({ example: '192.168.0.0/24' })),
                  vrf_name: t.Optional(
                    t.String({
                      description:
                        'name of the vrf instance\nit can also be the name of the VPN or wan if they',
                      default: 'default',
                    }),
                  ),
                }),
              ),
              vpn_name: t.Optional(
                t.Array(t.String(), {
                  description: "for a lan/wan bgp_config's export policy to vpn/overlay",
                }),
              ),
              vpn_path: t.Optional(
                t.Array(t.String(), {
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
})

export const JunosIdpConfigSchema = t.Object(
  {
    alert_only: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean({ default: false })),
    profile: t.Optional(t.UnionEnum(['strict', 'standard'], { default: 'strict' })),
  },
  { description: '' },
)

export const GatewaytemplateTunnelConfigsSchema = t.Object(
  {
    ike_lifetime: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Only if:\n* `provider`== `custom-ipsec`',
      }),
    ),
    ike_mode: t.Optional(
      t.UnionEnum(['main', 'aggressive'], {
        description: 'Only if:\n* `provider`== `custom-ipsec`',
        default: 'main',
      }),
    ),
    ike_proposals: t.Optional(
      t.Array(
        t.Object({
          auth_algo: t.Optional(t.UnionEnum(['sha1', 'sha2', 'md5'], { default: undefined })),
          dh_group: t.Optional(
            t.UnionEnum(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24'], {
              description:
                '* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit)\n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
              default: '14',
            }),
          ),
          enc_algo: t.Optional(
            t.Union([
              t.UnionEnum(['aes256', '3des', 'aes128', 'aes_gcm256', 'aes_gcm128'], {
                default: 'aes256',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'if `provider`== `custom-ipsec`' },
      ),
    ),
    ipsec_lifetime: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'if `provider`== `custom-ipsec`' }),
    ),
    ipsec_proposals: t.Optional(
      t.Array(
        t.Object({
          auth_algo: t.Optional(t.UnionEnum(['sha1', 'sha2', 'md5'], { default: undefined })),
          dh_group: t.Optional(
            t.UnionEnum(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24'], {
              description:
                'Only if:\n* `provider`== `custom-ipsec`\nValues:\n* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit) \n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
              default: '14',
            }),
          ),
          enc_algo: t.Optional(
            t.Union([
              t.UnionEnum(['aes256', '3des', 'aes128', 'aes_gcm128', 'aes_gcm256'], {
                default: 'aes256',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'Only if:\n* `provider`== `custom-ipsec`' },
      ),
    ),
    local_id: t.Optional(
      t.String({
        description:
          'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['active-standby', 'active-active'], { default: 'active-standby' }),
    ),
    primary: t.Optional(
      t.Object({
        hosts: t.Optional(t.Array(t.String({ description: 'IP Address of the remote host' }))),
        internal_ips: t.Optional(
          t.Array(t.String(), {
            description: 'Only if:\n* `provider`== `zscaler-gre` \n* `provider`== `custom-gre`',
          }),
        ),
        probe_ips: t.Optional(t.Array(t.String())),
        remote_ids: t.Optional(
          t.Array(t.String(), { description: 'Only if:\n* `provider`== `custom-ipsec`' }),
        ),
        wan_names: t.Optional(t.Array(t.String())),
      }),
    ),
    probe: t.Optional(
      t.Object(
        {
          interval: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'how often to trigger the probe' }),
          ),
          threshold: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'number of consecutive misses before declaring the tunnel down',
            }),
          ),
          timeout: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'time within which to complete the connectivity check',
            }),
          ),
          type: t.Optional(t.UnionEnum(['icmp', 'http'], { default: 'icmp' })),
        },
        { description: 'Only if:\n* `provider`== `custom-ipsec`' },
      ),
    ),
    protocol: t.Optional(
      t.UnionEnum(['ipsec', 'gre'], {
        description: 'Only if:\n* `provider`== `custom-ipsec`',
        default: undefined,
      }),
    ),
    provider: t.Optional(
      t.UnionEnum(['zscaler-ipsec', 'zscaler-gre', 'customer-gre', 'jse-ipsec', 'custom-ipsec'], {
        default: undefined,
      }),
    ),
    psk: t.Optional(
      t.String({
        description:
          'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
      }),
    ),
    secondary: t.Optional(
      t.Object({
        hosts: t.Optional(t.Array(t.String({ description: 'IP Address of the remote host' }))),
        internal_ips: t.Optional(
          t.Array(t.String(), { description: 'Only if:\n* `provider`== `custom-ipsec`' }),
        ),
        probe_ips: t.Optional(t.Array(t.String())),
        remote_ids: t.Optional(
          t.Array(t.String(), { description: 'Only if: \n* `provider`== `custom-ipsec`' }),
        ),
        wan_names: t.Optional(t.Array(t.String())),
      }),
    ),
    version: t.Optional(
      t.UnionEnum(['1', '2'], {
        description: 'Only if:\n* `provider`== `custom-gre` \n* `provider`== `custom-ipsec`',
        default: '2',
      }),
    ),
  },
  { title: 'gatewaytemplate_tunnel_configs' },
)

export const GatewaytemplateSchema = t.Object(
  {
    additional_config_cmds: t.Optional(t.Array(t.String())),
    bgp_config: t.Optional(t.Record(t.String(), JunosBgpConfigSchema)),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    dhcpd_config: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          dns_servers: t.Optional(t.Array(t.String({ format: 'ipv4' }))),
          dns_suffix: t.Optional(t.Array(t.String())),
          fixed_bindings: t.Optional(
            t.Record(
              t.String(),
              t.Object({ ip: t.String({ format: 'ipv4' }), name: t.Optional(t.String()) }),
              { description: 'The property key is the device MAC address' },
            ),
          ),
          gateway: t.Optional(t.String({ format: 'ipv4' })),
          ip_end: t.Optional(t.String({ format: 'ipv4' })),
          ip_start: t.Optional(t.String({ format: 'ipv4' })),
          servers: t.Optional(t.Array(t.String({ format: 'ipv4' }))),
          type: t.Optional(t.UnionEnum(['local', 'relay'], { default: 'local' })),
        }),
        { description: 'The property key is the network name' },
      ),
    ),
    extra_routes: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          { via: t.Optional(t.String({ format: 'ipv4' })) },
          { description: 'The property key is a CIDR or name from `networks`' },
        ),
      ),
    ),
    gateway_matching: t.Optional(TemplateGatewayMatchingSchema),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    ip_configs: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          ip: t.Optional(t.String({ format: 'ipv4' })),
          netmask: t.Optional(t.String({ example: '/24' })),
        }),
        { description: 'The property key is the network name' },
      ),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String(),
    networks: t.Optional(
      t.Record(t.String(), NetworkSchema, { description: 'The property key is the network name' }),
    ),
    oob_ip_config: t.Optional(JunosOobIpConfigSchema),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    path_preferences: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            paths: t.Optional(
              t.Object({
                cost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                gateway_ip: t.Optional(
                  t.String({
                    description: 'if `type`==`local`, if a different gateway is desired',
                  }),
                ),
                internet_access: t.Optional(
                  t.Boolean({
                    description: 'when `type`==`vpn`, if this vpn path can be used for internet',
                    default: false,
                  }),
                ),
                name: t.Optional(t.String()),
                networks: t.Optional(t.Array(t.String(), { description: 'if `type`==`local`' })),
                target_ips: t.Optional(
                  t.Array(t.String(), {
                    description: 'if `type`==`local`, if destination IP is to be replaced',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum(['local', 'wan', 'vpn', 'tunnel'], { default: undefined }),
                ),
              }),
            ),
            strategy: t.Optional(
              t.UnionEnum(['ordered', 'weighted', 'ecmp'], { default: 'ordered' }),
            ),
          },
          { description: 'The property key is the path name' },
        ),
        { description: 'experimental' },
      ),
    ),
    port_config: t.Optional(
      t.Record(t.String(), JunosPortConfigGatewaySchema, {
        description: 'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
      }),
    ),
    routing_policies: t.Optional(
      t.Record(t.String(), JunosRoutingPolicySchema, {
        description: 'The property key is the routing policy name',
      }),
    ),
    service_policies: t.Optional(
      t.Array(
        t.Object({
          action: t.Optional(t.UnionEnum(['allow', 'deny'], { default: 'allow' })),
          ewf: t.Optional(
            t.Array(
              t.Object({
                alert_only: t.Optional(t.Boolean()),
                block_message: t.Optional(
                  t.String({ example: 'Access to this URL Category has been blocked' }),
                ),
                enabled: t.Optional(t.Boolean({ default: false })),
                profille: t.Optional(t.UnionEnum(['strict', 'standard'], { default: 'strict' })),
              }),
            ),
          ),
          idp: t.Optional(JunosIdpConfigSchema),
          local_routing: t.Optional(
            t.Boolean({ description: 'access within the same VRF', default: false }),
          ),
          name: t.Optional(t.String()),
          path_preferences: t.Optional(
            t.String({
              description:
                'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
            }),
          ),
          servicepolicy_id: t.Optional(
            t.String({
              format: 'uuid',
              description:
                'used to link servicepolicy defined at org level and overwrite some attributes',
            }),
          ),
          services: t.Optional(t.Array(t.String())),
          tenants: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    tunnel_configs: t.Optional(
      t.Record(t.String(), GatewaytemplateTunnelConfigsSchema, {
        description: 'Property key is the tunnel name',
      }),
    ),
    type: t.Optional(t.UnionEnum(['standalone', 'spoke', 'hub'], { default: 'standalone' })),
  },
  { description: 'Gateway Template is applied to a site for gateway(s) in a site.' },
)

export const GuestSchema = t.Object(
  {
    authorized: t.Optional(t.Boolean({ description: 'whether the guest is current authorized' })),
    authorized_expiring_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1480704955,
        description: 'when the authorization would expire',
      }),
    ),
    authorized_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1480704355,
        description: 'when the guest was authorized',
      }),
    ),
    company: t.Optional(
      t.String({ example: 'abc', description: 'optional, the info provided by user' }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'john@abc.com',
        description: 'optional, the info provided by user',
      }),
    ),
    field1: t.Optional(t.String({ description: 'optional, the info provided by user' })),
    field2: t.Optional(t.String()),
    field3: t.Optional(t.String()),
    field4: t.Optional(t.String()),
    mac: t.Optional(t.String({ description: 'mac' })),
    minutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'minutes, the maximum is 259200 (180 days)',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'John Smith', description: 'optional, the info provided by user' }),
    ),
    ssid: t.ReadonlyOptional(t.String({ example: 'Guest-SSID', readOnly: true })),
    wlan_id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '6748cfa6-4e12-11e6-9188-0242ac110007', readOnly: true }),
    ),
  },
  { description: 'Guest' },
)

export const ImageUploadSchema = t.Object(
  {
    file: t.Optional(t.File({ description: 'binary file' })),
    json: t.Optional(t.String({ description: 'JSON string describing your upload' })),
  },
  { title: 'image_upload' },
)

export const InventorySchema = t.Object({
  adopted: t.Optional(
    t.Boolean({
      description:
        'only if `type`==`switch` or `type`==`gateway`\nwhether the switch/gateway is adopted',
    }),
  ),
  connected: t.Optional(t.Boolean({ description: 'whether the device is connected' })),
  created_time: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'inventory created time, in epoch' }),
  ),
  deviceprofile_id: t.Optional(
    t.Union([
      t.String({ description: 'deviceprofile id if assigned, null if not assigned' }),
      t.Null(),
    ]),
  ),
  hw_rev: t.Optional(t.String({ description: 'device hardware revision number' })),
  id: t.Optional(t.String({ description: 'device id' })),
  jsi: t.Optional(t.Boolean()),
  mac: t.Optional(t.String({ description: 'device MAC address' })),
  magic: t.Optional(t.String({ description: 'device claim code' })),
  model: t.Optional(t.String({ description: 'device model' })),
  modified_time: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'inventory last modified time, in epoch' }),
  ),
  name: t.Optional(t.String({ description: 'device name if assigned' })),
  org_id: t.Optional(t.String({ description: 'org id' })),
  serial: t.Optional(t.String({ description: 'device serial' })),
  site_id: t.Optional(
    t.Union([t.String({ description: 'site id if assigned, null if not assigned' }), t.Null()]),
  ),
  sku: t.Optional(t.String({ description: 'device stock keeping unit' })),
  type: t.Optional(
    t.UnionEnum(['ap', 'switch', 'gateway'], { description: 'device type', default: undefined }),
  ),
})

export const JunosEvpnOptionsSchema = t.Object(
  {
    core_as_border: t.Optional(
      t.Boolean({
        description:
          'optional, for ERB or CLOS, you can either use esilag to upstream routers or to also be the virtual-gateway\nwhen `routed_at` != `core`, whether to do virtual-gateway at core as well',
        default: false,
      }),
    ),
    overlay: t.Optional(
      t.Object({
        as: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 65000,
            description: 'optional, these are defaults',
          }),
        ),
      }),
    ),
    per_vlan_vga_v4_mac: t.Optional(
      t.Boolean({
        description:
          "by default, JUNOS uses 00-00-5e-00-01-01 as the virtual-gateway-address's v4-mac\nif enabled, 00-00-5e-00-XX-YY will be used (where XX=vlan_id/256, YY=vlan_id%256)",
        default: false,
      }),
    ),
    routed_at: t.Optional(
      t.UnionEnum(['edge', 'core', 'distribution'], {
        description: 'optional, where virtual-gateway should reside',
        default: 'edge',
      }),
    ),
    underlay: t.Optional(
      t.Object({
        as_base: t.Optional(t.Integer({ maximum: 9007199254740991, example: 65001 })),
        routed_id_prefix: t.Optional(t.String({ example: '/24' })),
        subnet: t.Optional(t.String({ example: '10.255.240.0/20' })),
      }),
    ),
  },
  { description: 'EVPN Options' },
)

export const JunosEvpnTopologySchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    name: t.Optional(t.String()),
    pod_names: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Property key is the pod number' }),
    ),
    switches: t.Array(
      t.Object({
        deviceprofile_id: t.Optional(t.String({ example: '6a1deab1-96df-4fa2-8455-d5253f943d06' })),
        downlink_ips: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
        downlinks: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
        esilaglinks: t.Optional(t.Array(t.String())),
        evpn_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        mac: t.Optional(t.String({ minLength: 1 })),
        pod: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 255,
            description:
              'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
            default: 1,
          }),
        ),
        role: t.Optional(
          t.UnionEnum(
            ['core', 'distribution', 'access', 'collapsed-core', 'none', 'esilag-access'],
            {
              description: 'use `role`==`none` to remove a switch from the topology',
              default: undefined,
            },
          ),
        ),
        site_id: t.Optional(t.String({ example: '1916d52a-4a90-11e5-8b45-1258369c38a9' })),
        uplinks: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
      }),
      { uniqueItems: true },
    ),
  },
  { title: 'junos_evpn_topology' },
)

export const JunosOspfAreasSchema = t.Object(
  {
    networks: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          auth_keys: t.Optional(
            t.Record(t.String(), t.String(), {
              description: 'if `auth_type`==`md5`. The property key is the key number',
            }),
          ),
          auth_password: t.Optional(
            t.String({ description: 'if `auth_type`==`password`, the password, max length is 8' }),
          ),
          auth_type: t.Optional(
            t.UnionEnum(['none', 'md5', 'password'], { description: 'auth type', default: 'none' }),
          ),
          dead_interval: t.Optional(t.Integer({ minimum: 1, maximum: 65535 })),
          hello_interval: t.Optional(t.Integer({ minimum: 1, maximum: 255 })),
          interface_type: t.Optional(
            t.UnionEnum(['nbma', 'p2p', 'p2mp'], {
              description: 'interface type (nbma = non-broadcast multi-access)',
              default: 'nbma',
            }),
          ),
          passive: t.Optional(
            t.Boolean({ description: 'whether to send OSPF-Hello', default: false }),
          ),
        }),
        {
          description:
            'networks to participate in an OSPF area. The property key is the network name',
        },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['default', 'stub', 'nssa'], {
        description: 'OSPF type, default (default) / stub / nssa',
        default: 'default',
      }),
    ),
  },
  { description: 'Junos OSPF areas' },
)

export const JunosSnmpConfigSchema = t.Object({
  client_list: t.Optional(
    t.Array(
      t.Object({
        client_list_name: t.Optional(t.String({ example: 'clist-1' })),
        clients: t.Optional(t.Array(t.String({ example: '151.140.101.218/32' }))),
      }),
    ),
  ),
  contact: t.Optional(t.String({ example: 'cns@juniper.net' })),
  description: t.Optional(t.String({ example: 'Juniper QFX Series Switch - 1K_5LA' })),
  enabled: t.Optional(t.Boolean({ default: true })),
  engine_id: t.Optional(
    t.UnionEnum(['local', 'engine-id-suffix', 'use-default-ip-address', 'use-mac-address'], {
      default: undefined,
    }),
  ),
  location: t.Optional(t.String({ example: 'Las Vegas, NV' })),
  name: t.Optional(t.String({ example: 'TGH-1K-QFX10K' })),
  trap_groups: t.Optional(
    t.Array(
      t.Object({
        categories: t.Optional(t.Array(t.String({ example: 'authentication' }))),
        group_name: t.Optional(
          t.String({
            example: 'profiler',
            description:
              'Categories list can refer to https://www.juniper.net/documentation/software/topics/task/configuration/snmp-trap-groups-configuring-junos-nm.html',
          }),
        ),
        targets: t.Optional(t.Array(t.String({ example: '172.29.158.19' }))),
        version: t.Optional(t.UnionEnum(['v1', 'v2', 'all'], { default: 'v2' })),
      }),
    ),
  ),
  v2c_config: t.Optional(
    t.Array(
      t.Object({
        authorization: t.Optional(t.String({ example: 'read-only' })),
        client_list_name: t.Optional(
          t.String({
            example: 'clist-1',
            description: 'client_list_name here should refer to client_list above',
          }),
        ),
        community_name: t.Optional(t.String({ example: 'abc123' })),
        view: t.Optional(
          t.String({
            example: 'all',
            description: 'view name here should be defined in views above',
          }),
        ),
      }),
    ),
  ),
  v3_config: t.Optional(
    t.Object({
      notify: t.Optional(
        t.Array(
          t.Object({
            name: t.Optional(t.String()),
            tag: t.Optional(t.String()),
            type: t.Optional(t.UnionEnum(['trap', 'inform'], { default: undefined })),
          }),
        ),
      ),
      notify_filter: t.Optional(
        t.Array(
          t.Object({
            contents: t.Optional(
              t.Array(
                t.Object({
                  include: t.Optional(t.Boolean()),
                  oid: t.Optional(t.String({ example: '1.3.6.1.4.1' })),
                }),
              ),
            ),
            profile_name: t.Optional(t.String()),
          }),
        ),
      ),
      target_address: t.Optional(
        t.Array(
          t.Object({
            address: t.Optional(t.String()),
            address_mask: t.Optional(t.String()),
            port: t.Optional(t.Integer({ maximum: 9007199254740991, default: 161 })),
            tag_list: t.Optional(
              t.String({ description: '<refer to notify tag, can be multiple with blank' }),
            ),
            target_address_name: t.Optional(t.String()),
            target_parameters: t.Optional(
              t.String({ description: 'refer to notify target parameters name' }),
            ),
          }),
        ),
      ),
      target_parameters: t.Optional(
        t.Array(
          t.Object({
            message_processing_model: t.Optional(
              t.UnionEnum(['v1', 'v2c', 'v3'], { default: undefined }),
            ),
            name: t.Optional(t.String()),
            notify_filter: t.Optional(
              t.String({ description: 'refer to profile-name in notify-filter' }),
            ),
            security_level: t.Optional(
              t.UnionEnum(['authentication', 'none', 'privacy'], { default: undefined }),
            ),
            security_model: t.Optional(t.UnionEnum(['usm', 'v1', 'v2c'], { default: undefined })),
            security_name: t.Optional(
              t.String({ example: 'm01620', description: 'refer to security_name in usm' }),
            ),
          }),
        ),
      ),
      usm: t.Optional(
        t.Object({
          'engine-id': t.Optional(
            t.String({
              example: '00:00:00:0b:00:00:70:10:6f:08:b6:3f',
              description: 'required only if `engine_type`==`remote_engine`',
            }),
          ),
          engine_type: t.Optional(
            t.UnionEnum(['remote_engine', 'local_engine'], { default: undefined }),
          ),
          users: t.Optional(
            t.Array(
              t.Object({
                authentication_password: t.Optional(
                  t.String({
                    minLength: 7,
                    description:
                      'Not required if `authentication_type`==`authentication-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters. ',
                  }),
                ),
                authentication_type: t.Optional(
                  t.UnionEnum(
                    [
                      'authentication-md5',
                      'authentication-sha',
                      'authentication-sha224',
                      'authentication-sha256',
                      'authentication-sha384',
                      'authentication-sha512',
                      'authentication-none',
                    ],
                    {
                      description:
                        'sha224, sha256, sha384, sha512 are supported in 21.1 and newer release',
                      default: undefined,
                    },
                  ),
                ),
                encryption_password: t.Optional(
                  t.String({
                    minLength: 8,
                    description:
                      'Not required if `encryption_type`==`privacy-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters',
                  }),
                ),
                encryption_type: t.Optional(
                  t.UnionEnum(['privacy-aes128', 'privacy-des', 'privacy-3des', 'privacy-none'], {
                    default: undefined,
                  }),
                ),
                name: t.Optional(t.String()),
              }),
            ),
          ),
        }),
      ),
      vacm: t.Optional(
        t.Object({
          access: t.Optional(
            t.Array(
              t.Object({
                group_name: t.Optional(t.String()),
                prefix_list: t.Optional(
                  t.Array(
                    t.Object({
                      context_prefix: t.Optional(
                        t.String({
                          example: 'iil',
                          description: 'only required if `type`==`context_prefix`',
                        }),
                      ),
                      notify_view: t.Optional(
                        t.String({ example: 'all', description: 'refer to view name' }),
                      ),
                      read_view: t.Optional(
                        t.String({ example: 'all', description: 'refer to view name' }),
                      ),
                      security_level: t.Optional(
                        t.UnionEnum(['privacy', 'authentication', 'none'], { default: undefined }),
                      ),
                      security_model: t.Optional(
                        t.UnionEnum(['any', 'usm', 'v1', 'v2c'], { default: undefined }),
                      ),
                      type: t.Optional(t.Literal('default_context_prefix')),
                      write_view: t.Optional(
                        t.String({ example: 'all', description: 'refer to view name' }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
          security_to_group: t.Optional(
            t.Object({
              content: t.Optional(
                t.Array(
                  t.Object({
                    group: t.Optional(
                      t.String({ description: 'refer to group_name under access' }),
                    ),
                    security_name: t.Optional(t.String()),
                  }),
                ),
              ),
              security_model: t.Optional(t.UnionEnum(['usm', 'v1', 'v2c'], { default: undefined })),
            }),
          ),
        }),
      ),
    }),
  ),
  views: t.Optional(
    t.Object({
      include: t.Optional(t.Boolean({ description: 'if the root oid configured is included' })),
      oid: t.Optional(t.String({ example: '1.3.6.1' })),
      view_name: t.Optional(t.String({ example: 'all' })),
    }),
  ),
})

export const JunosVrfInstanceSchema = t.Object(
  {
    extra_routes: t.Record(
      t.String(),
      t.Object(
        { via: t.Optional(t.String({ format: 'ipv4' })) },
        { description: 'The property key is a CIDR' },
      ),
    ),
    networks: t.Array(t.String()),
  },
  { description: '' },
)

export const JunosVrrpGroupSchema = t.Object(
  {
    auth_key: t.Optional(t.String({ description: 'if `auth_type`==`md5`' })),
    auth_password: t.Optional(t.String({ description: 'if `auth_type`==`simple`' })),
    auth_type: t.Optional(t.UnionEnum(['md5', 'simple'], { default: 'md5' })),
    networks: t.Optional(
      t.Record(t.String(), t.Object({ ip: t.Optional(t.String()) }), {
        description: 'The property key is the network name',
      }),
    ),
  },
  { description: 'Junos VRRP group' },
)

export const LicenseSchema = t.Object(
  {
    amendments: t.ReadonlyOptional(
      t.Array(
        t.Object(
          {
            created_time: t.Optional(t.Number()),
            end_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            id: t.ReadonlyOptional(t.String({ readOnly: true })),
            modified_time: t.Optional(t.Number()),
            quantity: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            start_time: t.ReadonlyOptional(
              t.Integer({ maximum: 9007199254740991, readOnly: true }),
            ),
            subscription_id: t.ReadonlyOptional(t.String({ readOnly: true })),
            type: t.ReadonlyOptional(
              t.UnionEnum(
                [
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
                ],
                { readOnly: true, default: undefined },
              ),
            ),
          },
          { readOnly: true },
        ),
        { uniqueItems: true, readOnly: true },
      ),
    ),
    entitled: t.ReadonlyOptional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Property key is license type (e.g. SUB-MAN)  and Property value is the number of licenses entitled.',
        readOnly: true,
      }),
    ),
    licenses: t.ReadonlyOptional(
      t.Array(
        t.Object(
          {
            created_time: t.Optional(t.Number()),
            end_time: t.ReadonlyOptional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'end date of the license term',
                readOnly: true,
              }),
            ),
            id: t.Optional(t.String({ format: 'uuid' })),
            modified_time: t.Optional(t.Number()),
            order_id: t.ReadonlyOptional(t.String({ readOnly: true })),
            org_id: t.Optional(t.String({ format: 'uuid' })),
            quantity: t.ReadonlyOptional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'number of devices entitled for this license',
                readOnly: true,
              }),
            ),
            remaining_quantity: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of licences left in this subscription',
              }),
            ),
            start_time: t.ReadonlyOptional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'start date of the license term',
                readOnly: true,
              }),
            ),
            subscription_id: t.ReadonlyOptional(t.String({ readOnly: true })),
            type: t.ReadonlyOptional(
              t.UnionEnum(
                [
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
                ],
                { readOnly: true, default: undefined },
              ),
            ),
          },
          { readOnly: true },
        ),
        { uniqueItems: true, description: 'list of registered licenses', readOnly: true },
      ),
    ),
    summary: t.ReadonlyOptional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Property key is license type (e.g. SUB-MAN) and Property value is the number of licenses consumed.',
        readOnly: true,
      }),
    ),
  },
  { description: 'License' },
)

export const MapNodeSchema = t.Object(
  {
    edges: t.Optional(t.Record(t.String(), t.String())),
    name: t.String(),
    position: t.Optional(t.Object({ x: t.Number(), y: t.Number() })),
  },
  { description: 'Nodes on maps' },
)

export const MapSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    flags: t.Optional(
      t.Object({}, { description: 'name/val pair objects for location engine to use' }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    height: t.Optional(t.Number({ description: 'when type=image, height of the image map' })),
    height_m: t.Optional(t.Number()),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    latlng_br: t.Optional(
      t.Object(
        { lat: t.Optional(t.String()), lng: t.Optional(t.String()) },
        { description: 'when type=google, latitude / longitude of the bottom-right corner' },
      ),
    ),
    latlng_tl: t.Optional(
      t.Object(
        { lat: t.Optional(t.String()), lng: t.Optional(t.String()) },
        { description: 'when type=google, latitude / longitude of the top-left corner' },
      ),
    ),
    locked: t.Optional(
      t.Boolean({ description: 'whether this map is considered locked down', default: false }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String({ description: 'The name of the map' })),
    occupancy_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    orientation: t.Optional(
      t.Number({
        description: 'orientation of the map, 0 means up is north, 90 means up is west',
        default: 0,
      }),
    ),
    origin_x: t.Optional(t.Number({ description: 'the user-annotated x origin, pixels' })),
    origin_y: t.Optional(t.Number({ description: 'the user-annotated y origin, pixels' })),
    ppm: t.Optional(t.Number({ description: 'when type=image, pixels per meter' })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    sitesurvey_path: t.Optional(
      t.Array(
        t.Object({
          coordinate: t.Optional(t.String()),
          id: t.Optional(t.String({ format: 'uuid' })),
          name: t.Optional(t.String()),
          nodes: t.Optional(t.Array(MapNodeSchema, { minItems: 0 })),
        }),
        { minItems: 0, description: 'sitesurvey_path' },
      ),
    ),
    thumbnail_url: t.ReadonlyOptional(
      t.String({
        description: 'when type=image, the url for the thumbnail image / preview',
        readOnly: true,
      }),
    ),
    type: t.Optional(t.UnionEnum(['image', 'google'], { default: 'image' })),
    url: t.ReadonlyOptional(t.String({ description: 'when type=image, the url', readOnly: true })),
    use_auto_orientation: t.Optional(
      t.Boolean({
        description: 'whether this map uses autooreintation values or ignores them',
        default: false,
      }),
    ),
    use_auto_placement: t.Optional(
      t.Boolean({
        description: 'whether this map uses autoplacement values or ignores them',
        default: false,
      }),
    ),
    view: t.Optional(
      t.Union([
        t.UnionEnum(['roadmap', 'satellite', 'hybrid', 'terrain'], {
          description: 'when type=google',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    wall_path: t.Optional(
      t.Object(
        {
          coordinate: t.Optional(t.String()),
          name: t.Optional(t.String()),
          nodes: t.Optional(t.Array(MapNodeSchema, { minItems: 0 })),
        },
        { description: 'a JSON blob for wall definition (same format as wayfinding_path)' },
      ),
    ),
    wayfinding: t.Optional(
      t.Object(
        {
          micello: t.Optional(
            t.Object({
              account_key: t.Optional(t.String()),
              default_level_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              map_id: t.Optional(t.String({ format: 'uuid' })),
            }),
          ),
          snap_to_path: t.Optional(t.Boolean()),
        },
        { description: 'properties related to wayfinding' },
      ),
    ),
    wayfinding_path: t.Optional(
      t.Object(
        {
          coordinate: t.Optional(t.String()),
          nodes: t.Optional(t.Array(MapNodeSchema, { minItems: 0 })),
        },
        { description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' },
      ),
    ),
    width: t.Optional(t.Number({ description: 'when type=image, width of the image map' })),
    width_m: t.Optional(t.Number()),
  },
  { description: 'Map' },
)

export const MxedgeDasSchema = t.Object(
  {
    coa_servers: t.Optional(
      t.Array(
        t.Object({
          disable_event_timestamp_check: t.Optional(
            t.Boolean({ description: 'whether to disable Event-Timestamp Check', default: false }),
          ),
          enabled: t.Optional(t.Boolean()),
          host: t.Optional(
            t.String({ description: 'this server configured to send CoA|DM to mist edges' }),
          ),
          port: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'mist edges will allow this host on this port',
              default: 3799,
            }),
          ),
          secret: t.Optional(t.String()),
        }),
        {
          description:
            'dynamic authorization clients configured to send CoA|DM to mist edges on port 3799',
        },
      ),
    ),
    enabled: t.Optional(t.Boolean({ default: false })),
  },
  {
    description:
      'configure cloud-assisted dynamic authorization service on this cluster of mist edges',
  },
)

export const MxclusterNacSchema = t.Object(
  {
    acct_server_port: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1813 })),
    auth_server_port: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1812 })),
    client_ips: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            secret: t.Optional(t.String({ description: 'if different from above' })),
            site_id: t.Optional(
              t.String({
                format: 'uuid',
                example: '00000000-0000-0000-1234-000000000000',
                description: 'present only for 3rd party clients',
              }),
            ),
            vendor: t.Optional(
              t.String({ description: "if not specified, we'll try to determine it dynamically" }),
            ),
          },
          { description: 'Property key is the RADIUS Client IP/Subnet.' },
        ),
      ),
    ),
    enabled: t.Optional(t.Boolean()),
    secret: t.Optional(t.String({ example: 'testing123' })),
  },
  { description: '' },
)

export const MxclusterRadsecSchema = t.Object(
  {
    acct_servers: t.Optional(
      t.Array(
        t.Object({
          host: t.Optional(t.String({ description: 'ip / hostname of RADIUS server' })),
          port: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Acct port of RADIUS server',
              default: 1813,
            }),
          ),
          secret: t.Optional(t.String({ description: 'secret of RADIUS server' })),
          ssids: t.Optional(
            t.Array(t.String(), {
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
    auth_servers: t.Optional(
      t.Array(
        t.Object({
          host: t.Optional(t.String({ description: 'ip / hostname of RADIUS server' })),
          keywrap_enabled: t.Optional(
            t.Boolean({
              description: 'if used for Mist APs, enable keywrap algorithm. Default is false',
            }),
          ),
          keywrap_format: t.Optional(
            t.UnionEnum(['hex', 'ascii'], {
              description: 'if used for Mist APs',
              default: undefined,
            }),
          ),
          keywrap_kek: t.Optional(
            t.String({ description: 'if used for Mist APs, encryption key' }),
          ),
          keywrap_mack: t.Optional(
            t.String({ description: 'if used for Mist APs, Message Authentication Code Key' }),
          ),
          port: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Auth port of RADIUS server',
              default: 1812,
            }),
          ),
          secret: t.Optional(t.String({ description: 'secret of RADIUS server' })),
          ssids: t.Optional(
            t.Array(t.String(), {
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
    enabled: t.Optional(
      t.Boolean({
        description: 'whether to enable service on Mist Edge i.e. RADIUS proxy over TLS',
      }),
    ),
    match_ssid: t.Optional(
      t.Boolean({
        description:
          'whether to match ssid in request message to select from a subset of RADIUS servers',
      }),
    ),
    proxy_hosts: t.Optional(
      t.Array(t.String(), {
        description:
          'hostnames or IPs for Mist AP to use as the TLS Server (i.e. they are reachable from AP) in addition to `tunterm_hosts`',
      }),
    ),
    server_selection: t.Optional(
      t.UnionEnum(['ordered', 'unordered'], {
        description:
          'ordered (default) / unordered. When ordered, Mist Edge will prefer and go back to the first radius server if possible',
        default: 'ordered',
      }),
    ),
    source: t.Optional(
      t.UnionEnum(['tunnel', 'oob', 'any'], {
        description: 'Specify source address to use when connecting to RADIUS servers',
        default: 'any',
      }),
    ),
  },
  { description: 'MxEdge Radsec Configuration' },
)

export const SiteTuntermMonitoringSchema = t.Object({
  host: t.Optional(
    t.String({ minLength: 1, example: '10.2.8.15', description: 'can be ip, ipv6, hostname' }),
  ),
  port: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 80, description: 'when `protocol`==`tcp`' }),
  ),
  protocol: t.Optional(t.UnionEnum(['arp', 'ping', 'tcp'], { example: 'tcp', default: undefined })),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991, example: 300, default: 300 })),
})

export const MxclusterSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mist_das: t.Optional(MxedgeDasSchema),
    mist_nac: t.Optional(MxclusterNacSchema),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String()),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    proxy: t.Optional(
      t.Object(
        { url: t.Optional(t.String({ example: 'http://proxy.corp.com:8080/' })) },
        { description: 'Proxy Configuration to talk to Mist' },
      ),
    ),
    radsec: t.Optional(MxclusterRadsecSchema),
    radsec_tls: t.Optional(t.Object({ keypair: t.Optional(t.String()) })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    tunterm_ap_subnets: t.Optional(
      t.Array(t.String(), {
        description: 'list of subnets where we allow AP to establish Mist Tunnels from',
      }),
    ),
    tunterm_dhcpd_config: t.Optional(
      t.Object(
        {
          enabled: t.Optional(t.Boolean({ default: false })),
          servers: t.Optional(t.Array(t.String())),
          type: t.Optional(t.Literal('relay', { default: 'relay' })),
        },
        {
          additionalProperties: t.Object({
            enabled: t.Optional(t.Boolean({ default: false })),
            servers: t.Optional(t.Array(t.String())),
            type: t.Optional(t.Literal('relay', { default: 'relay' })),
          }),
          description:
            'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
        },
      ),
    ),
    tunterm_extra_routes: t.Optional(
      t.Record(t.String(), t.Object({ via: t.Optional(t.String()) }), {
        description: 'extra routes for Mist Tunneled VLANs. The property key is a CIDR',
      }),
    ),
    tunterm_hosts: t.Optional(
      t.Array(t.String(), {
        description:
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      }),
    ),
    tunterm_hosts_order: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'list of index of tunterm_hosts',
      }),
    ),
    tunterm_hosts_selection: t.Optional(
      t.UnionEnum(['shuffle', 'shuffle-by-site', 'ordered'], {
        description:
          'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
        default: 'shuffle',
      }),
    ),
    tunterm_monitoring: t.Optional(t.Array(SiteTuntermMonitoringSchema)),
    tunterm_monitoring_disabled: t.Optional(t.Boolean()),
  },
  { description: 'mxCluster' },
)

export const MxedgeSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '95ddd29a-6a3c-929e-a431-51a5b09f36a6', readOnly: true }),
    ),
    magic: t.ReadonlyOptional(
      t.String({ example: 'L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD', readOnly: true }),
    ),
    model: t.String({ example: 'ME-100' }),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    mxagent_registered: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    mxcluster_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '572586b7-f97b-a22b-526c-8b97a3f609c4',
        description: 'MxCluster this MxEdge belongs to',
      }),
    ),
    mxedge_mgmt: t.Optional(
      t.Object({
        mist_password: t.Optional(t.String({ example: 'MIST_PASSWORD' })),
        root_password: t.Optional(t.String({ example: 'ROOT_PASSWORD' })),
      }),
    ),
    name: t.String({ example: 'Guest' }),
    ntp_servers: t.Optional(t.Array(t.String())),
    oob_ip_config: t.Optional(
      t.Object(
        {
          dns: t.Optional(
            t.Array(t.String({ example: '"8.8.8.8"' }), {
              description: 'if `type`=`static`',
              default: ['8.8.8.8', '8.8.4.4'],
            }),
          ),
          gateway: t.Optional(
            t.String({ example: '10.2.1.254', description: 'if `type`=`static`' }),
          ),
          ip: t.Optional(t.String({ example: '10.2.1.2', description: 'if `type`=`static`' })),
          netmask: t.Optional(
            t.String({ example: '255.255.255.0', description: 'if `type`=`static`' }),
          ),
          type: t.Optional(t.UnionEnum(['static', 'dhcp'], { example: 'static', default: 'dhcp' })),
        },
        { description: 'ip configuration of the Mist Edge out-of-band management interface' },
      ),
    ),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    proxy: t.Optional(
      t.Object({
        url: t.Optional(
          t.String({
            example: 'http://proxy.internal:8080/',
            description: 'Proxy Configuration to talk to Mist',
          }),
        ),
      }),
    ),
    services: t.Optional(
      t.Array(t.String({ default: 'tunterm' }), {
        description: 'list of services to run, tunterm only for now',
      }),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    tunterm_dhcpd_config: t.Optional(
      t.Object(
        {
          enabled: t.Optional(t.Boolean({ default: false })),
          servers: t.Optional(
            t.Array(t.String(), {
              description: 'list of DHCP servers; required if `type`==`relay`',
            }),
          ),
          type: t.Optional(t.Literal('relay', { default: 'relay' })),
        },
        {
          additionalProperties: t.Object({
            enabled: t.Optional(t.Boolean({ default: false })),
            servers: t.Optional(
              t.Array(t.String(), {
                description: 'list of DHCP servers; required if `type`==`relay`',
              }),
            ),
            type: t.Optional(t.Literal('relay', { default: 'relay' })),
          }),
          description: 'global and per-VLAN. The property key is the VLAN ID',
        },
      ),
    ),
    tunterm_extra_routes: t.Optional(
      t.Record(t.String(), t.Object({ via: t.Optional(t.String()) }), {
        description: 'The property key is a CIDR',
      }),
    ),
    tunterm_igmp_snooping_config: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean({ default: false })),
        querier: t.Optional(
          t.Object({
            max_response_time: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 10,
                description: 'querier’s query response interval, in tenths-of-seconds',
              }),
            ),
            mtu: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1500,
                description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
              }),
            ),
            query_interval: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 125,
                description: 'querier’s query interval, in seconds',
              }),
            ),
            robustness: t.Optional(
              t.Integer({ minimum: 1, maximum: 7, description: 'querier’s robustness ' }),
            ),
            version: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 3,
                description: 'querier’s maximum protocol version',
              }),
            ),
          }),
        ),
        vlan_ids: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991, example: 2 }), {
            description: 'the list of vlans on which tunterm performs IGMP snooping',
          }),
        ),
      }),
    ),
    tunterm_ip_config: t.Optional(
      t.Object(
        {
          gateway: t.String({ example: '10.2.1.254' }),
          ip: t.String({ example: '10.2.1.1', description: 'untagged VLAN' }),
          netmask: t.String({ example: '255.255.255.0' }),
        },
        { description: 'ip configuration of the Mist Tunnel interface' },
      ),
    ),
    tunterm_monitoring: t.Optional(t.Array(SiteTuntermMonitoringSchema)),
    tunterm_other_ip_configs: t.Optional(
      t.Record(t.String(), t.Object({ ip: t.String(), netmask: t.String() }), {
        description: 'ip configs by VLAN ID. The property key is the VLAN ID',
      }),
    ),
    tunterm_port_config: t.Optional(
      t.Object(
        {
          downstream_ports: t.Optional(
            t.Array(t.String(), {
              description: 'list of ports to be used for downstream (to AP) purpose',
            }),
          ),
          separate_upstream_downstream: t.Optional(
            t.Boolean({
              description:
                'weather to separate upstream / downstream ports. default is false where all ports will be used.',
              default: false,
            }),
          ),
          upstream_port_vlan_id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 30,
              description: 'native VLAN id for upstream ports',
              default: 1,
            }),
          ),
          upstream_ports: t.Optional(
            t.Array(t.String(), {
              description: 'list of ports to be used for upstrea purpose (to LAN)',
            }),
          ),
        },
        { description: 'ethernet port configurations' },
      ),
    ),
    tunterm_registered: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    tunterm_switch_config: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Boolean()) },
        {
          additionalProperties: t.Object({
            port_vlan_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            vlan_ids: t.Optional(
              t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()])),
            ),
          }),
          description: 'if custom vlan settings are desired',
        },
      ),
    ),
    versions: t.Optional(
      t.Object({ mxagent: t.Optional(t.String()), tuntnerm: t.Optional(t.String()) }),
    ),
  },
  { description: 'MxEdge' },
)

export const MxedgeMgmtSchema = t.Object(
  { mist_password: t.Optional(t.String()), root_password: t.Optional(t.String()) },
  { title: 'mxedge_mgmt' },
)

export const MxedgeUpgradeResponseSchema = t.Object(
  {
    channel: t.String({ minLength: 1 }),
    counts: t.Object({
      failed: t.Integer({ maximum: 9007199254740991 }),
      queued: t.Integer({ maximum: 9007199254740991 }),
      success: t.Integer({ maximum: 9007199254740991 }),
      upgrading: t.Integer({ maximum: 9007199254740991 }),
    }),
    id: t.String({ minLength: 1 }),
    status: t.String({ minLength: 1 }),
    strategy: t.String({ minLength: 1 }),
    versions: t.Object({}),
  },
  { description: '' },
)

export const MxtunnelSchema = t.Object(
  {
    anchor_mxtunnel_ids: t.Optional(
      t.Array(t.String({ format: 'uuid', example: '1e970fec-0a7a-4d73-a472-3ef3b6a456aa' }), {
        description: 'list of anchor mxtunnels used for forming edge to edge tunnels',
      }),
    ),
    auto_preemption: t.Optional(
      t.Object({
        day_of_week: t.Optional(
          t.UnionEnum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], {
            default: undefined,
          }),
        ),
        enabled: t.Optional(t.Boolean({ description: 'whether auto preemption should happen' })),
        time_of_day: t.Optional(
          t.String({
            description:
              'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
          }),
        ),
      }),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    hello_interval: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 300,
          description:
            'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
          default: 60,
        }),
        t.Null(),
      ]),
    ),
    hello_retries: t.Optional(
      t.Union([t.Integer({ minimum: 2, maximum: 30, default: 7 }), t.Null()]),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    ipsec: t.Optional(
      t.Object({
        dns_servers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
        dns_suffix: t.Optional(t.Array(t.String())),
        enabled: t.Optional(t.Boolean()),
        extra_routes: t.Optional(
          t.Array(
            t.Object({
              dest: t.Optional(t.String()),
              next_hop: t.Optional(t.String({ format: 'ipv4' })),
            }),
          ),
        ),
        split_tunnel: t.Optional(t.Boolean()),
        use_mxedge: t.Optional(t.Boolean()),
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    mtu: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1500,
        description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        default: 0,
      }),
    ),
    mxcluster_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'list of mxclusters to deploy this tunnel to',
      }),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    protocol: t.Optional(t.UnionEnum(['udp', 'ip'], { default: 'udp' })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    vlan_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'list of vlan_ids that will be used',
      }),
    ),
  },
  { description: 'MxTunnel' },
)

export const NacRuleMatchingSchema = t.Object(
  {
    auth_type: t.Optional(t.UnionEnum(['cert', 'idp', 'mab', 'psk'], { default: 'cert' })),
    nactags: t.Optional(t.Array(t.String())),
    port_types: t.Optional(t.Array(t.UnionEnum(['wireless', 'wired'], { default: undefined }))),
    site_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { description: 'list of site ids to match' }),
    ),
    sitegroup_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { description: 'list of sitegroup ids to match' }),
    ),
  },
  { title: 'nac_rule_matching' },
)

export const NacRuleSchema = t.Object({
  action: t.UnionEnum(['allow', 'block'], { default: undefined }),
  apply_tags: t.Optional(
    t.Array(t.String(), { description: 'all optional, this goes into Access-Accept' }),
  ),
  created_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  enabled: t.Optional(t.Boolean({ description: 'enabled or not', default: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', minLength: 1, readOnly: true })),
  matching: t.Optional(NacRuleMatchingSchema),
  modified_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.String(),
  not_matching: t.Optional(NacRuleMatchingSchema),
  order: t.Optional(
    t.Number({ description: 'the order of the rule, lower value implies higher priority' }),
  ),
  org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
})

export const NacTagSchema = t.Object({
  created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
  gbp_tag: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'if `type`==`gbp_tag`' }),
  ),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  match: t.Optional(
    t.UnionEnum(
      [
        'vendor',
        'idp_role',
        'cert_cn',
        'cert_sub',
        'cert_serial',
        'cert_issuer',
        'cert_san',
        'realm',
        'user_name',
        'ssid',
        'client_mac',
      ],
      { description: 'if `type`==`match`', default: undefined },
    ),
  ),
  modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
  name: t.String({ minLength: 1 }),
  org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  radius_group: t.Optional(t.String({ description: 'if `type`==`radius_group`' })),
  type: t.UnionEnum(['match', 'radius_group', 'vlan', 'gbp_tag'], { default: undefined }),
  values: t.Optional(t.Array(t.String(), { description: 'if `type`==`match`' })),
  vlan: t.Optional(t.String({ description: 'if `type`==`vlan`' })),
})

export const RemoteSyslogSchema = t.Object({
  archive: t.Optional(
    t.Object({
      files: t.Optional(t.Integer({ maximum: 9007199254740991, example: 111 })),
      size: t.Optional(t.String({ example: '5m' })),
    }),
  ),
  console: t.Optional(
    t.Object({
      contents: t.Optional(
        t.Array(
          t.Object({
            facility: t.Optional(
              t.UnionEnum(
                [
                  'any',
                  'authorization',
                  'conflict-log',
                  'change-log',
                  'daemon',
                  'dfc',
                  'kernel',
                  'interactive-commands',
                  'ftp',
                  'firewall',
                  'external',
                  'pfe',
                  'ntp',
                  'security',
                  'user',
                ],
                { default: undefined },
              ),
            ),
            severity: t.Optional(
              t.UnionEnum(
                ['any', 'alert', 'emergency', 'critical', 'warning', 'info', 'notice', 'error'],
                { default: undefined },
              ),
            ),
          }),
        ),
      ),
    }),
  ),
  enabled: t.Optional(t.Boolean({ default: false })),
  files: t.Optional(
    t.Array(
      t.Object({
        archive: t.Optional(
          t.Object({
            files: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
            size: t.Optional(t.String({ example: '5m' })),
          }),
        ),
        contents: t.Optional(
          t.Array(
            t.Object({
              facility: t.Optional(
                t.UnionEnum(
                  [
                    'any',
                    'authorization',
                    'conflict-log',
                    'change-log',
                    'daemon',
                    'dfc',
                    'kernel',
                    'interactive-commands',
                    'ftp',
                    'firewall',
                    'external',
                    'pfe',
                    'ntp',
                    'security',
                    'user',
                  ],
                  { default: undefined },
                ),
              ),
              severity: t.Optional(
                t.UnionEnum(
                  ['any', 'alert', 'emergency', 'critical', 'warning', 'info', 'notice', 'error'],
                  { default: undefined },
                ),
              ),
            }),
          ),
        ),
        explicit_priority: t.Optional(t.Boolean()),
        file: t.Optional(t.String({ example: 'file-name' })),
        match: t.Optional(t.String({ example: '!alarm|ntp|errors.crc_error[chan]' })),
        structured_data: t.Optional(t.Boolean()),
      }),
    ),
  ),
  network: t.Optional(
    t.String({
      description:
        'if source_address is configured, will use the vlan firstly otherwise use source_ip',
    }),
  ),
  send_to_all_servers: t.Optional(t.Boolean({ default: true })),
  servers: t.Optional(
    t.Array(
      t.Object({
        contents: t.Optional(
          t.Array(
            t.Object({
              facility: t.Optional(
                t.UnionEnum(
                  [
                    'any',
                    'authorization',
                    'conflict-log',
                    'change-log',
                    'daemon',
                    'dfc',
                    'kernel',
                    'interactive-commands',
                    'ftp',
                    'firewall',
                    'external',
                    'pfe',
                    'ntp',
                    'security',
                    'user',
                  ],
                  { default: undefined },
                ),
              ),
              severity: t.Optional(
                t.UnionEnum(
                  ['any', 'alert', 'emergency', 'critical', 'warning', 'info', 'notice', 'error'],
                  { default: undefined },
                ),
              ),
            }),
          ),
        ),
        explicit_priority: t.Optional(t.Boolean()),
        facility: t.Optional(
          t.UnionEnum(
            [
              'any',
              'authorization',
              'conflict-log',
              'change-log',
              'daemon',
              'dfc',
              'kernel',
              'interactive-commands',
              'ftp',
              'firewall',
              'external',
              'pfe',
              'ntp',
              'security',
              'user',
            ],
            { default: undefined },
          ),
        ),
        host: t.Optional(t.String({ example: 'syslogd.internal' })),
        match: t.Optional(t.String({ example: '!alarm|ntp|errors.crc_error[chan]' })),
        port: t.Optional(t.Integer({ maximum: 9007199254740991, default: 514 })),
        protocol: t.Optional(t.UnionEnum(['udp', 'tcp'], { default: 'udp' })),
        routing_instance: t.Optional(t.String({ example: 'routing-instance-name' })),
        severity: t.Optional(
          t.UnionEnum(
            ['any', 'alert', 'emergency', 'critical', 'warning', 'info', 'notice', 'error'],
            { default: undefined },
          ),
        ),
        source_address: t.Optional(
          t.String({
            description:
              'if source_address is configured, will use the vlan firstly otherwise use source_ip',
          }),
        ),
        structured_data: t.Optional(t.Boolean()),
        tag: t.Optional(t.String()),
      }),
    ),
  ),
  time_format: t.Optional(
    t.UnionEnum(['millisecond', 'year', 'year millisecond'], { default: undefined }),
  ),
  users: t.Optional(
    t.Array(
      t.Object({
        contents: t.Optional(
          t.Array(
            t.Object({
              facility: t.Optional(
                t.UnionEnum(
                  [
                    'any',
                    'authorization',
                    'conflict-log',
                    'change-log',
                    'daemon',
                    'dfc',
                    'kernel',
                    'interactive-commands',
                    'ftp',
                    'firewall',
                    'external',
                    'pfe',
                    'ntp',
                    'security',
                    'user',
                  ],
                  { default: undefined },
                ),
              ),
              severity: t.Optional(
                t.UnionEnum(
                  ['any', 'alert', 'emergency', 'critical', 'warning', 'info', 'notice', 'error'],
                  { default: undefined },
                ),
              ),
            }),
          ),
        ),
        match: t.Optional(t.String({ example: '"!alarm|ntp|errors.crc_error[chan]"' })),
        user: t.Optional(t.String({ example: '*' })),
      }),
    ),
  ),
})

export const TemplateSwitchMatchingSchema = t.Object(
  {
    enable: t.Optional(t.Boolean()),
    rules: t.Optional(
      t.Array(
        t.Object(
          {
            additional_config_cmds: t.Optional(t.Array(t.String())),
            match_role: t.Optional(t.String({ description: 'role to match' })),
            name: t.Optional(t.String()),
            port_config: t.Optional(t.Record(t.String(), JunosPortConfigSchema)),
            switch_mgmt: t.Optional(
              t.Object({
                ap_affinity_threshold: t.Optional(t.String({ example: '10' })),
                config_revert_timer: t.Optional(
                  t.Integer({ maximum: 9007199254740991, default: 10 }),
                ),
                dhcp_option_fqdn: t.Optional(
                  t.Boolean({
                    description: 'Enable to provide the FQDN with DHCP option 81',
                    default: false,
                  }),
                ),
                mxedge_proxy_host: t.Optional(t.String()),
                mxedge_proxy_port: t.Optional(
                  t.Integer({ maximum: 9007199254740991, default: 2222 }),
                ),
                use_mxedge_proxy: t.Optional(t.Boolean({ default: false })),
              }),
            ),
          },
          {
            additionalProperties: t.String({
              description:
                'property key define the type of matching, value is the string to match. e.g: `match_name[0:3]`, `match_name[2:6]`, `match_model`,  `match_model[0-6]`',
            }),
          },
        ),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { description: 'Switch template' },
)

export const NetworktemplateSchema = t.Object(
  {
    additional_config_cmds: t.Optional(t.Array(t.String())),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    dhcp_snooping: t.Optional(JunosDhcpSnoopingSchema),
    dns_servers: t.Optional(t.Array(t.String())),
    dns_suffix: t.Optional(t.Array(t.String())),
    extra_routes: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          { via: t.Optional(t.String({ description: 'Next-hop address' })) },
          { description: 'Property key is the destination CIDR or network name' },
        ),
      ),
    ),
    group_tags: t.Optional(t.Object({})),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mist_nac: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Boolean()), network: t.Optional(t.String()) },
        { description: 'enable mist_nac to use radsec' },
      ),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String()),
    networks: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          subnet: t.Optional(t.String({ example: '192.168.1.0/24' })),
          vlan_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
        }),
        { description: 'The property key is network name' },
      ),
    ),
    ntp_servers: t.Optional(t.Array(t.String())),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    port_usages: t.Optional(
      t.Object(
        { dynamic: t.Optional(JunosPortUsagesDynamicSchema) },
        {
          additionalProperties: JunosPortUsagesSchema,
          description: 'The property key is the port profile name',
        },
      ),
    ),
    radius_config: t.Optional(JunosRadiusConfigSchema),
    remote_syslog: t.Optional(RemoteSyslogSchema),
    snmp_config: t.Optional(JunosSnmpConfigSchema),
    switch_matching: t.Optional(TemplateSwitchMatchingSchema),
    switch_mgmt: t.Optional(
      t.Object({
        config_revert: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
        protect_re: t.Optional(t.Object({ enabled: t.Optional(t.Boolean({ default: false })) })),
        root_password: t.Optional(t.String()),
        tacacs: t.Optional(
          t.Object({
            acct_servers: t.Optional(
              t.Array(
                t.Object({
                  host: t.Optional(t.String()),
                  port: t.Optional(t.String()),
                  secret: t.Optional(t.String()),
                  timeout: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
                }),
              ),
            ),
            enabled: t.Optional(t.Boolean()),
            network: t.Optional(t.String()),
            tacplus_servers: t.Optional(
              t.Array(
                t.Object({
                  host: t.Optional(t.String()),
                  port: t.Optional(t.String()),
                  secret: t.Optional(t.String()),
                  timeout: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    vrf_config: t.Optional(t.Object({ enabled: t.Optional(t.Boolean({ default: false })) })),
    vrf_instances: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          extra_routes: t.Optional(
            t.Record(
              t.String(),
              t.Object({ via: t.Optional(t.String({ description: 'Next-hop address' })) }),
              { description: 'Property key is the destination CIDR (e.g. "10.0.0.0/8")' },
            ),
          ),
          networks: t.Optional(t.Array(t.String())),
        }),
        { description: 'Property key is the VRF name' },
      ),
    ),
  },
  { description: 'Network Template' },
)

export const NoteSchema = t.Object(
  { note: t.Optional(t.String({ description: 'Some text note describing the intent' })) },
  { title: 'note' },
)

export const OauthAppStatusSchema = t.Object({
  accounts: t.Optional(
    t.Array(
      t.Object({
        account_id: t.Optional(t.String({ description: 'Linked apps(zoom/teams) account id' })),
        error: t.Optional(
          t.String({
            description:
              'This error is provided only when the apps(zoom) account refresh token fails in the backend',
          }),
        ),
        last_status: t.Optional(
          t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
            description: 'Is the last data pull for apps(zoom/teams) account is successful or not',
          }),
        ),
        last_sync: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()])),
        linked_by: t.Optional(
          t.String({
            description: 'First name of the user who linked the apps(zoom/teams) account',
          }),
        ),
        name: t.Optional(
          t.String({
            description: 'Name of the company whose (zoom/teams) account mist has subscribed to',
          }),
        ),
      }),
      { description: 'List of linked apps(zoom/teams) account details' },
    ),
  ),
  authorization_url: t.Optional(
    t.String({ description: 'Only if `forward_url` is set in the request' }),
  ),
  linked: t.Optional(
    t.Boolean({
      description:
        'OAuth application linked status, is mist portal authorized with the OAuth appliation',
    }),
  ),
})

export const OrgSchema = t.Object(
  {
    alarmtemplate_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    allow_mist: t.Optional(t.Boolean({ default: true })),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    msp_id: t.ReadonlyOptional(t.Union([t.String({ format: 'uuid', readOnly: true }), t.Null()])),
    name: t.String(),
    orggroup_ids: t.Optional(t.Array(t.String({ format: 'uuid' }), { default: [] })),
    session_expiry: t.Optional(t.Number({ default: 1440 })),
  },
  {
    description:
      'An organization usualy represents a customer - which has inventories, licenses. An Organization can contain multiple sites. A site usually represents a deployment at the same location (a campus, an office).',
  },
)

export const OrgAutoRulesSchema = t.Object(
  {
    expression: t.Optional(
      t.Union([
        t.String({
          example: 'split(.)[1]',
          description:
            '"[0:3]"            // "abcdef" -> "abc"\n"split(.)[1]"      // "a.b.c" -> "b"\n"split(-)[1][0:3]" // "a1234-b5678-c90" -> "b56"  ',
        }),
        t.Null(),
      ]),
    ),
    model: t.Optional(t.String()),
    prefix: t.Optional(t.Union([t.String({ example: 'XX-' }), t.Null()])),
    src: t.UnionEnum(
      ['name', 'subnet', 'lldp_system_name', 'dns_suffix', 'model', 'lldp_port_desc'],
      { default: undefined },
    ),
    subnet: t.Optional(t.String()),
    suffix: t.Optional(t.Union([t.String({ example: '-YY' }), t.Null()])),
    value: t.Optional(t.String()),
  },
  { description: 'auto_rules in org settings' },
)

export const OrgDeviceUpgradeResponseSchema = t.Object(
  {
    enable_p2p: t.Optional(
      t.Boolean({ description: 'whether to allow local AP-to-AP FW upgrade' }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'whether to force upgrade when requested version is same as running version',
      }),
    ),
    id: t.Readonly(
      t.String({
        format: 'uuid',
        minLength: 1,
        description: 'unique id for the upgrade',
        readOnly: true,
      }),
    ),
    start_time: t.Optional(t.Number({ description: 'upgrade start time in epoch' })),
    status: t.Optional(
      t.UnionEnum(['created', 'in_progress', 'completed', 'canceled'], {
        description: 'status upgrade is in',
        default: undefined,
      }),
    ),
    strategy: t.Optional(
      t.Literal('big_bang', { description: 'upgrade strategy', default: 'big_bang' }),
    ),
    target_version: t.Optional(t.String({ minLength: 1, description: 'version to upgrade to' })),
    upgrades: t.Optional(
      t.Array(
        t.Object({
          site_id: t.Optional(t.String({ format: 'uuid' })),
          upgrade: t.Optional(
            t.Object({
              id: t.Optional(t.String({ format: 'uuid' })),
              start_time: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'upgrade start time in epoch',
                }),
              ),
              status: t.Optional(
                t.UnionEnum(['created', 'in_progress', 'completed', 'cancelled'], {
                  description: 'status upgrade is in',
                  default: undefined,
                }),
              ),
              targets: t.Optional(
                t.Object({
                  downloaded: t.Optional(
                    t.Array(t.String({ format: 'uuid' }), {
                      description: 'devices which have the firmware downloaded',
                    }),
                  ),
                  failed: t.Optional(
                    t.Array(t.String({ format: 'uuid' }), {
                      description: 'devices which have the failed to upgrade',
                    }),
                  ),
                  reboot_in_progress: t.Optional(
                    t.Array(t.String({ format: 'uuid' }), {
                      description: 'devices which are rebooting',
                    }),
                  ),
                  rebooted: t.Optional(
                    t.Array(t.String({ format: 'uuid' }), {
                      description: 'devices which have rebooted successfully',
                    }),
                  ),
                  scheduled: t.Optional(
                    t.Array(t.String({ format: 'uuid' }), {
                      description: 'devices which cloud has scheduled an upgrade',
                    }),
                  ),
                  skipped: t.Optional(
                    t.Array(t.String({ format: 'uuid' }), {
                      description:
                        'devices which have skipped upgrade since requested version was same as running version. Use `force` to always upgrade',
                    }),
                  ),
                  upgraded: t.Optional(
                    t.Array(t.String({ format: 'uuid' }), {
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
  { title: 'org_device_upgrade_response' },
)

export const OrgInfoSchema = t.Object(
  {
    alarmtemplate_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    allow_mist: t.Optional(t.Boolean({ default: true })),
    created_time: t.ReadonlyOptional(t.Number({ example: 1652905706, readOnly: true })),
    id: t.Readonly(
      t.String({ format: 'uuid', example: '2818e386-8dec-2562-9ede-5b8a0fbbdc71', readOnly: true }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ example: 1652905706, readOnly: true })),
    msp_id: t.Optional(
      t.String({ format: 'uuid', example: 'b9d42c2e-88ee-41f8-b798-f009ce7fe909' }),
    ),
    msp_logo_url: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        example: 'https://.../logo/b9d42c2e-88ee-41f8-b798-f009ce7fe909.jpeg',
        description: 'logo uploaded by the MSP with advanced tier, only present if provided',
        readOnly: true,
      }),
    ),
    msp_name: t.ReadonlyOptional(
      t.String({
        example: 'MSP',
        description: 'name of the msp the org belongs to',
        readOnly: true,
      }),
    ),
    name: t.String({ example: 'Org' }),
    orggroup_ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    session_expiry: t.Optional(t.Number({ example: 1440, default: 1440 })),
  },
  { description: '' },
)

export const TacacsSchema = t.Object({
  acct_servers: t.Optional(
    t.Array(
      t.Object({
        host: t.Optional(t.String()),
        port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        secret: t.Optional(t.String()),
        timeout: t.Optional(t.Integer({ minimum: 1, maximum: 90, default: 10 })),
      }),
    ),
  ),
  enabled: t.Optional(t.Boolean()),
  network: t.Optional(t.String({ description: 'which network the TACACS server resides' })),
  tacplus_servers: t.Optional(
    t.Array(
      t.Object({
        host: t.Optional(t.String()),
        port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        secret: t.Optional(t.String()),
        timeout: t.Optional(t.Integer({ minimum: 1, maximum: 90, default: 10 })),
      }),
    ),
  ),
})

export const SimpleAlertSchema = t.Object(
  {
    arp_failure: t.Optional(
      t.Object({
        client_count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
        duration: t.Optional(
          t.Integer({
            minimum: 5,
            maximum: 60,
            description: 'failing within minutes',
            default: 20,
          }),
        ),
        incident_count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
      }),
    ),
    dhcp_failure: t.Optional(
      t.Object({
        client_count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
        duration: t.Optional(
          t.Integer({
            minimum: 5,
            maximum: 60,
            description: 'failing within minutes',
            default: 10,
          }),
        ),
        incident_count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
      }),
    ),
    dns_failure: t.Optional(
      t.Object({
        client_count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
        duration: t.Optional(
          t.Integer({
            minimum: 5,
            maximum: 60,
            description: 'failing within minutes',
            default: 10,
          }),
        ),
        incident_count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 30 })),
      }),
    ),
  },
  {
    description:
      'Set of heuristic rules will be enabled when marvis subscription is not available.\nIt triggers when, in a Z minute window, there are more than Y distinct client encountring over X failures',
  },
)

export const OrgSettingSchema = t.Object(
  {
    auto_device_naming: t.Optional(
      t.Object({
        enable: t.Optional(t.Boolean()),
        rules: t.Optional(t.Union([t.Array(OrgAutoRulesSchema), t.Null()])),
      }),
    ),
    auto_deviceprofile_assignment: t.Optional(
      t.Object({
        enable: t.Optional(t.Boolean()),
        rules: t.Optional(t.Union([t.Array(OrgAutoRulesSchema), t.Null()])),
      }),
    ),
    auto_site_assignment: t.Optional(
      t.Object({
        enable: t.Optional(t.Boolean()),
        rules: t.Optional(t.Union([t.Array(OrgAutoRulesSchema), t.Null()])),
      }),
    ),
    blacklist_url: t.ReadonlyOptional(
      t.String({ example: 'https://papi.s3.amazonaws.com/blacklist/xxx...', readOnly: true }),
    ),
    cacerts: t.Optional(
      t.Array(
        t.String({
          example:
            '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
        }),
        { description: 'list of PEM-encoded ca certs' },
      ),
    ),
    celona: t.Optional(
      t.Object({
        api_key: t.Optional(t.String({ example: '$2a$04$OkaLCoJn6rDjR8ha.oduQVDST3.kJNIrte' })),
        api_prefix: t.Optional(t.String({ example: 'cc3273fcb016470e' })),
      }),
    ),
    cloudshark: t.Optional(
      t.Object({
        apitoken: t.Optional(t.String({ example: 'accbd6f10c6d05c3' })),
        url: t.Optional(
          t.String({
            example: 'https://cloudshark.hosted.domain',
            description: 'if using CS Enteprise',
          }),
        ),
      }),
    ),
    cradlepoint: t.Optional(
      t.Object({
        cp_api_id: t.Optional(t.String({ example: '84446d61-2206-4ea5-855a-0043f980be54' })),
        cp_api_key: t.Optional(t.String({ example: '79c329da9893e34099c7d8ad5cb9c941' })),
        ecm_api_id: t.Optional(t.String({ example: '73446d61-2206-4ea5-855a-0043f980be62' })),
        ecm_api_key: t.Optional(t.String({ example: '68b329da9893e34099c7d8ad5cb9c940' })),
      }),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    device_cert: t.Optional(
      t.Object(
        {
          cert: t.Optional(
            t.String({
              example:
                '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            }),
          ),
          key: t.Optional(t.String({ example: '-----BEGIN PRI...' })),
        },
        { description: 'common device cert, optional' },
      ),
    ),
    device_updown_threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 30,
        description:
          'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
        default: 0,
      }),
    ),
    disable_pcap: t.Optional(
      t.Boolean({
        description:
          'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
        default: false,
      }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    gateway_mgmt: t.Optional(
      t.Object({
        app_probing: t.Optional(
          t.Object({
            apps: t.Optional(
              t.Array(t.String(), { description: 'app-keys from /api/v1/const/applications' }),
            ),
          }),
        ),
        app_usage: t.Optional(t.Boolean()),
        tacacs: t.Optional(TacacsSchema),
      }),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    installer: t.Optional(
      t.Object({
        allow_all_devices: t.Optional(t.Boolean()),
        allow_all_sites: t.Optional(t.Boolean()),
        extra_site_ids: t.Optional(
          t.Array(t.String({ format: 'uuid', example: '4ac1dcf4-9d8b-7211-65c4-057819f0862b' })),
        ),
        grace_period: t.Optional(t.Number()),
      }),
    ),
    juniper: t.Optional(
      t.Object({
        accounts: t.Optional(
          t.Array(t.Object({ linked_by: t.Optional(t.String()), name: t.Optional(t.String()) })),
        ),
        customer_name: t.Optional(t.String()),
        linked: t.Optional(t.Boolean()),
      }),
    ),
    mgmt: t.Optional(
      t.Object(
        {
          mxtunnel_ids: t.Optional(
            t.Array(t.String({ format: 'uuid', example: '08cd7499-5841-51c8-e663-fb16b6f3b45e' }), {
              description: 'list of Mist Tunnels',
            }),
          ),
          use_mxtunnel: t.Optional(
            t.Boolean({
              description:
                'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
              default: false,
            }),
          ),
          use_wxtunnel: t.Optional(
            t.Boolean({
              description: 'whether to use wxtunnel for mgmt connectivity',
              default: false,
            }),
          ),
        },
        { description: 'management-related properties' },
      ),
    ),
    mist_nac: t.Optional(
      t.Object({
        cacerts: t.Optional(
          t.String({
            example:
              '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            description: 'the CA certs we use to verify client certs',
          }),
        ),
        default_idp_id: t.Optional(
          t.String({
            description:
              'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
          }),
        ),
        idps: t.Optional(
          t.Array(
            t.Object({
              id: t.ReadonlyOptional(
                t.String({ example: '4c441a74-d0de-32c4-78a7-a05e00d080ae', readOnly: true }),
              ),
              realm: t.Optional(
                t.Array(t.String({ example: 'abc' }), {
                  description:
                    'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
                }),
              ),
            }),
          ),
        ),
        server_cert: t.Optional(
          t.Object(
            {
              cert: t.Optional(
                t.String({
                  example:
                    '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                }),
              ),
              key: t.Optional(t.String({ example: '-----BEGIN PRI...' })),
            },
            { description: 'radius server cert to be presented in EAP TLS' },
          ),
        ),
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    msp_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mxedge_mgmt: t.Optional(MxedgeMgmtSchema),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    password_policy: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'whether the policy is enabled', default: false }),
          ),
          freshness: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 60,
              description: 'days, required if password policy is enabled',
            }),
          ),
          min_length: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'required password length',
              default: 8,
            }),
          ),
          requires_special_char: t.Optional(
            t.Boolean({ description: 'whether to require special character', default: false }),
          ),
          requires_two_factor_auth: t.Optional(
            t.Boolean({ description: 'whether to require two-factor auth', default: false }),
          ),
        },
        { description: 'password policy' },
      ),
    ),
    pcap: t.Optional(
      t.Object({
        bucket: t.Optional(t.String({ example: 'myorg-pcap' })),
        max_pkt_len: t.Optional(
          t.Integer({
            maximum: 128,
            example: 128,
            description: 'max_len of non-management packets to capture',
            default: 128,
          }),
        ),
      }),
    ),
    pcap_bucket_verified: t.Optional(t.Boolean()),
    remote_syslog: t.Optional(RemoteSyslogSchema),
    security: t.Optional(
      t.Object({
        disable_local_ssh: t.Optional(
          t.Boolean({
            description:
              'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
          }),
        ),
        fips_zeroize_password: t.Optional(
          t.String({
            example: 'NUKETHESITE',
            description: 'password required to zeroize devices (FIPS) on site level',
          }),
        ),
        limit_ssh_access: t.Optional(
          t.Boolean({
            description: 'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
            default: false,
          }),
        ),
      }),
    ),
    simple_alert: t.Optional(SimpleAlertSchema),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    switch_mgmt: t.Optional(
      t.Object({
        ap_affinity_threshold: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
            default: 12,
          }),
        ),
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'list of tags' })),
    ui_idle_timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 480,
        example: 10,
        description:
          'automatically logout the user when UI session is inactive. `0` means disabled',
        default: 0,
      }),
    ),
    vpn_options: t.Optional(
      t.Object({ as_base: t.Optional(t.Integer({ minimum: 1, maximum: 4294967295 })) }),
    ),
  },
  { description: 'Org Settings' },
)

export const OrggroupSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    msp_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    name: t.String(),
    org_ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: 'Organizations Group' },
)

export const PortalTemplateSchema = t.Object(
  {
    accessCodeAlternateEmail: t.Optional(
      t.String({ description: '“Please provide valid alternate email”' }),
    ),
    alignment: t.Optional(
      t.String({ description: 'defines alignment on portal. “left” is default.' }),
    ),
    authButtonAmazon: t.Optional(t.String({ description: 'label for Amazon auth button' })),
    authButtonAzure: t.Optional(t.String({ description: 'label for Azure auth button' })),
    authButtonEmail: t.Optional(t.String({ description: 'label for Email auth button' })),
    authButtonFacebook: t.Optional(t.String({ description: 'label for Facebook auth button' })),
    authButtonGoogle: t.Optional(t.String({ description: 'label for Google auth button' })),
    authButtonMicrosoft: t.Optional(t.String({ description: 'label for Microsoft auth button' })),
    authButtonPassphrase: t.Optional(t.String({ description: 'label for passphrase auth button' })),
    authButtonSms: t.Optional(t.String({ description: 'label for SMS auth button' })),
    authButtonSponsor: t.Optional(t.String({ description: 'label for Sponsor auth button' })),
    authLabel: t.Optional(t.String({ description: '“Connect to WiFi with”' })),
    backLink: t.Optional(t.String({ description: 'label of the link to go back to /logon' })),
    color: t.Optional(t.String({ description: '“#1074bc”' })),
    colorDark: t.Optional(t.String({ description: '“#0b5183”' })),
    colorLight: t.Optional(t.String({ description: '“#3589c6”' })),
    company: t.Optional(
      t.Boolean({ description: 'whether company field is required', default: false }),
    ),
    companyError: t.Optional(t.String({ description: 'error message when company not provided' })),
    companyLabel: t.Optional(t.String({ description: 'label of company field' })),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    email: t.Optional(
      t.Boolean({ description: 'whether email field is required', default: false }),
    ),
    emailAccessDomainError: t.Optional(
      t.String({
        description:
          'error message when a user has valid social login but doesn’t match specified email domains.',
      }),
    ),
    emailCancel: t.Optional(t.String({ description: '“Cancel”' })),
    emailCodeError: t.Optional(t.String({ description: '“Please provide valid alternate email”' })),
    emailError: t.Optional(t.String({ description: 'error message when email not provided' })),
    emailFieldLabel: t.Optional(t.String({ description: '“Enter your email address”' })),
    emailLabel: t.Optional(t.String({ description: 'label of email field' })),
    emailMessage: t.Optional(
      t.String({
        description:
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      }),
    ),
    emailSubmit: t.Optional(t.String({ description: '“Send Access Code”' })),
    emailTitle: t.Optional(t.String({ description: '“Sign in with Email”' })),
    field1: t.Optional(t.Boolean({ description: 'whether to ask field1' })),
    field1Error: t.Optional(t.String({ description: 'error message when field1 not provided' })),
    field1Label: t.Optional(t.String({ description: 'label of field1' })),
    field1Required: t.Optional(t.Boolean({ description: 'whether field1 is required field' })),
    field2: t.Optional(t.Boolean({ description: 'whether to ask field2' })),
    field2Error: t.Optional(t.String({ description: 'error message when field2 not provided' })),
    field2Label: t.Optional(t.String({ description: 'label of field2' })),
    field2Required: t.Optional(t.Boolean({ description: 'whether field2 is required field' })),
    field3: t.Optional(t.Boolean({ description: 'whether to ask field3' })),
    field3Error: t.Optional(t.String({ description: 'error message when field3 not provided' })),
    field3Label: t.Optional(t.String({ description: 'label of field3' })),
    field3Required: t.Optional(t.Boolean({ description: 'whether field3 is required field' })),
    field4: t.Optional(t.Boolean({ description: 'whether to ask field4' })),
    field4Error: t.Optional(t.String({ description: 'error message when field4 not provided' })),
    field4Label: t.Optional(t.String({ description: 'label of field4' })),
    field4Required: t.Optional(t.Boolean({ description: 'whether field4 is required field' })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    message: t.Optional(t.String({ description: '“Please enjoy the complimentary Wifi”' })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.Boolean({ description: 'whether name field is required', default: false })),
    nameError: t.Optional(t.String({ description: 'error message when name not provided' })),
    nameLabel: t.Optional(t.String({ description: 'label of name field' })),
    optout: t.Optional(
      t.Boolean({ description: 'whether to display “Do Not Store My Personal Information”' }),
    ),
    optoutLabel: t.Optional(
      t.String({ description: 'label for “Do Not Store My Personal Information”' }),
    ),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    pageTitle: t.String({ description: '“Welcome”' }),
    passphraseCancel: t.Optional(t.String({ description: '“Cancel”' })),
    passphraseError: t.Optional(
      t.String({ description: 'error message when invalid passphrase is provided' }),
    ),
    passphraseLabel: t.Optional(t.String({ description: 'Passphrase' })),
    passphraseMessage: t.Optional(t.String({ description: '“Login using passphrase”' })),
    passphraseSubmit: t.Optional(t.String({ description: '“Sign in”' })),
    passphraseTitle: t.Optional(t.String({ description: 'Title for passphrase details page' })),
    poweredBy: t.Optional(
      t.Boolean({ description: 'whether to show “Powered by Mist”', default: true }),
    ),
    requiredFieldLabel: t.Optional(t.String({ description: 'label to denote required field' })),
    signInLabel: t.Optional(t.String({ description: 'label of the button to /signin' })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    smsCarrierDefault: t.Optional(t.String({ description: '“Please Select”' })),
    smsCarrierError: t.Optional(t.String({ description: '“Please select a mobile carrier”' })),
    smsCarrierFieldLabel: t.Optional(
      t.String({ description: 'label for mobile carrier drop-down list' }),
    ),
    smsCodeCancel: t.Optional(
      t.String({ description: 'Label for cancel confirmation code submission' }),
    ),
    smsCodeError: t.Optional(
      t.String({ description: 'error message when confirmation code is invalid' }),
    ),
    smsCodeFieldLabel: t.Optional(t.String({ description: '“Confirmation Code”' })),
    smsCodeMessage: t.Optional(t.String({ description: '“Enter the confirmation code”' })),
    smsCodeSubmit: t.Optional(
      t.String({ description: 'Label for confirmation code submit button' }),
    ),
    smsCodeTitle: t.Optional(t.String({ description: '“Access Code”' })),
    smsCountryFieldLabel: t.Optional(t.String({ description: '“Country Code”' })),
    smsCountryFormat: t.Optional(t.String({ description: '“+1”' })),
    smsHaveAccessCode: t.Optional(
      t.String({ description: 'Label for checkbox to specify that the user has access code' }),
    ),
    smsMessageFormat: t.Optional(
      t.String({
        description:
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      }),
    ),
    smsNumberCancel: t.Optional(
      t.String({ description: 'label for canceling mobile details for SMS auth' }),
    ),
    smsNumberError: t.Optional(t.String({ description: '“Invalid Mobile Number”' })),
    smsNumberFieldLabel: t.Optional(
      t.String({ description: 'label for field to provide mobile number' }),
    ),
    smsNumberFormat: t.Optional(t.String({ description: '“2125551212 (digits only)”' })),
    smsNumberMessage: t.Optional(
      t.String({
        description:
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      }),
    ),
    smsNumberSubmit: t.Optional(
      t.String({ description: 'label for submit button for code generation' }),
    ),
    smsNumberTitle: t.Optional(t.String({ description: 'Title for phone number details' })),
    smsUsernameFormat: t.Optional(t.String({ description: '“username”' })),
    smsValidityDuration: t.Optional(
      t.Number({
        description: 'how long confirmation code should be considered valid (in minutes)',
      }),
    ),
    sponsorBackLink: t.Optional(t.String({ description: '“Go back and edit request form”' })),
    sponsorCancel: t.Optional(t.String({ description: '“Cancel”' })),
    sponsorEmail: t.Optional(t.String({ description: 'label for Sponsor Email' })),
    sponsorEmailError: t.Optional(
      t.String({ description: '“Please provide valid sponsor email”' }),
    ),
    sponsorEmailTemplate: t.Optional(
      t.String({
        description: '“html template to replace/override default sponsor email template”',
      }),
    ),
    sponsorInfoApproved: t.Optional(t.String({ description: '“Your request was approved by”' })),
    sponsorInfoDenied: t.Optional(t.String({ description: '“Your request was denied by”' })),
    sponsorInfoPending: t.Optional(
      t.String({ description: '“Your notification has been sent to”' }),
    ),
    sponsorName: t.Optional(t.String({ description: 'label for Sponsor Name' })),
    sponsorNameError: t.Optional(t.String({ description: '“Please provide sponsor’s name”' })),
    sponsorNotePending: t.Optional(
      t.String({ description: '“Please wait for them to acknowledge.”' }),
    ),
    sponsorStatusApproved: t.Optional(
      t.String({ description: 'text to display if sponsor approves request' }),
    ),
    sponsorStatusDenied: t.Optional(
      t.String({ description: 'text to display when sponsor denies request' }),
    ),
    sponsorStatusPending: t.Optional(
      t.String({ description: 'text to display if request is still pending' }),
    ),
    sponsorSubmit: t.Optional(
      t.String({ description: 'submit button label to notify sponsor about guest request' }),
    ),
    tos: t.Optional(t.Boolean({ default: true })),
    tosAcceptLabel: t.Optional(
      t.String({ description: 'prefix of the label of the link to go to /tos' }),
    ),
    tosError: t.Optional(t.String({ description: 'error message when tos not accepted' })),
    tosLink: t.Optional(t.String({ description: 'label of the link to go to /tos' })),
    tosText: t.Optional(t.String({ description: 'text of the Terms of Service' })),
  },
  { description: 'Portal Template' },
)

export const PskSchema = t.Object(
  {
    admin_sso_id: t.ReadonlyOptional(
      t.String({ description: 'sso id for psk created from psk portal', readOnly: true }),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    email: t.Optional(t.String({ description: 'email to send psk expiring notifications to' })),
    expire_time: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1614990263,
          description:
            'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    expiry_notification_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      }),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mac: t.Optional(
      t.String({
        description: 'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
      }),
    ),
    max_usage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
        default: 0,
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String(),
    note: t.Optional(t.String()),
    notify_expiry: t.Optional(
      t.Boolean({
        description:
          'If set to true, reminder notification will be sent when psk is about to expire',
        default: false,
      }),
    ),
    notify_on_create_or_edit: t.Optional(
      t.Boolean({
        description: 'If set to true, notification will be sent when psk is created or edited',
      }),
    ),
    old_passphrase: t.Optional(
      t.String({ description: 'previous passphrase of the PSK if it has been rotated' }),
    ),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    passphrase: t.String({
      minLength: 8,
      maxLength: 64,
      description: 'passphrase of the PSK (8-63 character or 64 in hex)',
    }),
    role: t.Optional(t.String({ minLength: 0, maxLength: 32 })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    ssid: t.String({ description: 'SSID this PSK should be applicable to' }),
    usage: t.Optional(t.UnionEnum(['multi', 'single'], { default: 'multi' })),
    vlan_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'VLAN for this PSK key' }),
    ),
  },
  { description: 'PSK' },
)

export const PskPortalSchema = t.Object({
  auth: t.Optional(
    t.UnionEnum(['sso', 'sponsor'], {
      description: 'Note: `sponsor` not yet available',
      default: 'sso',
    }),
  ),
  bg_image_url: t.Optional(t.String()),
  cleanup_psk: t.Optional(
    t.Boolean({
      description: 'used to cleanup exited psk when portal delete or ssid changed',
      default: false,
    }),
  ),
  created_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  expire_time: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'unit min' })),
  expiry_notification_time: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
    }),
  ),
  hide_psks_created_by_other_admins: t.Optional(
    t.Boolean({ description: 'only if `type`==`admin`', default: false }),
  ),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  max_usage: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '`max_usage`==`0` means unlimited',
      default: 0,
    }),
  ),
  modified_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.String(),
  notify_expiry: t.Optional(
    t.Boolean({
      description: 'If set to true, reminder notification will be sent when psk is about to expire',
    }),
  ),
  notify_on_create_or_edit: t.Optional(t.Boolean({ default: false })),
  org_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  passphrase_rules: t.Optional(
    t.Object({
      alphaberts_enabled: t.Optional(t.Boolean({ default: true })),
      length: t.Optional(t.Integer({ minimum: 8, maximum: 63 })),
      max_length: t.Optional(
        t.Integer({
          minimum: 8,
          maximum: 63,
          description:
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
        }),
      ),
      min_length: t.Optional(
        t.Integer({
          minimum: 8,
          maximum: 63,
          description:
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
        }),
      ),
      numerics_enabled: t.Optional(t.Boolean({ default: true })),
      symbols: t.Optional(t.String({ example: '()[]{}_%@#&$' })),
      symbols_enabled: t.Optional(t.Boolean({ default: true })),
    }),
  ),
  required_fields: t.Optional(
    t.Array(t.String(), {
      description: 'what information to ask for (email is required by default)',
    }),
  ),
  role: t.Optional(t.String()),
  ssid: t.String({ description: 'intended SSID' }),
  sso: t.Optional(
    t.Object(
      {
        allowed_roles: t.Optional(
          t.Array(t.String(), {
            description:
              '// allowed roles for accessing psk portal, if none, any role is permitted',
          }),
        ),
        idp_cert: t.Optional(t.String()),
        idp_sign_algo: t.Optional(t.String()),
        idp_sso_url: t.Optional(t.String()),
        issuer: t.Optional(t.String()),
        nameid_format: t.Optional(t.String()),
        role_mapping: t.Optional(
          t.Record(t.String(), t.String(), {
            description: 'Property key is the role name, property value is the SSO Attribute',
          }),
        ),
        use_sso_role_for_psk_role: t.Optional(
          t.Boolean({ description: 'if enabled, the `role` above will be ignored' }),
        ),
      },
      { description: 'if `auth`==`sso`' },
    ),
  ),
  template_url: t.Optional(t.String({ description: 'UI customization' })),
  thumbnail_url: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(['byod', 'admin'], { description: 'for personal psk portal', default: undefined }),
  ),
  vlan_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ResponseInventorySchema = t.Object(
  {
    added: t.Optional(t.Array(t.String())),
    duplicated: t.Optional(t.Array(t.String())),
    error: t.Optional(t.Array(t.String())),
    inventory_added: t.Optional(
      t.Array(
        t.Object({
          mac: t.String(),
          magic: t.String(),
          model: t.String(),
          serial: t.String(),
          type: t.String(),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    inventory_duplicated: t.Optional(
      t.Array(
        t.Object({
          mac: t.String(),
          magic: t.String(),
          model: t.String(),
          serial: t.String(),
          type: t.String(),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { readOnly: true },
)

export const RfdiagSchema = t.Object(
  {
    duration: t.Optional(
      t.Integer({
        maximum: 180,
        description: 'recording length in seconds, max is 180. Default value is also 180.',
        default: 180,
      }),
    ),
    mac: t.Optional(t.String({ description: 'if `type`==`client` or `asset`, mac of the device' })),
    name: t.String({
      description:
        'name of the recording, the name of the sdk client would be a good default choice',
    }),
    sdkclient_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'if `type`==`sdkclient`, sdkclient_id of this recording',
      }),
    ),
    type: t.UnionEnum(['sdkclient', 'client', 'asset'], {
      description: 'sdkclient / client/ asset',
      default: undefined,
    }),
  },
  { description: 'RF Diag' },
)

export const RfdiagResponseSchema = t.Array(
  t.Object({
    asset_id: t.Optional(
      t.String({ format: 'uuid', description: 'if `type`==`asset`, id of the asset' }),
    ),
    asset_name: t.Optional(t.String({ description: 'if `type`==`asset`, name of the asset' })),
    client_name: t.Optional(
      t.String({ description: 'if `type`==`client`, hostname of the client' }),
    ),
    duration: t.Integer({
      maximum: 9007199254740991,
      description: 'recording length in seconds, max is 120',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      description: 'timestamp of end of recording',
    }),
    frame_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of frames in the output',
    }),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    mac: t.Optional(t.String({ description: 'if `type`==`client` or `asset`, mac of the device' })),
    map_id: t.String({ format: 'uuid' }),
    name: t.String(),
    next: t.Optional(
      t.String({
        description: 'Optional. id of the next recoding if present. Only valid for site survey.',
      }),
    ),
    raw_events: t.String({
      description: 'URL to a JSON file that contains array of raw location diag events',
    }),
    ready: t.Boolean({ description: 'whether it’s ready for playback' }),
    sdkclient_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'if `type`==`sdkclient`, sdkclient_id of this recording',
      }),
    ),
    sdkclient_name: t.Optional(
      t.String({ description: 'if `type`==`sdkclient`, name of the sdkclient' }),
    ),
    sdkclient_uuid: t.Optional(
      t.String({ format: 'uuid', description: 'if `type`==`sdkclient`, device_id of sdkclient' }),
    ),
    start_time: t.Integer({
      maximum: 9007199254740991,
      description: 'timestamp of the recording (the start)',
    }),
    type: t.UnionEnum(['sdkclient', 'client', 'asset'], {
      description: 'sdkclient / client / asset',
      default: undefined,
    }),
    url: t.String({
      description:
        'URL to a JSON file that contains an array of frames, each frame is the same format',
    }),
  }),
  { minItems: 1, uniqueItems: true, description: 'RF Diag response' },
)

export const RftemplateSchema = t.Object(
  {
    ant_gain_24: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ant_gain_5: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_24: t.Optional(ApRadioBandSchema),
    band_24_usage: t.Optional(
      t.UnionEnum(['24', '5', 'auto'], {
        description:
          'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
        default: '24',
      }),
    ),
    band_5: t.Optional(ApRadioBandSchema),
    band_5_on_24_radio: t.Optional(ApRadioBandSchema),
    country_code: t.Optional(
      t.String({
        description:
          'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
      }),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    model_specific: t.Optional(
      t.Record(
        t.String(),
        t.Object({ band_24: t.Optional(ApRadioBandSchema), band_5: t.Optional(ApRadioBandSchema) }),
        {
          description:
            'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
        },
      ),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String({ description: 'The name of the RF template' }),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    scanning_enabled: t.Optional(t.Boolean({ description: 'whether scanning radio is enabled' })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  },
  { description: 'RF Template' },
)

export const RrmBandSchema = t.Object(
  {
    bandwidth: t.Optional(
      t.UnionEnum([20, 40, 80, 160], { description: 'proposed bandwidth', default: undefined }),
    ),
    channel: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'proposed channel' })),
    curr_bandwidht: t.Optional(
      t.UnionEnum([20, 40, 80, 160], { description: 'current bandwidth', default: undefined }),
    ),
    curr_channel: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'current channel' }),
    ),
    curr_power: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'current tx power' }),
    ),
    curr_usage: t.Optional(t.String({ minLength: 1, description: 'current radio band' })),
    power: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'proposed tx power' })),
    usage: t.Optional(t.String({ minLength: 1, description: 'proposed radio band' })),
  },
  { description: '' },
)

export const RrmBandMetricSchema = t.Object(
  {
    cochannel_neighbors: t.Number({ description: 'average number of co-channel neighbors' }),
    density: t.Number({
      minimum: 0,
      maximum: 1,
      description:
        'defined by how APs can hear from one and another, 0 - 1 (everyone can hear everyone)',
    }),
    neighbors: t.Number({ description: 'average number of neighbors' }),
    noise: t.Number({ description: 'average noise in dBm' }),
  },
  { description: '' },
)

export const RrmSchema = t.Object(
  {
    band_24: t.Record(t.String(), RrmBandSchema, {
      description: 'proposal on band 2.4G, key is ap_id, value is the proposal',
    }),
    band_24_metric: RrmBandMetricSchema,
    band_5: t.Record(t.String(), RrmBandSchema, {
      description: 'proposal on band 5G, key is ap_id, value is the proposal',
    }),
    band_5_metric: RrmBandMetricSchema,
    band_6: t.Optional(
      t.Record(t.String(), RrmBandSchema, {
        description: 'proposal on band 6G, key is ap_id, value is the proposal',
      }),
    ),
    band_6_metric: t.Optional(RrmBandMetricSchema),
    rftemplate: RftemplateSchema,
    rftemplate_id: t.String({ format: 'uuid' }),
    rftemplate_name: t.String(),
    status: t.UnionEnum(['unknown', 'updating', 'ready'], { default: undefined }),
    timestamp: t.Number({ description: 'time where the status was updated' }),
  },
  { description: 'RRM' },
)

export const RssizoneSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    devices: t.Array(
      t.Object({
        device_id: t.String({ format: 'uuid' }),
        rssi: t.Integer({ maximum: 9007199254740991, description: 'RSSI threshold' }),
      }),
      {
        uniqueItems: true,
        description: 'List of devices and the respective RSSI values to be considered in the zone',
      },
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String({ description: 'The name of the zone' })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  },
  { description: 'RSSI Zone' },
)

export const SdkinviteSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    enabled: t.Optional(t.Boolean({ default: true })),
    expire_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String({ description: 'name, will show up in mobile' }),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    quota: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'number of time this invite can be used',
      }),
    ),
    quota_limited: t.Optional(
      t.Boolean({ description: 'whether quota limiting is enabled', default: false }),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  },
  { description: 'SDK invite' },
)

export const SdktemplateSchema = t.Object(
  {
    bg_image: t.Optional(t.String()),
    btn_flr_bgcolor: t.Optional(t.String()),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    default: t.Optional(
      t.Boolean({
        description: 'whether this is the default template when there are multiple templates',
      }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    header_txt: t.Optional(t.String()),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String({ description: 'name for identification purpose' }),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    search_txtcolor: t.Optional(t.String()),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    welcome_msg: t.Optional(t.String()),
  },
  { description: 'SDK Template' },
)

export const WlanAirwatchSchema = t.Object(
  {
    api_key: t.Optional(t.String({ description: 'API Key' })),
    console_url: t.Optional(t.String({ description: 'console URL' })),
    enabled: t.Optional(t.Boolean()),
    password: t.Optional(t.String({ description: 'password' })),
    username: t.Optional(t.String({ description: 'username' })),
  },
  { description: 'airwatch wlan settings' },
)

export const WlanAppQosSchema = t.Object(
  {
    apps: t.Optional(
      t.Object({
        'skype-business-video': t.Optional(
          t.Object({
            dscp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            dst_subnet: t.Optional(t.String()),
            src_subnet: t.Optional(t.String()),
          }),
        ),
        'skype-business-voice': t.Optional(
          t.Object({ dscp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
        ),
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    others: t.Optional(
      t.Array(
        t.Object({
          dscp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          dst_subnet: t.Optional(t.String()),
          port_ranges: t.Optional(t.String()),
          protocol: t.Optional(t.String()),
          src_subnet: t.Optional(t.String()),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
  },
  { description: 'app qos wlan settings' },
)

export const WlanAuthSchema = t.Object(
  {
    anticlog_threshold: t.Optional(
      t.Integer({
        minimum: 16,
        maximum: 32,
        description: 'SAE anti-clogging token threshold',
        default: 16,
      }),
    ),
    eap_reauth: t.Optional(
      t.Boolean({
        description: 'whether to trigger EAP reauth when the session ends',
        default: false,
      }),
    ),
    enable_mac_auth: t.Optional(
      t.Boolean({
        description: 'whether to enable MAC Auth, uses the same auth_servers',
        default: false,
      }),
    ),
    key_idx: t.Optional(
      t.Integer({ minimum: 1, maximum: 4, description: 'when type=wep', default: 1 }),
    ),
    keys: t.Optional(
      t.Array(t.Union([t.String(), t.Null()]), {
        description:
          'when type=wep, four 10-character or 26-character hex string, null can be used. All keys, if provided, have to be in the same length',
      }),
    ),
    multi_psk_only: t.Optional(
      t.Boolean({ description: 'whether to only use multi_psk', default: false }),
    ),
    owe: t.Optional(t.String()),
    pairwise: t.Optional(
      t.Array(t.Union([t.String(), t.Null()]), {
        description:
          'when type=psk / eap, one or more of wpa2-ccmp / wpa1-tkip / wpa1-ccmp / wpa2-tkip',
        default: ['wpa2-ccmp'],
      }),
    ),
    private_wlan: t.Optional(
      t.Boolean({
        description: 'whether private wlan is enabled. only applicable to multi_psk mode',
      }),
    ),
    psk: t.Optional(
      t.Union([
        t.String({
          minLength: 8,
          maxLength: 64,
          description: 'when type=psk, 8-64 characters, or 64 hex characters',
        }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(['open', 'psk', 'wep', 'eap', 'psk-tkip', 'psk-wpa2-tkip'], {
      default: 'open',
    }),
    wep_as_secondary_auth: t.Optional(t.Boolean({ description: 'enable WEP as secondary auth' })),
  },
  { description: 'authentication wlan settings' },
)

export const WlanBonjourSchema = t.Object(
  {
    additional_vlan_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        'additional VLAN IDs (on the LAN side or from other WLANs) should we be forwarding bonjour queries/responses',
    }),
    enabled: t.Optional(
      t.Boolean({
        description:
          'whether to enable bonjour for this WLAN. Once enabled, limit_bcast is assumed true, allow_mdns is assumed false',
        default: false,
      }),
    ),
    services: t.Record(
      t.String(),
      t.Object({
        disable_local: t.Optional(
          t.Boolean({
            description:
              'whether to prevent wireless clients to discover bonjour devices on the same WLAN',
            default: false,
          }),
        ),
        radius_groups: t.Optional(
          t.Array(t.String(), {
            description: 'optional, if the service is further restricted for certain RADIUS groups',
          }),
        ),
        scope: t.Optional(
          t.String({
            description:
              'how bonjour services should be discovered for the same WLAN, same_site (default) / same_map / same_ap',
          }),
        ),
      }),
      { description: 'what services are allowed' },
    ),
  },
  { description: 'bonjour gateway wlan settings' },
)

export const WlanCiscoCwaSchema = t.Object(
  {
    allowed_hostnames: t.Optional(
      t.Array(t.String(), {
        description: 'list of hostnames without http(s):// (matched by substring)',
      }),
    ),
    allowed_subnets: t.Optional(t.Array(t.String(), { description: 'list of CIDRs' })),
    blocked_subnets: t.Optional(
      t.Array(t.String({ example: '192.168.0.0/16' }), { description: 'list of blocked CIDRs' }),
    ),
    enabled: t.Optional(t.Boolean({ default: false })),
  },
  {
    description:
      'Cisco CWA (central web authentication) required RADIUS with COA in order to work. See CWA: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/115732-central-web-auth-00.html\n',
  },
)

export const WlanHotspot20Schema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'whether to enable hotspot 2.0 config' })),
    operators: t.Optional(
      t.Array(t.String(), {
        description:
          'list of operators to support, options: att, google, tmobile, charter, boingo, hughes_systique, single_digits, global_reach',
      }),
    ),
    venue_name: t.Optional(t.String({ description: 'venue name, default is site name' })),
  },
  { description: 'hostspot 2.0 wlan settings' },
)

export const WlanPortalSchema = t.Object(
  {
    amazon_client_id: t.Optional(
      t.Union([
        t.String({
          description:
            'amazon OAuth2 client id. This is optional. If not provided, it will use a default one.',
        }),
        t.Null(),
      ]),
    ),
    amazon_client_secret: t.Optional(
      t.Union([
        t.String({
          description:
            'amazon OAuth2 client secret. If amazon_client_id was provided, provide a correspoinding value. Else leave blank.',
        }),
        t.Null(),
      ]),
    ),
    amazon_email_domains: t.Optional(
      t.Array(t.String(), {
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      }),
    ),
    amazon_enabled: t.Optional(
      t.Boolean({ description: 'whether amazon is enabled as a login method' }),
    ),
    auth: t.Optional(
      t.Union([
        t.UnionEnum(['none', 'email', 'external', 'sso'], {
          description: 'authentication scheme',
          default: 'none',
        }),
        t.Null(),
      ]),
    ),
    azure_client_id: t.Optional(
      t.Union([t.String({ description: 'azure active directory app client id' }), t.Null()]),
    ),
    azure_client_secret: t.Optional(
      t.Union([t.String({ description: 'azure active directory app client secret' }), t.Null()]),
    ),
    azure_enabled: t.Optional(
      t.Boolean({ description: 'whether Azure Active Directory is enabled as a login method' }),
    ),
    azure_tenant_id: t.Optional(
      t.Union([t.String({ description: 'azure active directory tenant id.' }), t.Null()]),
    ),
    broadnet_password: t.Optional(t.String({ description: 'when `sms_provider`==`broadnet`' })),
    broadnet_sid: t.Optional(t.String({ description: 'when `sms_provider`==`broadnet`' })),
    broadnet_user_id: t.Optional(t.String({ description: 'when `sms_provider`==`broadnet`' })),
    bypass_when_cloud_down: t.Optional(
      t.Boolean({
        description:
          'whether to bypass the guest portal when cloud not reachable (and apply the default policies)',
        default: false,
      }),
    ),
    clickatell_api_key: t.Optional(t.String({ description: 'when `sms_provider`==`clickatell`' })),
    cross_site: t.Optional(
      t.Boolean({
        description:
          'whether to allow guest to roam between sites of same org without reauthentication',
        default: false,
      }),
    ),
    email_enabled: t.Optional(
      t.Boolean({
        description: 'whether email (access code verification) is enabled as a login method',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'whether guest portal is enabled', default: false }),
    ),
    expire: t.Optional(
      t.Number({ description: 'how long to remain authorized, in minutes', default: 1440 }),
    ),
    external_portal_url: t.Optional(
      t.String({
        description:
          'external portal URL (e.g. https://host/url) where we can append our query parameters to',
      }),
    ),
    facebook_client_id: t.Optional(
      t.Union([
        t.String({
          description:
            'facebook OAuth2 app id. This is optional. If not provided, it will use a default one.',
        }),
        t.Null(),
      ]),
    ),
    facebook_client_secret: t.Optional(
      t.Union([
        t.String({
          description:
            'facebook OAuth2 app secret. If facebook_client_id was provided, provide a correspoinding value. Else leave blank.',
        }),
        t.Null(),
      ]),
    ),
    facebook_email_domains: t.Optional(
      t.Array(t.String(), {
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      }),
    ),
    facebook_enabled: t.Optional(
      t.Boolean({ description: 'whether facebook is enabled as a login method' }),
    ),
    forward: t.Optional(
      t.Boolean({
        description: 'whether to forward the user to another URL after authorized',
        default: false,
      }),
    ),
    forward_url: t.Optional(
      t.Union([t.String({ description: 'the URL to forward the user to' }), t.Null()]),
    ),
    google_client_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Google OAuth2 app id. This is optional. If not provided, it will use a default one.',
        }),
        t.Null(),
      ]),
    ),
    google_client_secret: t.Optional(
      t.Union([
        t.String({
          description:
            'Google OAuth2 app secret. If google_client_id was provided, provide a correspoinding value. Else leave blank.',
        }),
        t.Null(),
      ]),
    ),
    google_email_domains: t.Optional(
      t.Array(t.String(), {
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      }),
    ),
    google_enabled: t.Optional(
      t.Boolean({ description: 'whether google is enabled as login method' }),
    ),
    gupshup_password: t.Optional(t.String({ description: 'when `sms_provider`==`gupshup`' })),
    gupshup_userid: t.Optional(t.String({ description: 'when `sms_provider`==`gupshup`' })),
    microsoft_client_id: t.Optional(
      t.Union([
        t.String({
          description:
            'microsoft 365 OAuth2 client id. This is optional. If not provided, it will use a default one.',
        }),
        t.Null(),
      ]),
    ),
    microsoft_client_secret: t.Optional(
      t.Union([
        t.String({
          description:
            'microsoft 365 OAuth2 client secret. If microsoft_client_id was provided, provide a correspoinding value. Else leave blank.',
        }),
        t.Null(),
      ]),
    ),
    microsoft_email_domains: t.Optional(
      t.Array(t.String(), {
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      }),
    ),
    microsoft_enabled: t.Optional(
      t.Boolean({ description: 'whether microsoft 365 is enabled as a login method' }),
    ),
    passphrase_enabled: t.Optional(t.Boolean({ description: 'whether password is enabled' })),
    password: t.Optional(t.Union([t.String({ description: 'passphrase' }), t.Null()])),
    portal_allowed_hostnames: t.Optional(
      t.String({ description: 'list of hostnames without http(s):// (matched by substring)' }),
    ),
    portal_allowed_subnets: t.Optional(t.String({ description: 'list of CIDRs' })),
    portal_api_secret: t.Optional(
      t.String({
        description:
          'api secret (auto-generated) that can be used to sign guest authorization requests',
      }),
    ),
    portal_denied_hostnames: t.Optional(
      t.String({
        description:
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      }),
    ),
    portal_image: t.Optional(t.String({ description: 'Url of portal background image' })),
    portal_sso_url: t.Optional(t.String({ description: 'for SAML, this is used as the ACS URL' })),
    predefined_sponsors_enabled: t.Optional(
      t.Boolean({
        description:
          'whether to show list of sponsor emails mentioned in `sponsors` object as a dropdown. If both `sponsor_notify_all` and `predefined_sponsors_enabled` are false, behaviour is acc to `sponsor_email_domains\\',
        default: true,
      }),
    ),
    privacy: t.Optional(t.Boolean()),
    puzzel_password: t.Optional(t.String({ description: 'when `sms_provider`==`puzzel`' })),
    puzzel_service_id: t.Optional(t.String({ description: 'when `sms_provider`==`puzzel`' })),
    puzzel_username: t.Optional(t.String({ description: 'when `sms_provider`==`puzzel`' })),
    smsMessageFormat: t.Optional(t.String()),
    sms_enabled: t.Optional(t.Boolean({ description: 'whether sms is enabled as a login method' })),
    sms_provider: t.Optional(
      t.UnionEnum(['manual', 'twilio', 'broadnet', 'clickatell', 'puzzel', 'gupshup', 'telstra'], {
        default: 'manual',
      }),
    ),
    sponsor_auto_approve: t.Optional(
      t.Boolean({ description: 'if `sponsor_auto_approve`==`false', default: false }),
    ),
    sponsor_email_domains: t.Optional(
      t.Array(t.String(), {
        description:
          'list of domain allowed for sponsor email. Required if `sponsor_enabled` is `true` and `sponsors` is empty.',
      }),
    ),
    sponsor_enabled: t.Optional(t.Boolean({ description: 'whether sponsor is enabled' })),
    sponsor_link_validity_duration: t.Optional(
      t.String({
        description:
          'how long to remain valid sponsored guest request approve/deny link received in email, in minutes.',
      }),
    ),
    sponsor_notify_all: t.Optional(
      t.Boolean({
        description:
          'whether to notify all sponsors that are mentioned in `sponsors` object. Both `sponsor_notify_all` and `predefined_sponsors_enabled` should be true in order to notify sponsors. If true, email sent to 10 sponsors in no particular order.',
        default: false,
      }),
    ),
    sponsors: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'object of allowed sponsors email with name. Required if `sponsor_enabled` is `true` and `sponsor_email_domains` is empty.',
      }),
    ),
    sso_default_role: t.Optional(
      t.String({
        description:
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      }),
    ),
    sso_forced_role: t.Optional(t.String()),
    sso_idp_cert: t.Optional(
      t.String({ description: 'IDP Cert (used to verify the signed response)' }),
    ),
    sso_idp_sign_algo: t.Optional(
      t.String({ description: 'signing algorithm for SAML Assertion' }),
    ),
    sso_idp_sso_url: t.Optional(t.String({ description: 'IDP Single-Sign-On URL' })),
    sso_issuer: t.Optional(t.String({ description: 'IDP issuer URL' })),
    sso_nameid_format: t.Optional(t.UnionEnum(['email', 'unspecified'], { default: 'email' })),
    telstra_client_id: t.Optional(
      t.String({ description: 'when `sms_provider`==`telstra`, Client ID provided by Telstra' }),
    ),
    telstra_client_secret: t.Optional(
      t.String({
        description: 'when `sms_provider`==`telstra`, Client secret provided by Telstra',
      }),
    ),
    thumbnail: t.Optional(t.String({ description: 'Url of portal background image thumbnail' })),
    twilio_auth_token: t.Optional(
      t.Union([
        t.String({
          description: 'when `sms_provider`==`twilio`, Auth token account with twilio account',
        }),
        t.Null(),
      ]),
    ),
    twilio_phone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'when `sms_provider`==`twilio`, Twilio phone number associated with the account. See example for accepted format.',
        }),
        t.Null(),
      ]),
    ),
    twilio_sid: t.Optional(
      t.Union([
        t.String({ description: 'when `sms_provider`==`twilio`, Account SID provided by Twilio' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'portal wlan settings' },
)

export const WlanDataratesSchema = t.Object(
  {
    ht: t.Optional(
      t.Union([
        t.String({
          description:
            'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 00ff 00f0 001f limits HT rates to MCS 0-7 for 1 stream, MCS 4-7 for 2 stream (i.e. MCS 12-15), MCS 1-5 for 3 stream (i.e. MCS 16-20)',
        }),
        t.Null(),
      ]),
    ),
    legacy: t.Optional(
      t.Array(t.String(), {
        description:
          'list of supported rates (IE=1) and extended supported rates (IE=50) for custom template, append ‘b’ at the end to indicate a rate being basic/mandatory. If `template`==`custom` is configured and legacy does not define at least one basic rate, it will use `no-legacy` default values',
      }),
    ),
    min_rssi: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minimum RSSI for client to connect, 0 means not enforcing',
      }),
    ),
    template: t.Optional(
      t.Union([
        t.String({
          description:
            '* `no-legacy`: no 11b\n* `compatible`: all, like before, default setting that Broadcom/Atheros used\n* `legacy-only`: disable 802.11n and 802.11ac \n* `high-density`: no 11b, no low rates\n* `custom`: user defined',
        }),
        t.Null(),
      ]),
    ),
    vht: t.Optional(
      t.String({
        description:
          'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 03ff 01ff 00ff limits VHT rates to MCS 0-9 for 1 stream, MCS 0-8 for 2 streams, and MCS 0-7 for 3 streams.',
      }),
    ),
  },
  { description: 'data rates wlan settings' },
)

export const WlanSchema = t.Object(
  {
    acct_interim_interval: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 65535,
        description:
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
        default: 0,
      }),
    ),
    acct_servers: t.Optional(
      t.Array(AcctServerSchema, {
        description:
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
      }),
    ),
    airwatch: t.Optional(WlanAirwatchSchema),
    allow_ipv6_ndp: t.Optional(
      t.Boolean({
        description:
          'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
        default: true,
      }),
    ),
    allow_mdns: t.Optional(
      t.Boolean({
        description:
          'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
        default: false,
      }),
    ),
    allow_ssdp: t.Optional(
      t.Boolean({
        description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
        default: false,
      }),
    ),
    ap_ids: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), { description: 'list of device ids' }),
        t.Null(),
      ]),
    ),
    app_limit: t.Optional(
      t.Object(
        {
          apps: t.Optional(
            t.Object(
              {},
              {
                description:
                  'map from app key to bandwidth in kbps. app key defined in Get Application List',
              },
            ),
          ),
          enabled: t.Optional(t.Boolean()),
          wxtag_ids: t.Optional(
            t.Object(
              {},
              { description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps' },
            ),
          ),
        },
        { description: 'bandwidth limiting for apps (applies to up/down)' },
      ),
    ),
    app_qos: t.Optional(WlanAppQosSchema),
    apply_to: t.Optional(
      t.Union([t.UnionEnum(['site', 'wxtags', 'aps'], { default: undefined }), t.Null()]),
    ),
    arp_filter: t.Optional(
      t.Boolean({ description: 'whether to enable smart arp filter', default: false }),
    ),
    auth: t.Optional(WlanAuthSchema),
    auth_server_selection: t.Optional(
      t.Union([
        t.UnionEnum(['ordered', 'unordered'], {
          description: 'When ordered, AP will prefer and go back to the first server if possible',
          default: 'ordered',
        }),
        t.Null(),
      ]),
    ),
    auth_servers: t.Optional(
      t.Array(AuthServerSchema, {
        description:
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
      }),
    ),
    auth_servers_nas_id: t.Optional(
      t.Union([
        t.String({
          description:
            'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
        }),
        t.Null(),
      ]),
    ),
    auth_servers_nas_ip: t.Optional(
      t.Union([t.String({ description: 'optional, NAS-IP-ADDRESS to use' }), t.Null()]),
    ),
    auth_servers_retries: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'radius auth session retries',
        default: 2,
      }),
    ),
    auth_servers_timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'radius auth session timeout',
        default: 5,
      }),
    ),
    band: t.Optional(
      t.String({
        description: '`band` is deprecated and kept for backward compability. Use bands instead',
        deprecated: true,
      }),
    ),
    band_steer: t.Optional(
      t.Boolean({
        description: 'whether to enable band_steering, this works only when band==both',
        default: false,
      }),
    ),
    band_steer_force_band5: t.Optional(
      t.Boolean({ description: 'force dual-band capable client to connect to 5G', default: false }),
    ),
    bands: t.Optional(
      t.Array(t.UnionEnum(['24', '5', '6'], { default: undefined }), {
        description: 'list of radios that the wlan should apply to',
        default: ['24', '5'],
      }),
    ),
    block_blacklist_clients: t.Optional(
      t.Boolean({
        description: 'whether to block the clients in the blacklist (up to first 256 macs)',
      }),
    ),
    bonjour: t.Optional(WlanBonjourSchema),
    cisco_cwa: t.Optional(WlanCiscoCwaSchema),
    client_limit_down: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'kbps' })),
    client_limit_down_enabled: t.Optional(
      t.Boolean({ description: 'if downlink limiting per-client is enabled', default: false }),
    ),
    client_limit_up: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'kbps' })),
    client_limit_up_enabled: t.Optional(
      t.Boolean({ description: 'if uplink limiting per-client is enabled', default: false }),
    ),
    coa_servers: t.Optional(
      t.Union([
        t.Array(CoaServerSchema, {
          description: 'list of COA (change of authorization) servers, optional',
        }),
        t.Null(),
      ]),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    disable_11ax: t.Optional(
      t.Boolean({ description: 'some old WLAN drivers may not be compatible', default: false }),
    ),
    disable_ht_vht_rates: t.Optional(
      t.Boolean({ description: 'to disable ht or vht rates', default: false }),
    ),
    disable_uapsd: t.Optional(
      t.Boolean({ description: 'whether to disable U-APSD', default: false }),
    ),
    disable_v1_roam_notify: t.Optional(
      t.Boolean({ description: 'disable sending v2 roam notification messages', default: true }),
    ),
    disable_v2_roam_notify: t.Optional(
      t.Boolean({ description: 'disable sending v2 roam notification messages', default: false }),
    ),
    disable_wmm: t.Optional(t.Boolean({ description: 'whether to disable WMM', default: false })),
    dns_server_rewrite: t.Optional(
      t.Union([
        t.Object(
          {
            enabled: t.Optional(t.Boolean()),
            radius_groups: t.Optional(
              t.Object(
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
        t.Null(),
      ]),
    ),
    dtim: t.Optional(t.Integer({ maximum: 9007199254740991, default: 2 })),
    dynamic_psk: t.Optional(
      t.Union([
        t.Object(
          {
            default_psk: t.Optional(
              t.String({
                minLength: 8,
                maxLength: 63,
                description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
              }),
            ),
            default_vlan_id: t.Optional(
              t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            ),
            enabled: t.Optional(t.Boolean()),
            source: t.Optional(t.UnionEnum(['radius', 'cloud_psks'], { default: 'radius' })),
            vlan_ids: t.Optional(
              t.Array(t.Union([t.Integer({ minimum: 1, maximum: 4094 }), t.Null()])),
            ),
          },
          {
            description:
              'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          },
        ),
        t.Null(),
      ]),
    ),
    dynamic_vlan: t.Optional(
      t.Union([
        t.Object(
          {
            default_vlan_id: t.Optional(
              t.Union([
                t.Integer({
                  minimum: 1,
                  maximum: 4094,
                  description: 'vlan_id to use when there’s no match from RADIUS',
                  default: 999,
                }),
                t.Null(),
              ]),
            ),
            enabled: t.Optional(
              t.Boolean({ description: 'whether to enable dynamic vlan', default: false }),
            ),
            local_vlan_ids: t.Optional(
              t.Array(t.Union([t.Integer({ minimum: 1, maximum: 4094 }), t.Null()]), {
                description: 'vlan_ids to be locally bridged',
              }),
            ),
            type: t.Optional(
              t.Union([
                t.UnionEnum(['standard', 'airespace-interface-name'], {
                  description:
                    'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            vlans: t.Optional(
              t.Record(t.String(), t.String(), {
                description:
                  'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
              }),
            ),
          },
          { description: 'for 802.1x' },
        ),
        t.Null(),
      ]),
    ),
    enable_local_keycaching: t.Optional(
      t.Boolean({ description: 'enable AP-AP keycaching via multicast', default: false }),
    ),
    enable_wireless_bridging: t.Optional(
      t.Boolean({
        description:
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'if this wlan is enabled', default: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    hide_ssid: t.Optional(
      t.Boolean({ description: 'whether to hide SSID in beacon', default: false }),
    ),
    hostname_ie: t.Optional(
      t.Boolean({
        description: 'include hostname inside IE in AP beacons / probe responses',
        default: false,
      }),
    ),
    hotspot20: t.Optional(WlanHotspot20Schema),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    interface: t.Optional(
      t.UnionEnum(['all', 'eth0', 'eth1', 'eth2', 'eth3', 'wxtunnel', 'mxtunnel', 'site_mxedge'], {
        description: 'where this WLAN will be connected to',
        default: 'all',
      }),
    ),
    isolation: t.Optional(
      t.Boolean({ description: 'whether to allow clients to talk to each other', default: false }),
    ),
    l2_isolation: t.Optional(
      t.Boolean({
        description: 'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
        default: false,
      }),
    ),
    legacy_overds: t.Optional(
      t.Boolean({
        description:
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
      }),
    ),
    limit_bcast: t.Optional(
      t.Boolean({
        description:
          'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
        default: false,
      }),
    ),
    limit_probe_response: t.Optional(
      t.Boolean({ description: 'limit probe response base on some heuristic rules' }),
    ),
    max_idletime: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 86400,
        description: 'max idle time in seconds',
        default: 1800,
      }),
    ),
    mist_nac: t.Optional(
      t.Object({
        enabled: t.Optional(
          t.Boolean({
            description:
              'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
          }),
        ),
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    msp_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mxtunnel: t.Optional(
      t.Object(
        {},
        {
          description:
            'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
        },
      ),
    ),
    mxtunnel_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel',
        }),
        t.Null(),
      ]),
    ),
    mxtunnel_name: t.Optional(
      t.Union([
        t.String({
          description:
            'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
          default: 'default',
        }),
        t.Null(),
      ]),
    ),
    no_static_dns: t.Optional(
      t.Boolean({
        description:
          'whether to only allow client to use DNS that we’ve learned from DHCP response',
        default: false,
      }),
    ),
    no_static_ip: t.Optional(
      t.Boolean({
        description: 'whether to only allow client that we’ve learned from DHCP exchange to talk',
        default: false,
      }),
    ),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    portal: t.Optional(WlanPortalSchema),
    portal_allowed_hostnames: t.Optional(
      t.Array(t.String(), {
        description: 'list of hostnames without http(s):// (matched by substring)',
      }),
    ),
    portal_allowed_subnets: t.Optional(t.Array(t.String(), { description: 'list of CIDRs' })),
    portal_api_secret: t.Optional(
      t.Union([
        t.String({
          description:
            'api secret (auto-generated) that can be used to sign guest authorization requests',
        }),
        t.Null(),
      ]),
    ),
    portal_denied_hostnames: t.Optional(
      t.Array(t.String(), {
        description:
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      }),
    ),
    portal_image: t.Optional(
      t.Union([
        t.String({ format: 'uri', description: 'Url of portal background image' }),
        t.Null(),
      ]),
    ),
    portal_sso_url: t.Optional(t.Union([t.String(), t.Null()])),
    portal_template_url: t.Optional(
      t.Union([
        t.String({
          description:
            'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
        }),
        t.Null(),
      ]),
    ),
    qos: t.Optional(
      t.Object({
        class: t.Optional(
          t.UnionEnum(['background', 'best_effort', 'video', 'voice'], { default: 'best_effort' }),
        ),
        overwrite: t.Optional(
          t.Boolean({ description: 'whether to overwrite QoS', default: false }),
        ),
      }),
    ),
    radsec: t.Optional(RadsecSchema),
    rateset: t.Optional(
      t.Object({ '5': t.Optional(WlanDataratesSchema), '24': t.Optional(WlanDataratesSchema) }),
    ),
    roam_mode: t.Optional(
      t.Union([t.UnionEnum(['none', 'NONE', 'OKC', '11r'], { default: 'none' }), t.Null()]),
    ),
    schedule: t.Optional(
      t.Object(
        {
          enabled: t.Optional(t.Boolean({ default: false })),
          hours: t.Optional(
            t.Object(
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
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    sle_excluded: t.Optional(
      t.Boolean({ description: 'whether to exclude this WLAN from SLE metrics', default: false }),
    ),
    ssid: t.String({ description: 'the name of the SSID' }),
    template_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    thumbnail: t.Optional(
      t.Union([
        t.String({ format: 'uri', description: 'Url of portal background image thumbnail' }),
        t.Null(),
      ]),
    ),
    use_eapol_v1: t.Optional(
      t.Boolean({
        description:
          'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
        default: false,
      }),
    ),
    vlan_enabled: t.Optional(
      t.Boolean({ description: 'if vlan tagging is enabled', default: false }),
    ),
    vlan_id: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 4094 }), t.Null()])),
    vlan_ids: t.Optional(
      t.Array(t.Union([t.Integer({ minimum: 1, maximum: 4094 }), t.Null()]), {
        description: 'list of VLAN ids',
      }),
    ),
    vlan_pooling: t.Optional(
      t.Boolean({
        description:
          'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
        default: false,
      }),
    ),
    wlan_limit_down: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'kbps' })),
    wlan_limit_down_enabled: t.Optional(
      t.Boolean({ description: 'if downlink limiting for whole wlan is enabled', default: false }),
    ),
    wlan_limit_up: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'kbps' })),
    wlan_limit_up_enabled: t.Optional(
      t.Boolean({ description: 'if uplink limiting for whole wlan is enabled', default: false }),
    ),
    wxtag_ids: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), { description: 'list of wxtag_ids' }),
        t.Null(),
      ]),
    ),
    wxtunnel_id: t.Optional(
      t.Union([
        t.String({ description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel' }),
        t.Null(),
      ]),
    ),
    wxtunnel_remote_id: t.Optional(
      t.Union([
        t.String({ description: 'when `interface`=`wxtunnel`, remote tunnel identifier' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'WLAN\n\n**Note**: portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
  },
)

export const SecpolicySchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String()),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    wlans: t.Optional(t.Array(WlanSchema, { minItems: 1, uniqueItems: true })),
  },
  {
    description:
      'Security Policy is designed to audit / catch discripancies between “what’s intended to be running” versus “what’s actually running” in a network. Many big organizations have separated Security and IT team (for good reasons). Each site can be assigned a security policy. Whenever an AP is provisioned, the configuration will be checked against the security policy. Any violations will be flagged in Device Config History where you can search for the when and where the violation occurs.',
  },
)

export const ServiceSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(t.String(), {
        description:
          'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
      }),
    ),
    app_caetgories: t.Optional(
      t.Array(t.String(), {
        description:
          'list of application categories are available through /api/v1/const/app_categories',
      }),
    ),
    apps: t.Optional(
      t.Array(t.String(), {
        description:
          'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
      }),
    ),
    created_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    description: t.Optional(t.String()),
    dscp: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'when `traffic_type`==`custom`' }),
    ),
    failover_policy: t.Optional(
      t.UnionEnum(['revertable', 'non-revertable'], { default: 'revertable' }),
    ),
    hostnames: t.Optional(t.Array(t.String(), { description: 'if `type`==`custom`' })),
    id: t.Optional(t.String({ format: 'uuid' })),
    max_jitter: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'when `traffic_type`==`custom`, for uplink selection',
      }),
    ),
    max_latency: t.Optional(
      t.String({ description: 'when `traffic_type`==`custom`, for uplink selection' }),
    ),
    max_loss: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'when `traffic_type`==`custom`, for uplink selection',
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    name: t.Optional(t.String()),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    sle_enabled: t.Optional(
      t.Boolean({ description: 'whether to enable measure SLE', default: false }),
    ),
    specs: t.Optional(
      t.Array(
        t.Object({
          port_range: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          protocol: t.Optional(
            t.String({
              description:
                '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
              default: 'any',
            }),
          ),
        }),
        { uniqueItems: true, description: 'when `type`==`addresses` or `type`==`hostnames`' },
      ),
    ),
    traffic_class: t.Optional(
      t.UnionEnum(['best_effort', 'high', 'medium', 'low'], {
        description: 'when `traffic_type`==`custom`',
        default: 'best_effort',
      }),
    ),
    traffic_type: t.Optional(
      t.String({
        description:
          "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
        default: 'data_best_effort',
      }),
    ),
    type: t.Optional(t.UnionEnum(['app', 'app_categories', 'custom'], { default: 'custom' })),
    vpn_name: t.Optional(
      t.UnionEnum(['addresses', 'apps', 'local', 'hostname'], { default: undefined }),
    ),
  },
  { description: 'WIP' },
)

export const ServicePolicySchema = t.Object(
  {
    action: t.UnionEnum(['allow', 'deny'], { default: 'allow' }),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String(),
    org_id: t.ReadonlyOptional(t.String({ readOnly: true })),
    services: t.Array(t.String()),
    tenants: t.Array(t.String()),
  },
  { description: '' },
)

export const SiteSchema = t.Object(
  {
    '': t.Optional(t.String({ format: 'uuid', description: 'Site Template ID' })),
    address: t.Optional(
      t.String({
        example: '1601 S. Deanza Blvd., Cupertino, CA, 95014',
        description: 'full address of the site',
      }),
    ),
    alarmtemplate_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '684dfc5c-fe77-2290-eb1d-ef3d677fe168',
          description:
            'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
        }),
        t.Null(),
      ]),
    ),
    aptemplate_id: t.Optional(
      t.String({
        example: '16bdf952-ade2-4491-80b0-85ce506c760b',
        description: 'AP Template ID, used by APs',
      }),
    ),
    country_code: t.Optional(
      t.String({
        example: 'US',
        description: 'country code for the site (for AP config generation), in two-character',
      }),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    gatewaytemplate_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f',
          description: 'Gateway Template ID, used by gateways',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    latlng: t.Optional(
      t.Object(
        {
          lat: t.Optional(t.Number({ example: 37.295833, description: 'latitude' })),
          lng: t.Optional(t.Number({ example: -122.032946, description: 'longitude' })),
        },
        { description: 'site location' },
      ),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String({ example: 'Mist Office' }),
    networktemplate_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '12ae9bd2-e0ab-107b-72e8-a7a005565ec2',
          description: 'Network Template ID, this takes precedence over Site Settings',
        }),
        t.Null(),
      ]),
    ),
    notes: t.Optional(t.String({ description: 'optional, any notes about the site' })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    rftemplate_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: 'bb8a9017-1e36-5d6c-6f2b-551abe8a76a2',
          description: 'RF Template ID, this takes precedence over Site Settings',
        }),
        t.Null(),
      ]),
    ),
    secpolicy_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef',
          description: 'SecPolicy ID',
        }),
        t.Null(),
      ]),
    ),
    sitegroup_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { description: 'sitegroups this site belongs to' }),
    ),
    timezone: t.Optional(
      t.String({ example: 'America/Los_Angeles', description: 'Timezone the site is at' }),
    ),
  },
  { description: 'Site' },
)

export const SiteAutoUpgradeSchema = t.Object(
  {
    custom_versions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'custom versions for different models. The property key is the model name (e.g. "AP41")',
      }),
    ),
    day_of_week: t.Optional(
      t.Union([
        t.UnionEnum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', ''], {
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'whether auto upgrade should happen (Note that Mist may auto-upgrade if the version is not supported)',
        default: false,
      }),
    ),
    time_of_day: t.Optional(
      t.String({
        description:
          'any / HH:MM (24-hour format), upgrade will happen within up to 1-hour from this time',
      }),
    ),
    version: t.Optional(
      t.UnionEnum(['beta', 'stable', 'custom'], {
        description: 'desired version',
        default: 'stable',
      }),
    ),
  },
  { description: 'Auto Upgrade Settings' },
)

export const SiteEngagementSchema = t.Object(
  {
    dwell_tag_names: t.Object({
      bounce: t.String(),
      engaged: t.String(),
      passerby: t.String(),
      stationed: t.String(),
    }),
    dwell_tags: t.Optional(
      t.Object(
        {
          bounce: t.Optional(t.Union([t.String(), t.Null()])),
          engaged: t.Optional(t.Union([t.String(), t.Null()])),
          passerby: t.Optional(t.Union([t.String(), t.Null()])),
          stationed: t.Optional(t.Union([t.String(), t.Null()])),
        },
        {
          description:
            'add tags to visits within the duration (in seconds), available tags (passerby, bounce, engaged, stationed)',
        },
      ),
    ),
    hours: t.Optional(
      t.Object(
        {
          fri: t.Optional(t.String()),
          mon: t.Optional(t.String()),
          sta: t.Optional(t.String()),
          sun: t.Optional(t.String()),
          thu: t.Optional(t.String()),
          tue: t.Optional(t.String()),
          wed: t.Optional(t.String()),
        },
        {
          description:
            'hours of operation filter, the available days (mon, tue, wed, thu, fri, sat, sun). \n\n**Note**: If the dow is not defined then it’s treated as 00:00-23:59.',
        },
      ),
    ),
    max_dwell: t.Optional(
      t.Integer({
        maximum: 68400,
        description: 'max time, default is 43200(12h), max is 68400 (18h)',
        default: 43200,
      }),
    ),
    min_dwell: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'min time' }),
    ),
  },
  {
    description:
      '**Note**: if hours does not exist, it’s treated as everyday of the week, 00:00-23:59. Currently we don’t allow multiple ranges for the same day\n\n**Note**: default values for `dwell_tags`: passerby (1,300) bounce (301, 14400) engaged (14401, 28800) stationed (28801, 42000)\n\n**Note**: default values for `dwell_tag_names`: passerby = “Passerby”, bounce = “Visitor”, engaged = “Associates”, stationed = “Assets”',
  },
)

export const SiteGatewaySchema = t.Object(
  {
    admin_sshkeys: t.Optional(
      t.Array(t.String(), { description: 'for SSR only, as direct root access is not allowed' }),
    ),
    app_probing: t.Optional(
      t.Object({
        apps: t.Optional(t.Array(t.String())),
        custom_apps: t.Optional(
          t.Array(
            t.Object({
              app_type: t.Optional(t.String()),
              hostname: t.Optional(t.Array(t.String())),
              name: t.Optional(t.String()),
              protocol: t.Optional(t.UnionEnum(['http', 'tcp', 'udp'], { default: 'http' })),
            }),
          ),
        ),
        enabled: t.Optional(t.Boolean()),
      }),
    ),
    app_usage: t.Optional(
      t.Boolean({ description: 'consumes uplink bandwidth, requires WA license' }),
    ),
    config_revert_timer: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 30,
        description: 'he rollback timer for commit confirmed',
        default: 10,
      }),
    ),
    probe_hosts: t.Optional(t.Array(t.String())),
    root_password: t.Optional(t.String({ description: 'for SRX only' })),
    security_log_source_address: t.Optional(t.String()),
    security_log_source_interface: t.Optional(t.String()),
  },
  { description: 'Gateway Site settings' },
)

export const SiteMxtunnelSchema = t.Object(
  {
    ap_subnets: t.Optional(
      t.Array(t.String(), {
        description: 'list of subnets where we allow AP to establish Mist Tunnels from',
      }),
    ),
    clusters: t.Optional(
      t.Array(
        t.Object({ name: t.Optional(t.String()), tunterm_hosts: t.Optional(t.Array(t.String())) }),
        { description: 'for AP, how to connect to tunterm or radsecproxy' },
      ),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    hello_interval: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 300,
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries',
        default: 60,
      }),
    ),
    hello_retries: t.Optional(t.Integer({ minimum: 2, maximum: 30, default: 7 })),
    hosts: t.Optional(
      t.Array(t.String(), {
        description:
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      }),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    mtu: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1500,
        description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        default: 0,
      }),
    ),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    protocol: t.Optional(t.UnionEnum(['udp', 'ip'], { default: undefined })),
    radsec: t.Optional(
      t.Object({
        acct_servers: t.Optional(t.Array(AcctServerSchema)),
        auth_servers: t.Optional(t.Array(AuthServerSchema)),
        enabled: t.Optional(t.Boolean()),
        use_mxedge: t.Optional(t.Boolean()),
      }),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    vlan_ids: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), {
        description: 'list of vlan_ids that will be use',
      }),
    ),
  },
  { description: 'Site MxTunnel' },
)

export const SiteOccupancyAnalyticsSchema = t.Object(
  {
    assets_enabled: t.Optional(
      t.Boolean({
        description:
          'indicate whether named BLE assets should be included in the zone occupancy calculation',
        default: false,
      }),
    ),
    clients_enabled: t.Optional(
      t.Boolean({
        description:
          'indicate whether connected WiFi clients should be included in the zone occupancy calculation',
        default: true,
      }),
    ),
    min_duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'minimum duration', default: 3000 }),
    ),
    sdkclients_enabled: t.Optional(
      t.Boolean({
        description:
          'indicate whether SDK clients should be included in the zone occupancy calculation',
        default: false,
      }),
    ),
    unconnected_clients_enabled: t.Optional(
      t.Boolean({
        description:
          'indicate whether unconnected WiFi clients should be included in the zone occupancy calculation',
        default: false,
      }),
    ),
  },
  { description: 'Occupancy Analytics settings' },
)

export const SiteRogueSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'whether or not rogue detection is enabled' })),
    honeypot_enabled: t.Optional(
      t.Boolean({ description: 'whether or not honeypot detection is enabled' }),
    ),
    min_duration: t.Optional(
      t.Integer({
        maximum: 59,
        description: 'minimum duration for a bssid to be considered rogue',
        default: 10,
      }),
    ),
    min_rssi: t.Optional(
      t.Integer({
        minimum: -85,
        maximum: 9007199254740991,
        description: 'minimum RSSI for an AP to be considered rogue (ignoring APs that’s far away)',
        default: -80,
      }),
    ),
    whitelisted_bssids: t.Optional(
      t.Array(t.String(), {
        description:
          'list of BSSIDs to whitelist. Ex: "cc-:8e-:6f-:d4-:bf-:16", "cc-8e-6f-d4-bf-16", "cc-73-*", "cc:82:*"',
      }),
    ),
    whitelisted_ssids: t.Optional(
      t.Array(t.String(), { description: 'list of SSIDs to whitelist' }),
    ),
  },
  { description: 'Rogue site settings' },
)

export const SiteSsrSchema = t.Object(
  {
    conductor_hosts: t.Optional(t.Array(t.String({ example: '"1.1.1.1", "2.2.2.2"' }))),
    disable_stats: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const SiteSwitchSchema = t.Object(
  {
    ap_affinity_threshold: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ap_affinity_threshold ap_affinity_threshold can be added as a field under site/setting. By default this value is set to 12. If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
        default: 10,
      }),
    ),
    config_revert_timer: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 30,
        description: 'the rollback timer for commit confirmed',
        default: 10,
      }),
    ),
    dhcp_option_fqdn: t.Optional(
      t.Boolean({ description: 'Enable to provide the FQDN with DHCP option 81', default: false }),
    ),
    mxedge_proxy_host: t.Optional(t.String()),
    mxedge_proxy_port: t.Optional(t.Integer({ maximum: 9007199254740991, default: 2222 })),
    protect_re: t.Optional(
      t.Object(
        {
          allowed_services: t.Optional(
            t.Array(t.String({ example: '["snmp", "icmp"]' }), {
              description: "optionally, services we'll allow",
            }),
          ),
          custom: t.Optional(
            t.Array(
              t.Object({
                port_range: t.Optional(
                  t.String({
                    minLength: 0,
                    maxLength: 6553,
                    description: 'matched dst port, `0` means any',
                  }),
                ),
                protocol: t.Optional(
                  t.UnionEnum(['tcp', 'udp', 'icmp', 'any'], { default: 'any' }),
                ),
                subnets: t.Optional(t.Array(t.String())),
              }),
            ),
          ),
          enabled: t.Optional(
            t.Boolean({
              description:
                'when enabled, all traffic that is not essential to our operation will be dropped\ne.g. ntp / dns / traffic to mist will be allowed by default',
            }),
          ),
          trusted_hosts: t.Optional(
            t.Array(t.String({ example: '["10.242.3.0/24"]' }), {
              description:
                "when `enabled`==`true`, all traffic that is not essential to our operation will be dropped (e.g. if dhcpd is enabled, we'll make sure it works)",
            }),
          ),
        },
        { description: 'restrict inbound-traffic to host  (draft)' },
      ),
    ),
    root_password: t.Optional(t.String()),
    use_mxedge_proxy: t.Optional(t.Boolean({ description: 'to use mxedge as proxy' })),
  },
  { description: 'Switch site settings' },
)

export const SiteWidsSchema = t.Object(
  {
    repeated_auth_failures: t.Optional(
      t.Object({
        duration: t.Optional(
          t.Number({
            description:
              'window where a trigger will be detected and action to be taken (in seconds)',
          }),
        ),
        threshold: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'count of events to trigger' }),
        ),
      }),
    ),
  },
  { description: 'WIDS site settings' },
)

export const SiteWifiSchema = t.Object(
  {
    cisco_enabled: t.Optional(t.Boolean()),
    disable_11k: t.Optional(t.Boolean({ description: 'whether to disable 11k', default: false })),
    disable_radios_when_power_constrained: t.Optional(t.Boolean()),
    enable_arp_spoof_check: t.Optional(
      t.Boolean({
        description: 'when proxy_arp is enabled, check for arp spoofing.',
        default: false,
      }),
    ),
    enable_channel_144: t.Optional(
      t.Boolean({
        description: 'whether to enable channel 144 (some older clients may not support it)',
        default: false,
      }),
    ),
    enable_shared_radio_scanning: t.Optional(t.Boolean()),
    enable_vna: t.Optional(
      t.Boolean({
        description: 'enable Virtual Network Assistant (using SUB-VNA license)',
        default: false,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'enable WIFI feature (using SUB-MAN license)', default: true }),
    ),
    locate_connected: t.Optional(
      t.Boolean({ description: 'whether to locate connected clients', default: false }),
    ),
    locate_unconnected: t.Optional(
      t.Boolean({ description: 'whether to locate unconnected clients', default: false }),
    ),
    mesh_allow_dfs: t.Optional(
      t.Boolean({
        description:
          'whether to allow Mesh to use DFS channels. For DFS channels, Remote Mesh AP would have to do CAC when scanning for new Base AP, which is slow and will distrupt the connection. If roaming is desired, keep it disabled.',
        default: false,
      }),
    ),
    mesh_enable_crm: t.Optional(t.Boolean({ description: 'used to enable/disable CRM' })),
    mesh_enabled: t.Optional(
      t.Boolean({ description: 'whether to enable Mesh feature for the site', default: false }),
    ),
    mesh_psk: t.Optional(
      t.String({
        description: 'optional passphrase of mesh networking, default is generated randomly',
      }),
    ),
    mesh_ssid: t.Optional(
      t.String({ description: 'optional ssid of mesh networking, default is based on site_id' }),
    ),
    proxy_arp: t.Optional(
      t.UnionEnum(['default', 'enabled', 'disabled'], {
        description: 'default / enabled / disabled',
        default: undefined,
      }),
    ),
  },
  { description: 'Wi-Fi site settings' },
)

export const SiteZoneOccupancyAlertSchema = t.Object(
  {
    email_notifiers: t.Optional(
      t.Array(t.String(), {
        description:
          'list of email addresses to send email notifications when the alert threshold is reached',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description: 'indicate whether zone occupancy alert is enabled for the site',
        default: false,
      }),
    ),
    threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 30,
        description:
          'sending zone-occupancy-alert webhook message only if a zone stays non-compliant (i.e. actual occupancy > occupancy_limit) for a minimum duration specified in the threshold, in minutes',
        default: 5,
      }),
    ),
  },
  { description: 'Zone Occupancy alert site settings' },
)

export const SiteSettingSchema = t.Object(
  {
    additional_config_cmds: t.Optional(
      t.Array(t.String(), {
        description: 'additional CLI commands to append to the generated switches config ',
      }),
    ),
    analytic: t.Optional(
      t.Object({
        enabled: t.Optional(
          t.Boolean({
            description: 'enable Advanced Analytic feature (using SUB-ANA license)',
            default: false,
          }),
        ),
      }),
    ),
    ap_matching: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        rules: t.Optional(
          t.Array(
            t.Object({
              match_model: t.Optional(t.String()),
              name: t.Optional(t.String()),
              port_config: t.Optional(
                t.Record(t.String(), ApPortConfigSchema, {
                  description: 'The property key is the interface(s) (e.g. "eth1,eth2")',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    ap_port_config: t.Optional(
      t.Object({
        model_specific: t.Optional(
          t.Record(
            t.String(),
            t.Record(t.String(), ApPortConfigSchema, {
              description: 'the property key is the interface(s) (e.g. "eth1,eth2")',
            }),
            { description: 'the property key is the AP model (e.g "AP32")' },
          ),
        ),
      }),
    ),
    auto_placement: t.Optional(
      t.Object(
        {
          orientation: t.Optional(t.Number()),
          x: t.Optional(t.Number()),
          y: t.Optional(t.Number()),
        },
        { description: "if we're able to determine its x/y/orientation, this will be populated" },
      ),
    ),
    auto_preemption: t.Optional(AutoPreemptionSchema),
    auto_upgrade: t.Optional(SiteAutoUpgradeSchema),
    blacklist_url: t.ReadonlyOptional(t.String({ readOnly: true })),
    ble_config: t.Optional(ApBleSchema),
    config_auto_revert: t.Optional(
      t.Boolean({ description: 'whether to enable ap auto config revert', default: false }),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    device_updown_threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 30,
        description:
          'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
        default: 0,
      }),
    ),
    dns_servers: t.Optional(t.Array(t.String(), { description: 'list of NTP servers' })),
    dns_suffix: t.Optional(t.Array(t.String(), { description: 'list of NTP servers' })),
    enable_channel_144: t.Optional(
      t.Boolean({
        description: 'whether to enable channel 144 (some older clients may not support it)',
        default: false,
      }),
    ),
    engagement: t.Optional(SiteEngagementSchema),
    evpn_options: t.Optional(JunosEvpnOptionsSchema),
    flags: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'name/val pair objects for location engine to use',
      }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    gateway_additional_config_cmds: t.Optional(
      t.Array(t.String(), {
        description:
          'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
      }),
    ),
    gateway_mgmt: t.Optional(SiteGatewaySchema),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    led: t.Optional(ApLedSchema),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    mxedge: t.Optional(
      t.Object(
        { mist_das: t.Optional(MxedgeDasSchema), radsec: t.Optional(MxclusterRadsecSchema) },
        { description: 'site mist edges form a cluster of radsecproxy servers' },
      ),
    ),
    mxedge_mgmt: t.Optional(MxedgeMgmtSchema),
    mxtunnels: t.Optional(SiteMxtunnelSchema),
    networks: t.Optional(
      t.Record(t.String(), JunosNetworksSchema, {
        description: 'the property key is the network name',
      }),
    ),
    ntp_servers: t.Optional(t.Array(t.String(), { description: 'list of NTP servers' })),
    occupancy: t.Optional(SiteOccupancyAnalyticsSchema),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    ospf_areas: t.Optional(
      t.Record(t.String(), JunosOspfAreasSchema, {
        description: 'the property key is the OSPF area',
      }),
    ),
    persist_config_on_device: t.Optional(
      t.Boolean({ description: 'whether to store the config on AP', default: false }),
    ),
    port_usages: t.Optional(
      t.Object(
        { dynamic: t.Optional(JunosPortUsagesDynamicSchema) },
        {
          additionalProperties: JunosPortUsagesSchema,
          description: 'the property key is the port usage name',
        },
      ),
    ),
    proxy: t.Optional(
      t.Object(
        { url: t.Optional(t.String()) },
        { description: 'Proxy Configuration for APs and Site Edges to talk to Mist' },
      ),
    ),
    radio_config: t.Optional(ApRadioSchema),
    radius_config: t.Optional(JunosRadiusConfigSchema),
    remote_syslog: t.Optional(RemoteSyslogSchema),
    report_gatt: t.Optional(
      t.Boolean({
        description:
          'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
        default: false,
      }),
    ),
    rogue: t.Optional(SiteRogueSchema),
    rtsa: t.Optional(
      t.Object(
        {
          app_waking: t.Optional(t.Boolean({ default: false })),
          disable_dead_reckoning: t.Optional(t.Boolean()),
          disable_pressure_sensor: t.Optional(t.Boolean()),
          enabled: t.Optional(t.Boolean()),
          track_asset: t.Optional(t.Boolean({ description: 'asset tracking related' })),
        },
        { description: 'managed mobility' },
      ),
    ),
    simple_alert: t.Optional(SimpleAlertSchema),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    skyatp: t.Optional(
      t.Object({ enabled: t.Optional(t.Boolean()), send_ip_mac_mapping: t.Optional(t.Boolean()) }),
    ),
    srx_app: t.Optional(t.Object({ enabled: t.Optional(t.Boolean({ default: false })) })),
    ssh_keys: t.Optional(
      t.Array(t.String(), {
        description:
          'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
      }),
    ),
    ssr: t.Optional(SiteSsrSchema),
    status_portal: t.Optional(
      t.Object({ enabled: t.Optional(t.Boolean()), hostnames: t.Optional(t.Array(t.String())) }),
    ),
    switch_matching: t.Optional(
      t.Object({
        additional_config_cmds: t.Optional(
          t.Array(t.String(), {
            description:
              'additional CLI commands to append if this rule matches\nNOTE: no check is done',
          }),
        ),
        enabled: t.Optional(t.Boolean({ default: false })),
        rules: t.Optional(
          t.Array(
            t.Object({
              additionalProperty: t.Optional(
                t.String({
                  description:
                    'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
                }),
              ),
              match_model: t.Optional(t.String()),
              name: t.Optional(t.String()),
              port_config: t.Optional(
                t.Record(t.String(), t.Object({ usage: t.Optional(t.String()) }), {
                  description:
                    'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    switch_mgmt: t.Optional(SiteSwitchSchema),
    track_anonymous_devices: t.Optional(
      t.Boolean({
        description: 'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
        default: false,
      }),
    ),
    tunterm_monitoring: t.Optional(t.Array(SiteTuntermMonitoringSchema)),
    tunterm_monitoring_disabled: t.Optional(t.Boolean()),
    vars: t.Optional(
      t.Record(t.String(), t.String({ description: 'the property key is the var name' })),
    ),
    vna: t.Optional(
      t.Object({
        enabled: t.Optional(
          t.Boolean({
            description:
              'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
            default: false,
          }),
        ),
      }),
    ),
    vrf_instances: t.Optional(
      t.Record(t.String(), JunosVrfInstanceSchema, {
        description: 'the property key is the network name',
      }),
    ),
    vrrp_groups: t.Optional(
      t.Record(t.String(), JunosVrrpGroupSchema, {
        description: 'the property key is the vrrp group',
      }),
    ),
    wan_vna: t.Optional(t.Object({ enabled: t.Optional(t.Boolean({ default: false })) })),
    watched_station_url: t.ReadonlyOptional(t.String({ readOnly: true })),
    whitelist_url: t.ReadonlyOptional(t.String({ readOnly: true })),
    wids: t.Optional(SiteWidsSchema),
    wifi: t.Optional(SiteWifiSchema),
    wired_vna: t.Optional(t.Object({ enabled: t.Optional(t.Boolean({ default: false })) })),
    zone_occupancy_alert: t.Optional(SiteZoneOccupancyAlertSchema),
  },
  { description: 'Site Settings' },
)

export const SitegroupSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String(),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    site_ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: 'Sites Group' },
)

export const SitetemplateSchema = t.Object({
  auto_upgrade: t.Optional(
    t.Object({
      day_of_week: t.Optional(t.String()),
      enabled: t.Optional(t.Boolean()),
      time_of_day: t.Optional(t.String()),
      version: t.Optional(t.String()),
    }),
  ),
  name: t.Optional(t.String()),
  vars: t.Optional(t.Object({ SSID_STR: t.Optional(t.String()), VLAN_ID: t.Optional(t.String()) })),
})

export const SleClassifierSummarySchema = t.Object(
  {
    classifier: t.Object({
      impact: t.Object({ num_aps: t.Number(), num_users: t.Number() }),
      interval: t.Number(),
      name: t.String({ minLength: 1 }),
      samples: t.Object({
        degraded: t.Array(t.Number()),
        duration: t.Array(t.Number()),
        total: t.Array(t.Number()),
      }),
      x_label: t.String({ minLength: 1 }),
      y_label: t.String({ minLength: 1 }),
    }),
    end: t.Number(),
    failures: t.Array(t.Object({})),
    impact: t.Object({
      num_aps: t.Number(),
      num_users: t.Number(),
      total_aps: t.Number(),
      total_users: t.Number(),
    }),
    metric: t.String({ minLength: 1 }),
    start: t.Number(),
  },
  { description: '' },
)

export const SleHistogramSchema = t.Object(
  {
    data: t.Array(
      t.Object({ range: t.Optional(t.Array(t.Union([t.Number(), t.Null()]))), value: t.Number() }),
      { minItems: 1, uniqueItems: true },
    ),
    end: t.Number(),
    metric: t.String({ minLength: 1 }),
    start: t.Number(),
    x_label: t.String({ minLength: 1 }),
    y_label: t.String({ minLength: 1 }),
  },
  { description: '' },
)

export const SleImpactSummarySchema = t.Object(
  {
    ap: t.Array(
      t.Object({
        ap_mac: t.String({ minLength: 1 }),
        degraded: t.Number(),
        duration: t.Number(),
        name: t.String({ minLength: 1 }),
        total: t.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    band: t.Array(
      t.Object({
        band: t.String({ minLength: 1 }),
        degraded: t.Number(),
        duration: t.Number(),
        name: t.String({ minLength: 1 }),
        total: t.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    classifier: t.String(),
    device_os: t.Array(
      t.Object({
        degraded: t.Number(),
        device_os: t.String(),
        duration: t.Number(),
        name: t.String({ minLength: 1 }),
        total: t.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    device_type: t.Array(
      t.Object({
        degraded: t.Number(),
        device_type: t.String(),
        duration: t.Number(),
        name: t.String({ minLength: 1 }),
        total: t.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    end: t.Number(),
    failure: t.String(),
    metric: t.String({ minLength: 1 }),
    start: t.Number(),
    wlan: t.Array(
      t.Object({
        degraded: t.Number(),
        duration: t.Number(),
        name: t.String({ minLength: 1 }),
        total: t.Number(),
        wlan_id: t.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
  },
  { description: '' },
)

export const SleImpactedApplicationsSchema = t.Object({
  apps: t.Optional(
    t.Array(
      t.Object({
        app: t.Optional(t.String()),
        degraded: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
        threshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  classifier: t.Optional(t.String()),
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  failure: t.Optional(t.String()),
  limit: t.Optional(t.String()),
  metric: t.Optional(t.String()),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SleImpactedApsSchema = t.Object(
  {
    aps: t.Array(
      t.Object({
        ap_mac: t.String({ minLength: 1 }),
        degraded: t.Number(),
        duration: t.Number(),
        name: t.String({ minLength: 1 }),
        total: t.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    classifier: t.String(),
    end: t.Number(),
    failure: t.String(),
    limit: t.Number(),
    metric: t.String({ minLength: 1 }),
    page: t.Number(),
    start: t.Number(),
    total_count: t.Number(),
  },
  { description: '' },
)

export const SleImpactedChassisSchema = t.Object({
  chassis: t.Optional(
    t.Array(
      t.Object({
        chassis: t.Optional(t.String()),
        degraded: t.Optional(t.Number()),
        duration: t.Optional(t.Number()),
        role: t.Optional(t.String()),
        switch_mac: t.Optional(t.String()),
        switch_name: t.Optional(t.String()),
        total: t.Optional(t.Number()),
      }),
    ),
  ),
  classifier: t.Optional(t.String()),
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  failure: t.Optional(t.String()),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  metric: t.Optional(t.String()),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SleImpactedClientsSchema = t.Object({
  classifier: t.Optional(t.String()),
  clients: t.Optional(
    t.Array(
      t.Object({
        degraded: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        mac: t.Optional(t.String()),
        name: t.Optional(t.String()),
        switches: t.Optional(
          t.Array(
            t.Object({
              interfaces: t.Optional(t.Array(t.String())),
              switch_mac: t.Optional(t.String()),
              switch_name: t.Optional(t.String()),
            }),
          ),
        ),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  failure: t.Optional(t.String()),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  metric: t.Optional(t.String()),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SleImpactedGatewaysSchema = t.Object({
  classifier: t.Optional(t.String()),
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  failure: t.Optional(t.String()),
  gateways: t.Optional(
    t.Array(
      t.Object({
        degraded: t.Optional(t.Number()),
        duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        gateway_mac: t.Optional(t.String()),
        gateway_model: t.Optional(t.String()),
        gateway_version: t.Optional(t.String()),
        name: t.Optional(t.String()),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  metric: t.Optional(t.String()),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SleImpactedInterfacesSchema = t.Object({
  classifier: t.Optional(t.String()),
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  failure: t.Optional(t.String()),
  interfaces: t.Optional(
    t.Array(
      t.Object({
        degraded: t.Optional(t.Number()),
        duration: t.Optional(t.Number()),
        interface_name: t.Optional(t.String()),
        switch_mac: t.Optional(t.String()),
        switch_name: t.Optional(t.String()),
        total: t.Optional(t.Number()),
      }),
    ),
  ),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  metric: t.Optional(t.String()),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SleImpactedSwitchesSchema = t.Object({
  classifier: t.Optional(t.String()),
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  failure: t.Optional(t.String()),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  metric: t.Optional(t.String()),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  switches: t.Optional(
    t.Array(
      t.Object({
        degraded: t.Optional(t.Number()),
        duration: t.Optional(t.Number()),
        interface: t.Optional(t.Array(t.String())),
        name: t.Optional(t.String()),
        switch_mac: t.Optional(t.String()),
        switch_model: t.Optional(t.String()),
        switch_version: t.Optional(t.String()),
        total: t.Optional(t.Number()),
      }),
    ),
  ),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SleImpactedUsersSchema = t.Object(
  {
    classifier: t.String(),
    end: t.Number(),
    failure: t.String(),
    limit: t.Number(),
    metric: t.String({ minLength: 1 }),
    page: t.Number(),
    start: t.Number(),
    total_count: t.Number(),
    users: t.Array(
      t.Object({
        ap_mac: t.String({ minLength: 1 }),
        ap_name: t.String({ minLength: 1 }),
        degraded: t.Number(),
        device_os: t.String({ minLength: 1 }),
        device_type: t.String({ minLength: 1 }),
        duration: t.Number(),
        mac: t.String({ minLength: 1 }),
        name: t.String({ minLength: 1 }),
        ssid: t.String({ minLength: 1 }),
        total: t.Number(),
        wlan_id: t.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
  },
  { description: '' },
)

export const SleSummarySchema = t.Object(
  {
    classifiers: t.Array(
      t.Object({
        impact: t.Optional(
          t.Object({
            num_aps: t.Number(),
            num_users: t.Number(),
            total_aps: t.Number(),
            total_users: t.Number(),
          }),
        ),
        interval: t.Number(),
        name: t.String({ minLength: 1 }),
        samples: t.Optional(
          t.Object({
            degraded: t.Array(t.Number()),
            duration: t.Array(t.Number()),
            total: t.Array(t.Number()),
          }),
        ),
        x_label: t.String({ minLength: 1 }),
        y_label: t.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    end: t.Number(),
    events: t.Array(t.Object({})),
    impact: t.Object({
      num_aps: t.Number(),
      num_users: t.Number(),
      total_aps: t.Number(),
      total_users: t.Number(),
    }),
    sle: t.Object({
      interval: t.Number(),
      name: t.String({ minLength: 1 }),
      samples: t.Object({
        degraded: t.Array(t.Number()),
        total: t.Array(t.Number()),
        value: t.Array(t.Number()),
      }),
      x_label: t.String({ minLength: 1 }),
      y_label: t.String({ minLength: 1 }),
    }),
    start: t.Number(),
  },
  { description: '' },
)

export const SleThresholdSchema = t.Object(
  {
    default: t.ReadonlyOptional(t.Number({ readOnly: true })),
    direction: t.ReadonlyOptional(t.String({ minLength: 1, readOnly: true })),
    maximum: t.Optional(t.Number()),
    metric: t.ReadonlyOptional(t.String({ minLength: 1, readOnly: true })),
    minimum: t.Optional(t.Number()),
    threshold: t.ReadonlyOptional(t.String({ minLength: 1, readOnly: true })),
    units: t.ReadonlyOptional(t.String({ minLength: 1, readOnly: true })),
  },
  { title: 'sle_threshold', description: '' },
)

export const SsoSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    custom_logout_url: t.Optional(
      t.String({
        description:
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
      }),
    ),
    default_role: t.Optional(
      t.String({
        description:
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      }),
    ),
    domain: t.Optional(t.String()),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    idp_cert: t.Optional(
      t.String({
        description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
      }),
    ),
    idp_sign_algo: t.Optional(
      t.String({ description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion' }),
    ),
    idp_sso_url: t.Optional(t.String({ description: 'IDP Single-Sign-On URL' })),
    idp_type: t.Optional(t.UnionEnum(['saml', 'ldap', 'oauth'], { default: 'saml' })),
    ignore_unmatched_roles: t.Optional(
      t.Boolean({
        description:
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
      }),
    ),
    issuer: t.Optional(t.String({ description: 'if `idp_type`==`saml`. IDP issuer URL' })),
    ldap_base_dn: t.Optional(t.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_bind_dn: t.Optional(t.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_bind_password: t.Optional(t.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_certs: t.Optional(t.Array(t.String(), { description: 'if `idp_type`==`ldap`' })),
    ldap_client_cert: t.Optional(t.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_client_key: t.Optional(t.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_group_attr: t.Optional(t.String({ description: 'if `idp_type`==`ldap`' })),
    ldap_group_dn: t.Optional(t.String({ description: 'if `ldap_type`==`custom`' })),
    ldap_group_filter: t.Optional(t.String({ description: 'if `ldap_type`==`custom`' })),
    ldap_server_hosts: t.Optional(t.Array(t.String(), { description: 'if `idp_type`==`ldap`' })),
    ldap_type: t.Optional(
      t.UnionEnum(['ad', 'okta', 'custom'], {
        description: 'if `idp_type`==`ldap`',
        default: 'ad',
      }),
    ),
    ldap_user_filter: t.Optional(
      t.String({
        description:
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    msp_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    name: t.String({ description: 'name' }),
    nameid_format: t.Optional(
      t.UnionEnum(['email', 'unspecified'], {
        description: 'if `idp_type`==`saml`',
        default: 'email',
      }),
    ),
    oauth_cc_client_id: t.Optional(
      t.String({
        example: 'e60da615-7def-4c5a-8196-43675f45e174',
        description: 'if `oauth_type`==`okta`, Client Credentials',
      }),
    ),
    oauth_cc_client_secret: t.Optional(
      t.String({
        example: 'akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH',
        description:
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
      }),
    ),
    oauth_discovery_url: t.Optional(t.String({ description: 'if `idp_type`==`oauth`' })),
    oauth_ropc_client_id: t.Optional(
      t.String({
        example: '9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7',
        description: 'ropc = Resource Owner Password Credentials',
      }),
    ),
    oauth_ropc_secret: t.Optional(
      t.String({
        example: 'blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI',
        description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
      }),
    ),
    oauth_tenant_id: t.Optional(
      t.String({
        example: 'dev-88336535',
        description: 'if `oauth_type`==`okta`, oauth_tenant_id',
      }),
    ),
    oauth_type: t.Optional(t.UnionEnum(['azure', 'okta'], { default: 'azure' })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    role_attr_extraction: t.Optional(
      t.String({
        description:
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
      }),
    ),
    role_attr_from: t.Optional(
      t.String({
        description: ' name of the attribute in SAML Assertion to extract role from',
        default: 'role',
      }),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    type: t.Optional(t.String()),
  },
  { description: 'SSO' },
)

export const SsoroleSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    msp_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    name: t.String(),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    privileges: t.Array(PrivilegesSchema, { minItems: 1, uniqueItems: true }),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  },
  { description: 'SSO Role response' },
)

export const SsrUpgradeResponseSchema = t.Object(
  {
    channel: t.String({ minLength: 1 }),
    counts: t.Object({
      failed: t.Integer({ maximum: 9007199254740991 }),
      queued: t.Integer({ maximum: 9007199254740991 }),
      success: t.Integer({ maximum: 9007199254740991 }),
      upgrading: t.Integer({ maximum: 9007199254740991 }),
    }),
    device_type: t.String(),
    id: t.String({ minLength: 1 }),
    status: t.String({ minLength: 1 }),
    strategy: t.String({ minLength: 1 }),
    versions: t.Object({}),
  },
  { description: '' },
)

export const StatsAssetSchema = t.Object(
  {
    battery_voltage: t.Optional(t.Number({ description: 'battery voltage, in mV' })),
    eddystone_uid_instance: t.Optional(t.String()),
    eddystone_uid_namespace: t.Optional(t.String()),
    eddystone_url_url: t.Optional(t.String()),
    ibeacon_major: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ibeacon_minor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ibeacon_uuid: t.Optional(t.String({ format: 'uuid' })),
    last_seen: t.Optional(t.Number({ description: 'last seen timestamp' })),
    mac: t.String({ description: 'bluetooth MAC' }),
    map_id: t.Optional(
      t.String({ format: 'uuid', description: 'map where the device belongs to' }),
    ),
    name: t.Optional(t.String({ description: 'name / label of the device' })),
    rssizones: t.Optional(
      t.Array(
        t.Object({ id: t.Optional(t.String({ format: 'uuid' })), since: t.Optional(t.Number()) }),
        { description: 'only send this for individual asset stat' },
      ),
    ),
    x: t.Optional(t.Number({ description: 'x in pixel' })),
    y: t.Optional(t.Number({ description: 'y in pixel' })),
    zones: t.Optional(
      t.Array(
        t.Object({ id: t.Optional(t.String({ format: 'uuid' })), since: t.Optional(t.Number()) }),
        { description: 'only send this for individual asset stat' },
      ),
    ),
  },
  { description: 'Asset statistics' },
)

export const StatsBeaconSchema = t.Array(
  t.Object({
    battery_voltage: t.Optional(t.Number({ description: 'battery voltage, in mV' })),
    eddystone_instance: t.Optional(t.String()),
    eddystone_namespace: t.Optional(t.String()),
    last_seen: t.Number(),
    mac: t.String(),
    map_id: t.String({ format: 'uuid' }),
    name: t.String(),
    power: t.Integer({ maximum: 9007199254740991 }),
    type: t.String(),
    x: t.Number(),
    y: t.Number(),
  }),
  { minItems: 1, uniqueItems: true, description: 'Beacon statistics' },
)

export const StatsBgpSchema = t.Object(
  {
    for_overlay: t.Optional(t.Boolean({ description: 'if this is created for overlay' })),
    local_as: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'AS' })),
    mac: t.Optional(t.String({ description: 'router mac address' })),
    neighbor: t.Optional(t.String()),
    neighbor_as: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    neighbor_mac: t.Optional(t.String({ description: "if it's another device in the same org" })),
    org_id: t.Optional(t.String({ description: 'router org ID' })),
    rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_routes: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of received routes' }),
    ),
    site_id: t.Optional(t.String({ description: 'router site ID' })),
    state: t.Optional(
      t.UnionEnum(['idle', 'connect', 'active', 'open_sent', 'open_config', 'established'], {
        default: undefined,
      }),
    ),
    timestamp: t.Optional(t.Number()),
    tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_routes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    up: t.Optional(t.Boolean()),
    uptime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vrf_name: t.Optional(t.String()),
  },
  { title: 'stats_bgp' },
)

export const StatsCallSchema = t.Object({
  app: t.Optional(t.String()),
  audio_quality: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  mac: t.Optional(t.String()),
  meeting_id: t.Optional(t.String()),
  org_id: t.Optional(t.String()),
  rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  screen_share_quality: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  site_id: t.Optional(t.String()),
  start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  video_quality: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const StatsClientSchema = t.Object(
  {
    _ttl: t.Number({ description: 'TTL of the validity of the stat' }),
    accuracy: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'estimated clinet location accuracy, in meter',
      }),
    ),
    airespace_ifname: t.Optional(t.String()),
    airwatch: t.Optional(
      t.Object({ authorized: t.Boolean() }, { description: 'information if airwatch enabled' }),
    ),
    ap_id: t.String({ format: 'uuid', description: 'AP ID the client is connected to' }),
    ap_mac: t.String({ description: 'AP the client is connected to' }),
    band: t.UnionEnum(['24', '5'], { default: undefined }),
    channel: t.Integer({ maximum: 9007199254740991, description: 'current channel' }),
    dual_band: t.Boolean({
      description:
        'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
    }),
    family: t.String({
      description:
        'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
    }),
    guest: t.Optional(
      t.Object(
        {
          authorized: t.Boolean({
            description: 'whether this guest is authorized',
            default: false,
          }),
          authorized_expiring_time: t.Number({
            description: 'when the guest authorization will expire',
          }),
          authorized_time: t.Number({ description: 'when the guest is authorized' }),
          company: t.String(),
          email: t.String(),
          field1: t.String(),
          name: t.String(),
        },
        { description: 'information about this portal' },
      ),
    ),
    hostname: t.String({ description: 'hostname that we learned from sniffing DHCP' }),
    idle_time: t.Number({
      description: 'how long, in seconds, has the client been idle (since the last RX packet)',
    }),
    ip: t.String({ format: 'ipv4' }),
    ip6: t.Optional(t.String({ format: 'ipv6' })),
    is_guest: t.Boolean({ description: 'whether this is a guest', default: false }),
    key_mgmt: t.String({ description: 'e.g. WPA2-PSK/CCMP' }),
    last_seen: t.Number({ description: 'last seen timestamp' }),
    mac: t.String({ description: 'client mac' }),
    manufacture: t.String({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: t.Optional(
      t.String({ format: 'uuid', description: 'estimated client location - map_id' }),
    ),
    model: t.String({ description: 'device model, may be available if we can identify them' }),
    num_locating_aps: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'number of APs used to locate this client',
      }),
    ),
    os: t.String({ description: 'device os, through fingerprinting' }),
    power_saving: t.Boolean({ description: 'if it’s currently in power-save mode' }),
    proto: t.UnionEnum(['a', 'b', 'g', 'n', 'ac', 'ax'], { default: undefined }),
    psk_id: t.Optional(t.String({ format: 'uuid', description: 'PSK id (if multi-psk is used)' })),
    rssi: t.Number({ description: 'signal strength' }),
    rx_bps: t.Number({
      description: 'rate of receiving traffic from the clients, bits/seconds, last known',
    }),
    rx_bytes: t.Number({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_packets: t.Number({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_rate: t.Number({ description: 'RX Rate, Mbps' }),
    rx_retries: t.Number({ description: 'amount of rx retries' }),
    snr: t.Number({ description: 'signal over noise' }),
    ssid: t.String({ description: 'SSID the client is connected to' }),
    tx_bps: t.Number({
      description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
    }),
    tx_bytes: t.Number({ description: 'amount of traffic sent to client since client connects' }),
    tx_packets: t.Number({ description: 'amount of traffic sent to client since client connects' }),
    tx_rate: t.Number({ description: 'TX Rate, Mbps' }),
    tx_retries: t.Number({ description: 'amount of tx retries' }),
    type: t.Optional(
      t.String({
        description:
          'client’s type, regular / vip / resource / blocked (if client object is created)',
      }),
    ),
    uptime: t.Number({ description: 'how long, in seconds, has the client been connected' }),
    username: t.String({
      description: 'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
    }),
    vlan_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'vlan id, could be empty (from older AP)',
      }),
    ),
    wlan_id: t.String({ format: 'uuid', description: 'WLAN ID the client is connected to' }),
    x: t.Optional(t.Number({ description: 'estimated client location in pixels' })),
    x_m: t.Optional(t.Number({ description: 'estimated client location in meter' })),
    y: t.Optional(t.Number({ description: 'estimated client location in pixels' })),
    y_m: t.Optional(t.Number({ description: 'estimated client location in meter' })),
  },
  { description: 'Client statistics' },
)

export const StatsClientDetailSchema = t.Array(
  t.Object({
    _ttl: t.Number({ description: 'TTL of the validity of the stat' }),
    accuracy: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'estimated client location accuracy, in meter',
      }),
    ),
    airespace_ifname: t.Optional(t.String()),
    airwatch: t.Optional(
      t.Object({ authorized: t.Boolean() }, { description: 'information if airwatch enabled' }),
    ),
    ap_id: t.String({ format: 'uuid', description: 'AP ID the client is connected to' }),
    ap_mac: t.String({ description: 'AP the client is connected to' }),
    band: t.UnionEnum(['24', '5'], { default: undefined }),
    channel: t.Integer({ maximum: 9007199254740991, description: 'current channel' }),
    dual_band: t.Boolean({
      description:
        'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
    }),
    family: t.String({
      description:
        'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
    }),
    guest: t.Optional(
      t.Object(
        {
          authorized: t.Boolean({
            description: 'whether this guest is authorized',
            default: false,
          }),
          authorized_expiring_time: t.Number({
            description: 'when the guest authorization will expire',
          }),
          authorized_time: t.Number({ description: 'when the guest is authorized' }),
          company: t.String(),
          email: t.String(),
          field1: t.String(),
          name: t.String(),
        },
        { description: 'information about this portal' },
      ),
    ),
    hostname: t.String({ description: 'hostname that we learned from sniffing DHCP' }),
    idle_time: t.Number({
      description: 'how long, in seconds, has the client been idle (since the last RX packet)',
    }),
    ip: t.String(),
    is_guest: t.Boolean({ description: 'whether this is a guest', default: false }),
    key_mgmt: t.String({ description: 'e.g. WPA2-PSK/CCMP' }),
    last_seen: t.Number({ description: 'last seen timestamp' }),
    mac: t.String({ description: 'client mac' }),
    manufacture: t.String({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: t.Optional(
      t.String({ format: 'uuid', description: 'estimated client location - map_id' }),
    ),
    model: t.String({ description: 'device model, may be available if we can identify them' }),
    num_locating_aps: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'number of APs used to locate this client',
      }),
    ),
    os: t.String({ description: 'device os, through fingerprinting' }),
    power_saving: t.Boolean({ description: 'if it’s currently in power-save mode' }),
    proto: t.UnionEnum(['a', 'b', 'g', 'n', 'ac', 'ax'], { default: undefined }),
    psk_id: t.Optional(t.String({ format: 'uuid', description: 'PSK id (if multi-psk is used)' })),
    rssi: t.Number({ description: 'signal strength' }),
    rssizones: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ format: 'uuid' })),
          since: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        { description: 'list of rssizone_id’s where client is in and since when (if known)' },
      ),
    ),
    rx_bps: t.Number({
      description: 'rate of receiving traffic from the clients, bits/seconds, last known',
    }),
    rx_bytes: t.Number({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_packets: t.Number({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_rate: t.Number({ description: 'RX Rate, Mbps' }),
    rx_retries: t.Number({ description: 'amount of rx retries' }),
    snr: t.Number({ description: 'signal over noise' }),
    ssid: t.String({ description: 'SSID the client is connected to' }),
    tx_bps: t.Number({
      description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
    }),
    tx_bytes: t.Number({ description: 'amount of traffic sent to client since client connects' }),
    tx_packets: t.Number({ description: 'amount of traffic sent to client since client connects' }),
    tx_rate: t.Number({ description: 'TX Rate, Mbps' }),
    tx_retries: t.Number({ description: 'amount of tx retries' }),
    type: t.Optional(
      t.String({
        description:
          'client’s type, regular / vip / resource / blocked (if client object is created)',
      }),
    ),
    uptime: t.Number({ description: 'how long, in seconds, has the client been connected' }),
    username: t.String({
      description: 'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
    }),
    vbeacons: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ format: 'uuid' })),
          since: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        { description: 'list of beacon_id’s where the client is in and since when (if known)' },
      ),
    ),
    vlan_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'vlan id, could be empty (from older AP)',
      }),
    ),
    wlan_id: t.String({ format: 'uuid', description: 'WLAN ID the client is connected to' }),
    wxrule_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'current WxlanRule using for a Client or an authorized Guest (portal user). null if default rule is matched.',
      }),
    ),
    wxrule_usage: t.Optional(
      t.Array(
        t.Object({
          tag_id: t.Optional(t.String({ format: 'uuid' })),
          usage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        { description: 'current WxlanRule usage per tag_id' },
      ),
    ),
    x: t.Optional(t.Number({ description: 'estimated clinet location in pixels' })),
    x_m: t.Optional(t.Number({ description: 'estimated client location in meter' })),
    y: t.Optional(t.Number({ description: 'estimated clinet location in pixels' })),
    y_m: t.Optional(t.Number({ description: 'estimated client location in meter' })),
    zones: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ format: 'uuid' })),
          since: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        { description: 'list of zone_id’s where client is in and since when (if known)' },
      ),
    ),
  }),
  { minItems: 1, uniqueItems: true, description: 'Client statistics' },
)

export const StatsClientWiredSchema = t.Object(
  {
    _id: t.Optional(t.String({ minLength: 1 })),
    _ttl: t.Optional(t.Number({ description: 'TTL of the validity of the stat' })),
    auth_state: t.Optional(t.String({ minLength: 1, description: 'client authorization status' })),
    device_id: t.Optional(
      t.String({ minLength: 1, description: 'Device ID the client is connected to' }),
    ),
    eth_port: t.Optional(
      t.String({ minLength: 1, description: 'port on AP where the wired client is connected' }),
    ),
    last_seen: t.Optional(t.Number({ description: 'time when last Tx/Rx observed' })),
    mac: t.String({ minLength: 1, description: 'client mac' }),
    rx_bytes: t.Optional(
      t.Number({ description: 'amount of traffic sent to client since client connects' }),
    ),
    rx_pkts: t.Optional(
      t.Number({ description: 'amount of traffic sent to client since client connects' }),
    ),
    site_id: t.Optional(t.String({ minLength: 1 })),
    tx_bytes: t.Optional(
      t.Number({ description: '\tamount of traffic received from client since client connects' }),
    ),
    tx_pkts: t.Optional(
      t.Number({ description: 'amount of traffic received from client since client connects' }),
    ),
    uptime: t.Optional(
      t.Number({ description: 'how long, in seconds, has the client been connected' }),
    ),
    vlan_id: t.Optional(t.Number({ description: 'vlan id, could be empty' })),
  },
  { description: '' },
)

export const StatsDeviceApSchema = t.Object(
  {
    ble_config: t.Optional(
      t.Object({
        beacon_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        beacon_rate_model: t.Optional(t.String()),
        beam_disabled: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
        power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        power_mode: t.Optional(t.String()),
      }),
    ),
    ble_stat: t.Optional(
      t.Object({
        beacon_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        eddystone_uid_enabled: t.Optional(t.Boolean()),
        eddystone_uid_freq_msec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        eddystone_uid_instance: t.Optional(t.String()),
        eddystone_uid_namespace: t.Optional(t.String()),
        eddystone_url_enabled: t.Optional(t.Boolean()),
        eddystone_url_freq_msec: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Frequency (msec) of data emmit by Eddystone-UID beacon',
          }),
        ),
        eddystone_url_url: t.Optional(t.String()),
        ibeacon_enabled: t.Optional(t.Boolean()),
        ibeacon_major: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        ibeacon_minor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        ibeacon_uuid: t.Optional(t.String({ format: 'uuid' })),
        major: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        minors: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
        power: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tx_resets: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'resets due to tx hung' }),
        ),
        uuid: t.Optional(t.String({ format: 'uuid' })),
      }),
    ),
    cert_expiry: t.Optional(t.Number()),
    env_stat: t.Optional(
      t.Object(
        {
          accel_x: t.Optional(t.Number()),
          accel_y: t.Optional(t.Number()),
          accel_z: t.Optional(t.Number()),
          ambient_temp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          attitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          cpu_temp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          humidity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          magne_x: t.Optional(t.Number()),
          magne_y: t.Optional(t.Number()),
          magne_z: t.Optional(t.Number()),
          pressure: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          vcore_voltage: t.Optional(t.Number()),
        },
        {
          description:
            'device environment, including CPU temperature, Ambient temperature, Humidity, Attitude, Pressure, Accelerometers, Magnetometers and vCore Voltage',
        },
      ),
    ),
    ext_ip: t.Optional(t.String()),
    fwupdate: t.Optional(
      t.Object({
        progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        status: t.Optional(t.String()),
        status_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    iot_stat: t.Optional(
      t.Object({
        DI2: t.Optional(t.Object({ value: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
      }),
    ),
    ip: t.Optional(t.String()),
    ip_config: t.Optional(
      t.Object({
        dns: t.Optional(t.Array(t.String())),
        dns_suffix: t.Optional(t.Array(t.String())),
        gateway: t.Optional(t.String()),
        ip: t.Optional(t.String()),
        netmask: t.Optional(t.String()),
        type: t.Optional(t.String()),
      }),
    ),
    ip_stat: t.Optional(
      t.Object({
        dns: t.Optional(t.Array(t.String())),
        dns_suffix: t.Optional(t.Array(t.String())),
        gateway: t.Optional(t.String()),
        gateway6: t.Optional(t.String()),
        ip: t.Optional(t.String()),
        ip6: t.Optional(t.String()),
        ips: t.Optional(
          t.Record(t.String(), t.String({ description: 'the property key is the VLAN name' })),
        ),
        netmask: t.Optional(t.String()),
        netmask6: t.Optional(t.String()),
      }),
    ),
    l2tp_stat: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            sessions: t.Optional(
              t.Array(
                t.Object({
                  local_sid: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'remote sessions id (dynamically unless Tunnel is said to be static)',
                    }),
                  ),
                  remote_id: t.Optional(
                    t.String({ description: 'WxlanTunnel Remote ID (user-configured)' }),
                  ),
                  remote_sid: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'remote sessions id (dynamically unless Tunnel is said to be static)',
                    }),
                  ),
                  state: t.Optional(t.String()),
                }),
                { minItems: 1, uniqueItems: true, description: 'list of sessions' },
              ),
            ),
            state: t.Optional(
              t.String({
                description:
                  'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
              }),
            ),
            uptime: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'uptime' })),
            wxtunnel_id: t.Optional(t.String({ format: 'uuid', description: 'WxlanTunnel ID' })),
          },
          { description: 'the property key is the L2TP tunnel id' },
        ),
        { description: 'l2tp tunnel status (key is the wxtunnel_id)' },
      ),
    ),
    last_seen: t.Optional(t.Number({ description: 'last seen timestamp' })),
    last_trouble: t.Optional(
      t.Object({ code: t.String(), timestamp: t.Integer({ maximum: 9007199254740991 }) }),
    ),
    led: t.Optional(
      t.Object({
        brightness: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        enabled: t.Optional(t.Boolean()),
      }),
    ),
    lldp_stat: t.Optional(
      t.Object(
        {
          chassis_id: t.Optional(t.String()),
          lldp_med_supported: t.Optional(t.Boolean({ description: 'whether it support LLDP-MED' })),
          mgmt_addr: t.Optional(
            t.String({
              description: 'switch’s management address (if advertised), can be IPv4, IPv6, or MAC',
            }),
          ),
          port_desc: t.Optional(
            t.String({ description: 'port description, e.g. “2/20”, “Port 2 on Switch0”' }),
          ),
          power_allocated: t.Optional(
            t.Number({ description: 'in mW, provided/allocated by PSE' }),
          ),
          power_draw: t.Optional(t.Number({ description: 'in mW, total power needed by PD' })),
          power_request_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'number of negotiations, if it keeps increasing, we don’t have a stable power',
            }),
          ),
          power_requested: t.Optional(
            t.Number({ description: 'in mW, the current power requested by PD' }),
          ),
          system_desc: t.Optional(
            t.String({
              description: 'description provided by switch, e.g. “HP J9729A 2920-48G-POE+ Switch”',
            }),
          ),
          system_name: t.Optional(
            t.String({ description: 'name of the switch, e.g. “TC2-OWL-Stack-01”' }),
          ),
        },
        { description: 'LLDP Stat (neighbor information, power negotiations)' },
      ),
    ),
    locating: t.Optional(t.Boolean()),
    locked: t.Optional(
      t.Boolean({
        description:
          'whether this AP is considered locked (placement / orientation has been vetted)',
      }),
    ),
    mac: t.String({ description: 'device mac' }),
    map_id: t.Optional(t.String({ format: 'uuid' })),
    mesh_downlinks: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            band: t.Optional(t.String()),
            channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            idle_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            last_seen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            proto: t.Optional(t.String()),
            rssi: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            rx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            rx_packets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            rx_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            rx_retries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            site_id: t.Optional(t.String({ format: 'uuid' })),
            snr: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            tx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            tx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            tx_packets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            tx_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            tx_retries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          },
          { description: 'the property key is the mesh downlink id' },
        ),
      ),
    ),
    mesh_uplink: t.Optional(
      t.Object({
        band: t.Optional(t.String()),
        channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        idle_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        last_seen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        proto: t.Optional(t.String()),
        rssi: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rx_packets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rx_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rx_retries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        snr: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tx_packets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tx_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tx_retries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        uplink_ap_id: t.Optional(t.String({ format: 'uuid' })),
        uplink_site_id: t.Optional(t.String({ format: 'uuid' })),
      }),
    ),
    model: t.String({ description: 'device model' }),
    mount: t.Optional(t.String({ example: 'faceup' })),
    name: t.Optional(t.String()),
    num_clients: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'how many wireless clients are currently connected',
      }),
    ),
    port_stat: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          full_duplex: t.Optional(t.Boolean()),
          rx_bytes: t.Optional(t.Number()),
          rx_errors: t.Optional(t.Number()),
          rx_pkts: t.Optional(t.Number()),
          speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tx_bytes: t.Optional(t.Number()),
          tx_pkts: t.Optional(t.Number()),
          up: t.Optional(t.Boolean()),
        }),
      ),
    ),
    power_budget: t.Optional(
      t.Number({ description: 'in mW, surplus if positie or deficit if negative' }),
    ),
    power_src: t.Optional(
      t.String({ description: 'DC Input / PoE 802.3at / PoE 802.3af / LLDP / ? (unknown)' }),
    ),
    radio_config: t.Optional(
      t.Object({
        band_24: t.Optional(
          t.Object({
            bandwidth: t.Optional(t.Number()),
            channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            dynamic_chaining_enabled: t.Optional(t.Boolean()),
            power: t.Optional(t.Number()),
            rx_chain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            tx_chain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        band_5: t.Optional(
          t.Object({
            bandwidth: t.Optional(t.Number()),
            channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            dynamic_chaining_enabled: t.Optional(t.Boolean()),
            power: t.Optional(t.Number()),
            rx_chain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            tx_chain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        band_6: t.Optional(
          t.Object({
            bandwidth: t.Optional(t.Number()),
            channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            dynamic_chaining_enabled: t.Optional(t.Boolean()),
            power: t.Optional(t.Number()),
            rx_chain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            tx_chain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        scanning_enabled: t.Optional(t.Boolean()),
      }),
    ),
    radio_stat: t.Optional(
      t.Object(
        {
          band_24: t.Optional(
            t.Object(
              {
                bandwidth: t.Optional(
                  t.UnionEnum([20, 40], {
                    description: 'current channel bandwidth',
                    default: undefined,
                  }),
                ),
                channel: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'current channel the radio is running on',
                  }),
                ),
                dynamic_chaining_enalbed: t.Optional(
                  t.Boolean({ description: 'Use dynamic chaining for downlink' }),
                ),
                mac: t.Optional(
                  t.String({
                    description:
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                  }),
                ),
                num_clients: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'number of clients' }),
                ),
                power: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'transmit power (in dBm)' }),
                ),
                rx_bytes: t.Optional(t.Number()),
                rx_pkts: t.Optional(t.Number()),
                tx_bytes: t.Optional(t.Number()),
                tx_pkts: t.Optional(t.Number()),
                util_all: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'all utilization in percentage',
                  }),
                ),
                util_non_wifi: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                  }),
                ),
                util_rx_in_bss: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                  }),
                ),
                util_rx_other_bss: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                  }),
                ),
                util_tx: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'transmission utilization in percentage',
                  }),
                ),
                util_unknown_wifi: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
                  }),
                ),
              },
              { description: 'radio stat of 2.4G radio' },
            ),
          ),
          band_5: t.Optional(
            t.Object(
              {
                bandwidth: t.Optional(
                  t.UnionEnum([20, 40, 80], {
                    description: 'current channel bandwidth',
                    default: undefined,
                  }),
                ),
                channel: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'current channel the radio is running on',
                  }),
                ),
                dynamic_chaining_enalbed: t.Optional(
                  t.Boolean({ description: 'Use dynamic chaining for downlink' }),
                ),
                mac: t.Optional(
                  t.String({
                    description:
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                  }),
                ),
                num_clients: t.Optional(t.Number()),
                power: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'transmit power (in dBm)' }),
                ),
                rx_bytes: t.Optional(t.Number()),
                rx_pkts: t.Optional(t.Number()),
                tx_bytes: t.Optional(t.Number()),
                tx_pkts: t.Optional(t.Number()),
                util_all: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'all utilization in percentage',
                  }),
                ),
                util_non_wifi: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                  }),
                ),
                util_rx_in_bss: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                  }),
                ),
                util_rx_other_bss: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                  }),
                ),
                util_tx: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'transmission utilization in percentage',
                  }),
                ),
                util_unknown_wifi: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
                  }),
                ),
              },
              { description: 'radio stat of 5G radio' },
            ),
          ),
          band_6: t.Optional(
            t.Object(
              {
                bandwidth: t.Optional(
                  t.UnionEnum([20, 40, 80, 160], {
                    description: 'current channel bandwidth',
                    default: undefined,
                  }),
                ),
                channel: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'current channel the radio is running on',
                  }),
                ),
                dynamic_chaining_enalbed: t.Optional(
                  t.Boolean({ description: 'Use dynamic chaining for downlink' }),
                ),
                mac: t.Optional(
                  t.String({
                    description:
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                  }),
                ),
                num_clients: t.Optional(t.Number()),
                power: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'transmit power (in dBm)' }),
                ),
                rx_bytes: t.Optional(t.Number()),
                rx_pkts: t.Optional(t.Number()),
                tx_bytes: t.Optional(t.Number()),
                tx_pkts: t.Optional(t.Number()),
                util_all: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'all utilization in percentage',
                  }),
                ),
                util_non_wifi: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                  }),
                ),
                util_rx_in_bss: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                  }),
                ),
                util_rx_other_bss: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                  }),
                ),
                util_tx: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'transmission utilization in percentage',
                  }),
                ),
                util_unknown_wifi: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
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
    rx_bps: t.Optional(t.Number()),
    rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    serial: t.Optional(t.String({ description: 'serial' })),
    status: t.Optional(
      t.UnionEnum(['connected', 'disconnected', 'restarting', 'upgrading'], { default: undefined }),
    ),
    tx_bps: t.Optional(t.Number()),
    tx_bytes: t.Optional(t.Number()),
    tx_pkts: t.Optional(t.Number()),
    type: t.Optional(t.String({ description: 'device type, ap / ble' })),
    uptime: t.Optional(
      t.Number({ description: 'how long, in seconds, has the device been up (or rebooted)' }),
    ),
    usb_stat: t.Optional(
      t.Object({
        channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        connected: t.Optional(t.Boolean()),
        last_activity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        type: t.Optional(t.String()),
        up: t.Optional(t.Boolean()),
      }),
    ),
    version: t.Optional(t.String()),
    x: t.Optional(t.Number()),
    y: t.Optional(t.Number()),
  },
  { description: 'AP statistics' },
)

export const StatsDeviceGatewaySchema = t.Object(
  {
    cluster_stat: t.Optional(t.Record(t.String(), t.Object({ status: t.Optional(t.String()) }))),
    cpu2_stat: t.Optional(t.String()),
    cpu_stat: t.Optional(
      t.Object({
        idle: t.Optional(t.Number()),
        interrupt: t.Optional(t.Number()),
        load_avg: t.Optional(t.Array(t.Object({}))),
        system: t.Optional(t.Number()),
        user: t.Optional(t.Number()),
      }),
    ),
    hostname: t.Optional(t.String()),
    ip: t.Optional(t.String({ description: 'IP address' })),
    ip_stat: t.Optional(
      t.Object({
        dns: t.Optional(t.Array(t.Object({}))),
        dns_suffix: t.Optional(t.Array(t.Object({}))),
        gateway: t.Optional(t.String()),
        gateway6: t.Optional(t.String()),
        ip: t.Optional(t.String()),
        ip6: t.Optional(t.String()),
        ips: t.Optional(t.Object({ '{vlan}': t.Optional(t.String()) })),
        netmask: t.Optional(t.String()),
        netmask6: t.Optional(t.String()),
      }),
    ),
    last_seen: t.Optional(t.Number({ description: 'last seen timestamp' })),
    mac: t.String({ description: 'device mac' }),
    memory_stat: t.Optional(t.Object({ usage: t.Number() })),
    model: t.Optional(t.String({ description: 'device model' })),
    module2_stat: t.Optional(t.String()),
    module_stat: t.Optional(
      t.Array(
        t.Object({
          fans: t.Optional(
            t.Array(
              t.Object({
                airflow: t.Optional(t.String()),
                name: t.Optional(t.String()),
                status: t.Optional(t.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          model: t.Optional(t.String()),
          poe: t.Optional(
            t.Object({ max_power: t.Optional(t.Number()), power_draw: t.Optional(t.Number()) }),
          ),
          psus: t.Optional(
            t.Array(t.Object({ name: t.Optional(t.String()), status: t.Optional(t.String()) }), {
              minItems: 1,
              uniqueItems: true,
            }),
          ),
          serial: t.Optional(t.String()),
          temperatures: t.Optional(
            t.Array(
              t.Object({
                celsius: t.Optional(t.Number()),
                name: t.Optional(t.String()),
                status: t.Optional(t.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          vc_links: t.Optional(
            t.Array(
              t.Object({
                neighbor_module_idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                neighbor_port_id: t.Optional(t.String()),
                port_id: t.Optional(t.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          vc_role: t.Optional(t.String()),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    name: t.Optional(t.String()),
    serial: t.Optional(t.String({ description: 'serial' })),
    spu2_stat: t.Optional(t.String()),
    spu_stat: t.Optional(
      t.Object({
        cpu: t.Optional(t.Number()),
        memory: t.Optional(t.Number()),
        sessions: t.Optional(
          t.Object({
            current: t.Optional(t.Number()),
            max: t.Optional(t.Number()),
            pending: t.Optional(t.Number()),
            valid: t.Optional(t.Number()),
          }),
        ),
      }),
    ),
    status: t.Optional(t.String()),
    type: t.Optional(t.String()),
    uptime: t.Optional(t.Number()),
    version: t.Optional(t.String()),
  },
  { description: 'Gateway statistics' },
)

export const StatsDeviceOtherSchema = t.Object({
  last_config: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_seen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  mac: t.Optional(t.String()),
  uptime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vendor: t.Optional(t.String()),
  vendor_specific: t.Optional(t.Object({})),
  version: t.Optional(t.String()),
})

export const StatsDeviceSwitchSchema = t.Object(
  {
    cpu_stat: t.Optional(
      t.Object({
        idle: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Percentage of CPU time that is idle',
          }),
        ),
        interrupt: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Percentage of CPU time being used by interrupts',
          }),
        ),
        load_avg: t.Optional(
          t.Array(t.Object({}), { description: 'Load averages for the last 1, 5, and 15 minutes' }),
        ),
        system: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Percentage of CPU time being used by system processes',
          }),
        ),
        user: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Percentage of CPU time being used by user processe',
          }),
        ),
      }),
    ),
    hostname: t.Optional(t.String()),
    if_stat: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          ips: t.Optional(t.Array(t.String())),
          port_id: t.Optional(t.String()),
          rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          up: t.Optional(t.Boolean()),
        }),
        { description: 'Property key is the interface name' },
      ),
    ),
    ip: t.Optional(t.String()),
    ip_stat: t.Optional(
      t.Object({
        dns: t.Optional(t.Array(t.Object({}))),
        dns_suffix: t.Optional(t.Array(t.Object({}))),
        gateway: t.Optional(t.String()),
        gateway6: t.Optional(t.String()),
        ip: t.Optional(t.String()),
        ip6: t.Optional(t.String()),
        ips: t.Optional(
          t.Object({
            vlan1: t.Optional(t.String()),
            vlan193: t.Optional(t.String()),
            vlan3157: t.Optional(t.String()),
          }),
        ),
        netmask: t.Optional(t.String()),
        netmask6: t.Optional(t.String()),
      }),
    ),
    last_seen: t.Optional(t.Number()),
    last_trouble: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({
              description:
                'Codes:\n- 102   No DHCP lease received on any interface\n- 103   No default gateway\n- 104   Gateway unreachable\n- 105   No DNS server\n- 106   DNS lookup failed\n- 108   Agent cannot connect to controller\n- 109   Authentication failed\n- 110   Underlying service (i.e. Netconf/SSH/HTTPS) is down\n- 113   DNS failure with Mist cloud\n- 114   Empty DNS response with Mist cloud',
            }),
          ),
          timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        { description: 'last trouble code of switch' },
      ),
    ),
    mac: t.Optional(t.String()),
    memory_stat: t.Optional(
      t.Object(
        { usage: t.Optional(t.Number()) },
        { description: 'memory usage stat (for virtual chassis, memory usage of master RE)' },
      ),
    ),
    model: t.Optional(t.String()),
    module_stat: t.Optional(
      t.Array(
        t.Object({
          fans: t.Optional(
            t.Array(
              t.Object({
                airflow: t.Optional(t.String()),
                name: t.Optional(t.String()),
                status: t.Optional(t.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          model: t.Optional(t.String()),
          pics: t.Optional(
            t.Object({
              idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              port_groups: t.Optional(
                t.Array(
                  t.Object({
                    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    type: t.Optional(t.String()),
                  }),
                ),
              ),
            }),
          ),
          poe: t.Optional(
            t.Object({ max_power: t.Optional(t.Number()), power_draw: t.Optional(t.Number()) }),
          ),
          psus: t.Optional(
            t.Array(t.Object({ name: t.Optional(t.String()), status: t.Optional(t.String()) }), {
              minItems: 1,
              uniqueItems: true,
            }),
          ),
          serial: t.Optional(t.String()),
          temperatures: t.Optional(
            t.Array(
              t.Object({
                celsius: t.Optional(t.Number()),
                name: t.Optional(t.String()),
                status: t.Optional(t.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          vc_links: t.Optional(
            t.Array(
              t.Object({
                neighbor_module_idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                neighbor_port_id: t.Optional(t.String()),
                port_id: t.Optional(t.String()),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          vc_role: t.Optional(t.String()),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    name: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    status: t.Optional(t.String()),
    type: t.Optional(t.String()),
    uptime: t.Optional(t.Number()),
    version: t.Optional(t.String()),
  },
  { description: 'Switch statistics' },
)

export const StatsMxedgeSchema = t.Object(
  {
    cpu_stat: t.Optional(
      t.Object(
        {
          cpus: t.Optional(
            t.Record(
              t.String(),
              t.Object({
                idle: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                interrupt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                system: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                usage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
          ),
          idle: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'percentage of Idle, Idle/(Idle + Busy) since last sampling',
            }),
          ),
          interrupt: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'percentage of Interrupt, (Irq + SoftIrq)/(Idle + Busy) since last sampling',
            }),
          ),
          system: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'percentage of System, System/(Idle + Busy) since last sampling',
            }),
          ),
          usage: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'percentage of load, Busy/(Idle + Busy) since last sampling',
            }),
          ),
          user: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'percentage of User, User/(Idle + Busy) since last sampling',
            }),
          ),
        },
        { description: 'CPU/core stats list' },
      ),
    ),
    created_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    for_site: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    ip_stat: t.Optional(
      t.Object(
        {
          ip: t.Optional(t.String()),
          ips: t.Optional(
            t.Record(t.String(), t.String(), {
              description: 'Property key is the interface name. IPs for each net interface',
            }),
          ),
          macs: t.Optional(
            t.Record(
              t.String(),
              t.String({ description: 'MAC addresses for each net interface' }),
              { description: 'Property key is the interface name. MAC for each net interface' },
            ),
          ),
        },
        { description: 'OOBM IP stats' },
      ),
    ),
    lag_stat: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          active_ports: t.Optional(
            t.Array(t.String(), {
              description: 'list of ports active on the LAG defined by the LACP',
            }),
          ),
        }),
        { description: 'Stat for LAG (Link Aggregation Group). Property key is the LAG name' },
      ),
    ),
    last_seen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mac: t.Optional(t.String()),
    memory_stat: t.Optional(
      t.Object(
        {
          active: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The amount of memory, in kibibytes, that has been used more recently and is usually not reclaimed unless absolutely necessary.',
            }),
          ),
          available: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'An estimate of how much memory is available for starting new applications, without swapping.',
            }),
          ),
          buffers: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The amount, in kibibytes, of temporary storage for raw disk blocks.',
            }),
          ),
          cached: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The amount of physical RAM, in kibibytes, used as cache memory.',
            }),
          ),
          free: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The amount of physical RAM, in kibibytes, left unused by the system',
            }),
          ),
          inactive: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The amount of memory, in kibibytes, that has been used less recently and is more eligible to be reclaimed for other purposes.',
            }),
          ),
          swap_cached: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The amount of memory, in kibibytes, that has once been moved into swap, then back into the main memory, but still also remains in the swapfile.',
            }),
          ),
          swap_free: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total amount of swap free, in kibibytes.',
            }),
          ),
          swap_total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total amount of swap available, in kibibytes.',
            }),
          ),
          total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Total amount of usable RAM, in kibibytes, which is physical RAM minus a number of reserved bits and the kernel binary code',
            }),
          ),
          usage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        { description: 'Memory usage' },
      ),
    ),
    model: t.Optional(t.String()),
    modified_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mxagent_registered: t.Optional(t.Boolean()),
    mxcluster_id: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String({ description: 'The name of the tunnel' })),
    num_tunnels: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    org_id: t.Optional(t.String({ format: 'uuid' })),
    port_stat: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          full_duplex: t.Optional(t.Boolean()),
          mac: t.Optional(t.String()),
          rx_bytes: t.Optional(t.Number()),
          rx_errors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          state: t.Optional(t.String()),
          tx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tx_errors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          up: t.Optional(t.Boolean()),
        }),
      ),
    ),
    sensor_stat: t.Optional(t.Object({})),
    service_stat: t.Optional(
      t.Object(
        {
          mxagent: t.Optional(
            t.Object({
              ext_ip: t.Optional(
                t.String({
                  description:
                    'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
                }),
              ),
              last_seen: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
                }),
              ),
              package_state: t.Optional(
                t.String({ description: 'package/service installation state.' }),
              ),
              package_version: t.Optional(
                t.String({ description: 'package/service installation state.' }),
              ),
              running_state: t.Optional(t.String({ description: 'service running state.' })),
              uptime: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'service uptime.' }),
              ),
            }),
          ),
          tunterm: t.Optional(
            t.Object({
              ext_ip: t.Optional(
                t.String({
                  description:
                    'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
                }),
              ),
              last_seen: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
                }),
              ),
              package_state: t.Optional(
                t.String({ description: 'package/service installation state.' }),
              ),
              package_version: t.Optional(
                t.String({ description: 'package/service installation state.' }),
              ),
              running_state: t.Optional(t.String({ description: 'service running state.' })),
              uptime: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'service uptime.' }),
              ),
            }),
          ),
        },
        { description: 'stat for each services' },
      ),
    ),
    services: t.Optional(t.Array(t.Object({}))),
    site_id: t.Optional(t.String({ format: 'uuid' })),
    status: t.Optional(t.String()),
    tunterm_id: t.Optional(t.String({ format: 'uuid' })),
    tunterm_ip_config: t.Optional(
      t.Object({
        gateway: t.Optional(t.String()),
        ip: t.Optional(t.String()),
        netmask: t.Optional(t.String()),
      }),
    ),
    tunterm_port_config: t.Optional(
      t.Object({
        downstream_ports: t.Optional(t.Array(t.Object({}))),
        separate_upstream_downstream: t.Optional(t.Boolean()),
        upstream_ports: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    tunterm_registered: t.Optional(t.Boolean()),
    tunterm_stat: t.Optional(t.Object({ monitoring_failed: t.Optional(t.Boolean()) })),
    uptime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    virtualization_type: t.Optional(t.String({ description: 'Virtualization environment' })),
  },
  { description: '' },
)

export const StatsMxtunnelSchema = t.Object(
  {
    ap: t.ReadonlyOptional(t.String({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    last_seen: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    mxcluster_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mxedge_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    mxtunnel_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    peer_mxedge_id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'MxEdge ID of the peer(mist edge to mist edge tunnel)',
        readOnly: true,
      }),
    ),
    remote_ip: t.ReadonlyOptional(t.String({ readOnly: true })),
    remote_port: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    rx_control_pkts: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    sessions: t.ReadonlyOptional(
      t.Array(
        t.Object({
          local_sid: t.Integer({
            maximum: 9007199254740991,
            description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
          }),
          remote_id: t.String({ description: 'WxlanTunnel Remote ID' }),
          remote_sid: t.Integer({
            maximum: 9007199254740991,
            description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
          }),
          state: t.String(),
        }),
        { minItems: 1, uniqueItems: true, description: 'list of sessions\n', readOnly: true },
      ),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['idle', 'wait-ctrl-reply', 'wait-ctrl-conn', 'established', 'established_with_session'],
        {
          description:
            'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    tx_control_pkts: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    uptime: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  },
  { description: 'MxTunnels statistics ' },
)

export const StatsOrgSchema = t.Object(
  {
    alarmtemplate_id: t.String({ format: 'uuid' }),
    allow_mist: t.Boolean(),
    created_time: t.Number(),
    id: t.String({ format: 'uuid' }),
    modified_time: t.Number(),
    msp_id: t.String({ format: 'uuid' }),
    name: t.String(),
    num_devices: t.Integer({ maximum: 9007199254740991 }),
    num_devices_connected: t.Integer({ maximum: 9007199254740991 }),
    num_devices_disconnected: t.Integer({ maximum: 9007199254740991 }),
    num_inventory: t.Integer({ maximum: 9007199254740991 }),
    num_sites: t.Integer({ maximum: 9007199254740991 }),
    orggroup_ids: t.Array(t.String({ format: 'uuid' })),
    session_expiry: t.Integer({ maximum: 9007199254740991 }),
    sle: t.Array(
      t.Object({
        path: t.String(),
        user_minutes: t.Optional(t.Object({ ok: t.Number(), total: t.Number() })),
      }),
      { minItems: 1, uniqueItems: true },
    ),
  },
  { description: 'Org statistics' },
)

export const StatsSdkclientSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    last_seen: t.Number({ description: 'last seen timestamp' }),
    map_id: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'map_id of the sdk client (if known), or null' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ description: 'name of the sdk client (if provided)' })),
    network_connection: t.Object(
      { mac: t.String(), rssi: t.Number(), signal_level: t.Number(), type: t.String() },
      {
        description:
          'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
      },
    ),
    uuid: t.String({ format: 'uuid', description: 'uuid of the sdk client' }),
    x: t.Optional(
      t.Number({ description: 'x (in pixels) of user location on the map (if known)' }),
    ),
    y: t.Optional(
      t.Number({ description: 'y (in pixels) of user location on the map (if known)' }),
    ),
  },
  { description: 'SDK Client statistics' },
)

export const StatsSdkclientDetailsSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    last_seen: t.Number({ description: 'last seen timestamp' }),
    map_id: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'map_id of the sdk client (if known), or null' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ description: 'name of the sdk client (if provided)' })),
    network_connection: t.Optional(
      t.Object(
        { mac: t.String(), rssi: t.Number(), signal_level: t.Number(), type: t.String() },
        {
          description:
            'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
        },
      ),
    ),
    uuid: t.String({ format: 'uuid', description: 'uuid of the sdk client' }),
    vbeacons: t.Optional(
      t.Array(t.Object({ id: t.String({ format: 'uuid' }), since: t.Number() }), {
        minItems: 1,
        uniqueItems: true,
        description: 'list of beacon_id’s of the sdk client is in and since when (if known)',
      }),
    ),
    x: t.Optional(
      t.Number({ description: 'x (in pixels) of user location on the map (if known)' }),
    ),
    y: t.Optional(
      t.Number({ description: 'y (in pixels) of user location on the map (if known)' }),
    ),
    zones: t.Optional(
      t.Array(t.Object({ id: t.String({ format: 'uuid' }), since: t.Number() }), {
        minItems: 1,
        uniqueItems: true,
        description: 'list of zone_id’s of the sdk client is in and since when (if known)',
      }),
    ),
  },
  { description: 'SDK Client Details statistics' },
)

export const StatsSiteSchema = t.Object(
  {
    address: t.String(),
    alarmtemplate_id: t.String({ format: 'uuid' }),
    country_code: t.String(),
    created_time: t.Number(),
    id: t.String({ format: 'uuid' }),
    lat: t.Number(),
    latlng: t.Object({ lat: t.Number(), lng: t.Number() }),
    lng: t.Number(),
    modified_time: t.Number(),
    msp_id: t.String(),
    name: t.String(),
    networktemplate_id: t.String({ format: 'uuid' }),
    num_ap: t.Integer({ maximum: 9007199254740991 }),
    num_ap_connected: t.Integer({ maximum: 9007199254740991 }),
    num_clients: t.Integer({ maximum: 9007199254740991 }),
    num_devices: t.Integer({ maximum: 9007199254740991 }),
    num_devices_connected: t.Integer({ maximum: 9007199254740991 }),
    num_gateway: t.Integer({ maximum: 9007199254740991 }),
    num_gateway_connected: t.Integer({ maximum: 9007199254740991 }),
    num_switch: t.Integer({ maximum: 9007199254740991 }),
    num_switch_connected: t.Integer({ maximum: 9007199254740991 }),
    org_id: t.String({ format: 'uuid' }),
    rftemplate_id: t.String({ format: 'uuid' }),
    secpolicy_id: t.Optional(t.Unknown()),
    sitegroup_ids: t.Array(t.String({ format: 'uuid' })),
    timezone: t.String(),
    tzoffset: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Site statistics' },
)

export const StatsSwitchPortSchema = t.Object(
  {
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    mac: t.Readonly(t.String({ readOnly: true })),
    neighbor_mac: t.Readonly(
      t.String({ description: 'chassis identifier of the chassis type listed', readOnly: true }),
    ),
    neighbor_port_desc: t.ReadonlyOptional(
      t.String({
        description:
          'description supplied by the system on the interface E.g. “GigabitEthernet2/0/39”',
        readOnly: true,
      }),
    ),
    neighbor_system_name: t.ReadonlyOptional(
      t.String({
        description:
          'name supplied by the system on the interface E.g. neighbor system name E.g. “Kumar-Acc-SW.mist.local”',
        readOnly: true,
      }),
    ),
    org_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    poe_disabled: t.ReadonlyOptional(
      t.Boolean({ description: 'is the POE configured not be disabled.', readOnly: true }),
    ),
    port_id: t.Readonly(t.String({ readOnly: true })),
    port_mac: t.Readonly(t.String({ description: 'interface mac address', readOnly: true })),
    rx_bytes: t.Readonly(
      t.Integer({ maximum: 9007199254740991, description: 'rx bytes', readOnly: true }),
    ),
    rx_pkts: t.Readonly(
      t.Integer({ maximum: 9007199254740991, description: 'rx packets', readOnly: true }),
    ),
    site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    speed: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: 'port speed', readOnly: true }),
    ),
    tx_bytes: t.Readonly(
      t.Integer({ maximum: 9007199254740991, description: 'tx bytes', readOnly: true }),
    ),
    tx_pkts: t.Readonly(
      t.Integer({ maximum: 9007199254740991, description: 'tx packets', readOnly: true }),
    ),
    up: t.ReadonlyOptional(
      t.Boolean({ description: 'indicates if interface is up', readOnly: true }),
    ),
    xcvr_part_number: t.Optional(t.String()),
  },
  { description: 'Switch port statistics' },
)

export const StatsUnconnectedClientsSchema = t.Object(
  {
    ap_mac: t.String({ description: 'mac address of the AP that heard the client' }),
    last_seen: t.Number({ description: 'last seen timestamp' }),
    mac: t.String({ description: 'mac address of the (unconnected) client' }),
    manufacture: t.String({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'map_id of the client (if known), or null' }),
        t.Null(),
      ]),
    ),
    rssi: t.Integer({
      maximum: 9007199254740991,
      description: 'client RSSI observered by the AP that heard the client (in dBm)',
    }),
    x: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'x (in pixels) of user location on the map (if known)',
      }),
    ),
    y: t.Integer({
      maximum: 9007199254740991,
      description: 'y (in pixels) of user location on the map (if known)',
    }),
  },
  { description: 'Unconnected clients statistics' },
)

export const StatsWantunnelSchema = t.Object({
  auth_algo: t.Optional(t.String({ description: 'authentication algorithm' })),
  encrypt_algo: t.Optional(t.String({ description: 'encryption algorithm' })),
  ike_version: t.Optional(t.String({ description: 'ike version' })),
  ip: t.Optional(t.String({ description: 'ip address' })),
  last_event: t.Optional(t.String({ description: 'reason of why the tunnel is down' })),
  mac: t.Optional(t.String({ description: 'router mac address' })),
  node: t.Optional(t.String({ description: 'node0/node1' })),
  org_id: t.Optional(t.String()),
  peer_host: t.Optional(t.String({ description: 'peer host' })),
  peer_ip: t.Optional(t.String({ description: 'peer ip address' })),
  protocol: t.Optional(t.UnionEnum(['ipsec', 'gre'], { default: undefined })),
  rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  site_id: t.Optional(t.String()),
  tunnel_name: t.Optional(t.String({ description: 'Mist Tunnel Name' })),
  tx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  up: t.Optional(t.Boolean()),
  uptime: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'duration from first (or last) SA was established',
    }),
  ),
})

export const StatsWxruleSchema = t.Object(
  {
    action: t.String(),
    client_mac: t.Array(t.String()),
    dst_allow_wxtags: t.Array(t.String()),
    dst_deny_wxtags: t.Array(t.String()),
    dst_wxtags: t.Array(t.String()),
    name: t.String(),
    order: t.Integer({ maximum: 9007199254740991 }),
    src_wxtags: t.Array(t.String()),
    usage: t.Object({}),
  },
  { description: 'Wxrule statistics' },
)

export const StatsZoneSchema = t.Object(
  {
    assets_waits: t.Optional(
      t.Object(
        {
          avg: t.Number({ description: 'average wait time in seconds' }),
          max: t.Number({ description: 'longest wait time in seconds' }),
          min: t.Number({ description: 'shortest wait time in seconds' }),
          p95: t.Number({ description: '95th percentile of all the wait time(s)' }),
        },
        { description: 'ble asset wait time right now' },
      ),
    ),
    clients_waits: t.Optional(
      t.Object(
        {
          avg: t.Number({ description: 'average wait time in seconds' }),
          max: t.Number({ description: 'longest wait time in seconds' }),
          min: t.Number({ description: 'shortest wait time in seconds' }),
          p95: t.Number({ description: '95th percentile of all the wait time(s)' }),
        },
        { description: 'client wait time right now' },
      ),
    ),
    id: t.String({ format: 'uuid', description: 'id of the zone' }),
    map_id: t.String({ format: 'uuid', description: 'map_id of the zone' }),
    name: t.String({ description: 'name of the zone' }),
    num_assets: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of assets' }),
    ),
    num_clients: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'number of wifi clients (unconnected + connected)',
      }),
    ),
    num_sdkclients: t.Integer({ maximum: 9007199254740991, description: 'number of sdk clients' }),
    sdkclients_waits: t.Optional(
      t.Object(
        {
          avg: t.Number({ description: 'average wait time in seconds' }),
          max: t.Number({ description: 'longest wait time in seconds' }),
          min: t.Number({ description: 'shortest wait time in seconds' }),
          p95: t.Number({ description: '95th percentile of all the wait time(s)' }),
        },
        { description: 'sdkclient wait time right now' },
      ),
    ),
  },
  { description: 'Zone statistics' },
)

export const StatsZoneDetailsSchema = t.Object(
  {
    assets: t.Optional(
      t.Array(t.String(), {
        description: 'list of ble assets currently in the zone and when they entered',
      }),
    ),
    client_waits: t.Object(
      {
        avg: t.Integer({ maximum: 9007199254740991, description: 'average wait time in seconds' }),
        max: t.Integer({ maximum: 9007199254740991, description: 'longest wait time in seconds' }),
        min: t.Integer({ maximum: 9007199254740991, description: 'shortest wait time in seconds' }),
        p95: t.Integer({
          maximum: 9007199254740991,
          description: '95th percentile of all the wait time(s)',
        }),
      },
      { description: 'client wait time right now' },
    ),
    clients: t.Optional(
      t.Array(t.String(), {
        description: 'list of clients currently in the zone and when they entered',
      }),
    ),
    id: t.String({ format: 'uuid', description: 'id of the zone' }),
    map_id: t.String({ format: 'uuid', description: 'map_id of the zone' }),
    name: t.String({ description: 'name of the zone' }),
    num_clients: t.Integer({ maximum: 9007199254740991 }),
    num_sdkclients: t.Integer({
      maximum: 9007199254740991,
      description: 'sdkclient wait time right now',
    }),
    sdkclients: t.Optional(
      t.Array(t.String(), {
        description: 'list of sdkclients currently in the zone and when they entered',
      }),
    ),
  },
  { description: 'Zone details statistics' },
)

export const TemplateSchema = t.Object(
  {
    applies: t.Optional(
      t.Object(
        {
          org_id: t.Optional(
            t.String({
              format: 'uuid',
              description:
                'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
            }),
          ),
          site_ids: t.Optional(
            t.Array(t.String({ format: 'uuid' }), { description: 'list of site ids' }),
          ),
          sitegroup_ids: t.Optional(
            t.Array(t.String({ format: 'uuid' }), { description: 'list of sitegroup ids' }),
          ),
        },
        {
          description:
            'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
        },
      ),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    deviceprofile_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { description: 'list of Device Profile ids' }),
    ),
    exceptions: t.Optional(
      t.Object(
        {
          site_ids: t.Optional(
            t.Array(t.String({ format: 'uuid' }), { description: 'list of site ids' }),
          ),
          sitegroup_ids: t.Optional(
            t.Array(t.String({ format: 'uuid' }), { description: 'list of sitegroup ids' }),
          ),
        },
        { description: 'where this template should not be applied to (takes precedence)' },
      ),
    ),
    filter_by_deviceprofile: t.Optional(
      t.Boolean({ description: 'whether to further filter by Device Profile' }),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String(),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  },
  { description: 'Template' },
)

export const TicketSchema = t.Object(
  {
    case_number: t.ReadonlyOptional(t.String({ readOnly: true })),
    comments: t.Optional(
      t.Array(
        t.Object({
          attachments: t.Optional(
            t.Array(
              t.Object({
                content_type: t.Optional(t.String()),
                content_url: t.Optional(t.String()),
                size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
          ),
          author: t.String(),
          comment: t.String(),
          created_at: t.Integer({ maximum: 9007199254740991 }),
        }),
      ),
    ),
    created_at: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    requester: t.ReadonlyOptional(t.String({ readOnly: true })),
    requester_email: t.Optional(
      t.String({ format: 'email', description: 'email of the requester' }),
    ),
    status: t.Optional(
      t.UnionEnum(['open', 'pending', 'solved', 'closed'], {
        description:
          'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
        default: undefined,
      }),
    ),
    subject: t.String(),
    type: t.String({ description: 'question (default) / bug / critical' }),
    updated_at: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  },
  { description: 'Support Ticket' },
)

export const VbeaconSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    major: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'bluetooth tag major' })),
    map_id: t.Optional(
      t.String({ format: 'uuid', description: 'map where the device belongs to' }),
    ),
    message: t.Optional(
      t.String({
        description: 'a message that can be displayed when the sdkclient gets near the vbeacon',
      }),
    ),
    minor: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'bluetooth tag minor' })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.Optional(t.String({ description: 'name / label of the device' })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    power: t.Optional(
      t.Integer({
        minimum: -30,
        maximum: 100,
        description:
          'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
        default: 4,
      }),
    ),
    power_mode: t.Optional(
      t.UnionEnum(['default', 'custom'], { description: 'default / custom', default: 'default' }),
    ),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    url: t.Optional(t.String({ description: 'URL to show, optional' })),
    uuid: t.Optional(t.String({ format: 'uuid', description: 'bluetooth tag UUID' })),
    wayfinding_nodename: t.Optional(
      t.String({ description: 'the name to be used in wayfinding_path or wayfinding_grid blob' }),
    ),
    x: t.Optional(t.Number({ description: 'x in pixel' })),
    y: t.Optional(t.Number({ description: 'y in pixel' })),
  },
  { description: 'vBeacon' },
)

export const VpnSchema = t.Object(
  {
    created_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    name: t.String({ minLength: 1 }),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    paths: t.Record(
      t.String(),
      t.Object({
        bfd_profile: t.Optional(t.UnionEnum(['broadband', 'lte'], { default: 'broadband' })),
        ip: t.Optional(t.String({ minLength: 1, description: 'if different from the wan port' })),
      }),
    ),
  },
  { description: '' },
)

export const WebhookSchema = t.Object({
  created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
  enabled: t.Optional(t.Boolean({ description: 'whether webhook is enabled', default: true })),
  for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  headers: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
        },
      ),
      t.Null(),
    ]),
  ),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
  name: t.Optional(t.Union([t.String({ description: 'name of the webhook' }), t.Null()])),
  org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  secret: t.Optional(
    t.Union([
      t.String({
        description:
          'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
      }),
      t.Null(),
    ]),
  ),
  site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  splunk_token: t.Optional(
    t.Union([
      t.String({
        description:
          'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
      }),
      t.Null(),
    ]),
  ),
  topics: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        description:
          'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
        default: [],
      },
    ),
  ),
  type: t.Optional(
    t.Union([
      t.UnionEnum(['http-post', 'splunk'], {
        description: 'http-post (default) / splunk / google-pubsub / aws-sns',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  url: t.Optional(t.Union([t.String(), t.Null()])),
  verify_cert: t.Optional(
    t.Boolean({
      description: 'when url uses HTTPS, whether to verify the certificate',
      default: false,
    }),
  ),
})

export const WebhookAlarmsSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        aps: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
        bssids: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
        count: t.ReadonlyOptional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'If present, represents number of events of given type occurred in current interval, default=1',
            readOnly: true,
          }),
        ),
        event_id: t.ReadonlyOptional(
          t.String({ format: 'uuid', description: 'event id', readOnly: true }),
        ),
        for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
        id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
        last_seen: t.Readonly(t.Number({ readOnly: true })),
        org_id: t.Readonly(t.String({ format: 'uuid', description: 'org id', readOnly: true })),
        site_id: t.Readonly(t.String({ format: 'uuid', description: 'site id', readOnly: true })),
        ssids: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
        timestamp: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
        type: t.Readonly(t.String({ description: 'event type', readOnly: true })),
        update: t.ReadonlyOptional(
          t.Boolean({
            description:
              'If presents, represents that this is an update to event with given id sent earlier. default=false',
            readOnly: true,
          }),
        ),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: t.String({ description: 'topic subscribed to', default: 'alarms' }),
  },
  {
    description:
      '**N.B.**: Fields like `aps`, `bssids`, `ssids` are event specific. They are relevant to this event type ( rogue-ap-detected). For a different event type, different fields may be sent. These don’t contain all affected entities and are representative samples of entities (capped at 10). For marvis action related events, we expose `details` to include more event specific details.\n\nEvents specific fields for other alarm event type can be found with API https://api.mist.com/api/v1/const/alarm_defs, under “fields” array of /alarm_defs response object.',
  },
)

export const WebhookAssetRawSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        asset_id: t.String({ format: 'uuid', description: 'asset id' }),
        beam: t.Integer({
          maximum: 9007199254740991,
          description: 'antenna index, from 1-8, clock-wise starting from the LED',
        }),
        device_id: t.String({
          format: 'uuid',
          description: 'device where the asset reading is from',
        }),
        ibeacon_major: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'iBeacon major' }),
        ),
        ibeacon_minor: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'iBeacon minor' }),
        ),
        ibeacon_uuid: t.Optional(t.String({ format: 'uuid', description: 'iBeacon UUID' })),
        mac: t.String({ description: 'MAC of the beacon' }),
        map_id: t.String({ format: 'uuid', description: 'map id' }),
        mfg_company_id: t.Number({ description: 'optional, BLE manufacturing company ID' }),
        mfg_data: t.String({
          description:
            'optional, BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
        }),
        rssi: t.Number({ description: 'signal strength' }),
        service_data_data: t.Optional(
          t.String({ description: 'optional, data from service data' }),
        ),
        service_data_last_rx_time: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'optional, last data transmit time from service data',
          }),
        ),
        service_data_rx_cnt: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'optional, data transmit count from service data',
          }),
        ),
        service_data_uuid: t.Optional(
          t.String({ format: 'uuid', description: 'optional, UUID from service data' }),
        ),
        service_packets: t.Optional(
          t.Array(
            t.Object({
              service_data: t.Optional(t.String({ description: 'ata from service data' })),
              service_uuid: t.Optional(t.String({ description: 'UUID from service data' })),
            }),
            { description: 'list of service data packets heard from the asset/ beacon' },
          ),
        ),
        site_id: t.String({ format: 'uuid', description: 'site id' }),
        timestamp: t.Number(),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: t.String({ description: 'topic subscribed to', default: 'asset-raw' }),
  },
  { description: 'asset raw webhook' },
)

export const WebhookAuditsSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        admin_name: t.String(),
        device_id: t.String({ format: 'uuid' }),
        id: t.String({ format: 'uuid' }),
        message: t.String(),
        org_id: t.String({ format: 'uuid' }),
        site_id: t.String({ format: 'uuid' }),
        src_ip: t.String(),
        timestamp: t.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: t.String({ default: 'audits' }),
  },
  { description: 'audit webhook' },
)

export const WebhookClientJoinSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        ap: t.String({ description: 'mac address of the AP the client connected to' }),
        ap_name: t.String({ description: 'user-friendly name of the AP the client connected to.' }),
        band: t.String({ description: '5GHz or 2.4GHz band' }),
        bssid: t.String(),
        connect: t.Integer({
          maximum: 9007199254740991,
          description: 'time when the user connects',
        }),
        connect_float: t.Number({
          description: 'floating point connect timestamp with millisecond precision',
        }),
        mac: t.String({ description: 'the client’s mac' }),
        org_id: t.String({ format: 'uuid' }),
        rssi: t.Number({ description: 'RSSI when the client associated' }),
        site_id: t.String({ format: 'uuid' }),
        site_name: t.String(),
        ssid: t.String({ description: 'ESSID' }),
        timestamp: t.Number(),
        version: t.Number({ description: 'schema version of this message' }),
        wlan_id: t.String({ format: 'uuid' }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: t.String({ default: 'client-join' }),
  },
  { description: 'client join webhook' },
)

export const WebhookClientSessionsSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        ap: t.String({
          description: 'mac address of the AP the client roamed or disconnected from',
        }),
        ap_name: t.String({
          description: 'user-friendly name of the AP the client roamed or disconnected from.',
        }),
        band: t.String({ description: '5GHz or 2.4GHz band' }),
        bssid: t.String(),
        client_family: t.String({
          description: 'device family E.g. “Mac”, “iPhone”, “Apple watch”',
        }),
        client_manufacture: t.String({ description: 'device manufacturer E.g. “Apple”' }),
        client_model: t.String({ description: 'device model E.g. “8+”, “XS”' }),
        client_os: t.String({
          description: 'device operating system E.g. “Mojave”, “Windows 10”, “Linux”',
        }),
        connect: t.Integer({
          maximum: 9007199254740991,
          description: 'time when the user connects',
        }),
        connect_float: t.Number({
          description: 'floating point connect timestamp with millisecond precision',
        }),
        disconnect: t.Integer({
          maximum: 9007199254740991,
          description: 'time when the user disconnects',
        }),
        disconnect_float: t.Number({
          description: 'floating point disconnect timestamp with millisecond precision',
        }),
        duration: t.Integer({
          maximum: 9007199254740991,
          description:
            'the duration of the roamed or complete session indicated by termination_reason field.',
        }),
        mac: t.String({ description: 'the client’s mac' }),
        next_ap: t.String({ description: 'the AP the client has roamed to.' }),
        org_id: t.String({ format: 'uuid' }),
        rssi: t.Number({ description: 'latest average RSSI before the user disconnects' }),
        site_id: t.String({ format: 'uuid' }),
        site_name: t.String(),
        ssid: t.String(),
        termination_reason: t.Integer({
          maximum: 9007199254740991,
          description:
            '1 disassociate - when the client disassociates. 2 inactive - when the client is timeout. 3 roamed - when the client is roamed between APs',
        }),
        timestamp: t.Number(),
        version: t.Number({ description: 'schema version of this message' }),
        wlan_id: t.String({ format: 'uuid' }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: t.String({ default: 'client-sessions' }),
  },
  { description: 'client session webhook' },
)

export const WebhookDeviceEventsSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        ap: t.Optional(
          t.String({ description: '(will be deprecated soon; please use mac instead) ap mac' }),
        ),
        ap_name: t.Optional(
          t.String({
            description: '(will be deprecated soon; please use device_name instead) ap name',
          }),
        ),
        audit_id: t.Optional(t.String({ format: 'uuid', description: '(optional) audit id' })),
        device_name: t.String({ description: 'device name' }),
        device_type: t.UnionEnum(['ap', 'switch', 'gateway'], {
          description: 'device type (ap/switch/gateway)',
          default: undefined,
        }),
        ev_type: t.UnionEnum(['notice', 'warn'], {
          description: '(optional) event advisory (notice/warn)',
          default: undefined,
        }),
        mac: t.String({ description: 'device mac' }),
        org_id: t.String({ format: 'uuid', description: 'org id' }),
        reason: t.Optional(t.String({ description: '(optional) event reason' })),
        site_id: t.Optional(t.String({ format: 'uuid', description: 'site id' })),
        site_name: t.Optional(t.String({ description: 'site name' })),
        text: t.Optional(t.String({ description: '(optional) event description' })),
        timestamp: t.Integer({
          maximum: 9007199254740991,
          description: 'time the event occurred e.g. 1565987313',
        }),
        type: t.String({ description: 'event type' }),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: t.String({ description: 'topic subscribed to', default: 'device-events' }),
  },
  { description: 'device event  webhook' },
)

export const WebhookDeviceUpdownsSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        ap: t.Readonly(t.String({ readOnly: true })),
        ap_name: t.Readonly(t.String({ readOnly: true })),
        for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
        org_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
        site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
        site_name: t.Readonly(t.String({ readOnly: true })),
        timestamp: t.Number(),
        type: t.Readonly(t.String({ readOnly: true })),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: t.String({ default: 'device-updowns' }),
  },
  { description: 'device up/down webhook' },
)

export const WebhookDiscoveredRawRssiSchema = t.Object({
  events: t.Optional(
    t.Array(
      t.Object({
        ap_loc: t.Optional(
          t.Array(t.Number(), {
            description: 'coordinates (if any) of reporting AP (updated once in 60s per client)',
          }),
        ),
        beam: t.Integer({
          maximum: 9007199254740991,
          description: 'antenna index, from 1-8, clock-wise starting from the LED',
        }),
        device_id: t.String({ format: 'uuid', description: 'device id of the reporting AP' }),
        ibeacon_major: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        ibeacon_minor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        ibeacon_uuid: t.Optional(t.String({ format: 'uuid' })),
        is_asset: t.Optional(t.Boolean()),
        mac: t.String({ description: 'MAC of the asset/ beacon' }),
        map_id: t.String({ format: 'uuid' }),
        mfg_company_id: t.Optional(t.String({ description: 'BLE manufacturing company ID' })),
        mfg_data: t.Optional(
          t.String({
            description: 'BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
          }),
        ),
        org_id: t.String({ format: 'uuid' }),
        rssi: t.Number({ description: 'signal strength' }),
        service_packets: t.Optional(
          t.Array(
            t.Object({
              service_data: t.Optional(t.String()),
              service_uuid: t.Optional(t.String({ format: 'uuid' })),
            }),
          ),
        ),
        site_id: t.String({ format: 'uuid' }),
        timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  topic: t.String(),
})

export const WebhookLocationSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        battery_voltage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        eddystone_uid_instance: t.Optional(t.String()),
        eddystone_uid_namespace: t.Optional(t.String()),
        eddystone_url_url: t.Optional(t.String()),
        ibeacon_major: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        ibeacon_minor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        ibeacon_uuid: t.Optional(t.String({ format: 'uuid' })),
        id: t.String({
          format: 'uuid',
          description:
            'unique id of the client (a client would have different id for different org)',
        }),
        mac: t.Optional(t.String()),
        map_id: t.String({ format: 'uuid', description: 'map id' }),
        mfg_company_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'optional, BLE manufacturing company ID',
          }),
        ),
        mfg_data: t.Optional(
          t.String({
            description:
              'optional, BLE manufacturing data in hex byte-string format (ie "112233AABBCC")',
          }),
        ),
        name: t.Optional(t.String({ description: 'name of the client, may be empty' })),
        site_id: t.String({ format: 'uuid' }),
        timestamp: t.Integer({
          maximum: 9007199254740991,
          description: 'timestamp of the event, epoch',
        }),
        type: t.String(),
        wifi_beacon_extended_info: t.Optional(
          t.Array(
            t.Object({
              frame_ctrl: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'frame control field of 802.11 header',
                }),
              ),
              payload: t.Optional(
                t.String({ description: 'Extended Info Payload associated with frame' }),
              ),
              seq_ctrl: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'sequence control field of 802.11 header',
                }),
              ),
            }),
            {
              description:
                'optional, list of extended beacon info packets heard from the client, frame and sequence control included with the payload',
            },
          ),
        ),
        x: t.Integer({ maximum: 9007199254740991, description: 'x, in meter' }),
        y: t.Integer({ maximum: 9007199254740991, description: 'y, in meter' }),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: t.String({ description: 'topic subscribed to', default: 'location' }),
  },
  { description: 'location  webhook' },
)

export const WebhookOccupancyAlertsSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        alert_events: t.ReadonlyOptional(
          t.Array(
            t.Object({
              current_occupancy: t.Integer({ maximum: 9007199254740991 }),
              map_id: t.String({ format: 'uuid' }),
              occupancy_limit: t.Integer({ maximum: 9007199254740991 }),
              org_id: t.String({ format: 'uuid' }),
              timestamp: t.Number(),
              type: t.UnionEnum(['COMPLIANCE-VIOLATION', 'COMPLIANCE-OK'], {
                description: 'event type (COMPLIANCE-VIOLATION / COMPLIANCE-OK)',
                default: undefined,
              }),
              zone_id: t.String({ format: 'uuid' }),
              zone_name: t.String(),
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
        for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
        site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
        site_name: t.Readonly(t.String({ readOnly: true })),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: t.String({ default: 'occupancy-alerts' }),
  },
  { description: 'occupancy alert  webhook' },
)

export const WebhookPingSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        id: t.String({ format: 'uuid' }),
        name: t.String(),
        site_id: t.String({ format: 'uuid' }),
        timestamp: t.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    topic: t.String({ default: 'ping' }),
  },
  { description: 'ping webhook' },
)

export const WebhookSdkclientScanDataSchema = t.Object(
  {
    events: t.Readonly(
      t.Array(
        t.Object({
          connection_ap: t.String({
            minLength: 1,
            description: 'mac address of the AP the client is connected to',
          }),
          connection_band: t.String({
            minLength: 1,
            description: '5GHz or 2.4GHz band, of the BSSID the client is connected to',
          }),
          connection_bssid: t.String({
            minLength: 1,
            description: 'BSSID of the AP the client is connected to',
          }),
          connection_channel: t.Integer({
            maximum: 9007199254740991,
            description: 'channel of the band the client is connected to',
          }),
          connection_rssi: t.Number({
            description: 'RSSI of the client’s connection to the AP/BSSID',
          }),
          last_seen: t.Number({ description: 'time client last seen with scan data' }),
          mac: t.String({ minLength: 1, description: 'the client’s mac' }),
          scan_data: t.Optional(
            t.Array(
              t.Object({
                ap: t.String({
                  minLength: 1,
                  description: 'mac address of the AP associated with the BSSID scanned',
                }),
                band: t.UnionEnum(['2.4', '5'], {
                  description: '5GHz or 2.4GHz band, associated with the BSSID scanned',
                  default: undefined,
                }),
                bssid: t.String({
                  minLength: 1,
                  description: 'BSSID found during client’s background scan for wifi',
                }),
                channel: t.Integer({
                  maximum: 9007199254740991,
                  description: 'channel of the band found in the scan',
                }),
                rssi: t.Number({ description: 'client’s RSSI relative to the BSSID scanned' }),
                ssid: t.String({ minLength: 1, description: 'ESSID containing the BSSID scanned' }),
                timestamp: t.Number({
                  description: 'time the scan of the particular BSSID occurred',
                }),
              }),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          site_id: t.String({ minLength: 1, description: 'Site ID' }),
        }),
        { minItems: 1, uniqueItems: true, readOnly: true },
      ),
    ),
    topic: t.Literal('sdkclient-scan-data', { default: 'sdkclient-scan-data' }),
  },
  { description: '' },
)

export const WebhookZoneSchema = t.Object(
  {
    events: t.Array(
      t.Object({
        asset_id: t.Optional(t.String({ format: 'uuid', description: 'uuid of named asset' })),
        id: t.String({ format: 'uuid', description: 'uuid of SDK-client' }),
        mac: t.Optional(t.String({ description: 'mac address of wifi client or asset' })),
        map_id: t.String({ format: 'uuid', description: 'map id' }),
        name: t.Optional(t.String({ description: 'name of the client, may be empty' })),
        site_id: t.String({ format: 'uuid', description: 'site id' }),
        timestamp: t.Integer({
          maximum: 9007199254740991,
          description: 'timestamp of the event, epoch',
        }),
        trigger: t.UnionEnum(['enter', 'exit'], {
          description: 'enter / exit',
          default: undefined,
        }),
        type: t.String(),
        zone_id: t.String({ format: 'uuid', description: 'zone id' }),
      }),
      { minItems: 1, uniqueItems: true, description: 'list of events' },
    ),
    topic: t.String({ description: 'topic subscribed to', default: 'zone' }),
  },
  { description: 'zone webhook' },
)

export const WiredClientResponseSchema = t.Object(
  {
    device_mac: t.ReadonlyOptional(t.Array(t.String({ readOnly: true }), { readOnly: true })),
    device_mac_port: t.ReadonlyOptional(
      t.Array(
        t.Object(
          {
            device_mac: t.Optional(t.String({ minLength: 1 })),
            ip: t.ReadonlyOptional(t.String({ readOnly: true })),
            port_id: t.ReadonlyOptional(t.String({ readOnly: true })),
            port_parent: t.Optional(t.String()),
            start: t.ReadonlyOptional(t.String({ readOnly: true })),
            vlan: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            when: t.ReadonlyOptional(t.String({ readOnly: true })),
          },
          { readOnly: true },
        ),
        { minItems: 1, uniqueItems: true, readOnly: true },
      ),
    ),
    ip: t.ReadonlyOptional(t.Array(t.String({ readOnly: true }), { readOnly: true })),
    mac: t.ReadonlyOptional(t.String({ readOnly: true })),
    org_id: t.ReadonlyOptional(t.String({ minLength: 1, readOnly: true })),
    port_id: t.ReadonlyOptional(t.Array(t.String({ readOnly: true }), { readOnly: true })),
    site_id: t.ReadonlyOptional(t.String({ minLength: 1, readOnly: true })),
    timestamp: t.ReadonlyOptional(t.Number({ readOnly: true })),
    vlan: t.ReadonlyOptional(
      t.Array(t.Integer({ maximum: 9007199254740991, readOnly: true }), { readOnly: true }),
    ),
  },
  { description: '' },
)

export const WlanPortalTemplateSchema = t.Object(
  {
    accessCodeAlternateEmail: t.Optional(
      t.String({ description: '“Please provide valid alternate email”' }),
    ),
    alignment: t.Optional(
      t.String({ description: 'defines alignment on portal. “left” is default.' }),
    ),
    authButtonAmazon: t.Optional(t.String({ description: 'label for Amazon auth button' })),
    authButtonAzure: t.Optional(t.String({ description: 'label for Azure auth button' })),
    authButtonEmail: t.Optional(t.String({ description: 'label for Email auth button' })),
    authButtonFacebook: t.Optional(t.String({ description: 'label for Facebook auth button' })),
    authButtonGoogle: t.Optional(t.String({ description: 'label for Google auth button' })),
    authButtonMicrosoft: t.Optional(t.String({ description: 'label for Microsoft auth button' })),
    authButtonPassphrase: t.Optional(t.String({ description: 'label for passphrase auth button' })),
    authButtonSms: t.Optional(t.String({ description: 'label for SMS auth button' })),
    authButtonSponsor: t.Optional(t.String({ description: 'label for Sponsor auth button' })),
    authLabel: t.Optional(t.String({ description: '“Connect to WiFi with”' })),
    backLink: t.Optional(t.String({ description: 'label of the link to go back to /logon' })),
    color: t.Optional(t.String({ description: '“#1074bc”' })),
    colorDark: t.Optional(t.String({ description: '“#0b5183”' })),
    colorLight: t.Optional(t.String({ description: '“#3589c6”' })),
    company: t.Optional(
      t.Boolean({ description: 'whether company field is required', default: false }),
    ),
    companyError: t.Optional(t.String({ description: 'error message when company not provided' })),
    companyLabel: t.Optional(t.String({ description: 'label of company field' })),
    email: t.Optional(
      t.Boolean({ description: 'whether email field is required', default: false }),
    ),
    emailAccessDomainError: t.Optional(
      t.String({
        description:
          'error message when a user has valid social login but doesn’t match specified email domains.',
      }),
    ),
    emailCancel: t.Optional(
      t.String({ description: 'Label for cancel confirmation code submission using email auth' }),
    ),
    emailCodeCancel: t.Optional(t.String()),
    emailCodeError: t.Optional(t.String({ description: '“Please provide valid alternate email”' })),
    emailCodeFieldLabel: t.Optional(t.String({ description: '“Confirmation Code”' })),
    emailCodeMessage: t.Optional(
      t.String({ description: '“Enter the access number that was sent to your email address.”' }),
    ),
    emailCodeSubmit: t.Optional(t.String({ description: '“Sign In' })),
    emailCodeTitle: t.Optional(t.String({ description: '“Access Code”' })),
    emailError: t.Optional(t.String({ description: 'error message when email not provided' })),
    emailFieldLabel: t.Optional(t.String({ description: '“Enter your email address”' })),
    emailLabel: t.Optional(t.String({ description: 'label of email field' })),
    emailMessage: t.Optional(
      t.String({
        description:
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      }),
    ),
    emailSubmit: t.Optional(
      t.String({ description: 'Label for confirmation code submit button using email auth' }),
    ),
    emailTitle: t.Optional(t.String({ description: '“Sign in with Email”' })),
    field1: t.Optional(t.Boolean({ description: 'whether to ask field1' })),
    field1Error: t.Optional(t.String({ description: 'error message when field1 not provided' })),
    field1Label: t.Optional(t.String({ description: 'label of field1' })),
    field1Required: t.Optional(t.Boolean({ description: 'whether field1 is required field' })),
    field2: t.Optional(t.Boolean({ description: 'whether to ask field2' })),
    field2Error: t.Optional(t.String({ description: 'error message when field2 not provided' })),
    field2Label: t.Optional(t.String({ description: 'label of field2' })),
    field2Required: t.Optional(t.Boolean({ description: 'whether field2 is required field' })),
    field3: t.Optional(t.Boolean({ description: 'whether to ask field3' })),
    field3Error: t.Optional(t.String({ description: 'error message when field3 not provided' })),
    field3Label: t.Optional(t.String({ description: 'label of field3' })),
    field3Required: t.Optional(t.Boolean({ description: 'whether field3 is required field' })),
    field4: t.Optional(t.Boolean({ description: 'whether to ask field4' })),
    field4Error: t.Optional(t.String({ description: 'error message when field4 not provided' })),
    field4Label: t.Optional(t.String({ description: 'label of field4' })),
    field4Required: t.Optional(t.Boolean({ description: 'whether field4 is required field' })),
    message: t.Optional(t.String({ description: '“Please enjoy the complimentary Wifi”' })),
    name: t.Optional(t.Boolean({ description: 'whether name field is required', default: false })),
    nameError: t.Optional(t.String({ description: 'error message when name not provided' })),
    nameLabel: t.Optional(t.String({ description: 'label of name field' })),
    optout: t.Optional(
      t.Boolean({ description: 'whether to display “Do Not Store My Personal Information”' }),
    ),
    optoutLabel: t.Optional(
      t.String({ description: 'label for “Do Not Store My Personal Information”' }),
    ),
    pageTitle: t.String({ description: '“Welcome”' }),
    passphraseCancel: t.Optional(t.String({ description: '“Cancel”' })),
    passphraseError: t.Optional(
      t.String({ description: 'error message when invalid passphrase is provided' }),
    ),
    passphraseLabel: t.Optional(t.String({ description: 'Passphrase' })),
    passphraseMessage: t.Optional(t.String({ description: '“Login using passphrase”' })),
    passphraseSubmit: t.Optional(t.String({ description: '“Sign in”' })),
    passphraseTitle: t.Optional(t.String({ description: 'Title for passphrase details page' })),
    poweredBy: t.Optional(
      t.Boolean({ description: 'whether to show “Powered by Mist”', default: true }),
    ),
    requiredFieldLabel: t.Optional(t.String({ description: 'label to denote required field' })),
    signInLabel: t.Optional(t.String({ description: 'label of the button to /signin' })),
    smsCarrierDefault: t.Optional(t.String({ description: '“Please Select”' })),
    smsCarrierError: t.Optional(t.String({ description: '“Please select a mobile carrier”' })),
    smsCarrierFieldLabel: t.Optional(
      t.String({ description: 'label for mobile carrier drop-down list' }),
    ),
    smsCodeCancel: t.Optional(
      t.String({ description: 'Label for cancel confirmation code submission' }),
    ),
    smsCodeError: t.Optional(
      t.String({ description: 'error message when confirmation code is invalid' }),
    ),
    smsCodeFieldLabel: t.Optional(t.String({ description: '“Confirmation Code”' })),
    smsCodeMessage: t.Optional(t.String({ description: '“Enter the confirmation code”' })),
    smsCodeSubmit: t.Optional(
      t.String({ description: 'Label for confirmation code submit button' }),
    ),
    smsCodeTitle: t.Optional(t.String({ description: '“Access Code”' })),
    smsCountryFieldLabel: t.Optional(t.String({ description: '“Country Code”' })),
    smsCountryFormat: t.Optional(t.String({ description: '“+1”' })),
    smsHaveAccessCode: t.Optional(
      t.String({ description: 'Label for checkbox to specify that the user has access code' }),
    ),
    smsMessageFormat: t.Optional(
      t.String({
        description:
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      }),
    ),
    smsNumberCancel: t.Optional(
      t.String({ description: 'label for canceling mobile details for SMS auth' }),
    ),
    smsNumberError: t.Optional(t.String({ description: '“Invalid Mobile Number”' })),
    smsNumberFieldLabel: t.Optional(
      t.String({ description: 'label for field to provide mobile number' }),
    ),
    smsNumberFormat: t.Optional(t.String({ description: '“2125551212 (digits only)”' })),
    smsNumberMessage: t.Optional(
      t.String({
        description:
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      }),
    ),
    smsNumberSubmit: t.Optional(
      t.String({ description: 'label for submit button for code generation' }),
    ),
    smsNumberTitle: t.Optional(t.String({ description: 'Title for phone number details' })),
    smsUsernameFormat: t.Optional(t.String({ description: '“username”' })),
    smsValidityDuration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'how long confirmation code should be considered valid (in minutes)',
      }),
    ),
    sponsorBackLink: t.Optional(t.String({ description: '“Go back and edit request form”' })),
    sponsorCancel: t.Optional(t.String({ description: '“Cancel”' })),
    sponsorEmail: t.Optional(t.String({ description: 'label for Sponsor Email' })),
    sponsorEmailError: t.Optional(
      t.String({ description: '“Please provide valid sponsor email”' }),
    ),
    sponsorEmailTemplate: t.Optional(
      t.String({
        description:
          'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
      }),
    ),
    sponsorInfoApproved: t.Optional(t.String({ description: '“Your request was approved by”' })),
    sponsorInfoDenied: t.Optional(t.String({ description: '“Your request was denied by”' })),
    sponsorInfoPending: t.Optional(
      t.String({ description: '“Your notification has been sent to”' }),
    ),
    sponsorName: t.Optional(t.String({ description: 'label for Sponsor Name' })),
    sponsorNameError: t.Optional(t.String({ description: '“Please provide sponsor’s name”' })),
    sponsorNotePending: t.Optional(
      t.String({ description: '“Please wait for them to acknowledge.”' }),
    ),
    sponsorRequestAccess: t.Optional(
      t.String({
        description:
          '‘submit button label request Wifi Access and notify sponsor about guest request',
      }),
    ),
    sponsorSelectEmail: t.Optional(t.String({ description: '“Select Sponsor”' })),
    sponsorStatusApproved: t.Optional(
      t.String({ description: 'text to display if sponsor approves request' }),
    ),
    sponsorStatusDenied: t.Optional(
      t.String({ description: 'text to display when sponsor denies request' }),
    ),
    sponsorStatusPending: t.Optional(
      t.String({ description: 'text to display if request is still pending' }),
    ),
    sponsorSubmit: t.Optional(
      t.String({ description: 'submit button label to notify sponsor about guest request' }),
    ),
    sponsorsError: t.Optional(t.String({ description: '“Please select a sponsor”' })),
    sponsorsInfoApproved: t.Optional(t.String({ description: '“Your request was approved”' })),
    sponsorsInfoDenied: t.Optional(t.String({ description: '“Your request was denied”' })),
    sponsorsInfoPending: t.Optional(
      t.String({ description: '“Your notification has been sent to the sponsors”' }),
    ),
    tos: t.Optional(t.Boolean({ default: true })),
    tosAcceptLabel: t.Optional(
      t.String({ description: 'prefix of the label of the link to go to /tos' }),
    ),
    tosError: t.Optional(t.String({ description: 'error message when tos not accepted' })),
    tosLink: t.Optional(t.String({ description: 'label of the link to go to /tos' })),
    tosText: t.Optional(t.String({ description: 'text of the Terms of Service' })),
  },
  { description: 'portal template wlan settings' },
)

export const WxlanRuleSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['allow', 'block'], {
        description: 'type of action, allow / block',
        default: undefined,
      }),
    ),
    blocked_apps: t.Optional(
      t.Array(t.String(), {
        description:
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
      }),
    ),
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    dst_allow_wxtags: t.Optional(
      t.Array(t.String(), { description: 'tag list to indicate these tags are allowed access' }),
    ),
    dst_deny_wxtags: t.Optional(
      t.Array(t.String(), { description: 'tag list to indicate these tags are blocked access' }),
    ),
    enabled: t.Optional(t.Boolean({ default: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    order: t.Number({
      description:
        'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
    }),
    org_id: t.Optional(t.String({ format: 'uuid' })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    src_wxtags: t.Array(t.String(), {
      description: 'tag list to determine if this rule would match',
    }),
  },
  { description: 'WXlan' },
)

export const WxlanTagSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    last_ips: t.Optional(t.Array(t.String())),
    mac: t.Optional(t.Union([t.String(), t.Null()])),
    match: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'ap_id',
            'app',
            'asset_mac',
            'client_mac',
            'hostname',
            'ip_range_subnet',
            'port',
            'radius_attr',
            'radius_group',
            'radius_username',
            'wlan_id',
            'psk_name',
            'psk_rule',
          ],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String({ description: 'The name' }),
    op: t.Optional(t.UnionEnum(['in', 'not_in'], { default: 'in' })),
    org_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    resource_mac: t.Optional(t.Union([t.String(), t.Null()])),
    services: t.Optional(t.Array(t.String())),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    specs: t.Optional(
      t.Array(
        t.Object({
          port_range: t.Optional(
            t.String({ description: 'matched dst port, "0" means any', default: '0' }),
          ),
          protocol: t.Optional(
            t.String({
              description:
                'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
              default: 'any',
            }),
          ),
          subnets: t.Optional(
            t.Array(t.String(), { description: 'matched dst subnet', default: ['0.0.0.0/0'] }),
          ),
        }),
      ),
    ),
    subnet: t.Optional(t.String()),
    type: t.UnionEnum(['match', 'client', 'resource', 'subnet', 'spec'], { default: undefined }),
    values: t.Optional(t.Array(t.String(), { description: 'list of values to match' })),
  },
  {
    description:
      'WxLAN Tag\n* type:\n** client: created manually (e.g. on wireless client table, when they spot a device of interest, they can create an wxlan tag for it\n** resource: created automatically when we discover a network resource\n** subnet: create automatically when a subnet is discovered\n\n* match:\n** wlan_id, ap_id: values are a list of Wlan / Device ids\n** client_mac: values are a list of MAC addresses\n\n* radius_group: this is a smart tag that matches RADIUS-Filter-ID, Airespace-ACL-Name (VendorID=14179, VendorType=6) / Aruba-User-Role (VendorID=14823, VendorType=1)\n* radius_username: this matches the ATTR-User-Name(1)\n* radius_class: thie matches the ATTR-Class(25)\n* radius_attr: the values are [ “6=1”, “26=10.2.3.4” ], this support other RADIUS attributes where we know the type\n* radius_vendor: the values are [ “14179.10=1”, “14178.16=1.2.3.4” ], this matches vendor attributes and will be dynamically evaluated',
  },
)

export const WxlanTunnelSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    dmvpn: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'whether DMVPN is enabled', default: false }),
          ),
          holding_time: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
            }),
          ),
          host_routes: t.Optional(
            t.Array(t.String(), {
              description:
                'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
            }),
          ),
        },
        { description: 'Dynamic Multipoint VPN configurations' },
      ),
    ),
    for_mgmt: t.Optional(
      t.Boolean({
        description:
          'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
        default: false,
      }),
    ),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    hello_interval: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 300,
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
        default: 60,
      }),
    ),
    hello_retries: t.Optional(t.Integer({ minimum: 2, maximum: 30, default: 7 })),
    hostname: t.Optional(
      t.String({
        description:
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
      }),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    ipsec: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description: 'whether ipsec is enabled, requires DMVPN be enabled',
              default: false,
            }),
          ),
          psk: t.String({ description: 'ipsec pre-shared key' }),
        },
        { description: 'IPSec-related configurations; requires DMVPN be enabled' },
      ),
    ),
    is_static: t.Optional(
      t.Boolean({
        description:
          'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
        default: false,
      }),
    ),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    mtu: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1500,
        description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        default: 0,
      }),
    ),
    name: t.String({ description: 'The name of the tunnel' }),
    org_id: t.Optional(t.String({ format: 'uuid' })),
    peers: t.Optional(t.Array(t.String(), { description: 'list of remote peers’ IP or hostname' })),
    router_id: t.Optional(
      t.String({
        description:
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
      }),
    ),
    secret: t.Optional(t.String({ description: 'secret, ‘’ if no auth is used' })),
    sessions: t.Optional(
      t.Array(
        t.Object({
          ap_as_session_id: t.Optional(
            t.String({
              description:
                'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
            }),
          ),
          comment: t.Optional(
            t.String({ description: 'optional, user-specified string for display purpose' }),
          ),
          enable_cookie: t.Optional(t.Boolean()),
          ethertype: t.Optional(t.UnionEnum(['ethernet', 'vlan'], { default: undefined })),
          local_session_id: t.Optional(
            t.Integer({ minimum: 1, maximum: 4294967295, description: '1-4294967295' }),
          ),
          'pseudo_802.1ad_enabled': t.Optional(
            t.Boolean({
              description:
                'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
              default: false,
            }),
          ),
          remote_id: t.Optional(
            t.String({
              description: 'remote-id of the session, has to be unique in the same tunnel',
            }),
          ),
          remote_session_id: t.Optional(
            t.Integer({ minimum: 1, maximum: 4294967295, description: '1-4294967295' }),
          ),
          use_ap_as_session_ids: t.Optional(
            t.Boolean({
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
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    udp_port: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'udp port if `use_udp`==`true`' }),
    ),
    use_udp: t.Optional(
      t.Boolean({
        description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
        default: false,
      }),
    ),
  },
  { description: 'WxLAn Tunnel' },
)

export const ZoneSchema = t.Object(
  {
    created_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    map_id: t.String({ format: 'uuid', description: 'map where this zone is defined' }),
    modified_time: t.ReadonlyOptional(t.Number({ readOnly: true })),
    name: t.String({ description: 'The name of the zone' }),
    org_id: t.Optional(t.String({ format: 'uuid' })),
    site_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    vertices: t.Array(
      t.Object({
        x: t.Number({ description: 'x in pixel' }),
        y: t.Number({ description: 'y in pixel' }),
      }),
      {
        uniqueItems: true,
        description:
          'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
      },
    ),
  },
  { description: 'Zone' },
)
