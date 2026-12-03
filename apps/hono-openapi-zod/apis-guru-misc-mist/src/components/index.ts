import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AssetOfInterestSchema = z
  .object({
    _checkpoint_prep: z.number().exactOptional(),
    _checkpoint_preparer: z.number().exactOptional(),
    _checkpoint_scan: z.number().exactOptional(),
    _id: z.string().min(1).exactOptional(),
    _timestamp: z.number().exactOptional(),
    _ttl: z.number().exactOptional(),
    ap_mac: z.string().min(1).exactOptional(),
    beam: z.number().exactOptional(),
    by: z.string().min(1).exactOptional(),
    curr_site: z.string().min(1).exactOptional(),
    device_name: z.string().exactOptional(),
    id: z.string().min(1).exactOptional(),
    last_seen: z.number().exactOptional(),
    mac: z.string().min(1).exactOptional(),
    manufacture: z.string().min(1).exactOptional(),
    map_id: z.string().min(1).exactOptional(),
    name: z.string().min(1).exactOptional(),
    rssi: z.number().exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'AssetOfInterest' })

export type AssetOfInterest = z.infer<typeof AssetOfInterestSchema>

export const InstallerDevicesSchema = z
  .object({
    deviceprofile_name: z.string().exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    height: z.number().exactOptional(),
    map_id: z.uuid().exactOptional(),
    name: z.string(),
    orientation: z.number().exactOptional(),
    replacing_mac: z
      .string()
      .meta({ description: 'Onlif this is to replace an existing device' })
      .exactOptional(),
    role: z.string().meta({ description: 'optional role for switch / gateway' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_name: z.string().exactOptional(),
    x: z.number().exactOptional(),
    y: z.number().exactOptional(),
  })
  .meta({ ref: 'Installer_devices' })

export type InstallerDevices = z.infer<typeof InstallerDevicesSchema>

export const ModelArrayStringSchema = z
  .array(z.string())
  .meta({ description: 'Claim Code' })
  .meta({ ref: 'Model_array_string' })

export type ModelArrayString = z.infer<typeof ModelArrayStringSchema>

export const ModelMlSchema = z
  .record(z.string(), z.object({ int: z.int().exactOptional(), ple: z.int().exactOptional() }))
  .meta({ ref: 'Model_ml' })

export type ModelMl = z.infer<typeof ModelMlSchema>

export const ModelObjectDeviceIdSchema = z
  .object({ device_id: z.uuid() })
  .meta({ ref: 'Model_object_device_id' })

export type ModelObjectDeviceId = z.infer<typeof ModelObjectDeviceIdSchema>

export const ModelObjectEmailSchema = z
  .object({ email: z.email() })
  .meta({ ref: 'Model_object_email' })

export type ModelObjectEmail = z.infer<typeof ModelObjectEmailSchema>

export const ModelObjectMacsArrayStringSchema = z
  .object({ macs: z.array(z.string()) })
  .meta({ ref: 'Model_object_macs_array_string' })

export type ModelObjectMacsArrayString = z.infer<typeof ModelObjectMacsArrayStringSchema>

export const MspSchema = z
  .object({
    allow_mist: z.boolean().exactOptional(),
    created_time: z.int().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().exactOptional(),
    logo_url: z.string().meta({ description: 'For advanced tier (uMSPs) only' }).exactOptional(),
    name: z.string().exactOptional(),
    tier: z.enum(['base', 'advanced']).default('base').exactOptional(),
    url: z.string().meta({ description: 'For advanced tier (uMSPs) only' }).exactOptional(),
  })
  .meta({ ref: 'Msp' })

export type Msp = z.infer<typeof MspSchema>

export const OrgSiteSleWanResponseSchema = z
  .object({
    end: z.number(),
    interval: z.int(),
    limit: z.int(),
    page: z.int(),
    results: z
      .array(
        z.object({
          'application-health': z.number().exactOptional(),
          'gateway-health': z.number().exactOptional(),
          num_clients: z.number().exactOptional(),
          num_gateways: z.number().exactOptional(),
          site_id: z.uuid().min(1),
          'wan-link-health': z.number().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    start: z.number(),
    total: z.int(),
  })
  .meta({ description: '' })
  .meta({ ref: 'OrgSiteSleWanResponse' })

export type OrgSiteSleWanResponse = z.infer<typeof OrgSiteSleWanResponseSchema>

export const OrgSiteSleWifiResponseSchema = z
  .object({
    end: z.number(),
    interval: z.int(),
    limit: z.int(),
    page: z.int(),
    results: z
      .array(
        z.object({
          'ap-availability': z.number().exactOptional(),
          'ap-health': z.number().exactOptional(),
          capacity: z.number().exactOptional(),
          coverage: z.number().exactOptional(),
          num_aps: z.number().exactOptional(),
          num_clients: z.number().exactOptional(),
          roaming: z.number().exactOptional(),
          site_id: z.uuid().min(1),
          'successful-connect': z.number().exactOptional(),
          throughput: z.number().exactOptional(),
          'time-to-connect': z.number().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    start: z.number(),
    total: z.int(),
  })
  .meta({ description: '' })
  .meta({ ref: 'OrgSiteSleWifiResponse' })

export type OrgSiteSleWifiResponse = z.infer<typeof OrgSiteSleWifiResponseSchema>

export const OrgSiteSleWiredResponseSchema = z
  .object({
    end: z.number(),
    interval: z.int(),
    limit: z.int(),
    page: z.int(),
    results: z
      .array(
        z.object({
          num_clients: z.number().exactOptional(),
          num_switches: z.number().exactOptional(),
          site_id: z.uuid().min(1),
          'switch-health': z.number().exactOptional(),
          'switch-stc': z.number().exactOptional(),
          'switch-throughput': z.number().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    start: z.number(),
    total: z.int(),
  })
  .meta({ description: '' })
  .meta({ ref: 'OrgSiteSleWiredResponse' })

export type OrgSiteSleWiredResponse = z.infer<typeof OrgSiteSleWiredResponseSchema>

export const AcctServerSchema = z
  .object({
    host: z.string().meta({ description: 'ip / hostname of RADIUS server' }),
    keywrap_enabled: z.boolean().exactOptional(),
    keywrap_format: z.string().exactOptional(),
    keywrap_kek: z.string().exactOptional(),
    keywrap_mack: z.string().exactOptional(),
    port: z.int().default(1813).meta({ description: 'Acct port of RADIUS server' }),
    secret: z.string().meta({ description: 'secret of RADIUS server' }),
  })
  .meta({ description: '' })
  .meta({ ref: 'acct_server' })

export type AcctServer = z.infer<typeof AcctServerSchema>

export const PrivilegesSchema = z
  .object({
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    msp_id: z
      .uuid()
      .nullable()
      .meta({ description: 'id of the MSP (if the org belongs to an MSP)' })
      .exactOptional(),
    msp_logo_url: z
      .string()
      .meta({ description: 'logo of the MSP (if the MSP belongs to an Advanced tier)' })
      .exactOptional(),
    msp_name: z
      .string()
      .nullable()
      .meta({ description: 'name of the MSP (if the org belongs to an MSP)' })
      .exactOptional(),
    msp_url: z
      .string()
      .meta({ description: 'custom url of the MSP (if the MSP belongs to an Advanced tier)' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'name of the org/site/MSP depending on object scope' })
      .exactOptional(),
    org_id: z.uuid().nullable().meta({ description: 'id of the org' }).exactOptional(),
    org_name: z
      .string()
      .meta({ description: 'name of the org (for a site belonging to org)' })
      .exactOptional(),
    orggroup_ids: z
      .array(z.uuid())
      .meta({ description: 'list of orggroup ids (if the org belongs to an MSP)' })
      .exactOptional(),
    role: z
      .enum(['admin', 'write', 'read', 'helpdesk', 'installer'])
      .meta({ description: 'access permissions' }),
    scope: z
      .enum(['org', 'site', 'msp', 'orggroup'])
      .meta({
        description: 'list of privileges the admin has on the MSP / OrgGroups / Orgs / Sites',
      }),
    site_id: z.uuid().nullable().meta({ description: 'id of the site' }).exactOptional(),
    sitegroup_ids: z.array(z.uuid()).meta({ description: 'list of sitegroup ids' }).exactOptional(),
    views: z
      .array(z.string())
      .meta({
        description:
          'Custom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify view along with role when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\nCustom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify `view` along with `role` when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\n\n| UI View | Description |\n| --- | --- |\n| `reporting` | full access to all analytics tools |\n| `marketing` | can view analytics and location maps |\n| `location` | can view and manage location maps |\n| `security` | can view and manage WLAN, rogues and authentication |\n| `switch_admin` | can view and manage Switch ports |\n| `mxedge_admin` | can view and manage Mist edges and Mist tunnels |\n| `lobby_admin` | full access to Org and Site Pre-shared keys |',
      })
      .exactOptional(),
  })
  .meta({ description: 'Privilieges settings' })
  .meta({ ref: 'privileges' })

export type Privileges = z.infer<typeof PrivilegesSchema>

export const AdminSchema = z
  .object({
    admin_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    email: z.email(),
    enable_two_factor: z.boolean().meta({ readOnly: true }).exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'for an invite, this is the original first name used' }),
    hours: z
      .int()
      .min(1)
      .max(168)
      .default(24)
      .meta({ description: 'how long the invite should be valid' })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'for an invite, this is the original last name used' }),
    oauth_google: z.boolean().meta({ readOnly: true }).exactOptional(),
    phone: z
      .string()
      .meta({ description: 'phone number (numbers only, including country code)' })
      .exactOptional(),
    phone2: z
      .string()
      .meta({ description: 'secondary phone number (numbers only, including country code)' })
      .exactOptional(),
    privileges: z
      .array(PrivilegesSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
        readOnly: true,
      })
      .exactOptional(),
    session_expiry: z.int().meta({ readOnly: true }).exactOptional(),
    tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
    two_factor_verified: z
      .boolean()
      .meta({ description: 'two factor status', readOnly: true })
      .exactOptional(),
    via_sso: z
      .string()
      .meta({
        description:
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Admin' })
  .meta({ ref: 'admin' })

export type Admin = z.infer<typeof AdminSchema>

export const AlarmSchema = z
  .object({
    ack_admin_id: z
      .uuid()
      .meta({ description: 'UUID of the admin who acked the alarm' })
      .exactOptional(),
    ack_admin_name: z
      .string()
      .meta({ description: 'Name & Email ID of the admin who acked the alarm' })
      .exactOptional(),
    acked: z.boolean().meta({ description: 'Whether the alarm is acked or not' }).exactOptional(),
    acked_time: z
      .int()
      .meta({ description: 'Epoch (seconds) when the alarm was acked', readOnly: true })
      .exactOptional(),
    aps: z
      .array(z.string())
      .meta({
        description:
          'additional information: List of MACs of the APs e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      })
      .exactOptional(),
    bssids: z.array(z.string()).meta({ description: 'List of BSSIDs' }).exactOptional(),
    count: z
      .int()
      .meta({ description: 'Number of incident within an alarm window', readOnly: true }),
    gateways: z
      .array(z.string())
      .meta({
        description:
          'additional information: List of MACs of the gateways e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      })
      .exactOptional(),
    group: z.string().meta({ description: 'Group of the alarm' }),
    hostnames: z
      .array(z.string())
      .meta({
        description: 'additional information: List of Hostnames of the devices (AP/Switch/Gateway)',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'UUID of the alarm', readOnly: true }),
    last_seen: z
      .int()
      .meta({ description: 'Epoch (seconds) of the last incident/alarm within an alarm window' }),
    note: z.string().meta({ description: 'Text describing the alarm' }).exactOptional(),
    org_id: z.uuid().meta({ description: 'UUID of the org' }).exactOptional(),
    severity: z.string().meta({ description: 'Severity of the alarm' }),
    site_id: z.uuid().meta({ description: 'UUID of the site', readOnly: true }).exactOptional(),
    ssids: z.array(z.string()).meta({ description: 'List of SSIDs' }).exactOptional(),
    switches: z
      .array(z.string())
      .meta({
        description:
          'additional information: List of MACs of the switches e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      })
      .exactOptional(),
    timestamp: z
      .int()
      .meta({ description: 'Epoch (seconds) of the first incident/alarm', readOnly: true }),
    type: z.string().meta({ description: 'Key-name of the alarm type', readOnly: true }),
  })
  .meta({ description: 'additional information per alarm type    ' })
  .meta({ ref: 'alarm' })

export type Alarm = z.infer<typeof AlarmSchema>

export const DeliverySchema = z
  .object({
    additional_emails: z
      .array(z.string())
      .meta({ description: 'List of additional email string to deliver the alarms via emails' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether to enable the alarm delivery via emails or not' }),
    to_org_admins: z
      .boolean()
      .meta({ description: 'Whether to deliver the alarms via emails to Org admins or not' })
      .exactOptional(),
    to_site_admins: z
      .boolean()
      .meta({ description: 'Whether to deliver the alarms via emails to Site admins or not' })
      .exactOptional(),
  })
  .meta({ description: 'Delivery object to configure the alarm delivery' })
  .meta({ ref: 'delivery' })

export type Delivery = z.infer<typeof DeliverySchema>

export const AlarmtemplateSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    delivery: DeliverySchema,
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Some string to name the alarm template' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    rules: z
      .record(
        z.string(),
        z.object({
          delivery: DeliverySchema.exactOptional(),
          enabled: z.boolean().exactOptional(),
        }),
      )
      .meta({
        description:
          'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
      }),
  })
  .meta({ description: 'Alarm Template' })
  .meta({ ref: 'alarmtemplate' })

export type Alarmtemplate = z.infer<typeof AlarmtemplateSchema>

export const AnomalySchema = z
  .object({
    events: z.array(z.object({}).meta({ readOnly: true })).meta({ readOnly: true }),
    since: z.number().meta({ readOnly: true }).exactOptional(),
    sle_baseline: z.number().meta({ readOnly: true }),
    sle_deviation: z.number().meta({ readOnly: true }),
    timestamp: z.number().meta({ readOnly: true }),
  })
  .meta({ description: 'Anomaly' })
  .meta({ ref: 'anomaly' })

export type Anomaly = z.infer<typeof AnomalySchema>

export const ApAeroscoutSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable aeroscout config' })
      .exactOptional(),
    host: z
      .string()
      .nullable()
      .meta({ description: 'required if enabled, aeroscout server host' })
      .exactOptional(),
    locate_connected: z
      .boolean()
      .meta({
        description:
          'whether to enable the feature to allow wireless clients data received and sent to AES server for location calculation',
      })
      .exactOptional(),
  })
  .meta({ description: 'Aeroscout AP settings' })
  .meta({ ref: 'ap_aeroscout' })

export type ApAeroscout = z.infer<typeof ApAeroscoutSchema>

export const ApBleSchema = z
  .object({
    beacon_enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'whether Mist beacons is enabled' })
      .exactOptional(),
    beacon_rate: z
      .int()
      .meta({
        description: 'required if `beacon_rate_mode`==`custom`, 1-10, in number-beacons-per-second',
      })
      .exactOptional(),
    beacon_rate_mode: z.enum(['default', 'custom']).default('default').exactOptional(),
    beam_disabled: z
      .array(z.int())
      .meta({
        description:
          'list of AP BLE location beam numbers (1-8) which should be disabled at the AP and not transmit location information (where beam 1 is oriented at the top the AP, growing counter-clock-wise, with 9 being the omni BLE beam)',
      })
      .exactOptional(),
    eddystone_uid_adv_power: z
      .int()
      .min(-100)
      .max(20)
      .meta({
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      })
      .exactOptional(),
    eddystone_uid_beams: z.string().exactOptional(),
    eddystone_uid_enabled: z
      .boolean()
      .meta({
        description: 'only if `beacon_enabled`==`false`, Whether Eddystone-UID beacon is enabled',
      })
      .exactOptional(),
    eddystone_uid_freq_msec: z
      .int()
      .meta({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' })
      .exactOptional(),
    eddystone_uid_instance: z
      .string()
      .meta({ description: 'Eddystone-UID instance for the device' })
      .exactOptional(),
    eddystone_uid_namespace: z
      .string()
      .meta({ description: 'Eddystone-UID namespace' })
      .exactOptional(),
    eddystone_url_adv_power: z
      .int()
      .meta({
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      })
      .exactOptional(),
    eddystone_url_beams: z.string().exactOptional(),
    eddystone_url_enabled: z
      .boolean()
      .meta({
        description: 'only if `beacon_enabled`==`false`, Whether Eddystone-URL beacon is enabled',
      })
      .exactOptional(),
    eddystone_url_freq_msec: z
      .int()
      .meta({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' })
      .exactOptional(),
    eddystone_url_url: z
      .string()
      .meta({ description: 'URL pointed by Eddystone-URL beacon' })
      .exactOptional(),
    ibeacon_adv_power: z
      .int()
      .min(-100)
      .max(20)
      .meta({
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      })
      .exactOptional(),
    ibeacon_beams: z.string().exactOptional(),
    ibeacon_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'can be enabled if `beacon_enabled`==`true`, whether to send iBeacon' })
      .exactOptional(),
    ibeacon_freq_msec: z
      .int()
      .meta({ description: 'Frequency (msec) of data emmit for iBeacon' })
      .exactOptional(),
    ibeacon_major: z.int().meta({ description: 'Major number for iBeacon' }).exactOptional(),
    ibeacon_minor: z.int().meta({ description: 'Minor number for iBeacon' }).exactOptional(),
    ibeacon_uuid: z
      .uuid()
      .meta({ description: 'optional, if not specified, the same UUID as the beacon will be used' })
      .exactOptional(),
    power: z
      .int()
      .min(1)
      .max(10)
      .default(9)
      .meta({ description: 'required if `power_mode`==`custom`' })
      .exactOptional(),
    power_mode: z.string().meta({ description: 'default / custom' }).exactOptional(),
  })
  .meta({ description: 'BLE AP settings' })
  .meta({ ref: 'ap_ble' })

export type ApBle = z.infer<typeof ApBleSchema>

export const ApClientBridgeSchema = z
  .object({
    auth: z
      .object({
        psk: z.string().min(1).exactOptional(),
        type: z
          .enum(['open', 'psk'])
          .default('psk')
          .meta({ description: 'wpa2-AES/CCMPp is assumed when `type`==`psk`' })
          .exactOptional(),
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'when acted as client bridge:\n* only 5G radio can be used\n* will not serve as AP on any radios',
      })
      .exactOptional(),
    ssid: z.string().min(1).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'ap_client_bridge' })

export type ApClientBridge = z.infer<typeof ApClientBridgeSchema>

export const ApIotOutputSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable a pin' })
      .exactOptional(),
    name: z.string().meta({ description: 'optional; descriptive pin name' }).exactOptional(),
    output: z
      .boolean()
      .meta({
        description:
          'whether the pin is configured as an output. DO and A1-A4 can be repurposed by changing',
      })
      .exactOptional(),
    pullup: z
      .enum(['internal', 'external', 'none'])
      .meta({
        description: 'the type of pull-up the pin uses (internal, external, none), default none',
      })
      .exactOptional(),
    value: z.int().meta({ description: 'output pin signal level, default 0' }).exactOptional(),
  })
  .meta({ description: 'IoT output AP settings' })
  .meta({ ref: 'ap_iot_output' })

export type ApIotOutput = z.infer<typeof ApIotOutputSchema>

export const ApIotInputSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable a pin' })
      .exactOptional(),
    name: z.string().meta({ description: 'optional; descriptive pin name' }).exactOptional(),
    pullup: z
      .enum(['internal', 'external', 'none'])
      .meta({
        description: 'the type of pull-up the pin uses (internal, external, none), default none',
      })
      .exactOptional(),
  })
  .meta({ description: 'IoT Input AP settings' })
  .meta({ ref: 'ap_iot_input' })

export type ApIotInput = z.infer<typeof ApIotInputSchema>

export const ApIotSchema = z
  .object({
    A1: ApIotOutputSchema.exactOptional(),
    A2: ApIotOutputSchema.exactOptional(),
    A3: ApIotOutputSchema.exactOptional(),
    A4: ApIotOutputSchema.exactOptional(),
    DI1: ApIotInputSchema.exactOptional(),
    DI2: ApIotInputSchema.exactOptional(),
    DO: ApIotOutputSchema.exactOptional(),
  })
  .meta({ description: 'IoT AP settings' })
  .meta({ ref: 'ap_iot' })

export type ApIot = z.infer<typeof ApIotSchema>

export const ApIpSchema = z
  .object({
    dns: z.array(z.string()).meta({ description: 'if `type`==`static`' }).exactOptional(),
    dns_suffix: z
      .array(z.string())
      .meta({ description: 'required if `type`==`static`' })
      .exactOptional(),
    gateway: z.ipv4().meta({ description: 'required if `type`==`static`' }).exactOptional(),
    gateway6: z.ipv6().exactOptional(),
    ip: z.ipv4().meta({ description: 'required if `type`==`static`' }).exactOptional(),
    ip6: z.ipv6().exactOptional(),
    mtu: z.int().exactOptional(),
    netmask: z.ipv4().meta({ description: 'required if `type`==`static`' }).exactOptional(),
    netmask6: z.ipv6().exactOptional(),
    type: z
      .enum(['static', 'dhcp'])
      .meta({ description: 'static / dhcp (default)' })
      .exactOptional(),
    type6: z.enum(['static', 'dhcp']).exactOptional(),
    vlan_id: z
      .int()
      .default(1)
      .meta({ description: 'management vlan id, default is 1 (untagged)' })
      .exactOptional(),
  })
  .meta({ description: 'IP AP settings' })
  .meta({ ref: 'ap_ip' })

export type ApIp = z.infer<typeof ApIpSchema>

export const ApLedSchema = z
  .object({ brightness: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: 'LED AP settings' })
  .meta({ ref: 'ap_led' })

export type ApLed = z.infer<typeof ApLedSchema>

export const ApMeshSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether mesh is enabled on this AP' })
      .exactOptional(),
    group: z
      .int()
      .nullable()
      .meta({
        description:
          'mesh group, base AP(s) will only allow remote AP(s) in the same mesh group to join, 1-9, optional',
      })
      .exactOptional(),
    role: z.enum(['base', 'remote']).meta({ description: 'base / remote' }).exactOptional(),
  })
  .meta({ description: 'Mesh AP settings' })
  .meta({ ref: 'ap_mesh' })

export type ApMesh = z.infer<typeof ApMeshSchema>

export const AuthServerSchema = z
  .object({
    host: z.string().meta({ description: 'ip / hostname of RADIUS server' }),
    keywrap_enabled: z.boolean().exactOptional(),
    keywrap_format: z.string().exactOptional(),
    keywrap_kek: z.string().exactOptional(),
    keywrap_mack: z.string().exactOptional(),
    port: z.int().default(1812).meta({ description: 'Auth port of RADIUS server' }),
    secret: z.string().meta({ description: 'secret of RADIUS server' }),
  })
  .meta({ description: 'Authentication Server' })
  .meta({ ref: 'auth_server' })

export type AuthServer = z.infer<typeof AuthServerSchema>

export const JunosRadiusConfigSchema = z
  .object({
    acct_interim_interval: z
      .int()
      .min(0)
      .max(65535)
      .default(0)
      .meta({
        description:
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      })
      .exactOptional(),
    acct_servers: z
      .array(AcctServerSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    auth_servers: z
      .array(AuthServerSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    auth_servers_retries: z
      .int()
      .default(3)
      .meta({ description: 'radius auth session retries' })
      .exactOptional(),
    auth_servers_timeout: z
      .int()
      .default(5)
      .meta({ description: 'radius auth session timeout' })
      .exactOptional(),
    coa_enabled: z.boolean().default(false).exactOptional(),
    coa_port: z.int().default(3799).exactOptional(),
    network: z
      .string()
      .meta({
        description:
          "use `network`or `source_ip`\nwhich network the RADIUS server resides, if there's static IP for this network, we'd use it as source-ip",
      })
      .exactOptional(),
    source_ip: z.string().meta({ description: 'use `network`or `source_ip`' }).exactOptional(),
  })
  .meta({ description: 'Junos Radius config' })
  .meta({ ref: 'junos_radius_config' })

export type JunosRadiusConfig = z.infer<typeof JunosRadiusConfigSchema>

export const RadsecSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    idle_timeout: z.int().exactOptional(),
    mxcluster_ids: z
      .array(z.uuid())
      .meta({
        description:
          'To use Org mxedges when this WLAN does not use mxtunnel, specify their mxcluster_ids.\nOrg mxedge(s) identified by mxcluster_ids',
      })
      .exactOptional(),
    server_name: z
      .string()
      .meta({
        description:
          'name of the server to verify (against the cacerts in Org Setting). Only if not Mist Edge.',
      })
      .exactOptional(),
    servers: z
      .array(z.object({ host: z.string().exactOptional(), port: z.int().exactOptional() }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of Radsec Servers. Only if not Mist Edge.' })
      .exactOptional(),
    use_mxedge: z.boolean().meta({ description: 'use mxedge(s) as radsecproxy' }).exactOptional(),
    use_site_mxedge: z
      .boolean()
      .default(false)
      .meta({ description: 'To use Site mxedges when this WLAN does not use mxtunnel' })
      .exactOptional(),
  })
  .meta({ description: 'Radsec settings' })
  .meta({ ref: 'radsec' })

export type Radsec = z.infer<typeof RadsecSchema>

export const ApPortConfigSchema = z
  .object({
    additional_vlan_ids: z
      .array(z.int())
      .meta({ description: 'additional VLAN IDs, only valid in mesh base mode' })
      .exactOptional(),
    disabled: z.boolean().exactOptional(),
    dynamic_vlan: z
      .object({
        default_vlan_id: z.int().exactOptional(),
        enabled: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        vlans: z.record(z.string(), z.string()).exactOptional(),
      })
      .meta({ description: 'optional dynamic vlan' })
      .exactOptional(),
    enable_mac_auth: z.boolean().meta({ description: '' }).exactOptional(),
    forwarding: z
      .enum(['all', 'limited', 'wxtunnel', 'mxtunnel', 'site_mxedge'])
      .default('all')
      .exactOptional(),
    mx_tunnel_id: z
      .uuid()
      .meta({ description: 'if `forwarding`==`mxtunnel`, vlan_ids comes from mxtunnel' })
      .exactOptional(),
    mxtunnel_name: z
      .string()
      .meta({
        description:
          'if `forwarding`==`site_mxedge`, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
      })
      .exactOptional(),
    port_auth: z
      .enum(['none', 'dot1x'])
      .default('none')
      .meta({ description: 'When doing port auth' })
      .exactOptional(),
    port_vlan_id: z.int().meta({ description: 'if `forwrding`==`limited`' }).exactOptional(),
    radius_config: JunosRadiusConfigSchema.exactOptional(),
    radsec: RadsecSchema.exactOptional(),
    vlan_id: z
      .int()
      .meta({
        description:
          'optional to specify the vlan id for a tunnel if forwarding is for `wxtunnel`, `mxtunnel` or `site_mxedge`.\n* if vlan_id is not specified then it will use first one in vlan_ids[] of the mxtunnel.\n* if forwarding == site_mxedge, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
      })
      .exactOptional(),
    vland_ids: z.array(z.int()).meta({ description: 'if `forwrding`==`limited`' }).exactOptional(),
    wxtunnel_id: z
      .string()
      .meta({
        description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
      })
      .exactOptional(),
    wxtunnel_remote_id: z
      .string()
      .meta({
        description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
      })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'ap_port_config' })

export type ApPortConfig = z.infer<typeof ApPortConfigSchema>

export const ApRadioBandSchema = z
  .object({
    allow_rrm_disable: z.boolean().exactOptional(),
    ant_gain: z.int().nullable().exactOptional(),
    antenna_mode: z
      .enum(['default', '1x1', '2x2', '3x3', '4x4'])
      .default('default')
      .exactOptional(),
    bandwidth: z
      .union([z.literal(20), z.literal(40), z.literal(80)])
      .meta({
        description:
          'channel width for the band, 20 / 40 / 80 / 160, 80 is only applicable for band_5 and 160 is only for band_6, ignored if channel is 0',
      })
      .exactOptional(),
    channel: z
      .int()
      .nullable()
      .meta({
        description: 'For Device. (primary) channel for the band, 0 means using the Site Setting',
      })
      .exactOptional(),
    channels: z
      .array(z.int())
      .nullable()
      .meta({ description: 'For RFTemplates. List of channels, null or empty array means auto' })
      .exactOptional(),
    disabled: z.boolean().meta({ description: 'whether to disable the radio' }).exactOptional(),
    power: z
      .int()
      .nullable()
      .meta({ description: 'TX power of the radio. For Devices, 0 mean using the Site Setting' })
      .exactOptional(),
    power_max: z
      .int()
      .nullable()
      .meta({
        description:
          'when power=0, max tx power to use, HW-specific values will be used if not set',
      })
      .exactOptional(),
    power_min: z
      .int()
      .nullable()
      .meta({
        description:
          'when power=0, min tx power to use, HW-specific values will be used if not set',
      })
      .exactOptional(),
    preamble: z.enum(['short', 'long', 'auto']).default('short').exactOptional(),
    usage: z
      .enum(['24', '5', 'rrm'])
      .default('24')
      .meta({ description: 'for band_24 radio' })
      .exactOptional(),
  })
  .meta({ description: 'Radio Band AP settings' })
  .meta({ ref: 'ap_radio_band' })

export type ApRadioBand = z.infer<typeof ApRadioBandSchema>

export const ApRadioSchema = z
  .object({
    allow_rrm_disable: z.boolean().default(false).exactOptional(),
    ant_gain_24: z
      .int()
      .meta({ description: 'antenna gain for 2.4G - for models with external antenna only' })
      .exactOptional(),
    ant_gain_5: z
      .int()
      .meta({ description: 'antenna gain for 5G - for models with external antenna only' })
      .exactOptional(),
    ant_gain_6: z
      .int()
      .meta({ description: 'antenna gain for 6G - for models with external antenna only' })
      .exactOptional(),
    antenna_mode: z
      .enum(['default', '1x1', '2x2', '3x3', '4x4'])
      .default('default')
      .exactOptional(),
    band_24: ApRadioBandSchema.exactOptional(),
    band_24_usage: z
      .enum(['24', '5', 'auto'])
      .default('24')
      .meta({
        description:
          'if `band_24_usage`==`5`, by default, band_5 properties is used, if specific channel/bandwidth/power/... is desired, use the "band_5_on_24_radio"',
      })
      .exactOptional(),
    band_5: ApRadioBandSchema.exactOptional(),
    band_5_on_24_radio: ApRadioBandSchema.exactOptional(),
    band_6: ApRadioBandSchema.exactOptional(),
    scanning_enabled: z
      .boolean()
      .meta({ description: 'whether scanning radio is enabled' })
      .exactOptional(),
  })
  .meta({ description: 'Radio AP settings' })
  .meta({ ref: 'ap_radio' })

export type ApRadio = z.infer<typeof ApRadioSchema>

export const ApSwitchSettingSchema = z
  .object({
    additional_vlan_ids: z
      .array(z.int())
      .meta({ description: 'additional VLAN IDs, only valid in mesh base mode' })
      .exactOptional(),
    enable_vlan: z.boolean().exactOptional(),
    port_vlan_id: z
      .xor([z.int(), z.string()])
      .meta({ description: 'native VLAN id, optional' })
      .exactOptional(),
    vlan_ids: z.array(z.int()).meta({ description: 'list of VLAN ids this' }).exactOptional(),
  })
  .meta({ ref: 'ap_switch_setting' })

export type ApSwitchSetting = z.infer<typeof ApSwitchSettingSchema>

export const ApSwitchSchema = z
  .object({
    enabled: z.boolean().default(false).exactOptional(),
    eth0: ApSwitchSettingSchema.exactOptional(),
    eth1: ApSwitchSettingSchema.exactOptional(),
    eth2: ApSwitchSettingSchema.exactOptional(),
    eth3: ApSwitchSettingSchema.exactOptional(),
    module: ApSwitchSettingSchema.exactOptional(),
    wds: ApSwitchSettingSchema.exactOptional(),
  })
  .meta({
    description: 'for people who want to fully control the vlans (advanced)',
    deprecated: true,
  })
  .meta({ ref: 'ap_switch' })

export type ApSwitch = z.infer<typeof ApSwitchSchema>

export const ApUsbSchema = z
  .object({
    cacert: z
      .string()
      .nullable()
      .meta({ description: 'only if `type`==`imagotag`' })
      .exactOptional(),
    channel: z
      .int()
      .meta({
        description:
          'only if `type`==`imagotag`\nchannel selection, not needed by default, required for manual channel override only',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'whether to enable any usb config' }).exactOptional(),
    host: z.string().meta({ description: 'only if `type`==`imagotag`' }).exactOptional(),
    port: z.int().default(0).meta({ description: 'only if `type`==`imagotag`' }).exactOptional(),
    type: z
      .enum(['imagotag', 'solum', 'hanshow'])
      .meta({ description: 'usb config type' })
      .exactOptional(),
    verify_cert: z
      .boolean()
      .meta({ description: 'only if `type`==`imagotag`, whether to turn on SSL verification' })
      .exactOptional(),
    vlan_id: z
      .int()
      .default(1)
      .meta({ description: 'only if `type`==`solum` or `type`==`hanshow`' })
      .exactOptional(),
  })
  .meta({ description: 'USB AP settings' })
  .meta({ ref: 'ap_usb' })

export type ApUsb = z.infer<typeof ApUsbSchema>

export const ApitokenSchema = z
  .object({
    created_by: z
      .string()
      .nullable()
      .meta({
        description: 'for Org token only. email of the token creator / null if creator is deleted',
      })
      .exactOptional(),
    created_time: z.int().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    key: z.string().meta({ readOnly: true }).exactOptional(),
    last_used: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name of the token' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    privileges: z
      .array(PrivilegesSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of privileges the token has on the orgs/sites' })
      .exactOptional(),
  })
  .meta({ description: 'API Token' })
  .meta({ ref: 'apitoken' })

export type Apitoken = z.infer<typeof ApitokenSchema>

export const AptemplateSchema = z
  .object({
    ap_matching: z.object({
      enabled: z.boolean().exactOptional(),
      rules: z
        .array(
          z.object({
            match_model: z.string().min(1).exactOptional(),
            name: z.string().min(1).exactOptional(),
            port_config: z
              .record(z.string(), ApPortConfigSchema)
              .meta({ description: 'The property key is the interface(s) name (e.g. "eth1,eth2")' })
              .exactOptional(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
    }),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    wifi: z
      .object({
        cisco_enabled: z.boolean().exactOptional(),
        disable_11k: z.boolean().default(false).exactOptional(),
        disable_radios_when_power_constrained: z.boolean().exactOptional(),
        enable_arp_spoof: z.boolean().exactOptional(),
        enable_shared_radio_scanning: z.boolean().default(false).exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        locate_connected: z.boolean().default(false).exactOptional(),
        locate_unconnected: z.boolean().default(false).exactOptional(),
        mesh_allow_dfs: z.boolean().default(false).exactOptional(),
        mesh_enable_crm: z.boolean().exactOptional(),
        mesh_enabled: z.boolean().exactOptional(),
        proxy_arp: z.boolean().default(false).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'aptemplate' })

export type Aptemplate = z.infer<typeof AptemplateSchema>

export const AssetSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mac: z.string().meta({ description: 'bluetooth MAC' }),
    map_id: z.uuid().exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name / label of the device' }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    tag_id: z.uuid().exactOptional(),
  })
  .meta({ description: 'Asset' })
  .meta({ ref: 'asset' })

export type Asset = z.infer<typeof AssetSchema>

export const AssetFilterSchema = z
  .object({
    ap_mac: z.string().exactOptional(),
    beam: z.int().exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    disasbled: z
      .boolean()
      .meta({ description: 'whether the asset filter is disabled' })
      .exactOptional(),
    eddystone_uid_namespace: z
      .string()
      .meta({
        description: 'eddystone uid namespace used to filter assets',
        examples: ['2818e3868dec25629ede'],
      })
      .exactOptional(),
    eddystone_url: z
      .string()
      .meta({
        description: 'eddystone url used to filter assets',
        examples: ['https://www.abc.com'],
      })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    ibeacon_major: z
      .int()
      .meta({ description: 'ibeacon major value used to filter assets', examples: [13] })
      .exactOptional(),
    ibeacon_uuid: z
      .uuid()
      .meta({
        description: 'ibeacon uuid used to filter assets',
        examples: ['f3f17139-704a-f03a-2786-0400279e37c3'],
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mfg_company_id: z
      .int()
      .meta({
        description: 'ble manufacturing-specific company-id used to filter assets',
        examples: [935],
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ examples: ['Visitor Tags'] }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    rssi: z.int().exactOptional(),
    service_uuid: z
      .uuid()
      .meta({
        description: 'ble service data uuid used to filter assets',
        examples: ['0000fe6a-0000-1000-8000-0030459b3cfb'],
      })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Asset Filter' })
  .meta({ ref: 'asset_filter' })

export type AssetFilter = z.infer<typeof AssetFilterSchema>

export const AutoPreemptionSchema = z
  .object({
    day_of_week: z.enum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']).exactOptional(),
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether auto preemption should happen' })
      .exactOptional(),
    time_of_day: z
      .string()
      .default('any')
      .meta({ description: 'any / HH:MM (24-hour format)' })
      .exactOptional(),
  })
  .meta({ description: 'schedule to preempt ap’s which are not connected to preferred peer' })
  .meta({ ref: 'auto_preemption' })

export type AutoPreemption = z.infer<typeof AutoPreemptionSchema>

export const BeaconSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    eddystone_instance: z
      .string()
      .meta({ description: 'Eddystone-UID instance (6 bytes) in hexstring format' })
      .exactOptional(),
    eddystone_namespace: z
      .string()
      .meta({ description: 'Eddystone-UID namespace (10 bytes) in hexstring format' })
      .exactOptional(),
    eddystone_url: z.string().meta({ description: 'Eddystone-URL url' }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    ibeacon_major: z.int().meta({ description: 'bluetooth tag major' }).exactOptional(),
    ibeacon_minor: z.int().meta({ description: 'bluetooth tag minor' }).exactOptional(),
    ibeacon_uuid: z.uuid().meta({ description: 'bluetooth tag UUID' }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mac: z
      .string()
      .meta({
        description: 'optiona, MAC of the beacon, currently used only to identify battery voltage',
      })
      .exactOptional(),
    map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    power: z.int().min(-12).max(100).default(-12).meta({ description: 'in dBm' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    type: z
      .enum(['ibeacon', 'eddystone-uid', 'eddystone-url'])
      .default('eddystone-uid')
      .exactOptional(),
    x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
    y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
  })
  .meta({ description: 'Beacon' })
  .meta({ ref: 'beacon' })

export type Beacon = z.infer<typeof BeaconSchema>

export const CaptureSchema = z
  .union([
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        client_mac: z
          .string()
          .nullable()
          .meta({ description: 'client mac, required if `type`==`client`; optional otherwise' })
          .exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the capture, in seconds' })
          .exactOptional(),
        includes_mcast: z.boolean().exactOptional(),
        max_pkt_len: z.int().max(2048).default(128).exactOptional(),
        num_packets: z
          .int()
          .default(1024)
          .meta({
            description:
              'number of packets to capture, 0 for unlimited, default is 1024 for client-capture',
          })
          .exactOptional(),
        ssid: z
          .string()
          .nullable()
          .meta({ description: 'optional filter by ssid' })
          .exactOptional(),
        type: z.literal('client').default('client').meta({ description: 'client' }),
      })
      .meta({ description: 'Initiate a Client Packet Capture' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        client_mac: z
          .string()
          .nullable()
          .meta({ description: 'client mac, required if `type`==`client`; optional otherwise' })
          .exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the capture, in seconds' })
          .exactOptional(),
        includes_mcast: z.boolean().exactOptional(),
        max_pkt_len: z.int().max(2048).default(128).exactOptional(),
        num_packets: z
          .int()
          .default(100)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        ssid: z
          .string()
          .nullable()
          .meta({ description: 'optional filter by ssid' })
          .exactOptional(),
        type: z.literal('new_assoc').default('new_assoc').meta({ description: 'new-assoc' }),
      })
      .meta({ description: 'Initiate a packet Capture for New Wireless Client Associations' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the capture, in seconds' })
          .exactOptional(),
        format: z
          .enum(['pcap', 'string'])
          .default('pcap')
          .meta({ description: 'pcap format' })
          .exactOptional(),
        max_pkt_len: z
          .int()
          .max(2048)
          .default(128)
          .meta({ description: 'max_len of each packet to capture' })
          .exactOptional(),
        num_packets: z
          .int()
          .default(1024)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        tcpdump_expression: z.string().meta({ description: 'tcpdump expression' }).exactOptional(),
        type: z.literal('wired').default('wired').meta({ description: 'wired' }),
      })
      .meta({ description: 'Initiate a Wired Packet Capture' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        band: z.enum(['24', '5', '6', '24,5,6']).default('24').exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the cpture, in seconds' })
          .exactOptional(),
        format: z
          .enum(['pcap', 'string'])
          .default('pcap')
          .meta({ description: 'pcap format' })
          .exactOptional(),
        max_pkt_len: z
          .int()
          .max(2048)
          .default(128)
          .meta({ description: 'max_len of each packet to capture' })
          .exactOptional(),
        num_packets: z
          .int()
          .default(1024)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        ssid: z.string().exactOptional(),
        type: z.literal('wlan').default('wlan').meta({ description: 'wlan' }),
        wlan_id: z.uuid().meta({ description: 'WLAN ID' }).exactOptional(),
      })
      .meta({ description: 'Initiate a WLAN Packet Capture' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        band: z
          .enum(['24', '5', '6', '24,5,6'])
          .default('24')
          .meta({ description: 'only used for radiotap' })
          .exactOptional(),
        client_mac: z.string().nullable().exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the cpture, in seconds' })
          .exactOptional(),
        format: z.enum(['pcap', 'stream']).default('pcap').exactOptional(),
        max_pkt_len: z
          .int()
          .max(2048)
          .default(128)
          .meta({ description: 'max_len of each packet to capture' })
          .exactOptional(),
        num_packets: z
          .int()
          .min(0)
          .default(1024)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        radiotap_tcpdump_expression: z
          .string()
          .meta({
            description: 'tcpdump expression for radiotap interface (802.11 + radio headers)',
          })
          .exactOptional(),
        ssid: z.string().nullable().exactOptional(),
        tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression common for wired,radiotap' })
          .exactOptional(),
        type: z
          .literal('radiotap,wired')
          .default('radiotap,wired')
          .meta({ description: 'radiotap,wired', examples: ['radiotap,wired'] }),
        wired_tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression for wired' })
          .exactOptional(),
        wireless_tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression for radiotap interface (802.11)' })
          .exactOptional(),
        wlan_id: z
          .string()
          .meta({ description: 'wlan id associated with the respective ssid.' })
          .exactOptional(),
      })
      .meta({ description: 'Initiate a Radiotap Packet Capture and Wired Packet Capture' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        band: z.enum(['24', '5', '6', '24,5,6']).default('24').exactOptional(),
        client_mac: z.string().nullable().exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the cpture, in seconds' })
          .exactOptional(),
        format: z.enum(['pcap', 'stream']).default('pcap').exactOptional(),
        max_pkt_len: z
          .int()
          .max(2048)
          .default(128)
          .meta({ description: 'max_len of each packet to capture' })
          .exactOptional(),
        num_packets: z
          .int()
          .min(0)
          .default(1024)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        ssid: z.string().exactOptional(),
        tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression specific to radiotap' })
          .exactOptional(),
        type: z
          .literal('radiotap')
          .default('radiotap')
          .meta({ description: 'radiotap', examples: ['radiotap'] }),
        wlan_id: z
          .string()
          .meta({ description: 'wlan id associated with the respective ssid.' })
          .exactOptional(),
      })
      .meta({ description: 'Initiate a Radiotap Packet Capture' }),
    z.object({
      duration: z
        .int()
        .min(0)
        .max(86400)
        .default(600)
        .meta({ description: 'duration of the cpture, in seconds', examples: [600] })
        .exactOptional(),
      format: z
        .enum(['stream', 'pcap'])
        .default('pcap')
        .meta({ examples: ['stream'] })
        .exactOptional(),
      gateways: z
        .record(
          z.string(),
          z.object({
            ports: z
              .record(
                z.string(),
                z.object({
                  tcpdump_expression: z
                    .string()
                    .meta({ description: 'tcpdump expression per port' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Property key is the port ID' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of SSRs. Property key is the SSR MAC' })
        .exactOptional(),
      max_pkt_len: z
        .int()
        .min(0)
        .max(2048)
        .default(128)
        .meta({ description: 'max_len of each packet to capture', examples: [1500] })
        .exactOptional(),
      num_packets: z
        .int()
        .min(0)
        .default(1024)
        .meta({ description: 'number of packets to capture, 0 for unlimited' })
        .exactOptional(),
      type: z
        .literal('gateway')
        .default('gateway')
        .meta({ examples: ['gateway'] }),
    }),
    z.object({
      ap_mac: z.string().nullable().meta({ description: 'filter by ap_mac' }).exactOptional(),
      band: z
        .enum(['24', '5', '6'])
        .default('24')
        .meta({ description: 'Only Single value allowed' })
        .exactOptional(),
      channel: z
        .string()
        .meta({ description: 'specify the channel value where scan PCAP has to be started' })
        .exactOptional(),
      client_mac: z.string().meta({ description: 'filter by client mac' }).exactOptional(),
      duration: z
        .int()
        .min(0)
        .max(86400)
        .default(600)
        .meta({ description: 'duration of the capture, in seconds' })
        .exactOptional(),
      format: z.enum(['pcap', 'stream']).default('pcap').exactOptional(),
      max_pkt_len: z
        .int()
        .min(128)
        .max(2048)
        .default(512)
        .meta({ description: 'max_len of each packet to capture' })
        .exactOptional(),
      num_packets: z
        .int()
        .default(1024)
        .meta({ description: 'number of packets to capture, 0 for unlimited' })
        .exactOptional(),
      tcpdump_expression: z
        .string()
        .meta({
          description:
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
        })
        .exactOptional(),
      type: z.string().default('scan'),
      width: z
        .string()
        .meta({ description: 'specify the bandwidth value with respect to the channel.' })
        .exactOptional(),
    }),
    z.object({
      duration: z
        .int()
        .min(0)
        .max(86400)
        .default(600)
        .meta({ description: 'duration of the capture, in seconds' })
        .exactOptional(),
      format: z.enum(['pcap', 'stream']).default('pcap').exactOptional(),
      max_pkt_len: z
        .int()
        .min(128)
        .max(2048)
        .default(512)
        .meta({ description: 'max_len of each packet to capture' })
        .exactOptional(),
      num_packets: z
        .int()
        .default(1024)
        .meta({ description: 'number of packets to capture, 0 for unlimited' })
        .exactOptional(),
      switches: z
        .record(
          z.string(),
          z.object({
            ports: z
              .record(z.string(), z.object({}).nullable())
              .meta({ description: 'Property key is the interface name' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Property key is the switch mac' })
        .exactOptional(),
      tcpdump_expression: z
        .string()
        .meta({
          description:
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
        })
        .exactOptional(),
      type: z.literal('switch').exactOptional(),
    }),
  ])
  .meta({ description: '' })
  .meta({ ref: 'capture' })

export type Capture = z.infer<typeof CaptureSchema>

export const CoaServerSchema = z
  .object({
    disable_event_timestamp_check: z.boolean(),
    enabled: z.boolean(),
    ip: z.ipv4(),
    port: z.string(),
    secret: z.string(),
  })
  .meta({ description: 'CoA Server' })
  .meta({ ref: 'coa_server' })

export type CoaServer = z.infer<typeof CoaServerSchema>

export const ConstDeviceApSchema = z
  .object({
    ap_type: z.string().exactOptional(),
    band24: z
      .object({
        max_clients: z.int().exactOptional(),
        max_power: z.int().exactOptional(),
        min_power: z.int().exactOptional(),
      })
      .exactOptional(),
    band5: z
      .object({
        max_clients: z.int().exactOptional(),
        max_power: z.int().exactOptional(),
        min_power: z.int().exactOptional(),
      })
      .exactOptional(),
    band6: z
      .object({
        max_clients: z.int().exactOptional(),
        max_power: z.int().exactOptional(),
        min_power: z.int().exactOptional(),
      })
      .exactOptional(),
    ce_dfs_ok: z.boolean().exactOptional(),
    cisco_pace: z.boolean().exactOptional(),
    description: z.string().exactOptional(),
    disallowed_channels: z
      .record(
        z.string(),
        z
          .record(z.string(), z.array(z.int()))
          .meta({ description: 'Property key is the RF band (e.g. "band5")' }),
      )
      .meta({ description: 'Property key is a list of country codes (e.g. "GB, DE")' })
      .exactOptional(),
    display: z.string().exactOptional(),
    extio: z
      .record(
        z.string(),
        z.object({
          default_dir: z.enum(['IN', 'OUT']).exactOptional(),
          input: z.boolean().exactOptional(),
          output: z.boolean().exactOptional(),
        }),
      )
      .meta({ description: 'Property key is the GPIO port name (e.g. "D0", "A1")' })
      .exactOptional(),
    fcc_dfs_ok: z.boolean().exactOptional(),
    has_11ax: z.boolean().exactOptional(),
    has_compass: z.boolean().exactOptional(),
    has_ext_ant: z.boolean().exactOptional(),
    has_extio: z.boolean().exactOptional(),
    has_height: z.boolean().exactOptional(),
    has_module_port: z.boolean().exactOptional(),
    has_poe_out: z.boolean().exactOptional(),
    has_scanning_radio: z.boolean().exactOptional(),
    has_selectable_radio: z.boolean().exactOptional(),
    has_usb: z.boolean().exactOptional(),
    has_vble: z.boolean().exactOptional(),
    has_wifi_band24: z.boolean().exactOptional(),
    has_wifi_band5: z.boolean().exactOptional(),
    has_wifi_band6: z.boolean().exactOptional(),
    max_poe_out: z.int().exactOptional(),
    max_wlans: z.int().exactOptional(),
    model: z.string().exactOptional(),
    other_dfs_ok: z.boolean().exactOptional(),
    outdoor: z.boolean().exactOptional(),
    radios: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Property key is the radio number (e.g. r0, r1, ...). Property value is the RF band (e.g. "24", "5", ...)',
      })
      .exactOptional(),
    shared_scanning_radio: z.boolean().exactOptional(),
    type: z.literal('ap').exactOptional(),
    unmanaged: z.boolean().exactOptional(),
    vble: z
      .object({
        beacon_rate: z.int().exactOptional(),
        beams: z.int().exactOptional(),
        power: z.int().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'const_device_ap' })

export type ConstDeviceAp = z.infer<typeof ConstDeviceApSchema>

export const ConstDeviceGatewaySchema = z
  .object({
    defaults: z
      .record(
        z.string(),
        z.string().meta({ description: 'list of interfaces names (e.g. "ge-0/0/3,ge-1/0/3")' }),
      )
      .meta({
        description: 'Object Key is the interface type name (e.g. "lan_ports", "wan_ports", ...)',
      })
      .exactOptional(),
    description: z.string().exactOptional(),
    experimental: z.boolean().default(false).exactOptional(),
    fans_pluggable: z.boolean().default(true).exactOptional(),
    ha_node0_fpc: z.int().exactOptional(),
    ha_node1_fpc: z.int().exactOptional(),
    has_bgp: z.boolean().default(false).exactOptional(),
    has_fxp0: z.boolean().default(true).exactOptional(),
    has_ha_control: z.boolean().default(false).exactOptional(),
    has_ha_data: z.boolean().default(false).exactOptional(),
    has_irb: z.boolean().default(false).exactOptional(),
    has_poe_out: z.boolean().default(true).exactOptional(),
    has_snapshot: z.boolean().default(true).exactOptional(),
    irb_disabled_by_default: z.boolean().default(false).exactOptional(),
    model: z.string().exactOptional(),
    number_fans: z.int().exactOptional(),
    oc_device: z.boolean().default(false).exactOptional(),
    pic: z
      .record(
        z.string(),
        z.string().meta({ description: 'list of type and number of ports (e.g. "mge*8, ge*16")' }),
      )
      .meta({ description: 'Object Key is the PIC number' })
      .exactOptional(),
    ports: z
      .object({
        display: z.string().exactOptional(),
        pci_address: z.string().exactOptional(),
        speed: z.int().exactOptional(),
      })
      .meta({ description: 'Object Key is the interface name (e.g. "ge-0/0/1", ...)' })
      .exactOptional(),
    sub_required: z.string().exactOptional(),
    t128_device: z.boolean().default(false).exactOptional(),
    type: z.literal('gateway').exactOptional(),
  })
  .meta({ ref: 'const_device_gateway' })

export type ConstDeviceGateway = z.infer<typeof ConstDeviceGatewaySchema>

export const ConstDeviceSwitchSchema = z
  .object({
    alias: z.string().exactOptional(),
    defaults: z.object({ _ports: z.string().exactOptional() }).exactOptional(),
    description: z.string().exactOptional(),
    display: z.string().exactOptional(),
    evolved_os: z.boolean().default(false).exactOptional(),
    evpn_ri_type: z.string().exactOptional(),
    experimental: z.boolean().default(false).exactOptional(),
    fans_pluggable: z.boolean().default(false).exactOptional(),
    has_bgp: z.boolean().default(false).exactOptional(),
    has_ets: z.boolean().default(false).exactOptional(),
    has_evpn: z.boolean().default(false).exactOptional(),
    has_irb: z.boolean().default(false).exactOptional(),
    has_poe_out: z.boolean().default(false).exactOptional(),
    has_snapshot: z.boolean().default(true).exactOptional(),
    has_vc: z.boolean().default(true).exactOptional(),
    model: z.string().exactOptional(),
    modular: z.boolean().default(false).exactOptional(),
    no_shaping_rate: z.boolean().default(false).exactOptional(),
    number_fans: z.int().exactOptional(),
    oc_device: z.boolean().default(false).exactOptional(),
    oob_interface: z.string().exactOptional(),
    packet_action_drop_only: z.boolean().default(false).exactOptional(),
    pic: z
      .record(
        z.string(),
        z.string().meta({ description: 'list of type and number of ports (e.g. "mge*8, ge*16")' }),
      )
      .meta({ description: 'Object Key is the PIC number' })
      .exactOptional(),
    sub_required: z.string().exactOptional(),
    type: z.literal('switch').exactOptional(),
  })
  .meta({ ref: 'const_device_switch' })

export type ConstDeviceSwitch = z.infer<typeof ConstDeviceSwitchSchema>

export const ConstDeviceUnknownSchema = z
  .object({
    ap_type: z.string().exactOptional(),
    description: z.string().exactOptional(),
    display: z.string().exactOptional(),
    has_extio: z.boolean().exactOptional(),
    has_vble: z.boolean().exactOptional(),
    has_wifi_band24: z.boolean().exactOptional(),
    has_wifi_band5: z.boolean().exactOptional(),
    model: z.string().exactOptional(),
    unmanaged: z.boolean().exactOptional(),
  })
  .meta({ ref: 'const_device_unknown' })

export type ConstDeviceUnknown = z.infer<typeof ConstDeviceUnknownSchema>

export const CurdUiSettingsSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }),
    defaultScopeId: z.string().exactOptional(),
    defaultScopeType: z.string().exactOptional(),
    defaultTimeRange: z
      .object({
        end: z.int().exactOptional(),
        endDate: z.string().exactOptional(),
        interval: z.string().exactOptional(),
        name: z.string().exactOptional(),
        shortName: z.string().exactOptional(),
        start: z.int().exactOptional(),
        usePreset: z.boolean().exactOptional(),
      })
      .exactOptional(),
    description: z.string(),
    for_site: z.boolean().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    isCustomDataboard: z.boolean().exactOptional(),
    isScopeLinked: z.boolean().exactOptional(),
    isTimeRangeLinked: z.boolean().exactOptional(),
    modified_time: z.number().meta({ readOnly: true }),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }),
    purpose: z.string(),
    site_id: z.uuid().meta({ readOnly: true }),
    tiles: z
      .array(
        z.object({
          chartBand: z.string().exactOptional(),
          chartColor: z.string().exactOptional(),
          chartDirection: z.string().exactOptional(),
          chartRankBy: z.string().exactOptional(),
          chartType: z.string().exactOptional(),
          colspan: z.int().exactOptional(),
          column: z.int().exactOptional(),
          hideEmptyRows: z.boolean().exactOptional(),
          id: z.string().exactOptional(),
          metric: z.object({ apiName: z.string().exactOptional() }).exactOptional(),
          name: z.string().exactOptional(),
          row: z.int().exactOptional(),
          rowspan: z.int().exactOptional(),
          scopeId: z.string().exactOptional(),
          scopeType: z.string().exactOptional(),
          sortedColumns: z.any().exactOptional(),
          timeRange: z
            .object({
              end: z.number().exactOptional(),
              endDate: z.string().exactOptional(),
              interval: z.string().exactOptional(),
              name: z.string().exactOptional(),
              shortName: z.string().exactOptional(),
              start: z.int().exactOptional(),
              usePreset: z.boolean().exactOptional(),
            })
            .exactOptional(),
          trendType: z.string().exactOptional(),
          vizType: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'CURD UI Settings' })
  .meta({ ref: 'curd_ui_settings' })

export type CurdUiSettings = z.infer<typeof CurdUiSettingsSchema>

export const DeviceApSchema = z
  .object({
    aeroscout: ApAeroscoutSchema.exactOptional(),
    ble_config: ApBleSchema.exactOptional(),
    centrak: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    client_bridge: ApClientBridgeSchema.exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    deviceprofile_id: z.uuid().nullable().exactOptional(),
    disable_eth1: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth1 port' })
      .exactOptional(),
    disable_eth2: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth2 port' })
      .exactOptional(),
    disable_eth3: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth3 port' })
      .exactOptional(),
    disable_module: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable module port' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    height: z.number().meta({ description: 'height, in meters, optional' }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    image1_url: z.string().nullable().exactOptional(),
    image2_url: z.string().nullable().exactOptional(),
    image3_url: z.string().nullable().exactOptional(),
    iot_config: ApIotSchema.exactOptional(),
    ip_config: ApIpSchema.exactOptional(),
    led: ApLedSchema.exactOptional(),
    locked: z
      .boolean()
      .meta({ description: 'whether this map is considered locked down' })
      .exactOptional(),
    map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
    mesh: ApMeshSchema.exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().meta({ description: 'any notes about this AP' }).exactOptional(),
    ntp_servers: z.array(z.string()).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    orientation: z
      .number()
      .min(0)
      .max(359)
      .meta({ description: 'orientation, 0-359, in degrees, up is 0, right is 90.' })
      .exactOptional(),
    poe_passthrough: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
      })
      .exactOptional(),
    port_config: z
      .record(z.string(), ApPortConfigSchema)
      .meta({
        description:
          'eth0 is allowed in mesh relay mode, otherwise eth0 is not allowed here. \nThe property key is the interface(s) name (e.g. "eth1" or"eth1,eth2")',
      })
      .exactOptional(),
    pwr_config: z
      .object({
        base: z
          .number()
          .default(0)
          .meta({
            description: 'additional power to request during negotiating with PSE over PoE, in mW',
          })
          .exactOptional(),
        prefer_usb_over_wifi: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to enable power out to peripheral, meanwhile will reduce power to wifi (only for AP45 at power mode)',
          })
          .exactOptional(),
      })
      .meta({ description: 'power related configs' })
      .exactOptional(),
    radio_config: ApRadioSchema.exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    uplink_port_config: z
      .object({
        dot1x: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Whether to do 802.1x against uplink switch. When enaled, AP cert will be used to do EAP-TLS and the Org's CA Cert has to be provisioned at the switch",
          })
          .exactOptional(),
      })
      .exactOptional(),
    usb_config: ApUsbSchema.exactOptional(),
    vars: z
      .object({})
      .meta({
        description:
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
      })
      .exactOptional(),
    x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
    y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
  })
  .meta({ description: 'AP' })
  .meta({ ref: 'device_ap' })

export type DeviceAp = z.infer<typeof DeviceApSchema>

export const JunosDhcpdSchema = z
  .looseObject({ enabled: z.boolean().exactOptional() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['enabled'].includes(key) ||
        z
          .object({
            dns_servers: z
              .array(z.string())
              .meta({
                description:
                  'if `type`==`local` - optional, if not defined, system one will be used',
              })
              .exactOptional(),
            dns_suffix: z
              .array(z.string())
              .meta({
                description:
                  'if `type`==`local` - optional, if not defined, system one will be used',
              })
              .exactOptional(),
            fixed_bindings: z
              .record(
                z.string(),
                z.object({ ip: z.string().exactOptional(), name: z.string().exactOptional() }),
              )
              .meta({ description: 'The property key is the MAC Address' })
              .exactOptional(),
            gateway: z
              .string()
              .meta({
                description: 'if `type`==`local` - optional, `ip` will be used if not provided',
              })
              .exactOptional(),
            ip_end: z.string().meta({ description: 'if `type`==`local`' }).exactOptional(),
            ip_start: z.string().meta({ description: 'if `type`==`local`' }).exactOptional(),
            options: z
              .record(
                z.string(),
                z.object({
                  type: z
                    .enum(['string', 'boolean', 'ip', 'hex', 'int16', 'int32', 'uint16', 'uint32'])
                    .exactOptional(),
                  value: z.string().exactOptional(),
                }),
              )
              .meta({ description: 'Property key is the DHCP option number' })
              .exactOptional(),
            servers: z
              .array(z.string())
              .meta({ description: 'if `type`==`relay`' })
              .exactOptional(),
            type: z
              .enum(['local', 'relay'])
              .default('local')
              .meta({ description: 'DHCP Server (local) or DHCP Relay (relay)' })
              .exactOptional(),
            vendor_encapulated: z
              .record(
                z.string(),
                z.object({
                  type: z
                    .enum(['string', 'boolean', 'ip', 'hex', 'int16', 'int32', 'uint16', 'uint32'])
                    .exactOptional(),
                  value: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'Property key is <enterprise number>:<sub option code>, with\n* enterprise number: 1-65535  (https://www.iana.org/assignments/enterprise-numbers/enterprise-numbers)\n* sub option code: 1-255, sub-option code',
              })
              .exactOptional(),
          })
          .safeParse(value).success,
    ),
  )
  .meta({ description: 'if DHCP Server/Relay is intended. The property key is the network name' })
  .meta({ ref: 'junos_dhcpd' })

export type JunosDhcpd = z.infer<typeof JunosDhcpdSchema>

export const JunosIpConfigSchema = z
  .object({
    dns: z.array(z.string()).exactOptional(),
    dns_suffix: z.array(z.string()).exactOptional(),
    gateway: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    netmask: z
      .string()
      .meta({ description: 'used only if `subnet` is not specified in `networks`' })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'the network where this mgmt IP reside, this will be used as default network for outbound-ssh, dns, ntp, dns, tacplus, radius, syslog, snmp',
      })
      .exactOptional(),
    type: z.enum(['static', 'dynamic']).default('dynamic').exactOptional(),
    use_mgmt_vrf: z
      .boolean()
      .default(false)
      .meta({ description: 'for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP)' })
      .exactOptional(),
  })
  .meta({ description: 'Junos IP Config' })
  .meta({ ref: 'junos_ip_config' })

export type JunosIpConfig = z.infer<typeof JunosIpConfigSchema>

export const JunosOobIpConfigSchema = z
  .looseObject({
    dns: z.array(z.string()).exactOptional(),
    dns_suffix: z.array(z.string()).exactOptional(),
    gateway: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    netmask: z
      .string()
      .meta({ description: 'used only if `subnet` is not specified in `networks`' })
      .exactOptional(),
    network: z
      .string()
      .meta({ description: 'optional, the network to be used for mgmt' })
      .exactOptional(),
    type: z.enum(['static', 'dynamic']).default('dynamic').exactOptional(),
    use_mgmt_vrf: z
      .boolean()
      .default(false)
      .meta({
        description:
          'if supported on the platform. If enabled, DNS will be using this routing-instance, too',
      })
      .exactOptional(),
    use_mgmt_vrf_for_host_out: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to use `mgmt_junos` for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP), if alternative service is desired',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        z
          .object({
            ip: z.string().exactOptional(),
            netmask: z
              .string()
              .meta({ description: 'used only if `subnet` is not specified in `networks`' })
              .exactOptional(),
            network: z
              .string()
              .meta({ description: 'optional, the network to be used for mgmt' })
              .exactOptional(),
            type: z.enum(['static', 'dynamic']).default('dynamic').exactOptional(),
          })
          .meta({
            description:
              '- If HA configuration: key parameter will be nodeX (eg: node1)\n- If there are 2 routing engines, re1 mgmt IP has to be set separately (if desired): key parameter = `re1`',
          })
          .safeParse(value).success,
    ),
  )
  .meta({ description: 'Junos out-of-band (vme/em0/fxp0) IP config' })
  .meta({ ref: 'junos_oob_ip_config' })

export type JunosOobIpConfig = z.infer<typeof JunosOobIpConfigSchema>

export const JunosIpConfigGatewaySchema = z
  .object({
    dns: z
      .array(z.string())
      .meta({ description: 'except for out-of-band interface (vme/em0/fxp0)' })
      .exactOptional(),
    dns_suffix: z
      .array(z.string())
      .meta({ description: 'except for out-of-band interface (vme/em0/fxp0)' })
      .exactOptional(),
    gateway: z
      .string()
      .meta({ description: 'except for out-of-band interface (vme/em0/fxp0)' })
      .exactOptional(),
    ip: z.string().exactOptional(),
    netmask: z
      .string()
      .meta({ description: 'used only if `subnet` is not specified in `networks`' })
      .exactOptional(),
    network: z
      .string()
      .meta({ description: 'optional, the network to be used for mgmt' })
      .exactOptional(),
    poser_password: z.string().meta({ description: 'if `type`==`pppoe`' }).exactOptional(),
    ppoe_username: z.string().meta({ description: 'if `type`==`pppoe`' }).exactOptional(),
    pppoe_auth: z
      .enum(['none', 'chap', 'pap'])
      .default('none')
      .meta({ description: 'if `type`==`pppoe`' })
      .exactOptional(),
    type: z.enum(['dhcp', 'static', 'ppoe']).default('dhcp').exactOptional(),
  })
  .meta({ description: 'Junos IP Config' })
  .meta({ ref: 'junos_ip_config_gateway' })

export type JunosIpConfigGateway = z.infer<typeof JunosIpConfigGatewaySchema>

export const JunosPortConfigGatewaySchema = z
  .object({
    description: z.string().exactOptional(),
    disable_autoneg: z.boolean().default(false).exactOptional(),
    dsl_config: z
      .object({
        ppoe_auth: z.enum(['none', 'chap', 'pap']).default('none').exactOptional(),
        ppoe_password: z.string().exactOptional(),
        ppoe_username: z.string().exactOptional(),
      })
      .meta({ description: 'if `wan_type`==`dsl`' })
      .exactOptional(),
    duplex: z
      .enum(['half', 'full', 'auto'])
      .default('auto')
      .meta({ examples: ['full'] })
      .exactOptional(),
    ip_config: JunosIpConfigGatewaySchema.exactOptional(),
    lte_apn: z.string().meta({ description: 'if `wan_type`==`lte`' }).exactOptional(),
    lte_auth: z
      .enum(['none', 'chap', 'pap'])
      .default('none')
      .meta({ description: 'if `wan_type`==`lte`' })
      .exactOptional(),
    lte_backup: z.boolean().exactOptional(),
    lte_password: z.string().meta({ description: 'if `wan_type`==`lte`' }).exactOptional(),
    lte_username: z.string().meta({ description: 'if `wan_type`==`lte`' }).exactOptional(),
    mtu: z.int().exactOptional(),
    name: z.string().meta({ description: "name that we'll use to derive config" }).exactOptional(),
    networks: z.array(z.string()).meta({ description: 'if `usage`==`lan`' }).exactOptional(),
    outer_vlan_id: z.int().meta({ description: 'for Q-in-Q' }).exactOptional(),
    pci_address: z
      .string()
      .meta({ description: 'For 128T only', examples: ['0000:02:00.0'] })
      .exactOptional(),
    poe_disabled: z.boolean().default(false).exactOptional(),
    port_network: z.string().meta({ description: 'if `usage`==`lan`' }).exactOptional(),
    preserve_dscp: z
      .boolean()
      .default(true)
      .meta({ description: 'whether to preserve dscp when sending traffic over VPN (SSR-only)' })
      .exactOptional(),
    redundant: z.boolean().meta({ description: 'if HA mode' }).exactOptional(),
    reth_idx: z.int().meta({ description: 'if HA mode' }).exactOptional(),
    reth_node: z.string().meta({ description: 'if HA mode' }).exactOptional(),
    speed: z
      .string()
      .default('auto')
      .meta({ examples: ['1g'] })
      .exactOptional(),
    svr_port_range: z
      .string()
      .meta({ description: 'For 128T only', examples: ['60000-60005'] })
      .exactOptional(),
    traffic_shaping: z
      .object({
        class_percentages: z
          .array(z.int())
          .meta({
            description:
              'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
          })
          .exactOptional(),
        enabled: z.boolean().default(false).exactOptional(),
      })
      .exactOptional(),
    usage: z.enum(['lan', 'wan', 'ha_data', 'ha_control']).meta({ description: 'port usage name' }),
    vlan_id: z.int().meta({ description: 'if WAN interface is on a VLAN' }).exactOptional(),
    vpn_paths: z
      .record(
        z.string(),
        z.object({
          bfd_profile: z.enum(['lte', 'broadband']).default('broadband').exactOptional(),
          bfd_udp_transform: z.boolean().default(false).exactOptional(),
          role: z.enum(['spoke', 'hub']).default('spoke').exactOptional(),
          traffic_shaping: z
            .object({
              class_percentage: z
                .array(z.int())
                .meta({
                  description:
                    'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
                })
                .exactOptional(),
              enabled: z.boolean().exactOptional(),
              max_tx_kbps: z.int().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    wan_ext_ip: z
      .string()
      .meta({ description: 'optional, if spoke should reach this port by a different IP' })
      .exactOptional(),
    wan_source_nat: z
      .object({
        disabled: z
          .boolean()
          .default(false)
          .meta({ description: 'or to disable the source-nat' })
          .exactOptional(),
        nat_pool: z
          .string()
          .meta({ description: 'if alternative nat_pool is desired', examples: ['64.2.4.0/30'] })
          .exactOptional(),
      })
      .meta({
        description:
          'optional, by default, source-NAT is performed on all WAN Ports using the interface-ip',
      })
      .exactOptional(),
    wan_type: z
      .enum(['broadband', 'dsl', 'lte'])
      .default('broadband')
      .meta({ description: 'if `usage`==`wan`' })
      .exactOptional(),
  })
  .meta({ description: 'Gateway port config' })
  .meta({ ref: 'junos_port_config_gateway' })

export type JunosPortConfigGateway = z.infer<typeof JunosPortConfigGatewaySchema>

export const DeviceGatewaySchema = z
  .object({
    additional_config_cmds: z.array(z.string()).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    deviceprofile_id: z.uuid().exactOptional(),
    dhcpd_config: JunosDhcpdSchema.exactOptional(),
    extra_routes: z
      .record(z.string(), z.object({ via: z.string().exactOptional() }))
      .meta({ description: 'The property key is the destination' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    image1_url: z.string().exactOptional(),
    image2_url: z.string().exactOptional(),
    image3_url: z.string().exactOptional(),
    ip_config: JunosIpConfigSchema.exactOptional(),
    managed: z.boolean().exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    networks: z
      .record(z.string(), z.object({ vlan_id: z.int().exactOptional() }))
      .meta({ description: 'The property key is the network name or a CIDR' })
      .exactOptional(),
    ntp_servers: z.array(z.string()).exactOptional(),
    oob_ip_config: JunosOobIpConfigSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    port_config: z
      .record(z.string(), JunosPortConfigGatewaySchema)
      .meta({ description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vars: z.object({}).exactOptional(),
  })
  .meta({ description: 'device gateway' })
  .meta({ ref: 'device_gateway' })

export type DeviceGateway = z.infer<typeof DeviceGatewaySchema>

export const DeviceOtherSchema = z
  .object({
    created_time: z.int().exactOptional(),
    device_mac: z.string().exactOptional(),
    id: z.string().exactOptional(),
    mac: z.string().exactOptional(),
    model: z.string().exactOptional(),
    modified_time: z.int().exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    vendor: z.string().exactOptional(),
  })
  .meta({ ref: 'device_other' })

export type DeviceOther = z.infer<typeof DeviceOtherSchema>

export const DeviceSearchApSchema = z
  .object({
    band_24_bandwith: z.string().meta({ description: 'Bandwith of band_24' }).exactOptional(),
    band_24_channel: z.int().meta({ description: 'Channel of band_24' }).exactOptional(),
    band_24_power: z.int().exactOptional(),
    band_5_bandwith: z.string().meta({ description: 'Bandwith of band_5' }).exactOptional(),
    band_5_channel: z.int().meta({ description: 'Channel of band_5' }).exactOptional(),
    band_5_power: z.int().exactOptional(),
    band_6_bandwith: z.string().exactOptional(),
    band_6_channel: z.int().meta({ description: 'Channel of band_6' }).exactOptional(),
    band_6_power: z.int().exactOptional(),
    eth0_port_speed: z.int().meta({ description: 'Port speed of eth0' }).exactOptional(),
    ext_ip: z.string().exactOptional(),
    hostname: z.array(z.string()).meta({ description: 'partial / full hostname' }).exactOptional(),
    ip: z.string().meta({ description: 'ip address' }).exactOptional(),
    lldp_mgmt_addr: z.string().meta({ description: 'LLDP management ip address' }).exactOptional(),
    lldp_port_desc: z.string().exactOptional(),
    lldp_port_id: z.string().meta({ description: 'LLDP port id' }).exactOptional(),
    lldp_power_allocated: z.int().exactOptional(),
    lldp_power_draw: z.int().exactOptional(),
    lldp_system_desc: z.string().meta({ description: 'LLDP system description' }).exactOptional(),
    lldp_system_name: z.string().meta({ description: 'LLDP system name' }).exactOptional(),
    mac: z.string().meta({ description: 'device model' }).exactOptional(),
    model: z.string().exactOptional(),
    mxedge_id: z
      .string()
      .meta({ description: 'Mist Edge id, if AP is connecting to a Mist Edge' })
      .exactOptional(),
    mxtunnel_status: z.string().meta({ description: 'MxTunnel status' }).exactOptional(),
    org_id: z.string().exactOptional(),
    power_constrained: z.boolean().exactOptional(),
    site_id: z.string().meta({ description: 'site id' }).exactOptional(),
    sku: z.string().exactOptional(),
    timestamp: z.number().exactOptional(),
    uptime: z.int().exactOptional(),
    version: z.string().meta({ description: 'version' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'device_search_ap' })

export type DeviceSearchAp = z.infer<typeof DeviceSearchApSchema>

export const DeviceSearchSwitchGatewaySchema = z
  .object({
    ext_ip: z.string().exactOptional(),
    hostname: z.array(z.string()).exactOptional(),
    ip: z.string().exactOptional(),
    last_hostname: z.string().exactOptional(),
    mac: z.string().exactOptional(),
    model: z.string().exactOptional(),
    num_members: z.int().exactOptional(),
    org_id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    timestamp: z.number().exactOptional(),
    type: z.string().exactOptional(),
    uptime: z.int().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ ref: 'device_search_switch_gateway' })

export type DeviceSearchSwitchGateway = z.infer<typeof DeviceSearchSwitchGatewaySchema>

export const JunosAclPoliciesSchema = z
  .object({
    allow_dst_tags: z
      .array(z.string())
      .meta({
        description:
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
      })
      .exactOptional(),
    deny_dst_tags: z
      .array(z.string())
      .meta({
        description:
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    src_tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  })
  .meta({ ref: 'junos_acl_policies' })

export type JunosAclPolicies = z.infer<typeof JunosAclPoliciesSchema>

export const JunosAclTagsSchema = z
  .object({
    gbp_tag: z
      .number()
      .meta({
        description:
          'required if\n- `type`==`dynamic_gbp` (gbp_tag received from RADIUS)\n- `type`==`static_gbp` (applying gbp tag against matching conditions)',
      })
      .exactOptional(),
    macs: z
      .array(z.string())
      .meta({
        description: 'required if \n- `type`==`mac`\n- `type`==`static_gbp` if from matching mac',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'if:\n- `type`==`mac` (optional. default is `any`)\n- `type`==`subnet` (optional. default is `any`)\n- `type`==`network`\n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching network (vlan)',
      })
      .exactOptional(),
    radius_group: z
      .string()
      .meta({
        description:
          'required if \n- `type`==`radius_group` \n- `type`==`static_gbp` if from matching radius_group',
      })
      .exactOptional(),
    specs: z
      .array(
        z.object({
          port_range: z
            .int()
            .default(0)
            .meta({ description: 'matched dst port, "0" means any' })
            .exactOptional(),
          protocol: z
            .string()
            .default('any')
            .meta({
              description:
                '`tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`. `protocol_number` is between 1-254',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'if `type`==`resource`\nempty means unrestricted, i.e. any' })
      .exactOptional(),
    subnets: z
      .array(z.string())
      .meta({
        description:
          'if \n- `type`==`subnet` \n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching subnet',
      })
      .exactOptional(),
    type: z.enum([
      'mac',
      'subnet',
      'network',
      'radius_group',
      'any',
      'resource',
      'dynamic_gbp',
      'static_gbp',
    ]),
  })
  .meta({ ref: 'junos_acl_tags' })

export type JunosAclTags = z.infer<typeof JunosAclTagsSchema>

export const JunosDhcpSnoopingSchema = z
  .object({
    all_networks: z.boolean().exactOptional(),
    enable_arp_spoof_check: z
      .boolean()
      .meta({ description: 'Enable for dynamic ARP inspection check ' })
      .exactOptional(),
    enable_ip_source_guard: z
      .boolean()
      .meta({ description: 'Enable for check for forging source IP address' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    networks: z
      .array(z.string())
      .meta({
        description: 'if `all_networks`==`false`, list of network with DHCP snooping enabled',
      })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'junos_dhcp_snooping' })

export type JunosDhcpSnooping = z.infer<typeof JunosDhcpSnoopingSchema>

export const JunosEvpnConfigSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    role: z.enum(['core', 'distribution', 'access']).exactOptional(),
  })
  .meta({ description: 'EVPN Junos settings' })
  .meta({ ref: 'junos_evpn_config' })

export type JunosEvpnConfig = z.infer<typeof JunosEvpnConfigSchema>

export const JunosNetworksSchema = z
  .object({
    dns: z.array(z.string()).exactOptional(),
    dns_suffix: z.array(z.string()).exactOptional(),
    gateway: z.string().exactOptional(),
    ospf_interface_type: z.string().exactOptional(),
    subnet: z
      .string()
      .meta({
        description: 'optional for pure switching, required when L3 / routing features are used',
      })
      .exactOptional(),
    vlan_id: z.int(),
    zone: z.string().meta({ description: 'used for gateway' }).exactOptional(),
  })
  .meta({
    description:
      'A network represents a network segment. It can either represent a VLAN (then usually ties to a L3 subnet), optionally associate it with a subnet which can later be used to create addition routes. Used for ports doing `family ethernet-switching`. It can also be a pure L3-subnet that can then be used against a port that with `family inet`.',
  })
  .meta({ ref: 'junos_networks' })

export type JunosNetworks = z.infer<typeof JunosNetworksSchema>

export const JunosOspfConfigSchema = z
  .object({
    areas: z
      .record(
        z.string(),
        z.object({
          no_summary: z
            .boolean()
            .meta({
              description:
                'for a stub/nssa area, where to avoid forwarding type-3 LSA to this area',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'OSPF areas to run on this device and the corresponding per-area-specific configs. The property key is the area',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'whether to rung OSPF on this device' })
      .exactOptional(),
  })
  .meta({ description: 'Junos OSPF config' })
  .meta({ ref: 'junos_ospf_config' })

export type JunosOspfConfig = z.infer<typeof JunosOspfConfigSchema>

export const JunosOtherIpConfigsSchema = z
  .object({
    evpn_anycast: z
      .boolean()
      .default(false)
      .meta({ description: 'for EVPN, if anycast is desired' })
      .exactOptional(),
    ip: z.string().meta({ description: 'required if `type`==`static`' }).exactOptional(),
    netmask: z
      .string()
      .meta({
        description: 'optional, `subnet` from `network` definition will be used if defined  ',
      })
      .exactOptional(),
    type: z.enum(['static', 'dhcp']).default('dhcp').exactOptional(),
  })
  .meta({
    description: "optional, if it's required to have switch's L3 presense on a network/vlan",
  })
  .meta({ ref: 'junos_other_ip_configs' })

export type JunosOtherIpConfigs = z.infer<typeof JunosOtherIpConfigsSchema>

export const JunosPortConfigSchema = z
  .object({
    ae_disable_lacp: z
      .boolean()
      .meta({ description: 'To disable LACP support for the AE interface' })
      .exactOptional(),
    ae_idx: z
      .int()
      .meta({ description: 'Users could force to use the designated AE name' })
      .exactOptional(),
    aggregated: z.boolean().default(false).exactOptional(),
    critical: z
      .boolean()
      .meta({ description: 'if want to generate port up/down alarm' })
      .exactOptional(),
    description: z.string().exactOptional(),
    disable_autoneg: z
      .boolean()
      .default(false)
      .meta({
        description: 'if `speed` and `duplex` are specified, whether to disable autonegotiation',
      })
      .exactOptional(),
    duplex: z.enum(['auto', 'full', 'half']).default('auto').exactOptional(),
    dynamic_usage: z
      .string()
      .nullable()
      .meta({ description: 'Enable dynamic usage for this port. Set to `dynamic` to enable.' })
      .exactOptional(),
    esilag: z.boolean().exactOptional(),
    mtu: z
      .int()
      .default(1514)
      .meta({
        description:
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
      })
      .exactOptional(),
    no_local_overwrite: z
      .boolean()
      .meta({ description: 'prevent helpdesk to override the port config' })
      .exactOptional(),
    poe_disabled: z.boolean().default(false).exactOptional(),
    speed: z.enum(['auto', '10m', '100m', '1g', '2.5g', '5g']).default('auto').exactOptional(),
    usage: z
      .string()
      .meta({
        description: 'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
      }),
  })
  .meta({ description: 'Switch port config' })
  .meta({ ref: 'junos_port_config' })

export type JunosPortConfig = z.infer<typeof JunosPortConfigSchema>

export const JunosPortMirrorSchema = z
  .object({
    egress_port_ids: z
      .array(z.string().meta({ examples: ['ge-0/0/3'] }))
      .meta({
        description:
          'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      })
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    ingress_networks: z
      .array(z.string().meta({ examples: ['corp'] }))
      .meta({
        description:
          'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      })
      .exactOptional(),
    ingress_port_ids: z
      .array(z.string().meta({ examples: ['ge-0/0/3'] }))
      .meta({
        description:
          'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      })
      .exactOptional(),
    output_network: z
      .string()
      .meta({ examples: ['analyze'] })
      .exactOptional(),
    output_port_id: z
      .string()
      .meta({
        description: 'only one of of `output_port_id` or `output_network` should be specified',
        examples: ['ge-0/0/5'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'junos_port_mirror' })

export type JunosPortMirror = z.infer<typeof JunosPortMirrorSchema>

export const JunosStormControlSchema = z
  .object({
    no_broadcast: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable storm control on broadcast traffic' })
      .exactOptional(),
    no_multicast: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable storm control on multicast traffic' })
      .exactOptional(),
    no_registered_multicast: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable storm control on registered multicast traffic' })
      .exactOptional(),
    no_unknown_unicast: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable storm control on unknown unicast traffic' })
      .exactOptional(),
    percentage: z
      .int()
      .min(0)
      .max(100)
      .default(80)
      .meta({
        description:
          'bandwidth-percentage, configures the storm control level as a percentage of the available bandwidth',
      })
      .exactOptional(),
  })
  .meta({ description: 'Switch storm control' })
  .meta({ ref: 'junos_storm_control' })

export type JunosStormControl = z.infer<typeof JunosStormControlSchema>

export const JunosPortUsagesSchema = z
  .object({
    all_networks: z
      .boolean()
      .default(false)
      .meta({ description: 'if `mode`==`trunk`, whether to trunk all network/vlans' })
      .exactOptional(),
    allow_dhcpd: z
      .boolean()
      .meta({
        description:
          'if DHCP snooping is enabled, whether DHCP server is allowed on the interfaces with. All the interfaces from port configs using this port usage are effected. Please notice that allow_dhcpd is a tri-state.\n\nWhen it is not defined, it means using the system’s default setting which depends on whether the port is a access or trunk port.',
      })
      .exactOptional(),
    bypass_auth_when_server_down: z
      .boolean()
      .meta({
        description:
          'if `port_auth`==`dot1x`, whether to allow the device to connect if RADIUS server is down',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'description' }).exactOptional(),
    disable_autoneg: z
      .boolean()
      .default(false)
      .meta({
        description: 'if speed and duplex are specified, whether to disable autonegotiation',
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether the port is disabled' })
      .exactOptional(),
    duplex: z
      .enum(['half', 'full', 'auto'])
      .default('auto')
      .meta({ description: 'link connection mode, choices are auto (default), full, and half' })
      .exactOptional(),
    enable_mac_auth: z
      .boolean()
      .meta({ description: 'if `port_auth`==`dot1x`, whether to enable MAC Auth' })
      .exactOptional(),
    enable_qos: z.boolean().exactOptional(),
    guest_network: z
      .string()
      .meta({
        description:
          'if `port_auth`==`dot1x`, which network to put the device into if the device cannot do dot1x. default is null (i.e. not allowed)',
      })
      .exactOptional(),
    mac_auth_only: z
      .boolean()
      .meta({ description: 'only effect once `enable_mac_auth`==`true`' })
      .exactOptional(),
    mac_limit: z
      .int()
      .min(0)
      .default(0)
      .meta({
        description:
          'max number of mac addresses, default is 0 for unlimited, otherwise range is 1 or higher, with upper bound constrained by platform',
      })
      .exactOptional(),
    mode: z
      .enum(['access', 'trunk', 'inet', 'wan'])
      .meta({ description: 'access (default) / trunk' })
      .exactOptional(),
    mtu: z
      .int()
      .meta({
        description:
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation. The default value is 1514.',
      })
      .exactOptional(),
    networks: z
      .array(z.string())
      .meta({ description: 'if `mode`==`trunk`, the list of network/vlans' })
      .exactOptional(),
    persist_mac: z
      .boolean()
      .default(false)
      .meta({
        description:
          'if `mode`==`access` and `port_auth`!=`dot1x`, whether the port should retain dynamically learned MAC addresses',
      })
      .exactOptional(),
    poe_disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether PoE capabilities are disabled for a port' })
      .exactOptional(),
    port_auth: z
      .string()
      .meta({ description: 'if dot1x is desired, set to dot1x' })
      .exactOptional(),
    port_network: z
      .string()
      .meta({ description: 'native network/vlan for untagged traffic' })
      .exactOptional(),
    rejected_network: z
      .boolean()
      .meta({ description: 'if `port_auth`==`dot1x`, when radius server reject / fails' })
      .exactOptional(),
    speed: z
      .string()
      .meta({ description: 'speed, default is auto to automatically negotiate speed' })
      .exactOptional(),
    storm_control: JunosStormControlSchema.exactOptional(),
    stp_edge: z
      .boolean()
      .meta({ description: 'when enabled, the port is not expected to receive BPDU frames' })
      .exactOptional(),
    voip_network: z
      .string()
      .meta({
        description:
          'network/vlan for voip traffic, must also set port_network. to authenticate device, set port_auth',
      })
      .exactOptional(),
  })
  .meta({ description: 'Junos port usages' })
  .meta({ ref: 'junos_port_usages' })

export type JunosPortUsages = z.infer<typeof JunosPortUsagesSchema>

export const JunosPortUsagesDynamicSchema = z
  .object({
    mode: z.literal('dynamic').default('dynamic'),
    reset_default_when: z
      .enum(['none', 'link_down'])
      .default('link_down')
      .meta({
        description:
          'Control when the DPC port should be changed to the default port usage\nConfiguring to none will let the DPC port keep at the current port usage.',
      })
      .exactOptional(),
    rules: z
      .array(
        z.object({
          equals: z.string().exactOptional(),
          equals_any: z
            .array(z.string())
            .meta({ description: 'use `equals_any` to match any item in a list' })
            .exactOptional(),
          expression: z
            .string()
            .meta({
              description:
                '"[0:3]":"abcdef" -> "abc"\n"split(.)[1]": "a.b.c" -> "b"\n"split(-)[1][0:3]: "a1234-b5678-c90" -> "b56"',
            })
            .exactOptional(),
          src: z.enum([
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
          ]),
          usage: z.string().meta({ description: '`port_usage` name' }).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This is a special mode where the actually usage is determined by a set of rules the port will start with `access` mode and isolated depending on the rules, if resolved, the port will have the resolved usage applied.',
  })
  .meta({ ref: 'junos_port_usages_dynamic' })

export type JunosPortUsagesDynamic = z.infer<typeof JunosPortUsagesDynamicSchema>

export const JunosVrfConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'whether to enable VRF (when supported on the device)' })
      .exactOptional(),
  })
  .meta({ ref: 'junos_vrf_config' })

export type JunosVrfConfig = z.infer<typeof JunosVrfConfigSchema>

export const JunosVrrpConfigSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    groups: z
      .object({ '{vrrp_group}': z.object({ priority: z.int().exactOptional() }).exactOptional() })
      .exactOptional(),
  })
  .meta({ description: 'Junos VRRP config' })
  .meta({ ref: 'junos_vrrp_config' })

export type JunosVrrpConfig = z.infer<typeof JunosVrrpConfigSchema>

export const DeviceSwitchSchema = z
  .object({
    acl_policies: z.array(JunosAclPoliciesSchema).exactOptional(),
    acl_tags: z
      .looseObject({
        any: z
          .object({ type: z.string().default('a').exactOptional() })
          .meta({ description: 'implicit, cannot override' })
          .exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) => ['any'].includes(key) || JunosAclTagsSchema.safeParse(value).success,
        ),
      )
      .meta({
        description: 'ACL Tags to identify traffic source or destination. Key name is the tag name',
      })
      .exactOptional(),
    additional_config_cmds: z.array(z.string()).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    deviceprofile_id: z.uuid().exactOptional(),
    dhcp_config: JunosDhcpdSchema.exactOptional(),
    dhcp_snooping: JunosDhcpSnoopingSchema.exactOptional(),
    disable_auto_config: z
      .boolean()
      .default(false)
      .meta({
        description:
          'for a claimed switch, we control the configs by default. This option (disables the behavior)',
      })
      .exactOptional(),
    dns_servers: z
      .array(z.string())
      .meta({
        description:
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
      })
      .exactOptional(),
    dns_suffix: z
      .array(z.string())
      .meta({
        description:
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
      })
      .exactOptional(),
    evpn_config: JunosEvpnConfigSchema.exactOptional(),
    extra_routes: z
      .record(
        z.string(),
        z.object({ via: z.string().meta({ description: 'next-hop IP Address' }).exactOptional() }),
      )
      .meta({ description: 'The property key is the network name or a CIDR' })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    image1_url: z.string().nullable().exactOptional(),
    image2_url: z.string().nullable().exactOptional(),
    image3_url: z.string().nullable().exactOptional(),
    ip_config: JunosIpConfigSchema.exactOptional(),
    managed: z
      .boolean()
      .default(false)
      .meta({
        description:
          'for an adopted switch, we don’t overwrite their existing configs automatically',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    networks: JunosNetworksSchema.exactOptional(),
    notes: z.string().exactOptional(),
    ntp_servers: z
      .array(z.string())
      .meta({
        description:
          'list of NTP servers specific to this device. By default, those in Site Settings will be used',
      })
      .exactOptional(),
    oob_ip_config: JunosOobIpConfigSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ospf_config: JunosOspfConfigSchema.exactOptional(),
    other_ip_configs: z
      .record(z.string(), JunosOtherIpConfigsSchema)
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
    port_config: z
      .record(z.string(), JunosPortConfigSchema)
      .meta({ description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")' })
      .exactOptional(),
    port_mirroring: z
      .object({ port_mirror: JunosPortMirrorSchema.exactOptional() })
      .exactOptional(),
    port_usages: z
      .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
        ),
      )
      .meta({ description: 'The property key is the port profile name' })
      .exactOptional(),
    radius_config: JunosRadiusConfigSchema.exactOptional(),
    role: z.enum(['access', 'aggregation']).default('access').exactOptional(),
    router_id: z.string().meta({ description: 'used for OSPF / BGP / EVPN' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vars: z
      .object({})
      .meta({
        description:
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
      })
      .exactOptional(),
    virtual_chassis: z
      .object({
        members: z
          .array(
            z.object({
              mac: z
                .string()
                .meta({
                  description: 'fpc0, same as the mac of device_id',
                  examples: ['aff827549235'],
                })
                .exactOptional(),
              vc_role: z
                .enum(['master', 'linecard', 'backup'])
                .meta({
                  description:
                    'Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'list of Virtual Chassis mem' })
          .exactOptional(),
        preprovisioned: z
          .boolean()
          .default(false)
          .meta({ description: 'to configure whether the VC is preprovisioned or nonprovisioned' })
          .exactOptional(),
      })
      .meta({ description: 'required for preprovisioned Virtual Chassis' })
      .exactOptional(),
    vrf_config: JunosVrfConfigSchema.exactOptional(),
    vrrp_config: JunosVrrpConfigSchema.exactOptional(),
  })
  .meta({
    description:
      'Switch Configuration\nYou can configure `port_usages` and `networks` settings at the device level, but most of the time it\'s better use the Site Setting to achieve better consistency and be able to re-use the same settings across switches entries defined here will "replace" those defined in Site Setting/Network Template',
  })
  .meta({ ref: 'device_switch' })

export type DeviceSwitch = z.infer<typeof DeviceSwitchSchema>

export const DeviceSwitchVcSchema = z
  .object({
    member: z.int().meta({ description: 'Only if `op`==`renumber`' }).exactOptional(),
    members: z
      .array(
        z.object({
          mac: z
            .string()
            .meta({ description: 'same as the mac of device_id. Required if `op`==`add`' })
            .exactOptional(),
          member: z
            .int()
            .meta({ description: 'Required if `op`==`remove`. Optional if `op`==`add`' })
            .exactOptional(),
          vc_ports: z
            .array(z.string())
            .meta({ description: 'Optional. Only if `op`==`add`' })
            .exactOptional(),
          vc_role: z
            .enum(['master', 'backup', 'linecard'])
            .meta({ description: 'Optional. Only if `op`==`add`' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    'new-member': z.int().meta({ description: 'Only if `op`==`renumber`' }).exactOptional(),
    op: z.enum(['add', 'remove', 'renumber']).exactOptional(),
  })
  .meta({ description: 'Virtual Chassis' })
  .meta({ ref: 'device_switch_vc' })

export type DeviceSwitchVc = z.infer<typeof DeviceSwitchVcSchema>

export const DeviceUpgradeSchema = z
  .object({
    canary_phases: z
      .array(z.int())
      .default([1, 10, 50, 100])
      .meta({
        description:
          'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
      })
      .exactOptional(),
    device_ids: z.array(z.string()).exactOptional(),
    enable_p2p: z
      .boolean()
      .meta({ description: 'whether to allow local AP-to-AP FW upgrade' })
      .exactOptional(),
    force: z
      .boolean()
      .default(false)
      .meta({
        description: 'true will force upgrade when requested version is same as running version',
      })
      .exactOptional(),
    max_failure_percentage: z
      .number()
      .min(0)
      .max(100)
      .default(5)
      .meta({
        description:
          'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
      })
      .exactOptional(),
    max_failures: z
      .array(z.int())
      .meta({
        description:
          'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
      })
      .exactOptional(),
    models: z.array(z.string()).exactOptional(),
    p2p_cluster_size: z
      .int()
      .min(0)
      .default(10)
      .meta({ examples: [0] })
      .exactOptional(),
    p2p_parallelism: z
      .int()
      .meta({ description: 'number of parallel p2p download batches to creat' })
      .exactOptional(),
    reboot: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
      })
      .exactOptional(),
    reboot_at: z
      .number()
      .meta({
        description: 'reboot start time in epoch seconds, default is `start_time`',
        examples: [1624399840],
      })
      .exactOptional(),
    rrm_first_batch_percentage: z
      .int()
      .meta({
        description: 'percentage of AP’s that need to be present in the first rrm batch',
        examples: [2],
      })
      .exactOptional(),
    rrm_max_batch_percentage: z
      .int()
      .meta({
        description: 'max percentage of AP’s that need to be present in each rrm batch',
        examples: [10],
      })
      .exactOptional(),
    rrm_mesh_upgrade: z
      .string()
      .meta({
        description:
          'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
      })
      .exactOptional(),
    rrm_node_order: z
      .enum(['fringe_to_center', 'center_to_fringe'])
      .default('fringe_to_center')
      .meta({
        description: 'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
      })
      .exactOptional(),
    rrm_slow_ramp: z
      .boolean()
      .meta({ description: 'true will make rrm batch sizes slowly ramp up' })
      .exactOptional(),
    snapshot: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
      })
      .exactOptional(),
    start_time: z
      .number()
      .meta({
        description: 'upgrade start time in epoch seconds, default is now',
        examples: [1624399840],
      })
      .exactOptional(),
    strategy: z
      .enum(['big_bang', 'canary', 'serial', 'rrm'])
      .default('big_bang')
      .meta({
        description:
          '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
      })
      .exactOptional(),
    version: z
      .string()
      .min(1)
      .default('stable')
      .meta({ examples: ['3.1.5'] })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'device_upgrade' })

export type DeviceUpgrade = z.infer<typeof DeviceUpgradeSchema>

export const DeviceUpgradeResponseSchema = z
  .object({
    counts: z
      .object({
        download_requested: z
          .int()
          .meta({ description: 'count of devices which cloud has requested to download firmware' })
          .exactOptional(),
        downloaded: z
          .int()
          .meta({ description: 'count of ap’s which have the firmware downloaded' })
          .exactOptional(),
        failed: z
          .int()
          .meta({ description: 'count of devices which have failed to upgrade' })
          .exactOptional(),
        reboot_in_progress: z
          .int()
          .meta({ description: 'count of devices which are rebooting' })
          .exactOptional(),
        rebooted: z
          .int()
          .meta({ description: 'count of devices which have rebooted successfully' })
          .exactOptional(),
        scheduled: z
          .int()
          .meta({ description: 'count of devices which cloud has scheduled an upgrade for' })
          .exactOptional(),
        skipped: z
          .int()
          .meta({
            description:
              'count of devices which skipped upgrade since requested version was same as running version. Use force to always upgrade',
          })
          .exactOptional(),
        total: z
          .int()
          .meta({ description: 'count of devices part of this upgrade' })
          .exactOptional(),
        upgraded: z
          .int()
          .meta({ description: 'count of devices which have upgraded successfully' })
          .exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
    current_phase: z
      .int()
      .meta({ description: 'current canary or rrm phase in progress' })
      .exactOptional(),
    enable_p2p: z
      .boolean()
      .meta({ description: 'whether to allow local AP-to-AP FW upgrade' })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description: 'whether to force upgrade when requested version is same as running version',
      })
      .exactOptional(),
    id: z.uuid().min(1).meta({ description: 'unique id for the upgrade', readOnly: true }),
    max_failure_percentage: z
      .int()
      .meta({ description: 'percentage of failures allowed' })
      .exactOptional(),
    max_failures: z
      .array(z.int())
      .meta({ description: 'number of failures allowed within a canary phase or serial rollout' })
      .exactOptional(),
    reboot_at: z.int().meta({ description: 'reboot start time in epoch' }).exactOptional(),
    start_time: z
      .number()
      .meta({ description: 'firmware download start time in epoch' })
      .exactOptional(),
    status: z
      .enum(['created', 'completed', 'canceled', 'downloading'])
      .meta({ description: 'status upgrade is in' })
      .exactOptional(),
    strategy: z
      .literal('big_bang')
      .default('big_bang')
      .meta({ description: 'upgrade strategy' })
      .exactOptional(),
    target_version: z
      .string()
      .min(1)
      .meta({ description: 'version to upgrade to' })
      .exactOptional(),
    upgrade_plan: z
      .object({})
      .meta({ description: 'a dictionary of rrm phase number to devices part of that phase' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'device_upgrade_response' })

export type DeviceUpgradeResponse = z.infer<typeof DeviceUpgradeResponseSchema>

export const DeviceprofileSchema = z
  .object({
    aeroscout: ApAeroscoutSchema.exactOptional(),
    ble_config: ApBleSchema.exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    disable_eth1: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth1 port' })
      .exactOptional(),
    disable_eth2: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth2 port' })
      .exactOptional(),
    disable_eth3: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth3 port' })
      .exactOptional(),
    disable_module: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable module port' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    height: z
      .number()
      .nullable()
      .meta({ description: 'Device Only. Height, in meters, optional' })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    iot_config: ApIotSchema.exactOptional(),
    ip_config: ApIpSchema.exactOptional(),
    led: ApLedSchema.exactOptional(),
    map_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Device Only.. Map where the device belongs to' })
      .exactOptional(),
    mesh: ApMeshSchema.exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().exactOptional(),
    notes: z
      .string()
      .nullable()
      .meta({ description: 'Device Only. Any notes about this AP' })
      .exactOptional(),
    ntp_servers: z.array(z.string()).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    orientation: z
      .number()
      .min(0)
      .max(359)
      .meta({ description: 'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.' })
      .exactOptional(),
    orientation_overwrite: z
      .boolean()
      .meta({ description: 'whether the user overwrite the orientation' })
      .exactOptional(),
    poe_passthrough: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
      })
      .exactOptional(),
    port_config: z
      .record(z.string(), ApPortConfigSchema)
      .meta({ description: 'The property key is the interface(s) name (e.g. "eth1,eth2")' })
      .exactOptional(),
    pwr_config: z
      .object({
        base: z
          .number()
          .default(0)
          .meta({
            description: 'additional power to request during negotiating with PSE over PoE, in mW',
          })
          .exactOptional(),
      })
      .meta({ description: 'power related configs' })
      .exactOptional(),
    radio_config: ApRadioSchema.exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    switch_config: ApSwitchSchema.exactOptional(),
    type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
    usb_config: ApUsbSchema.exactOptional(),
    vars: z
      .object({})
      .meta({
        description:
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
      })
      .exactOptional(),
    x: z.number().nullable().meta({ description: 'Device Only. x in pixel' }).exactOptional(),
    y: z.number().nullable().meta({ description: 'Device Only. y in pixel' }).exactOptional(),
  })
  .meta({ description: 'Device Profile' })
  .meta({ ref: 'deviceprofile' })

export type Deviceprofile = z.infer<typeof DeviceprofileSchema>

export const EventCallSchema = z
  .object({
    app: z.string().exactOptional(),
    audio_quality: z.string().exactOptional(),
    meeting_id: z.string().exactOptional(),
    org_id: z.string().exactOptional(),
    reason: z.string().exactOptional(),
    screen_share_quality: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    timestamp: z.int().exactOptional(),
    type: z.string().exactOptional(),
    video_quality: z.string().exactOptional(),
    wcid: z.string().exactOptional(),
  })
  .meta({ ref: 'event_call' })

export type EventCall = z.infer<typeof EventCallSchema>

export const EventsClientSchema = z
  .object({
    ap: z.string().exactOptional(),
    band: z.enum(['24', '5']),
    bssid: z.string().exactOptional(),
    channel: z.int().exactOptional(),
    proto: z.enum(['a', 'b', 'g', 'n', 'ac', 'ax']).meta({ description: 'b / g / n / a / ac' }),
    ssid: z.string().exactOptional(),
    text: z.string().exactOptional(),
    timestamp: z.number(),
    type: z
      .string()
      .meta({ description: 'event type, e.g. MARVIS_EVENT_CLIENT_FBT_FAILURE' })
      .exactOptional(),
    type_code: z.int().meta({ description: 'for assoc/disassoc events' }).exactOptional(),
    wlan_id: z.uuid().exactOptional(),
  })
  .meta({ description: 'client events' })
  .meta({ ref: 'events_client' })

export type EventsClient = z.infer<typeof EventsClientSchema>

export const EventsDeviceApSchema = z
  .object({
    last_reboot_time: z.number().exactOptional(),
    text: z.string().exactOptional(),
    timestamp: z.number(),
    type: z.string().exactOptional(),
    type_code: z.int().exactOptional(),
  })
  .meta({ description: 'ap events' })
  .meta({ ref: 'events_device_ap' })

export type EventsDeviceAp = z.infer<typeof EventsDeviceApSchema>

export const EventsRogueSchema = z
  .object({
    ap: z.string(),
    bssid: z.string(),
    channel: z.int(),
    rssi: z.int(),
    ssid: z.string(),
    timestamp: z.number(),
  })
  .meta({ description: 'rogue events' })
  .meta({ ref: 'events_rogue' })

export type EventsRogue = z.infer<typeof EventsRogueSchema>

export const EventsSkyatpSchema = z
  .object({
    device_mac: z.string().meta({ readOnly: true }),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    ip: z.string().meta({ readOnly: true }),
    mac: z.string().meta({ readOnly: true }),
    org_id: z.uuid().meta({ readOnly: true }),
    site_id: z.uuid().meta({ readOnly: true }),
    threat_level: z.int().meta({ readOnly: true }),
    timestamp: z.number().meta({ readOnly: true }),
    type: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'SkyATP events' })
  .meta({ ref: 'events_skyatp' })

export type EventsSkyatp = z.infer<typeof EventsSkyatpSchema>

export const JunosBgpConfigSchema = z
  .object({
    auth_key: z.string().exactOptional(),
    bfd_minimum_interval: z
      .int()
      .min(0)
      .max(255000)
      .default(0)
      .meta({ description: 'default:\n* 1000 if `type`==`external``\n* 350  `type`==`internal`' })
      .exactOptional(),
    communities: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          local_preference: z.int().exactOptional(),
          vpn_name: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    disable_bfd: z
      .boolean()
      .default(false)
      .meta({ description: 'BFD provides faster path failure detection and is enabled by default' })
      .exactOptional(),
    export: z.string().exactOptional(),
    export_policy: z
      .string()
      .meta({ description: 'default export policies if no per-neighbor policies defined' })
      .exactOptional(),
    graceful_restart_time: z
      .int()
      .min(0)
      .max(4095)
      .default(0)
      .meta({ description: '`0` means disable' })
      .exactOptional(),
    hold_time: z.int().min(0).max(65535).default(90).exactOptional(),
    import: z.string().exactOptional(),
    import_policy: z
      .string()
      .meta({ description: 'default import policies if no per-neighbor policies defined' })
      .exactOptional(),
    local_as: z.int().exactOptional(),
    neighbor_as: z.int().exactOptional(),
    neighbors: z
      .record(
        z.string(),
        z.object({
          export_policy: z.string().exactOptional(),
          hold_time: z.int().min(0).max(65535).default(90).exactOptional(),
          import_policy: z.string().exactOptional(),
          multihop_ttl: z
            .int()
            .min(0)
            .max(255)
            .meta({ description: 'assuming BGP neighbor is directly connected' })
            .exactOptional(),
          neighbor_as: z.int().exactOptional(),
        }),
      )
      .meta({ description: 'if per-neighbor as is desired. Property key is the neighbor address' })
      .exactOptional(),
    networks: z
      .array(z.string())
      .meta({
        description:
          'if `type`!=`external`or `via`==`wan`networks where we expect BGP neighbor to connect to/from',
      })
      .exactOptional(),
    type: z.enum(['internal', 'external']).exactOptional(),
    via: z
      .enum(['lan', 'wan'])
      .default('lan')
      .meta({ description: 'network name' })
      .exactOptional(),
    vpn_name: z.string().exactOptional(),
    wan_name: z.string().meta({ description: 'if `via`==`wan`' }).exactOptional(),
  })
  .meta({ ref: 'junos_bgp_config' })

export type JunosBgpConfig = z.infer<typeof JunosBgpConfigSchema>

export const TemplateGatewayMatchingSchema = z
  .object({
    enable: z.boolean().exactOptional(),
    rules: z
      .array(
        z
          .looseObject({
            additional_config_cmds: z.array(z.string()).exactOptional(),
            name: z.string().exactOptional(),
            port_config: z.record(z.string(), JunosPortConfigSchema).exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['additional_config_cmds', 'name', 'port_config'].includes(key) ||
                z
                  .string()
                  .meta({
                    description:
                      'property key define the type of matchine. e.g: `match_name[0:3]`, `match_model[0-6]` or   `match_role`',
                  })
                  .safeParse(value).success,
            ),
          ),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'Gateway matching' })
  .meta({ ref: 'template_gateway.matching' })

export type TemplateGatewayMatching = z.infer<typeof TemplateGatewayMatchingSchema>

export const NetworkSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    disallow_mist_services: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disallow Mist Devices in the network' })
      .exactOptional(),
    gateway: z
      .ipv4()
      .meta({ examples: ['192.168.70.1'] })
      .exactOptional(),
    hosts: z
      .record(
        z.string(),
        z.object({
          external_ips: z
            .string()
            .meta({ examples: ['172.16.10.32-172.16.10.35'] })
            .exactOptional(),
          ips: z
            .string()
            .meta({ examples: ['192.168.70.32-192.168.70.35'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    internal_access: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    internet_access: z
      .object({
        create_simple_service_policy: z.boolean().default(false).exactOptional(),
        destination_nat: z
          .record(
            z.string(),
            z.object({
              internal_ip: z.string().exactOptional(),
              name: z.string().exactOptional(),
              port: z.string().exactOptional(),
            }),
          )
          .meta({
            description:
              'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        restricted: z
          .boolean()
          .default(false)
          .meta({
            description:
              'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
          })
          .exactOptional(),
        static_nat: z
          .record(
            z.string(),
            z.object({ internal_ip: z.string().exactOptional(), name: z.string().exactOptional() }),
          )
          .meta({
            description:
              'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
          })
          .exactOptional(),
      })
      .meta({ description: 'whether this network has direct internet access' })
      .exactOptional(),
    isolation: z
      .boolean()
      .meta({ description: 'whether to allow clients in the network to talk to each other' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    subnet: z
      .string()
      .meta({ examples: ['192.168.70.0/24'] })
      .exactOptional(),
    tenants: z
      .record(z.string(), z.object({ addresses: z.string().exactOptional() }))
      .exactOptional(),
    vlan_id: z.int().exactOptional(),
    vpn_access: z
      .record(
        z.string(),
        z.object({
          allow_ping: z
            .boolean()
            .meta({ description: 'whether to allow ping from vpn into this routed network' })
            .exactOptional(),
          destination_nat: z
            .record(
              z.string(),
              z.object({
                name: z.string().exactOptional(),
                port: z.string().exactOptional(),
                to: z.string().exactOptional(),
              }),
            )
            .meta({
              description:
                'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            })
            .exactOptional(),
          nat_pool: z
            .string()
            .meta({
              description:
                'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            })
            .exactOptional(),
          routed: z
            .boolean()
            .meta({ description: 'whether this network is routable' })
            .exactOptional(),
          source_nat: z
            .object({
              exteral_ip: z
                .string()
                .meta({
                  description:
                    "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            })
            .exactOptional(),
          static_nat: z
            .record(
              z.string(),
              z.object({ name: z.string().exactOptional(), to: z.string().exactOptional() }),
            )
            .meta({
              description:
                'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            })
            .exactOptional(),
          summarized_nat_pool: z.string().exactOptional(),
        }),
      )
      .meta({ description: 'whether this network can be accessed from vpn' })
      .exactOptional(),
  })
  .meta({
    description:
      'Networks are usually subnets that have cross-site significance. `networks`in Org Settings will got merged into `networks`in Site Setting. For gateways, they can be used to define Service Routes.',
  })
  .meta({ ref: 'network' })

export type Network = z.infer<typeof NetworkSchema>

export const JunosRoutingPolicySchema = z
  .object({
    terms: z
      .array(
        z.object({
          action: z
            .object({
              accept: z.boolean().exactOptional(),
              community: z
                .array(z.string().meta({ examples: ['65003:10'] }))
                .meta({ description: 'when used as export policy, optional' })
                .exactOptional(),
              exclude_as_path: z
                .array(z.string().meta({ examples: ['65002'] }))
                .meta({
                  description: 'when used as export policy, optional. To exclude certain AS ',
                })
                .exactOptional(),
              export_communitites: z
                .array(z.string())
                .meta({ description: 'when used as export policy, optional' })
                .exactOptional(),
              local_preference: z
                .string()
                .meta({
                  description: 'optional, for an import policy, local_preference can be changed',
                })
                .exactOptional(),
              prepend_as_path: z
                .array(z.string().meta({ examples: ['65003'] }))
                .meta({
                  description:
                    'when used as export policy, optional. By default, the local AS will be prepended, to change it',
                })
                .exactOptional(),
              summarize: z
                .string()
                .meta({
                  description: 'for an export policy, summarization/aggregation can be added',
                  examples: ['192.168.0.0/16'],
                })
                .exactOptional(),
            })
            .meta({ description: 'when used as import policy' })
            .exactOptional(),
          matching: z
            .object({
              as_path: z
                .array(z.string().meta({ examples: ['65001'] }))
                .meta({ description: 'takes regular expression' })
                .exactOptional(),
              community: z.array(z.string().meta({ examples: ['65001:2'] })).exactOptional(),
              network: z.array(z.string()).exactOptional(),
              prefix: z
                .array(z.string().meta({ examples: ['192.168.0.0/16-30'] }))
                .meta({
                  description:
                    'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
                })
                .exactOptional(),
              protocol: z
                .array(z.string().meta({ examples: ['direct'] }))
                .meta({ description: '`direct`, `bgp`, `osp`, ...' })
                .exactOptional(),
              route_exists: z
                .object({
                  route: z
                    .string()
                    .meta({ examples: ['192.168.0.0/24'] })
                    .exactOptional(),
                  vrf_name: z
                    .string()
                    .default('default')
                    .meta({
                      description:
                        'name of the vrf instance\nit can also be the name of the VPN or wan if they',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              vpn_name: z
                .array(z.string())
                .meta({ description: "for a lan/wan bgp_config's export policy to vpn/overlay" })
                .exactOptional(),
              vpn_path: z
                .array(z.string())
                .meta({ description: "for a vpn bgp_config's import policy (usually on spoke)" })
                .exactOptional(),
            })
            .meta({
              description:
                'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
            })
            .exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
      })
      .exactOptional(),
  })
  .meta({ ref: 'junos_routing_policy' })

export type JunosRoutingPolicy = z.infer<typeof JunosRoutingPolicySchema>

export const JunosIdpConfigSchema = z
  .object({
    alert_only: z.string().exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
    profile: z.enum(['strict', 'standard']).default('strict').exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'junos_idp_config' })

export type JunosIdpConfig = z.infer<typeof JunosIdpConfigSchema>

export const GatewaytemplateTunnelConfigsSchema = z
  .object({
    ike_lifetime: z
      .int()
      .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
      .exactOptional(),
    ike_mode: z
      .enum(['main', 'aggressive'])
      .default('main')
      .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
      .exactOptional(),
    ike_proposals: z
      .array(
        z.object({
          auth_algo: z.enum(['sha1', 'sha2', 'md5']).exactOptional(),
          dh_group: z
            .enum(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24'])
            .default('14')
            .meta({
              description:
                '* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit)\n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
            })
            .exactOptional(),
          enc_algo: z
            .enum(['aes256', '3des', 'aes128', 'aes_gcm256', 'aes_gcm128'])
            .nullable()
            .default('aes256')
            .exactOptional(),
        }),
      )
      .meta({ description: 'if `provider`== `custom-ipsec`' })
      .exactOptional(),
    ipsec_lifetime: z.int().meta({ description: 'if `provider`== `custom-ipsec`' }).exactOptional(),
    ipsec_proposals: z
      .array(
        z.object({
          auth_algo: z.enum(['sha1', 'sha2', 'md5']).exactOptional(),
          dh_group: z
            .enum(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24'])
            .default('14')
            .meta({
              description:
                'Only if:\n* `provider`== `custom-ipsec`\nValues:\n* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit) \n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
            })
            .exactOptional(),
          enc_algo: z
            .enum(['aes256', '3des', 'aes128', 'aes_gcm128', 'aes_gcm256'])
            .nullable()
            .default('aes256')
            .exactOptional(),
        }),
      )
      .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
      .exactOptional(),
    local_id: z
      .string()
      .meta({
        description:
          'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
      })
      .exactOptional(),
    mode: z.enum(['active-standby', 'active-active']).default('active-standby').exactOptional(),
    primary: z
      .object({
        hosts: z
          .array(z.string().meta({ description: 'IP Address of the remote host' }))
          .exactOptional(),
        internal_ips: z
          .array(z.string())
          .meta({
            description: 'Only if:\n* `provider`== `zscaler-gre` \n* `provider`== `custom-gre`',
          })
          .exactOptional(),
        probe_ips: z.array(z.string()).exactOptional(),
        remote_ids: z
          .array(z.string())
          .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
          .exactOptional(),
        wan_names: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    probe: z
      .object({
        interval: z.int().meta({ description: 'how often to trigger the probe' }).exactOptional(),
        threshold: z
          .int()
          .meta({ description: 'number of consecutive misses before declaring the tunnel down' })
          .exactOptional(),
        timeout: z
          .int()
          .meta({ description: 'time within which to complete the connectivity check' })
          .exactOptional(),
        type: z.enum(['icmp', 'http']).default('icmp').exactOptional(),
      })
      .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
      .exactOptional(),
    protocol: z
      .enum(['ipsec', 'gre'])
      .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
      .exactOptional(),
    provider: z
      .enum(['zscaler-ipsec', 'zscaler-gre', 'customer-gre', 'jse-ipsec', 'custom-ipsec'])
      .exactOptional(),
    psk: z
      .string()
      .meta({
        description:
          'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
      })
      .exactOptional(),
    secondary: z
      .object({
        hosts: z
          .array(z.string().meta({ description: 'IP Address of the remote host' }))
          .exactOptional(),
        internal_ips: z
          .array(z.string())
          .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
          .exactOptional(),
        probe_ips: z.array(z.string()).exactOptional(),
        remote_ids: z
          .array(z.string())
          .meta({ description: 'Only if: \n* `provider`== `custom-ipsec`' })
          .exactOptional(),
        wan_names: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    version: z
      .enum(['1', '2'])
      .default('2')
      .meta({
        description: 'Only if:\n* `provider`== `custom-gre` \n* `provider`== `custom-ipsec`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'gatewaytemplate_tunnel_configs' })

export type GatewaytemplateTunnelConfigs = z.infer<typeof GatewaytemplateTunnelConfigsSchema>

export const GatewaytemplateSchema = z
  .object({
    additional_config_cmds: z.array(z.string()).exactOptional(),
    bgp_config: z.record(z.string(), JunosBgpConfigSchema).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    dhcpd_config: z
      .record(
        z.string(),
        z.object({
          dns_servers: z.array(z.ipv4()).exactOptional(),
          dns_suffix: z.array(z.string()).exactOptional(),
          fixed_bindings: z
            .record(z.string(), z.object({ ip: z.ipv4(), name: z.string().exactOptional() }))
            .meta({ description: 'The property key is the device MAC address' })
            .exactOptional(),
          gateway: z.ipv4().exactOptional(),
          ip_end: z.ipv4().exactOptional(),
          ip_start: z.ipv4().exactOptional(),
          servers: z.array(z.ipv4()).exactOptional(),
          type: z.enum(['local', 'relay']).default('local').exactOptional(),
        }),
      )
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
    extra_routes: z
      .record(
        z.string(),
        z
          .object({ via: z.ipv4().exactOptional() })
          .meta({ description: 'The property key is a CIDR or name from `networks`' }),
      )
      .exactOptional(),
    gateway_matching: TemplateGatewayMatchingSchema.exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ip_configs: z
      .record(
        z.string(),
        z.object({
          ip: z.ipv4().exactOptional(),
          netmask: z
            .string()
            .meta({ examples: ['/24'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    networks: z
      .record(z.string(), NetworkSchema)
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
    oob_ip_config: JunosOobIpConfigSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    path_preferences: z
      .record(
        z.string(),
        z
          .object({
            paths: z
              .object({
                cost: z.int().exactOptional(),
                gateway_ip: z
                  .string()
                  .meta({ description: 'if `type`==`local`, if a different gateway is desired' })
                  .exactOptional(),
                internet_access: z
                  .boolean()
                  .default(false)
                  .meta({
                    description: 'when `type`==`vpn`, if this vpn path can be used for internet',
                  })
                  .exactOptional(),
                name: z.string().exactOptional(),
                networks: z
                  .array(z.string())
                  .meta({ description: 'if `type`==`local`' })
                  .exactOptional(),
                target_ips: z
                  .array(z.string())
                  .meta({ description: 'if `type`==`local`, if destination IP is to be replaced' })
                  .exactOptional(),
                type: z.enum(['local', 'wan', 'vpn', 'tunnel']).exactOptional(),
              })
              .exactOptional(),
            strategy: z.enum(['ordered', 'weighted', 'ecmp']).default('ordered').exactOptional(),
          })
          .meta({ description: 'The property key is the path name' }),
      )
      .meta({ description: 'experimental' })
      .exactOptional(),
    port_config: z
      .record(z.string(), JunosPortConfigGatewaySchema)
      .meta({ description: 'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")' })
      .exactOptional(),
    routing_policies: z
      .record(z.string(), JunosRoutingPolicySchema)
      .meta({ description: 'The property key is the routing policy name' })
      .exactOptional(),
    service_policies: z
      .array(
        z.object({
          action: z.enum(['allow', 'deny']).default('allow').exactOptional(),
          ewf: z
            .array(
              z.object({
                alert_only: z.boolean().exactOptional(),
                block_message: z
                  .string()
                  .meta({ examples: ['Access to this URL Category has been blocked'] })
                  .exactOptional(),
                enabled: z.boolean().default(false).exactOptional(),
                profille: z.enum(['strict', 'standard']).default('strict').exactOptional(),
              }),
            )
            .exactOptional(),
          idp: JunosIdpConfigSchema.exactOptional(),
          local_routing: z
            .boolean()
            .default(false)
            .meta({ description: 'access within the same VRF' })
            .exactOptional(),
          name: z.string().exactOptional(),
          path_preferences: z
            .string()
            .meta({
              description:
                'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
            })
            .exactOptional(),
          servicepolicy_id: z
            .uuid()
            .meta({
              description:
                'used to link servicepolicy defined at org level and overwrite some attributes',
            })
            .exactOptional(),
          services: z.array(z.string()).exactOptional(),
          tenants: z.array(z.string()).exactOptional(),
        }),
      )
      .exactOptional(),
    tunnel_configs: z
      .record(z.string(), GatewaytemplateTunnelConfigsSchema)
      .meta({ description: 'Property key is the tunnel name' })
      .exactOptional(),
    type: z.enum(['standalone', 'spoke', 'hub']).default('standalone').exactOptional(),
  })
  .meta({ description: 'Gateway Template is applied to a site for gateway(s) in a site.' })
  .meta({ ref: 'gatewaytemplate' })

export type Gatewaytemplate = z.infer<typeof GatewaytemplateSchema>

export const GuestSchema = z
  .object({
    authorized: z
      .boolean()
      .meta({ description: 'whether the guest is current authorized' })
      .exactOptional(),
    authorized_expiring_time: z
      .int()
      .meta({ description: 'when the authorization would expire', examples: [1480704955] })
      .exactOptional(),
    authorized_time: z
      .int()
      .meta({ description: 'when the guest was authorized', examples: [1480704355] })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: 'optional, the info provided by user', examples: ['abc'] })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'optional, the info provided by user', examples: ['john@abc.com'] })
      .exactOptional(),
    field1: z.string().meta({ description: 'optional, the info provided by user' }).exactOptional(),
    field2: z.string().exactOptional(),
    field3: z.string().exactOptional(),
    field4: z.string().exactOptional(),
    mac: z.string().meta({ description: 'mac' }).exactOptional(),
    minutes: z
      .int()
      .meta({ description: 'minutes, the maximum is 259200 (180 days)' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'optional, the info provided by user', examples: ['John Smith'] })
      .exactOptional(),
    ssid: z
      .string()
      .meta({ examples: ['Guest-SSID'], readOnly: true })
      .exactOptional(),
    wlan_id: z
      .uuid()
      .meta({ examples: ['6748cfa6-4e12-11e6-9188-0242ac110007'], readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Guest' })
  .meta({ ref: 'guest' })

export type Guest = z.infer<typeof GuestSchema>

export const ImageUploadSchema = z
  .looseObject({
    file: z.file().meta({ description: 'binary file' }).exactOptional(),
    json: z.string().meta({ description: 'JSON string describing your upload' }).exactOptional(),
  })
  .refine((val) => ['file {}'].every((key) => key in val))
  .meta({ ref: 'image_upload' })

export type ImageUpload = z.infer<typeof ImageUploadSchema>

export const InventorySchema = z
  .object({
    adopted: z
      .boolean()
      .meta({
        description:
          'only if `type`==`switch` or `type`==`gateway`\nwhether the switch/gateway is adopted',
      })
      .exactOptional(),
    connected: z.boolean().meta({ description: 'whether the device is connected' }).exactOptional(),
    created_time: z.int().meta({ description: 'inventory created time, in epoch' }).exactOptional(),
    deviceprofile_id: z
      .string()
      .nullable()
      .meta({ description: 'deviceprofile id if assigned, null if not assigned' })
      .exactOptional(),
    hw_rev: z.string().meta({ description: 'device hardware revision number' }).exactOptional(),
    id: z.string().meta({ description: 'device id' }).exactOptional(),
    jsi: z.boolean().exactOptional(),
    mac: z.string().meta({ description: 'device MAC address' }).exactOptional(),
    magic: z.string().meta({ description: 'device claim code' }).exactOptional(),
    model: z.string().meta({ description: 'device model' }).exactOptional(),
    modified_time: z
      .int()
      .meta({ description: 'inventory last modified time, in epoch' })
      .exactOptional(),
    name: z.string().meta({ description: 'device name if assigned' }).exactOptional(),
    org_id: z.string().meta({ description: 'org id' }).exactOptional(),
    serial: z.string().meta({ description: 'device serial' }).exactOptional(),
    site_id: z
      .string()
      .nullable()
      .meta({ description: 'site id if assigned, null if not assigned' })
      .exactOptional(),
    sku: z.string().meta({ description: 'device stock keeping unit' }).exactOptional(),
    type: z.enum(['ap', 'switch', 'gateway']).meta({ description: 'device type' }).exactOptional(),
  })
  .meta({ ref: 'inventory' })

export type Inventory = z.infer<typeof InventorySchema>

export const JunosEvpnOptionsSchema = z
  .object({
    core_as_border: z
      .boolean()
      .default(false)
      .meta({
        description:
          'optional, for ERB or CLOS, you can either use esilag to upstream routers or to also be the virtual-gateway\nwhen `routed_at` != `core`, whether to do virtual-gateway at core as well',
      })
      .exactOptional(),
    overlay: z
      .object({
        as: z
          .int()
          .meta({ description: 'optional, these are defaults', examples: [65000] })
          .exactOptional(),
      })
      .exactOptional(),
    per_vlan_vga_v4_mac: z
      .boolean()
      .default(false)
      .meta({
        description:
          "by default, JUNOS uses 00-00-5e-00-01-01 as the virtual-gateway-address's v4-mac\nif enabled, 00-00-5e-00-XX-YY will be used (where XX=vlan_id/256, YY=vlan_id%256)",
      })
      .exactOptional(),
    routed_at: z
      .enum(['edge', 'core', 'distribution'])
      .default('edge')
      .meta({ description: 'optional, where virtual-gateway should reside' })
      .exactOptional(),
    underlay: z
      .object({
        as_base: z
          .int()
          .meta({ examples: [65001] })
          .exactOptional(),
        routed_id_prefix: z
          .string()
          .meta({ examples: ['/24'] })
          .exactOptional(),
        subnet: z
          .string()
          .meta({ examples: ['10.255.240.0/20'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'EVPN Options' })
  .meta({ ref: 'junos_evpn_options' })

export type JunosEvpnOptions = z.infer<typeof JunosEvpnOptionsSchema>

export const JunosEvpnTopologySchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    pod_names: z
      .record(z.string(), z.string())
      .meta({ description: 'Property key is the pod number' })
      .exactOptional(),
    switches: z
      .array(
        z.object({
          deviceprofile_id: z
            .string()
            .meta({ examples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] })
            .exactOptional(),
          downlink_ips: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
          downlinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
          esilaglinks: z.array(z.string()).exactOptional(),
          evpn_id: z.int().exactOptional(),
          mac: z.string().min(1).exactOptional(),
          pod: z
            .int()
            .min(1)
            .max(255)
            .default(1)
            .meta({
              description:
                'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
            })
            .exactOptional(),
          role: z
            .enum(['core', 'distribution', 'access', 'collapsed-core', 'none', 'esilag-access'])
            .meta({ description: 'use `role`==`none` to remove a switch from the topology' })
            .exactOptional(),
          site_id: z
            .string()
            .meta({ examples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] })
            .exactOptional(),
          uplinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'junos_evpn_topology' })

export type JunosEvpnTopology = z.infer<typeof JunosEvpnTopologySchema>

export const JunosOspfAreasSchema = z
  .object({
    networks: z
      .record(
        z.string(),
        z.object({
          auth_keys: z
            .record(z.string(), z.string())
            .meta({ description: 'if `auth_type`==`md5`. The property key is the key number' })
            .exactOptional(),
          auth_password: z
            .string()
            .meta({ description: 'if `auth_type`==`password`, the password, max length is 8' })
            .exactOptional(),
          auth_type: z
            .enum(['none', 'md5', 'password'])
            .default('none')
            .meta({ description: 'auth type' })
            .exactOptional(),
          dead_interval: z.int().min(1).max(65535).exactOptional(),
          hello_interval: z.int().min(1).max(255).exactOptional(),
          interface_type: z
            .enum(['nbma', 'p2p', 'p2mp'])
            .default('nbma')
            .meta({ description: 'interface type (nbma = non-broadcast multi-access)' })
            .exactOptional(),
          passive: z
            .boolean()
            .default(false)
            .meta({ description: 'whether to send OSPF-Hello' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'networks to participate in an OSPF area. The property key is the network name',
      })
      .exactOptional(),
    type: z
      .enum(['default', 'stub', 'nssa'])
      .default('default')
      .meta({ description: 'OSPF type, default (default) / stub / nssa' })
      .exactOptional(),
  })
  .meta({ description: 'Junos OSPF areas' })
  .meta({ ref: 'junos_ospf_areas' })

export type JunosOspfAreas = z.infer<typeof JunosOspfAreasSchema>

export const JunosSnmpConfigSchema = z
  .object({
    client_list: z
      .array(
        z.object({
          client_list_name: z
            .string()
            .meta({ examples: ['clist-1'] })
            .exactOptional(),
          clients: z.array(z.string().meta({ examples: ['151.140.101.218/32'] })).exactOptional(),
        }),
      )
      .exactOptional(),
    contact: z
      .string()
      .meta({ examples: ['cns@juniper.net'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Juniper QFX Series Switch - 1K_5LA'] })
      .exactOptional(),
    enabled: z.boolean().default(true).exactOptional(),
    engine_id: z
      .enum(['local', 'engine-id-suffix', 'use-default-ip-address', 'use-mac-address'])
      .exactOptional(),
    location: z
      .string()
      .meta({ examples: ['Las Vegas, NV'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['TGH-1K-QFX10K'] })
      .exactOptional(),
    trap_groups: z
      .array(
        z.object({
          categories: z.array(z.string().meta({ examples: ['authentication'] })).exactOptional(),
          group_name: z
            .string()
            .meta({
              description:
                'Categories list can refer to https://www.juniper.net/documentation/software/topics/task/configuration/snmp-trap-groups-configuring-junos-nm.html',
              examples: ['profiler'],
            })
            .exactOptional(),
          targets: z.array(z.string().meta({ examples: ['172.29.158.19'] })).exactOptional(),
          version: z.enum(['v1', 'v2', 'all']).default('v2').exactOptional(),
        }),
      )
      .exactOptional(),
    v2c_config: z
      .array(
        z.object({
          authorization: z
            .string()
            .meta({ examples: ['read-only'] })
            .exactOptional(),
          client_list_name: z
            .string()
            .meta({
              description: 'client_list_name here should refer to client_list above',
              examples: ['clist-1'],
            })
            .exactOptional(),
          community_name: z
            .string()
            .meta({ examples: ['abc123'] })
            .exactOptional(),
          view: z
            .string()
            .meta({
              description: 'view name here should be defined in views above',
              examples: ['all'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    v3_config: z
      .object({
        notify: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              tag: z.string().exactOptional(),
              type: z.enum(['trap', 'inform']).exactOptional(),
            }),
          )
          .exactOptional(),
        notify_filter: z
          .array(
            z.object({
              contents: z
                .array(
                  z.object({
                    include: z.boolean().exactOptional(),
                    oid: z
                      .string()
                      .meta({ examples: ['1.3.6.1.4.1'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              profile_name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        target_address: z
          .array(
            z.object({
              address: z.string().exactOptional(),
              address_mask: z.string().exactOptional(),
              port: z.int().default(161).exactOptional(),
              tag_list: z
                .string()
                .meta({ description: '<refer to notify tag, can be multiple with blank' })
                .exactOptional(),
              target_address_name: z.string().exactOptional(),
              target_parameters: z
                .string()
                .meta({ description: 'refer to notify target parameters name' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        target_parameters: z
          .array(
            z.object({
              message_processing_model: z.enum(['v1', 'v2c', 'v3']).exactOptional(),
              name: z.string().exactOptional(),
              notify_filter: z
                .string()
                .meta({ description: 'refer to profile-name in notify-filter' })
                .exactOptional(),
              security_level: z.enum(['authentication', 'none', 'privacy']).exactOptional(),
              security_model: z.enum(['usm', 'v1', 'v2c']).exactOptional(),
              security_name: z
                .string()
                .meta({ description: 'refer to security_name in usm', examples: ['m01620'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        usm: z
          .object({
            'engine-id': z
              .string()
              .meta({
                description: 'required only if `engine_type`==`remote_engine`',
                examples: ['00:00:00:0b:00:00:70:10:6f:08:b6:3f'],
              })
              .exactOptional(),
            engine_type: z.enum(['remote_engine', 'local_engine']).exactOptional(),
            users: z
              .array(
                z.object({
                  authentication_password: z
                    .string()
                    .min(7)
                    .meta({
                      description:
                        'Not required if `authentication_type`==`authentication-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters. ',
                    })
                    .exactOptional(),
                  authentication_type: z
                    .enum([
                      'authentication-md5',
                      'authentication-sha',
                      'authentication-sha224',
                      'authentication-sha256',
                      'authentication-sha384',
                      'authentication-sha512',
                      'authentication-none',
                    ])
                    .meta({
                      description:
                        'sha224, sha256, sha384, sha512 are supported in 21.1 and newer release',
                    })
                    .exactOptional(),
                  encryption_password: z
                    .string()
                    .min(8)
                    .meta({
                      description:
                        'Not required if `encryption_type`==`privacy-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters',
                    })
                    .exactOptional(),
                  encryption_type: z
                    .enum(['privacy-aes128', 'privacy-des', 'privacy-3des', 'privacy-none'])
                    .exactOptional(),
                  name: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        vacm: z
          .object({
            access: z
              .array(
                z.object({
                  group_name: z.string().exactOptional(),
                  prefix_list: z
                    .array(
                      z.object({
                        context_prefix: z
                          .string()
                          .meta({
                            description: 'only required if `type`==`context_prefix`',
                            examples: ['iil'],
                          })
                          .exactOptional(),
                        notify_view: z
                          .string()
                          .meta({ description: 'refer to view name', examples: ['all'] })
                          .exactOptional(),
                        read_view: z
                          .string()
                          .meta({ description: 'refer to view name', examples: ['all'] })
                          .exactOptional(),
                        security_level: z
                          .enum(['privacy', 'authentication', 'none'])
                          .exactOptional(),
                        security_model: z.enum(['any', 'usm', 'v1', 'v2c']).exactOptional(),
                        type: z.literal('default_context_prefix').exactOptional(),
                        write_view: z
                          .string()
                          .meta({ description: 'refer to view name', examples: ['all'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            security_to_group: z
              .object({
                content: z
                  .array(
                    z.object({
                      group: z
                        .string()
                        .meta({ description: 'refer to group_name under access' })
                        .exactOptional(),
                      security_name: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                security_model: z.enum(['usm', 'v1', 'v2c']).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    views: z
      .object({
        include: z
          .boolean()
          .meta({ description: 'if the root oid configured is included' })
          .exactOptional(),
        oid: z
          .string()
          .meta({ examples: ['1.3.6.1'] })
          .exactOptional(),
        view_name: z
          .string()
          .meta({ examples: ['all'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'junos_snmp_config' })

export type JunosSnmpConfig = z.infer<typeof JunosSnmpConfigSchema>

export const JunosVrfInstanceSchema = z
  .object({
    extra_routes: z.record(
      z.string(),
      z
        .object({ via: z.ipv4().exactOptional() })
        .meta({ description: 'The property key is a CIDR' }),
    ),
    networks: z.array(z.string()),
  })
  .meta({ description: '' })
  .meta({ ref: 'junos_vrf_instance' })

export type JunosVrfInstance = z.infer<typeof JunosVrfInstanceSchema>

export const JunosVrrpGroupSchema = z
  .object({
    auth_key: z.string().meta({ description: 'if `auth_type`==`md5`' }).exactOptional(),
    auth_password: z.string().meta({ description: 'if `auth_type`==`simple`' }).exactOptional(),
    auth_type: z.enum(['md5', 'simple']).default('md5').exactOptional(),
    networks: z
      .record(z.string(), z.object({ ip: z.string().exactOptional() }))
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
  })
  .meta({ description: 'Junos VRRP group' })
  .meta({ ref: 'junos_vrrp_group' })

export type JunosVrrpGroup = z.infer<typeof JunosVrrpGroupSchema>

export const LicenseSchema = z
  .object({
    amendments: z
      .array(
        z
          .object({
            created_time: z.number().exactOptional(),
            end_time: z.int().meta({ readOnly: true }).exactOptional(),
            id: z.string().meta({ readOnly: true }).exactOptional(),
            modified_time: z.number().exactOptional(),
            quantity: z.int().meta({ readOnly: true }).exactOptional(),
            start_time: z.int().meta({ readOnly: true }).exactOptional(),
            subscription_id: z.string().meta({ readOnly: true }).exactOptional(),
            type: z
              .enum([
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
              ])
              .meta({ readOnly: true })
              .exactOptional(),
          })
          .meta({ readOnly: true }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true })
      .exactOptional(),
    entitled: z
      .record(z.string(), z.int())
      .meta({
        description:
          'Property key is license type (e.g. SUB-MAN)  and Property value is the number of licenses entitled.',
        readOnly: true,
      })
      .exactOptional(),
    licenses: z
      .array(
        z
          .object({
            created_time: z.number().exactOptional(),
            end_time: z
              .int()
              .meta({ description: 'end date of the license term', readOnly: true })
              .exactOptional(),
            id: z.uuid().exactOptional(),
            modified_time: z.number().exactOptional(),
            order_id: z.string().meta({ readOnly: true }).exactOptional(),
            org_id: z.uuid().exactOptional(),
            quantity: z
              .int()
              .meta({ description: 'number of devices entitled for this license', readOnly: true })
              .exactOptional(),
            remaining_quantity: z
              .int()
              .meta({ description: 'Number of licences left in this subscription' })
              .exactOptional(),
            start_time: z
              .int()
              .meta({ description: 'start date of the license term', readOnly: true })
              .exactOptional(),
            subscription_id: z.string().meta({ readOnly: true }).exactOptional(),
            type: z
              .enum([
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
              ])
              .meta({ readOnly: true })
              .exactOptional(),
          })
          .meta({ readOnly: true }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of registered licenses', readOnly: true })
      .exactOptional(),
    summary: z
      .record(z.string(), z.int())
      .meta({
        description:
          'Property key is license type (e.g. SUB-MAN) and Property value is the number of licenses consumed.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'License' })
  .meta({ ref: 'license' })

export type License = z.infer<typeof LicenseSchema>

export const MapNodeSchema = z
  .object({
    edges: z.record(z.string(), z.string()).exactOptional(),
    name: z.string(),
    position: z.object({ x: z.number(), y: z.number() }).exactOptional(),
  })
  .meta({ description: 'Nodes on maps' })
  .meta({ ref: 'map_node' })

export type MapNode = z.infer<typeof MapNodeSchema>

export const MapSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    flags: z
      .object({})
      .meta({ description: 'name/val pair objects for location engine to use' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    height: z
      .number()
      .meta({ description: 'when type=image, height of the image map' })
      .exactOptional(),
    height_m: z.number().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    latlng_br: z
      .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
      .meta({ description: 'when type=google, latitude / longitude of the bottom-right corner' })
      .exactOptional(),
    latlng_tl: z
      .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
      .meta({ description: 'when type=google, latitude / longitude of the top-left corner' })
      .exactOptional(),
    locked: z
      .boolean()
      .default(false)
      .meta({ description: 'whether this map is considered locked down' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the map' }).exactOptional(),
    occupancy_limit: z.int().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    orientation: z
      .number()
      .default(0)
      .meta({ description: 'orientation of the map, 0 means up is north, 90 means up is west' })
      .exactOptional(),
    origin_x: z
      .number()
      .meta({ description: 'the user-annotated x origin, pixels' })
      .exactOptional(),
    origin_y: z
      .number()
      .meta({ description: 'the user-annotated y origin, pixels' })
      .exactOptional(),
    ppm: z.number().meta({ description: 'when type=image, pixels per meter' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    sitesurvey_path: z
      .array(
        z.object({
          coordinate: z.string().exactOptional(),
          id: z.uuid().exactOptional(),
          name: z.string().exactOptional(),
          nodes: z.array(MapNodeSchema).min(0).exactOptional(),
        }),
      )
      .min(0)
      .meta({ description: 'sitesurvey_path' })
      .exactOptional(),
    thumbnail_url: z
      .string()
      .meta({
        description: 'when type=image, the url for the thumbnail image / preview',
        readOnly: true,
      })
      .exactOptional(),
    type: z.enum(['image', 'google']).default('image').exactOptional(),
    url: z
      .string()
      .meta({ description: 'when type=image, the url', readOnly: true })
      .exactOptional(),
    use_auto_orientation: z
      .boolean()
      .default(false)
      .meta({ description: 'whether this map uses autooreintation values or ignores them' })
      .exactOptional(),
    use_auto_placement: z
      .boolean()
      .default(false)
      .meta({ description: 'whether this map uses autoplacement values or ignores them' })
      .exactOptional(),
    view: z
      .enum(['roadmap', 'satellite', 'hybrid', 'terrain'])
      .nullable()
      .meta({ description: 'when type=google' })
      .exactOptional(),
    wall_path: z
      .object({
        coordinate: z.string().exactOptional(),
        name: z.string().exactOptional(),
        nodes: z.array(MapNodeSchema).min(0).exactOptional(),
      })
      .meta({ description: 'a JSON blob for wall definition (same format as wayfinding_path)' })
      .exactOptional(),
    wayfinding: z
      .object({
        micello: z
          .object({
            account_key: z.string().exactOptional(),
            default_level_id: z.int().exactOptional(),
            map_id: z.uuid().exactOptional(),
          })
          .exactOptional(),
        snap_to_path: z.boolean().exactOptional(),
      })
      .meta({ description: 'properties related to wayfinding' })
      .exactOptional(),
    wayfinding_path: z
      .object({
        coordinate: z.string().exactOptional(),
        nodes: z.array(MapNodeSchema).min(0).exactOptional(),
      })
      .meta({ description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' })
      .exactOptional(),
    width: z
      .number()
      .meta({ description: 'when type=image, width of the image map' })
      .exactOptional(),
    width_m: z.number().exactOptional(),
  })
  .meta({ description: 'Map' })
  .meta({ ref: 'map' })

export type Map = z.infer<typeof MapSchema>

export const MxedgeDasSchema = z
  .object({
    coa_servers: z
      .array(
        z.object({
          disable_event_timestamp_check: z
            .boolean()
            .default(false)
            .meta({ description: 'whether to disable Event-Timestamp Check' })
            .exactOptional(),
          enabled: z.boolean().exactOptional(),
          host: z
            .string()
            .meta({ description: 'this server configured to send CoA|DM to mist edges' })
            .exactOptional(),
          port: z
            .int()
            .default(3799)
            .meta({ description: 'mist edges will allow this host on this port' })
            .exactOptional(),
          secret: z.string().exactOptional(),
        }),
      )
      .meta({
        description:
          'dynamic authorization clients configured to send CoA|DM to mist edges on port 3799',
      })
      .exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      'configure cloud-assisted dynamic authorization service on this cluster of mist edges',
  })
  .meta({ ref: 'mxedge_das' })

export type MxedgeDas = z.infer<typeof MxedgeDasSchema>

export const MxclusterNacSchema = z
  .object({
    acct_server_port: z.int().default(1813).exactOptional(),
    auth_server_port: z.int().default(1812).exactOptional(),
    client_ips: z
      .record(
        z.string(),
        z
          .object({
            secret: z.string().meta({ description: 'if different from above' }).exactOptional(),
            site_id: z
              .uuid()
              .meta({
                description: 'present only for 3rd party clients',
                examples: ['00000000-0000-0000-1234-000000000000'],
              })
              .exactOptional(),
            vendor: z
              .string()
              .meta({ description: "if not specified, we'll try to determine it dynamically" })
              .exactOptional(),
          })
          .meta({ description: 'Property key is the RADIUS Client IP/Subnet.' }),
      )
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    secret: z
      .string()
      .meta({ examples: ['testing123'] })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'mxcluster_nac' })

export type MxclusterNac = z.infer<typeof MxclusterNacSchema>

export const MxclusterRadsecSchema = z
  .object({
    acct_servers: z
      .array(
        z.object({
          host: z.string().meta({ description: 'ip / hostname of RADIUS server' }).exactOptional(),
          port: z
            .int()
            .default(1813)
            .meta({ description: 'Acct port of RADIUS server' })
            .exactOptional(),
          secret: z.string().meta({ description: 'secret of RADIUS server' }).exactOptional(),
          ssids: z
            .array(z.string())
            .meta({
              description:
                'list of ssids that will use this server if match_ssid is true and match is found',
            })
            .exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
      })
      .exactOptional(),
    auth_servers: z
      .array(
        z.object({
          host: z.string().meta({ description: 'ip / hostname of RADIUS server' }).exactOptional(),
          keywrap_enabled: z
            .boolean()
            .meta({
              description: 'if used for Mist APs, enable keywrap algorithm. Default is false',
            })
            .exactOptional(),
          keywrap_format: z
            .enum(['hex', 'ascii'])
            .meta({ description: 'if used for Mist APs' })
            .exactOptional(),
          keywrap_kek: z
            .string()
            .meta({ description: 'if used for Mist APs, encryption key' })
            .exactOptional(),
          keywrap_mack: z
            .string()
            .meta({ description: 'if used for Mist APs, Message Authentication Code Key' })
            .exactOptional(),
          port: z
            .int()
            .default(1812)
            .meta({ description: 'Auth port of RADIUS server' })
            .exactOptional(),
          secret: z.string().meta({ description: 'secret of RADIUS server' }).exactOptional(),
          ssids: z
            .array(z.string())
            .meta({
              description:
                'list of ssids that will use this server if match_ssid is true and match is found',
            })
            .exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'list of RADIUS authentication servers, order matters where the first one is treated as primary',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'whether to enable service on Mist Edge i.e. RADIUS proxy over TLS' })
      .exactOptional(),
    match_ssid: z
      .boolean()
      .meta({
        description:
          'whether to match ssid in request message to select from a subset of RADIUS servers',
      })
      .exactOptional(),
    proxy_hosts: z
      .array(z.string())
      .meta({
        description:
          'hostnames or IPs for Mist AP to use as the TLS Server (i.e. they are reachable from AP) in addition to `tunterm_hosts`',
      })
      .exactOptional(),
    server_selection: z
      .enum(['ordered', 'unordered'])
      .default('ordered')
      .meta({
        description:
          'ordered (default) / unordered. When ordered, Mist Edge will prefer and go back to the first radius server if possible',
      })
      .exactOptional(),
    source: z
      .enum(['tunnel', 'oob', 'any'])
      .default('any')
      .meta({ description: 'Specify source address to use when connecting to RADIUS servers' })
      .exactOptional(),
  })
  .meta({ description: 'MxEdge Radsec Configuration' })
  .meta({ ref: 'mxcluster_radsec' })

export type MxclusterRadsec = z.infer<typeof MxclusterRadsecSchema>

export const SiteTuntermMonitoringSchema = z
  .object({
    host: z
      .string()
      .min(1)
      .meta({ description: 'can be ip, ipv6, hostname', examples: ['10.2.8.15'] })
      .exactOptional(),
    port: z
      .int()
      .meta({ description: 'when `protocol`==`tcp`', examples: [80] })
      .exactOptional(),
    protocol: z
      .enum(['arp', 'ping', 'tcp'])
      .meta({ examples: ['tcp'] })
      .exactOptional(),
    timeout: z
      .int()
      .default(300)
      .meta({ examples: [300] })
      .exactOptional(),
  })
  .meta({ ref: 'site_tunterm_monitoring' })

export type SiteTuntermMonitoring = z.infer<typeof SiteTuntermMonitoringSchema>

export const MxclusterSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mist_das: MxedgeDasSchema.exactOptional(),
    mist_nac: MxclusterNacSchema.exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    proxy: z
      .object({
        url: z
          .string()
          .meta({ examples: ['http://proxy.corp.com:8080/'] })
          .exactOptional(),
      })
      .meta({ description: 'Proxy Configuration to talk to Mist' })
      .exactOptional(),
    radsec: MxclusterRadsecSchema.exactOptional(),
    radsec_tls: z.object({ keypair: z.string().exactOptional() }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    tunterm_ap_subnets: z
      .array(z.string())
      .meta({ description: 'list of subnets where we allow AP to establish Mist Tunnels from' })
      .exactOptional(),
    tunterm_dhcpd_config: z
      .looseObject({
        enabled: z.boolean().default(false).exactOptional(),
        servers: z.array(z.string()).exactOptional(),
        type: z.literal('relay').default('relay').exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['enabled', 'servers', 'type'].includes(key) ||
            z
              .object({
                enabled: z.boolean().default(false).exactOptional(),
                servers: z.array(z.string()).exactOptional(),
                type: z.literal('relay').default('relay').exactOptional(),
              })
              .safeParse(value).success,
        ),
      )
      .meta({
        description:
          'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
      })
      .exactOptional(),
    tunterm_extra_routes: z
      .record(z.string(), z.object({ via: z.string().exactOptional() }))
      .meta({ description: 'extra routes for Mist Tunneled VLANs. The property key is a CIDR' })
      .exactOptional(),
    tunterm_hosts: z
      .array(z.string())
      .meta({
        description:
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      })
      .exactOptional(),
    tunterm_hosts_order: z
      .array(z.int())
      .meta({ description: 'list of index of tunterm_hosts' })
      .exactOptional(),
    tunterm_hosts_selection: z
      .enum(['shuffle', 'shuffle-by-site', 'ordered'])
      .default('shuffle')
      .meta({
        description:
          'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
      })
      .exactOptional(),
    tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
    tunterm_monitoring_disabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'mxCluster' })
  .meta({ ref: 'mxcluster' })

export type Mxcluster = z.infer<typeof MxclusterSchema>

export const MxedgeSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'], readOnly: true })
      .exactOptional(),
    magic: z
      .string()
      .meta({ examples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'], readOnly: true })
      .exactOptional(),
    model: z.string().meta({ examples: ['ME-100'] }),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mxagent_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
    mxcluster_id: z
      .uuid()
      .meta({
        description: 'MxCluster this MxEdge belongs to',
        examples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
      })
      .exactOptional(),
    mxedge_mgmt: z
      .object({
        mist_password: z
          .string()
          .meta({ examples: ['MIST_PASSWORD'] })
          .exactOptional(),
        root_password: z
          .string()
          .meta({ examples: ['ROOT_PASSWORD'] })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().meta({ examples: ['Guest'] }),
    ntp_servers: z.array(z.string()).exactOptional(),
    oob_ip_config: z
      .object({
        dns: z
          .array(z.string().meta({ examples: ['"8.8.8.8"'] }))
          .default(['8.8.8.8', '8.8.4.4'])
          .meta({ description: 'if `type`=`static`' })
          .exactOptional(),
        gateway: z
          .string()
          .meta({ description: 'if `type`=`static`', examples: ['10.2.1.254'] })
          .exactOptional(),
        ip: z
          .string()
          .meta({ description: 'if `type`=`static`', examples: ['10.2.1.2'] })
          .exactOptional(),
        netmask: z
          .string()
          .meta({ description: 'if `type`=`static`', examples: ['255.255.255.0'] })
          .exactOptional(),
        type: z
          .enum(['static', 'dhcp'])
          .default('dhcp')
          .meta({ examples: ['static'] })
          .exactOptional(),
      })
      .meta({ description: 'ip configuration of the Mist Edge out-of-band management interface' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    proxy: z
      .object({
        url: z
          .string()
          .meta({
            description: 'Proxy Configuration to talk to Mist',
            examples: ['http://proxy.internal:8080/'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    services: z
      .array(z.string().default('tunterm'))
      .meta({ description: 'list of services to run, tunterm only for now' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    tunterm_dhcpd_config: z
      .looseObject({
        enabled: z.boolean().default(false).exactOptional(),
        servers: z
          .array(z.string())
          .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
          .exactOptional(),
        type: z.literal('relay').default('relay').exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['enabled', 'servers', 'type'].includes(key) ||
            z
              .object({
                enabled: z.boolean().default(false).exactOptional(),
                servers: z
                  .array(z.string())
                  .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
                  .exactOptional(),
                type: z.literal('relay').default('relay').exactOptional(),
              })
              .safeParse(value).success,
        ),
      )
      .meta({ description: 'global and per-VLAN. The property key is the VLAN ID' })
      .exactOptional(),
    tunterm_extra_routes: z
      .record(z.string(), z.object({ via: z.string().exactOptional() }))
      .meta({ description: 'The property key is a CIDR' })
      .exactOptional(),
    tunterm_igmp_snooping_config: z
      .object({
        enabled: z.boolean().default(false).exactOptional(),
        querier: z
          .object({
            max_response_time: z
              .int()
              .meta({
                description: 'querier’s query response interval, in tenths-of-seconds',
                examples: [10],
              })
              .exactOptional(),
            mtu: z
              .int()
              .meta({
                description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
                examples: [1500],
              })
              .exactOptional(),
            query_interval: z
              .int()
              .meta({ description: 'querier’s query interval, in seconds', examples: [125] })
              .exactOptional(),
            robustness: z
              .int()
              .min(1)
              .max(7)
              .meta({ description: 'querier’s robustness ' })
              .exactOptional(),
            version: z
              .int()
              .meta({ description: 'querier’s maximum protocol version', examples: [3] })
              .exactOptional(),
          })
          .exactOptional(),
        vlan_ids: z
          .array(z.int().meta({ examples: [2] }))
          .meta({ description: 'the list of vlans on which tunterm performs IGMP snooping' })
          .exactOptional(),
      })
      .exactOptional(),
    tunterm_ip_config: z
      .object({
        gateway: z.string().meta({ examples: ['10.2.1.254'] }),
        ip: z.string().meta({ description: 'untagged VLAN', examples: ['10.2.1.1'] }),
        netmask: z.string().meta({ examples: ['255.255.255.0'] }),
      })
      .meta({ description: 'ip configuration of the Mist Tunnel interface' })
      .exactOptional(),
    tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
    tunterm_other_ip_configs: z
      .record(z.string(), z.object({ ip: z.string(), netmask: z.string() }))
      .meta({ description: 'ip configs by VLAN ID. The property key is the VLAN ID' })
      .exactOptional(),
    tunterm_port_config: z
      .object({
        downstream_ports: z
          .array(z.string())
          .meta({ description: 'list of ports to be used for downstream (to AP) purpose' })
          .exactOptional(),
        separate_upstream_downstream: z
          .boolean()
          .default(false)
          .meta({
            description:
              'weather to separate upstream / downstream ports. default is false where all ports will be used.',
          })
          .exactOptional(),
        upstream_port_vlan_id: z
          .int()
          .default(1)
          .meta({ description: 'native VLAN id for upstream ports', examples: [30] })
          .exactOptional(),
        upstream_ports: z
          .array(z.string())
          .meta({ description: 'list of ports to be used for upstrea purpose (to LAN)' })
          .exactOptional(),
      })
      .meta({ description: 'ethernet port configurations' })
      .exactOptional(),
    tunterm_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
    tunterm_switch_config: z
      .looseObject({ enabled: z.boolean().exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['enabled'].includes(key) ||
            z
              .object({
                port_vlan_id: z.int().exactOptional(),
                vlan_ids: z.array(z.union([z.int(), z.string()])).exactOptional(),
              })
              .safeParse(value).success,
        ),
      )
      .meta({ description: 'if custom vlan settings are desired' })
      .exactOptional(),
    versions: z
      .object({ mxagent: z.string().exactOptional(), tuntnerm: z.string().exactOptional() })
      .exactOptional(),
  })
  .meta({ description: 'MxEdge' })
  .meta({ ref: 'mxedge' })

export type Mxedge = z.infer<typeof MxedgeSchema>

export const MxedgeMgmtSchema = z
  .object({ mist_password: z.string().exactOptional(), root_password: z.string().exactOptional() })
  .meta({ ref: 'mxedge_mgmt' })

export type MxedgeMgmt = z.infer<typeof MxedgeMgmtSchema>

export const MxedgeUpgradeResponseSchema = z
  .object({
    channel: z.string().min(1),
    counts: z.object({ failed: z.int(), queued: z.int(), success: z.int(), upgrading: z.int() }),
    id: z.string().min(1),
    status: z.string().min(1),
    strategy: z.string().min(1),
    versions: z.object({}),
  })
  .meta({ description: '' })
  .meta({ ref: 'mxedge_upgrade_response' })

export type MxedgeUpgradeResponse = z.infer<typeof MxedgeUpgradeResponseSchema>

export const MxtunnelSchema = z
  .object({
    anchor_mxtunnel_ids: z
      .array(z.uuid().meta({ examples: ['1e970fec-0a7a-4d73-a472-3ef3b6a456aa'] }))
      .meta({ description: 'list of anchor mxtunnels used for forming edge to edge tunnels' })
      .exactOptional(),
    auto_preemption: z
      .object({
        day_of_week: z
          .enum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'whether auto preemption should happen' })
          .exactOptional(),
        time_of_day: z
          .string()
          .meta({
            description:
              'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
          })
          .exactOptional(),
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    hello_interval: z
      .int()
      .min(1)
      .max(300)
      .nullable()
      .default(60)
      .meta({
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
      })
      .exactOptional(),
    hello_retries: z.int().min(2).max(30).nullable().default(7).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ipsec: z
      .object({
        dns_servers: z.array(z.string()).nullable().exactOptional(),
        dns_suffix: z.array(z.string()).exactOptional(),
        enabled: z.boolean().exactOptional(),
        extra_routes: z
          .array(z.object({ dest: z.string().exactOptional(), next_hop: z.ipv4().exactOptional() }))
          .exactOptional(),
        split_tunnel: z.boolean().exactOptional(),
        use_mxedge: z.boolean().exactOptional(),
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mtu: z
      .int()
      .min(0)
      .max(1500)
      .default(0)
      .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
      .exactOptional(),
    mxcluster_ids: z
      .array(z.uuid())
      .meta({ description: 'list of mxclusters to deploy this tunnel to' })
      .exactOptional(),
    name: z.string().nullable().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    protocol: z.enum(['udp', 'ip']).default('udp').exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vlan_ids: z
      .array(z.int())
      .meta({ description: 'list of vlan_ids that will be used' })
      .exactOptional(),
  })
  .meta({ description: 'MxTunnel' })
  .meta({ ref: 'mxtunnel' })

export type Mxtunnel = z.infer<typeof MxtunnelSchema>

export const NacRuleMatchingSchema = z
  .object({
    auth_type: z.enum(['cert', 'idp', 'mab', 'psk']).default('cert').exactOptional(),
    nactags: z.array(z.string()).exactOptional(),
    port_types: z.array(z.enum(['wireless', 'wired'])).exactOptional(),
    site_ids: z.array(z.uuid()).meta({ description: 'list of site ids to match' }).exactOptional(),
    sitegroup_ids: z
      .array(z.uuid())
      .meta({ description: 'list of sitegroup ids to match' })
      .exactOptional(),
  })
  .meta({ ref: 'nac_rule_matching' })

export type NacRuleMatching = z.infer<typeof NacRuleMatchingSchema>

export const NacRuleSchema = z
  .object({
    action: z.enum(['allow', 'block']),
    apply_tags: z
      .array(z.string())
      .meta({ description: 'all optional, this goes into Access-Accept' })
      .exactOptional(),
    created_time: z.int().meta({ readOnly: true }).exactOptional(),
    enabled: z.boolean().default(true).meta({ description: 'enabled or not' }).exactOptional(),
    id: z.uuid().min(1).meta({ readOnly: true }).exactOptional(),
    matching: NacRuleMatchingSchema.exactOptional(),
    modified_time: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    not_matching: NacRuleMatchingSchema.exactOptional(),
    order: z
      .number()
      .meta({ description: 'the order of the rule, lower value implies higher priority' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'nac_rule' })

export type NacRule = z.infer<typeof NacRuleSchema>

export const NacTagSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    gbp_tag: z.int().meta({ description: 'if `type`==`gbp_tag`' }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    match: z
      .enum([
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
      ])
      .meta({ description: 'if `type`==`match`' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    radius_group: z.string().meta({ description: 'if `type`==`radius_group`' }).exactOptional(),
    type: z.enum(['match', 'radius_group', 'vlan', 'gbp_tag']),
    values: z.array(z.string()).meta({ description: 'if `type`==`match`' }).exactOptional(),
    vlan: z.string().meta({ description: 'if `type`==`vlan`' }).exactOptional(),
  })
  .meta({ ref: 'nac_tag' })

export type NacTag = z.infer<typeof NacTagSchema>

export const RemoteSyslogSchema = z
  .object({
    archive: z
      .object({
        files: z
          .int()
          .meta({ examples: [111] })
          .exactOptional(),
        size: z
          .string()
          .meta({ examples: ['5m'] })
          .exactOptional(),
      })
      .exactOptional(),
    console: z
      .object({
        contents: z
          .array(
            z.object({
              facility: z
                .enum([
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
                ])
                .exactOptional(),
              severity: z
                .enum([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ])
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
    files: z
      .array(
        z.object({
          archive: z
            .object({
              files: z
                .int()
                .meta({ examples: [10] })
                .exactOptional(),
              size: z
                .string()
                .meta({ examples: ['5m'] })
                .exactOptional(),
            })
            .exactOptional(),
          contents: z
            .array(
              z.object({
                facility: z
                  .enum([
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
                  ])
                  .exactOptional(),
                severity: z
                  .enum([
                    'any',
                    'alert',
                    'emergency',
                    'critical',
                    'warning',
                    'info',
                    'notice',
                    'error',
                  ])
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          explicit_priority: z.boolean().exactOptional(),
          file: z
            .string()
            .meta({ examples: ['file-name'] })
            .exactOptional(),
          match: z
            .string()
            .meta({ examples: ['!alarm|ntp|errors.crc_error[chan]'] })
            .exactOptional(),
          structured_data: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'if source_address is configured, will use the vlan firstly otherwise use source_ip',
      })
      .exactOptional(),
    send_to_all_servers: z.boolean().default(true).exactOptional(),
    servers: z
      .array(
        z.object({
          contents: z
            .array(
              z.object({
                facility: z
                  .enum([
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
                  ])
                  .exactOptional(),
                severity: z
                  .enum([
                    'any',
                    'alert',
                    'emergency',
                    'critical',
                    'warning',
                    'info',
                    'notice',
                    'error',
                  ])
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          explicit_priority: z.boolean().exactOptional(),
          facility: z
            .enum([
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
            ])
            .exactOptional(),
          host: z
            .string()
            .meta({ examples: ['syslogd.internal'] })
            .exactOptional(),
          match: z
            .string()
            .meta({ examples: ['!alarm|ntp|errors.crc_error[chan]'] })
            .exactOptional(),
          port: z.int().default(514).exactOptional(),
          protocol: z.enum(['udp', 'tcp']).default('udp').exactOptional(),
          routing_instance: z
            .string()
            .meta({ examples: ['routing-instance-name'] })
            .exactOptional(),
          severity: z
            .enum(['any', 'alert', 'emergency', 'critical', 'warning', 'info', 'notice', 'error'])
            .exactOptional(),
          source_address: z
            .string()
            .meta({
              description:
                'if source_address is configured, will use the vlan firstly otherwise use source_ip',
            })
            .exactOptional(),
          structured_data: z.boolean().exactOptional(),
          tag: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    time_format: z.enum(['millisecond', 'year', 'year millisecond']).exactOptional(),
    users: z
      .array(
        z.object({
          contents: z
            .array(
              z.object({
                facility: z
                  .enum([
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
                  ])
                  .exactOptional(),
                severity: z
                  .enum([
                    'any',
                    'alert',
                    'emergency',
                    'critical',
                    'warning',
                    'info',
                    'notice',
                    'error',
                  ])
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          match: z
            .string()
            .meta({ examples: ['"!alarm|ntp|errors.crc_error[chan]"'] })
            .exactOptional(),
          user: z
            .string()
            .meta({ examples: ['*'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'remote_syslog' })

export type RemoteSyslog = z.infer<typeof RemoteSyslogSchema>

export const TemplateSwitchMatchingSchema = z
  .object({
    enable: z.boolean().exactOptional(),
    rules: z
      .array(
        z
          .looseObject({
            additional_config_cmds: z.array(z.string()).exactOptional(),
            match_role: z.string().meta({ description: 'role to match' }).exactOptional(),
            name: z.string().exactOptional(),
            port_config: z.record(z.string(), JunosPortConfigSchema).exactOptional(),
            switch_mgmt: z
              .object({
                ap_affinity_threshold: z
                  .string()
                  .meta({ examples: ['10'] })
                  .exactOptional(),
                config_revert_timer: z.int().default(10).exactOptional(),
                dhcp_option_fqdn: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Enable to provide the FQDN with DHCP option 81' })
                  .exactOptional(),
                mxedge_proxy_host: z.string().exactOptional(),
                mxedge_proxy_port: z.int().default(2222).exactOptional(),
                use_mxedge_proxy: z.boolean().default(false).exactOptional(),
              })
              .exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                [
                  'additional_config_cmds',
                  'match_role',
                  'name',
                  'port_config',
                  'switch_mgmt',
                ].includes(key) ||
                z
                  .string()
                  .meta({
                    description:
                      'property key define the type of matching, value is the string to match. e.g: `match_name[0:3]`, `match_name[2:6]`, `match_model`,  `match_model[0-6]`',
                  })
                  .safeParse(value).success,
            ),
          ),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'Switch template' })
  .meta({ ref: 'template_switch.matching' })

export type TemplateSwitchMatching = z.infer<typeof TemplateSwitchMatchingSchema>

export const NetworktemplateSchema = z
  .object({
    additional_config_cmds: z.array(z.string()).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    dhcp_snooping: JunosDhcpSnoopingSchema.exactOptional(),
    dns_servers: z.array(z.string()).exactOptional(),
    dns_suffix: z.array(z.string()).exactOptional(),
    extra_routes: z
      .record(
        z.string(),
        z
          .object({ via: z.string().meta({ description: 'Next-hop address' }).exactOptional() })
          .meta({ description: 'Property key is the destination CIDR or network name' }),
      )
      .exactOptional(),
    group_tags: z.object({}).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mist_nac: z
      .object({ enabled: z.boolean().exactOptional(), network: z.string().exactOptional() })
      .meta({ description: 'enable mist_nac to use radsec' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    networks: z
      .record(
        z.string(),
        z.object({
          subnet: z
            .string()
            .meta({ examples: ['192.168.1.0/24'] })
            .exactOptional(),
          vlan_id: z
            .int()
            .meta({ examples: [10] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The property key is network name' })
      .exactOptional(),
    ntp_servers: z.array(z.string()).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    port_usages: z
      .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
        ),
      )
      .meta({ description: 'The property key is the port profile name' })
      .exactOptional(),
    radius_config: JunosRadiusConfigSchema.exactOptional(),
    remote_syslog: RemoteSyslogSchema.exactOptional(),
    snmp_config: JunosSnmpConfigSchema.exactOptional(),
    switch_matching: TemplateSwitchMatchingSchema.exactOptional(),
    switch_mgmt: z
      .object({
        config_revert: z.int().default(10).exactOptional(),
        protect_re: z
          .object({ enabled: z.boolean().default(false).exactOptional() })
          .exactOptional(),
        root_password: z.string().exactOptional(),
        tacacs: z
          .object({
            acct_servers: z
              .array(
                z.object({
                  host: z.string().exactOptional(),
                  port: z.string().exactOptional(),
                  secret: z.string().exactOptional(),
                  timeout: z.int().default(10).exactOptional(),
                }),
              )
              .exactOptional(),
            enabled: z.boolean().exactOptional(),
            network: z.string().exactOptional(),
            tacplus_servers: z
              .array(
                z.object({
                  host: z.string().exactOptional(),
                  port: z.string().exactOptional(),
                  secret: z.string().exactOptional(),
                  timeout: z.int().default(10).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    vrf_config: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
    vrf_instances: z
      .record(
        z.string(),
        z.object({
          extra_routes: z
            .record(
              z.string(),
              z.object({
                via: z.string().meta({ description: 'Next-hop address' }).exactOptional(),
              }),
            )
            .meta({ description: 'Property key is the destination CIDR (e.g. "10.0.0.0/8")' })
            .exactOptional(),
          networks: z.array(z.string()).exactOptional(),
        }),
      )
      .meta({ description: 'Property key is the VRF name' })
      .exactOptional(),
  })
  .meta({ description: 'Network Template' })
  .meta({ ref: 'networktemplate' })

export type Networktemplate = z.infer<typeof NetworktemplateSchema>

export const NoteSchema = z
  .object({
    note: z.string().meta({ description: 'Some text note describing the intent' }).exactOptional(),
  })
  .meta({ ref: 'note' })

export type Note = z.infer<typeof NoteSchema>

export const OauthAppStatusSchema = z
  .object({
    accounts: z
      .array(
        z.object({
          account_id: z
            .string()
            .meta({ description: 'Linked apps(zoom/teams) account id' })
            .exactOptional(),
          error: z
            .string()
            .meta({
              description:
                'This error is provided only when the apps(zoom) account refresh token fails in the backend',
            })
            .exactOptional(),
          last_status: z
            .xor([z.int(), z.string()])
            .meta({
              description:
                'Is the last data pull for apps(zoom/teams) account is successful or not',
            })
            .exactOptional(),
          last_sync: z.xor([z.int(), z.string()]).exactOptional(),
          linked_by: z
            .string()
            .meta({ description: 'First name of the user who linked the apps(zoom/teams) account' })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'Name of the company whose (zoom/teams) account mist has subscribed to',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of linked apps(zoom/teams) account details' })
      .exactOptional(),
    authorization_url: z
      .string()
      .meta({ description: 'Only if `forward_url` is set in the request' })
      .exactOptional(),
    linked: z
      .boolean()
      .meta({
        description:
          'OAuth application linked status, is mist portal authorized with the OAuth appliation',
      })
      .exactOptional(),
  })
  .meta({ ref: 'oauth_app_status' })

export type OauthAppStatus = z.infer<typeof OauthAppStatusSchema>

export const OrgSchema = z
  .object({
    alarmtemplate_id: z.uuid().nullable().exactOptional(),
    allow_mist: z.boolean().default(true).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    orggroup_ids: z.array(z.uuid()).default([]).exactOptional(),
    session_expiry: z.number().default(1440).exactOptional(),
  })
  .meta({
    description:
      'An organization usualy represents a customer - which has inventories, licenses. An Organization can contain multiple sites. A site usually represents a deployment at the same location (a campus, an office).',
  })
  .meta({ ref: 'org' })

export type Org = z.infer<typeof OrgSchema>

export const OrgAutoRulesSchema = z
  .object({
    expression: z
      .string()
      .nullable()
      .meta({
        description:
          '"[0:3]"            // "abcdef" -> "abc"\n"split(.)[1]"      // "a.b.c" -> "b"\n"split(-)[1][0:3]" // "a1234-b5678-c90" -> "b56"  ',
        examples: ['split(.)[1]'],
      })
      .exactOptional(),
    model: z.string().exactOptional(),
    prefix: z
      .string()
      .nullable()
      .meta({ examples: ['XX-'] })
      .exactOptional(),
    src: z.enum(['name', 'subnet', 'lldp_system_name', 'dns_suffix', 'model', 'lldp_port_desc']),
    subnet: z.string().exactOptional(),
    suffix: z
      .string()
      .nullable()
      .meta({ examples: ['-YY'] })
      .exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ description: 'auto_rules in org settings' })
  .meta({ ref: 'org_auto_rules' })

export type OrgAutoRules = z.infer<typeof OrgAutoRulesSchema>

export const OrgDeviceUpgradeResponseSchema = z
  .object({
    enable_p2p: z
      .boolean()
      .meta({ description: 'whether to allow local AP-to-AP FW upgrade' })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description: 'whether to force upgrade when requested version is same as running version',
      })
      .exactOptional(),
    id: z.uuid().min(1).meta({ description: 'unique id for the upgrade', readOnly: true }),
    start_time: z.number().meta({ description: 'upgrade start time in epoch' }).exactOptional(),
    status: z
      .enum(['created', 'in_progress', 'completed', 'canceled'])
      .meta({ description: 'status upgrade is in' })
      .exactOptional(),
    strategy: z
      .literal('big_bang')
      .default('big_bang')
      .meta({ description: 'upgrade strategy' })
      .exactOptional(),
    target_version: z
      .string()
      .min(1)
      .meta({ description: 'version to upgrade to' })
      .exactOptional(),
    upgrades: z
      .array(
        z.object({
          site_id: z.uuid().exactOptional(),
          upgrade: z
            .object({
              id: z.uuid().exactOptional(),
              start_time: z
                .int()
                .meta({ description: 'upgrade start time in epoch' })
                .exactOptional(),
              status: z
                .enum(['created', 'in_progress', 'completed', 'cancelled'])
                .meta({ description: 'status upgrade is in' })
                .exactOptional(),
              targets: z
                .object({
                  downloaded: z
                    .array(z.uuid())
                    .meta({ description: 'devices which have the firmware downloaded' })
                    .exactOptional(),
                  failed: z
                    .array(z.uuid())
                    .meta({ description: 'devices which have the failed to upgrade' })
                    .exactOptional(),
                  reboot_in_progress: z
                    .array(z.uuid())
                    .meta({ description: 'devices which are rebooting' })
                    .exactOptional(),
                  rebooted: z
                    .array(z.uuid())
                    .meta({ description: 'devices which have rebooted successfully' })
                    .exactOptional(),
                  scheduled: z
                    .array(z.uuid())
                    .meta({ description: 'devices which cloud has scheduled an upgrade' })
                    .exactOptional(),
                  skipped: z
                    .array(z.uuid())
                    .meta({
                      description:
                        'devices which have skipped upgrade since requested version was same as running version. Use `force` to always upgrade',
                    })
                    .exactOptional(),
                  upgraded: z
                    .array(z.uuid())
                    .meta({ description: 'devices which have upgraded successfully' })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'org_device_upgrade_response' })

export type OrgDeviceUpgradeResponse = z.infer<typeof OrgDeviceUpgradeResponseSchema>

export const OrgInfoSchema = z
  .object({
    alarmtemplate_id: z.uuid().nullable().exactOptional(),
    allow_mist: z.boolean().default(true).exactOptional(),
    created_time: z
      .number()
      .meta({ examples: [1652905706], readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ examples: ['2818e386-8dec-2562-9ede-5b8a0fbbdc71'], readOnly: true }),
    modified_time: z
      .number()
      .meta({ examples: [1652905706], readOnly: true })
      .exactOptional(),
    msp_id: z
      .uuid()
      .meta({ examples: ['b9d42c2e-88ee-41f8-b798-f009ce7fe909'] })
      .exactOptional(),
    msp_logo_url: z
      .url()
      .meta({
        description: 'logo uploaded by the MSP with advanced tier, only present if provided',
        examples: ['https://.../logo/b9d42c2e-88ee-41f8-b798-f009ce7fe909.jpeg'],
        readOnly: true,
      })
      .exactOptional(),
    msp_name: z
      .string()
      .meta({
        description: 'name of the msp the org belongs to',
        examples: ['MSP'],
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ examples: ['Org'] }),
    orggroup_ids: z.array(z.uuid()).exactOptional(),
    session_expiry: z
      .number()
      .default(1440)
      .meta({ examples: [1440] })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'org_info' })

export type OrgInfo = z.infer<typeof OrgInfoSchema>

export const TacacsSchema = z
  .object({
    acct_servers: z
      .array(
        z.object({
          host: z.string().exactOptional(),
          port: z.int().exactOptional(),
          secret: z.string().exactOptional(),
          timeout: z.int().min(1).max(90).default(10).exactOptional(),
        }),
      )
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    network: z
      .string()
      .meta({ description: 'which network the TACACS server resides' })
      .exactOptional(),
    tacplus_servers: z
      .array(
        z.object({
          host: z.string().exactOptional(),
          port: z.int().exactOptional(),
          secret: z.string().exactOptional(),
          timeout: z.int().min(1).max(90).default(10).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'tacacs' })

export type Tacacs = z.infer<typeof TacacsSchema>

export const SimpleAlertSchema = z
  .object({
    arp_failure: z
      .object({
        client_count: z.int().default(10).exactOptional(),
        duration: z
          .int()
          .min(5)
          .max(60)
          .default(20)
          .meta({ description: 'failing within minutes' })
          .exactOptional(),
        incident_count: z.int().default(10).exactOptional(),
      })
      .exactOptional(),
    dhcp_failure: z
      .object({
        client_count: z.int().default(10).exactOptional(),
        duration: z
          .int()
          .min(5)
          .max(60)
          .default(10)
          .meta({ description: 'failing within minutes' })
          .exactOptional(),
        incident_count: z.int().default(20).exactOptional(),
      })
      .exactOptional(),
    dns_failure: z
      .object({
        client_count: z.int().default(20).exactOptional(),
        duration: z
          .int()
          .min(5)
          .max(60)
          .default(10)
          .meta({ description: 'failing within minutes' })
          .exactOptional(),
        incident_count: z.int().default(30).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of heuristic rules will be enabled when marvis subscription is not available.\nIt triggers when, in a Z minute window, there are more than Y distinct client encountring over X failures',
  })
  .meta({ ref: 'simple_alert' })

export type SimpleAlert = z.infer<typeof SimpleAlertSchema>

export const OrgSettingSchema = z
  .object({
    auto_device_naming: z
      .object({
        enable: z.boolean().exactOptional(),
        rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
      })
      .exactOptional(),
    auto_deviceprofile_assignment: z
      .object({
        enable: z.boolean().exactOptional(),
        rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
      })
      .exactOptional(),
    auto_site_assignment: z
      .object({
        enable: z.boolean().exactOptional(),
        rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
      })
      .exactOptional(),
    blacklist_url: z
      .string()
      .meta({ examples: ['https://papi.s3.amazonaws.com/blacklist/xxx...'], readOnly: true })
      .exactOptional(),
    cacerts: z
      .array(
        z
          .string()
          .meta({
            examples: [
              '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            ],
          }),
      )
      .meta({ description: 'list of PEM-encoded ca certs' })
      .exactOptional(),
    celona: z
      .object({
        api_key: z
          .string()
          .meta({ examples: ['$2a$04$OkaLCoJn6rDjR8ha.oduQVDST3.kJNIrte'] })
          .exactOptional(),
        api_prefix: z
          .string()
          .meta({ examples: ['cc3273fcb016470e'] })
          .exactOptional(),
      })
      .exactOptional(),
    cloudshark: z
      .object({
        apitoken: z
          .string()
          .meta({ examples: ['accbd6f10c6d05c3'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'if using CS Enteprise',
            examples: ['https://cloudshark.hosted.domain'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    cradlepoint: z
      .object({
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
          .meta({ examples: ['68b329da9893e34099c7d8ad5cb9c940'] })
          .exactOptional(),
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    device_cert: z
      .object({
        cert: z
          .string()
          .meta({
            examples: [
              '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            ],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({ examples: ['-----BEGIN PRI...'] })
          .exactOptional(),
      })
      .meta({ description: 'common device cert, optional' })
      .exactOptional(),
    device_updown_threshold: z
      .int()
      .min(0)
      .max(30)
      .default(0)
      .meta({
        description:
          'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
      })
      .exactOptional(),
    disable_pcap: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
      })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    gateway_mgmt: z
      .object({
        app_probing: z
          .object({
            apps: z
              .array(z.string())
              .meta({ description: 'app-keys from /api/v1/const/applications' })
              .exactOptional(),
          })
          .exactOptional(),
        app_usage: z.boolean().exactOptional(),
        tacacs: TacacsSchema.exactOptional(),
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    installer: z
      .object({
        allow_all_devices: z.boolean().exactOptional(),
        allow_all_sites: z.boolean().exactOptional(),
        extra_site_ids: z
          .array(z.uuid().meta({ examples: ['4ac1dcf4-9d8b-7211-65c4-057819f0862b'] }))
          .exactOptional(),
        grace_period: z.number().exactOptional(),
      })
      .exactOptional(),
    juniper: z
      .object({
        accounts: z
          .array(
            z.object({ linked_by: z.string().exactOptional(), name: z.string().exactOptional() }),
          )
          .exactOptional(),
        customer_name: z.string().exactOptional(),
        linked: z.boolean().exactOptional(),
      })
      .exactOptional(),
    mgmt: z
      .object({
        mxtunnel_ids: z
          .array(z.uuid().meta({ examples: ['08cd7499-5841-51c8-e663-fb16b6f3b45e'] }))
          .meta({ description: 'list of Mist Tunnels' })
          .exactOptional(),
        use_mxtunnel: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
          })
          .exactOptional(),
        use_wxtunnel: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to use wxtunnel for mgmt connectivity' })
          .exactOptional(),
      })
      .meta({ description: 'management-related properties' })
      .exactOptional(),
    mist_nac: z
      .object({
        cacerts: z
          .string()
          .meta({
            description: 'the CA certs we use to verify client certs',
            examples: [
              '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            ],
          })
          .exactOptional(),
        default_idp_id: z
          .string()
          .meta({
            description:
              'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
          })
          .exactOptional(),
        idps: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['4c441a74-d0de-32c4-78a7-a05e00d080ae'], readOnly: true })
                .exactOptional(),
              realm: z
                .array(z.string().meta({ examples: ['abc'] }))
                .meta({
                  description:
                    'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        server_cert: z
          .object({
            cert: z
              .string()
              .meta({
                examples: [
                  '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                ],
              })
              .exactOptional(),
            key: z
              .string()
              .meta({ examples: ['-----BEGIN PRI...'] })
              .exactOptional(),
          })
          .meta({ description: 'radius server cert to be presented in EAP TLS' })
          .exactOptional(),
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mxedge_mgmt: MxedgeMgmtSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    password_policy: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether the policy is enabled' })
          .exactOptional(),
        freshness: z
          .int()
          .meta({ description: 'days, required if password policy is enabled', examples: [60] })
          .exactOptional(),
        min_length: z
          .int()
          .default(8)
          .meta({ description: 'required password length' })
          .exactOptional(),
        requires_special_char: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to require special character' })
          .exactOptional(),
        requires_two_factor_auth: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to require two-factor auth' })
          .exactOptional(),
      })
      .meta({ description: 'password policy' })
      .exactOptional(),
    pcap: z
      .object({
        bucket: z
          .string()
          .meta({ examples: ['myorg-pcap'] })
          .exactOptional(),
        max_pkt_len: z
          .int()
          .max(128)
          .default(128)
          .meta({ description: 'max_len of non-management packets to capture', examples: [128] })
          .exactOptional(),
      })
      .exactOptional(),
    pcap_bucket_verified: z.boolean().exactOptional(),
    remote_syslog: RemoteSyslogSchema.exactOptional(),
    security: z
      .object({
        disable_local_ssh: z
          .boolean()
          .meta({
            description:
              'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
          })
          .exactOptional(),
        fips_zeroize_password: z
          .string()
          .meta({
            description: 'password required to zeroize devices (FIPS) on site level',
            examples: ['NUKETHESITE'],
          })
          .exactOptional(),
        limit_ssh_access: z
          .boolean()
          .default(false)
          .meta({
            description: 'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
          })
          .exactOptional(),
      })
      .exactOptional(),
    simple_alert: SimpleAlertSchema.exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    switch_mgmt: z
      .object({
        ap_affinity_threshold: z
          .int()
          .default(12)
          .meta({
            description:
              'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
            examples: [10],
          })
          .exactOptional(),
      })
      .exactOptional(),
    tags: z.array(z.string()).meta({ description: 'list of tags' }).exactOptional(),
    ui_idle_timeout: z
      .int()
      .min(0)
      .max(480)
      .default(0)
      .meta({
        description:
          'automatically logout the user when UI session is inactive. `0` means disabled',
        examples: [10],
      })
      .exactOptional(),
    vpn_options: z
      .object({ as_base: z.int().min(1).max(4294967295).exactOptional() })
      .exactOptional(),
  })
  .meta({ description: 'Org Settings' })
  .meta({ ref: 'org_setting' })

export type OrgSetting = z.infer<typeof OrgSettingSchema>

export const OrggroupSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_ids: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'Organizations Group' })
  .meta({ ref: 'orggroup' })

export type Orggroup = z.infer<typeof OrggroupSchema>

export const PortalTemplateSchema = z
  .object({
    accessCodeAlternateEmail: z
      .string()
      .meta({ description: '“Please provide valid alternate email”' })
      .exactOptional(),
    alignment: z
      .string()
      .meta({ description: 'defines alignment on portal. “left” is default.' })
      .exactOptional(),
    authButtonAmazon: z
      .string()
      .meta({ description: 'label for Amazon auth button' })
      .exactOptional(),
    authButtonAzure: z
      .string()
      .meta({ description: 'label for Azure auth button' })
      .exactOptional(),
    authButtonEmail: z
      .string()
      .meta({ description: 'label for Email auth button' })
      .exactOptional(),
    authButtonFacebook: z
      .string()
      .meta({ description: 'label for Facebook auth button' })
      .exactOptional(),
    authButtonGoogle: z
      .string()
      .meta({ description: 'label for Google auth button' })
      .exactOptional(),
    authButtonMicrosoft: z
      .string()
      .meta({ description: 'label for Microsoft auth button' })
      .exactOptional(),
    authButtonPassphrase: z
      .string()
      .meta({ description: 'label for passphrase auth button' })
      .exactOptional(),
    authButtonSms: z.string().meta({ description: 'label for SMS auth button' }).exactOptional(),
    authButtonSponsor: z
      .string()
      .meta({ description: 'label for Sponsor auth button' })
      .exactOptional(),
    authLabel: z.string().meta({ description: '“Connect to WiFi with”' }).exactOptional(),
    backLink: z
      .string()
      .meta({ description: 'label of the link to go back to /logon' })
      .exactOptional(),
    color: z.string().meta({ description: '“#1074bc”' }).exactOptional(),
    colorDark: z.string().meta({ description: '“#0b5183”' }).exactOptional(),
    colorLight: z.string().meta({ description: '“#3589c6”' }).exactOptional(),
    company: z
      .boolean()
      .default(false)
      .meta({ description: 'whether company field is required' })
      .exactOptional(),
    companyError: z
      .string()
      .meta({ description: 'error message when company not provided' })
      .exactOptional(),
    companyLabel: z.string().meta({ description: 'label of company field' }).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    email: z
      .boolean()
      .default(false)
      .meta({ description: 'whether email field is required' })
      .exactOptional(),
    emailAccessDomainError: z
      .string()
      .meta({
        description:
          'error message when a user has valid social login but doesn’t match specified email domains.',
      })
      .exactOptional(),
    emailCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    emailCodeError: z
      .string()
      .meta({ description: '“Please provide valid alternate email”' })
      .exactOptional(),
    emailError: z
      .string()
      .meta({ description: 'error message when email not provided' })
      .exactOptional(),
    emailFieldLabel: z.string().meta({ description: '“Enter your email address”' }).exactOptional(),
    emailLabel: z.string().meta({ description: 'label of email field' }).exactOptional(),
    emailMessage: z
      .string()
      .meta({
        description:
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      })
      .exactOptional(),
    emailSubmit: z.string().meta({ description: '“Send Access Code”' }).exactOptional(),
    emailTitle: z.string().meta({ description: '“Sign in with Email”' }).exactOptional(),
    field1: z.boolean().meta({ description: 'whether to ask field1' }).exactOptional(),
    field1Error: z
      .string()
      .meta({ description: 'error message when field1 not provided' })
      .exactOptional(),
    field1Label: z.string().meta({ description: 'label of field1' }).exactOptional(),
    field1Required: z
      .boolean()
      .meta({ description: 'whether field1 is required field' })
      .exactOptional(),
    field2: z.boolean().meta({ description: 'whether to ask field2' }).exactOptional(),
    field2Error: z
      .string()
      .meta({ description: 'error message when field2 not provided' })
      .exactOptional(),
    field2Label: z.string().meta({ description: 'label of field2' }).exactOptional(),
    field2Required: z
      .boolean()
      .meta({ description: 'whether field2 is required field' })
      .exactOptional(),
    field3: z.boolean().meta({ description: 'whether to ask field3' }).exactOptional(),
    field3Error: z
      .string()
      .meta({ description: 'error message when field3 not provided' })
      .exactOptional(),
    field3Label: z.string().meta({ description: 'label of field3' }).exactOptional(),
    field3Required: z
      .boolean()
      .meta({ description: 'whether field3 is required field' })
      .exactOptional(),
    field4: z.boolean().meta({ description: 'whether to ask field4' }).exactOptional(),
    field4Error: z
      .string()
      .meta({ description: 'error message when field4 not provided' })
      .exactOptional(),
    field4Label: z.string().meta({ description: 'label of field4' }).exactOptional(),
    field4Required: z
      .boolean()
      .meta({ description: 'whether field4 is required field' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    message: z
      .string()
      .meta({ description: '“Please enjoy the complimentary Wifi”' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z
      .boolean()
      .default(false)
      .meta({ description: 'whether name field is required' })
      .exactOptional(),
    nameError: z
      .string()
      .meta({ description: 'error message when name not provided' })
      .exactOptional(),
    nameLabel: z.string().meta({ description: 'label of name field' }).exactOptional(),
    optout: z
      .boolean()
      .meta({ description: 'whether to display “Do Not Store My Personal Information”' })
      .exactOptional(),
    optoutLabel: z
      .string()
      .meta({ description: 'label for “Do Not Store My Personal Information”' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    pageTitle: z.string().meta({ description: '“Welcome”' }),
    passphraseCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    passphraseError: z
      .string()
      .meta({ description: 'error message when invalid passphrase is provided' })
      .exactOptional(),
    passphraseLabel: z.string().meta({ description: 'Passphrase' }).exactOptional(),
    passphraseMessage: z.string().meta({ description: '“Login using passphrase”' }).exactOptional(),
    passphraseSubmit: z.string().meta({ description: '“Sign in”' }).exactOptional(),
    passphraseTitle: z
      .string()
      .meta({ description: 'Title for passphrase details page' })
      .exactOptional(),
    poweredBy: z
      .boolean()
      .default(true)
      .meta({ description: 'whether to show “Powered by Mist”' })
      .exactOptional(),
    requiredFieldLabel: z
      .string()
      .meta({ description: 'label to denote required field' })
      .exactOptional(),
    signInLabel: z.string().meta({ description: 'label of the button to /signin' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    smsCarrierDefault: z.string().meta({ description: '“Please Select”' }).exactOptional(),
    smsCarrierError: z
      .string()
      .meta({ description: '“Please select a mobile carrier”' })
      .exactOptional(),
    smsCarrierFieldLabel: z
      .string()
      .meta({ description: 'label for mobile carrier drop-down list' })
      .exactOptional(),
    smsCodeCancel: z
      .string()
      .meta({ description: 'Label for cancel confirmation code submission' })
      .exactOptional(),
    smsCodeError: z
      .string()
      .meta({ description: 'error message when confirmation code is invalid' })
      .exactOptional(),
    smsCodeFieldLabel: z.string().meta({ description: '“Confirmation Code”' }).exactOptional(),
    smsCodeMessage: z
      .string()
      .meta({ description: '“Enter the confirmation code”' })
      .exactOptional(),
    smsCodeSubmit: z
      .string()
      .meta({ description: 'Label for confirmation code submit button' })
      .exactOptional(),
    smsCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
    smsCountryFieldLabel: z.string().meta({ description: '“Country Code”' }).exactOptional(),
    smsCountryFormat: z.string().meta({ description: '“+1”' }).exactOptional(),
    smsHaveAccessCode: z
      .string()
      .meta({ description: 'Label for checkbox to specify that the user has access code' })
      .exactOptional(),
    smsMessageFormat: z
      .string()
      .meta({
        description:
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      })
      .exactOptional(),
    smsNumberCancel: z
      .string()
      .meta({ description: 'label for canceling mobile details for SMS auth' })
      .exactOptional(),
    smsNumberError: z.string().meta({ description: '“Invalid Mobile Number”' }).exactOptional(),
    smsNumberFieldLabel: z
      .string()
      .meta({ description: 'label for field to provide mobile number' })
      .exactOptional(),
    smsNumberFormat: z.string().meta({ description: '“2125551212 (digits only)”' }).exactOptional(),
    smsNumberMessage: z
      .string()
      .meta({
        description:
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      })
      .exactOptional(),
    smsNumberSubmit: z
      .string()
      .meta({ description: 'label for submit button for code generation' })
      .exactOptional(),
    smsNumberTitle: z
      .string()
      .meta({ description: 'Title for phone number details' })
      .exactOptional(),
    smsUsernameFormat: z.string().meta({ description: '“username”' }).exactOptional(),
    smsValidityDuration: z
      .number()
      .meta({ description: 'how long confirmation code should be considered valid (in minutes)' })
      .exactOptional(),
    sponsorBackLink: z
      .string()
      .meta({ description: '“Go back and edit request form”' })
      .exactOptional(),
    sponsorCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    sponsorEmail: z.string().meta({ description: 'label for Sponsor Email' }).exactOptional(),
    sponsorEmailError: z
      .string()
      .meta({ description: '“Please provide valid sponsor email”' })
      .exactOptional(),
    sponsorEmailTemplate: z
      .string()
      .meta({ description: '“html template to replace/override default sponsor email template”' })
      .exactOptional(),
    sponsorInfoApproved: z
      .string()
      .meta({ description: '“Your request was approved by”' })
      .exactOptional(),
    sponsorInfoDenied: z
      .string()
      .meta({ description: '“Your request was denied by”' })
      .exactOptional(),
    sponsorInfoPending: z
      .string()
      .meta({ description: '“Your notification has been sent to”' })
      .exactOptional(),
    sponsorName: z.string().meta({ description: 'label for Sponsor Name' }).exactOptional(),
    sponsorNameError: z
      .string()
      .meta({ description: '“Please provide sponsor’s name”' })
      .exactOptional(),
    sponsorNotePending: z
      .string()
      .meta({ description: '“Please wait for them to acknowledge.”' })
      .exactOptional(),
    sponsorStatusApproved: z
      .string()
      .meta({ description: 'text to display if sponsor approves request' })
      .exactOptional(),
    sponsorStatusDenied: z
      .string()
      .meta({ description: 'text to display when sponsor denies request' })
      .exactOptional(),
    sponsorStatusPending: z
      .string()
      .meta({ description: 'text to display if request is still pending' })
      .exactOptional(),
    sponsorSubmit: z
      .string()
      .meta({ description: 'submit button label to notify sponsor about guest request' })
      .exactOptional(),
    tos: z.boolean().default(true).exactOptional(),
    tosAcceptLabel: z
      .string()
      .meta({ description: 'prefix of the label of the link to go to /tos' })
      .exactOptional(),
    tosError: z
      .string()
      .meta({ description: 'error message when tos not accepted' })
      .exactOptional(),
    tosLink: z.string().meta({ description: 'label of the link to go to /tos' }).exactOptional(),
    tosText: z.string().meta({ description: 'text of the Terms of Service' }).exactOptional(),
  })
  .meta({ description: 'Portal Template' })
  .meta({ ref: 'portal_template' })

export type PortalTemplate = z.infer<typeof PortalTemplateSchema>

export const PskSchema = z
  .object({
    admin_sso_id: z
      .string()
      .meta({ description: 'sso id for psk created from psk portal', readOnly: true })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    email: z
      .string()
      .meta({ description: 'email to send psk expiring notifications to' })
      .exactOptional(),
    expire_time: z
      .int()
      .nullable()
      .default(null)
      .meta({
        description:
          'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
        examples: [1614990263],
      })
      .exactOptional(),
    expiry_notification_time: z
      .int()
      .meta({
        description:
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mac: z
      .string()
      .meta({
        description: 'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
      })
      .exactOptional(),
    max_usage: z
      .int()
      .default(0)
      .meta({
        description:
          'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    note: z.string().exactOptional(),
    notify_expiry: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, reminder notification will be sent when psk is about to expire',
      })
      .exactOptional(),
    notify_on_create_or_edit: z
      .boolean()
      .meta({
        description: 'If set to true, notification will be sent when psk is created or edited',
      })
      .exactOptional(),
    old_passphrase: z
      .string()
      .meta({ description: 'previous passphrase of the PSK if it has been rotated' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    passphrase: z
      .string()
      .min(8)
      .max(64)
      .meta({ description: 'passphrase of the PSK (8-63 character or 64 in hex)' }),
    role: z.string().min(0).max(32).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ssid: z.string().meta({ description: 'SSID this PSK should be applicable to' }),
    usage: z.enum(['multi', 'single']).default('multi').exactOptional(),
    vlan_id: z.int().meta({ description: 'VLAN for this PSK key' }).exactOptional(),
  })
  .meta({ description: 'PSK' })
  .meta({ ref: 'psk' })

export type Psk = z.infer<typeof PskSchema>

export const PskPortalSchema = z
  .object({
    auth: z
      .enum(['sso', 'sponsor'])
      .default('sso')
      .meta({ description: 'Note: `sponsor` not yet available' })
      .exactOptional(),
    bg_image_url: z.string().exactOptional(),
    cleanup_psk: z
      .boolean()
      .default(false)
      .meta({ description: 'used to cleanup exited psk when portal delete or ssid changed' })
      .exactOptional(),
    created_time: z.int().meta({ readOnly: true }).exactOptional(),
    expire_time: z.int().meta({ description: 'unit min' }).exactOptional(),
    expiry_notification_time: z
      .int()
      .meta({
        description:
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      })
      .exactOptional(),
    hide_psks_created_by_other_admins: z
      .boolean()
      .default(false)
      .meta({ description: 'only if `type`==`admin`' })
      .exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    max_usage: z
      .int()
      .default(0)
      .meta({ description: '`max_usage`==`0` means unlimited' })
      .exactOptional(),
    modified_time: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    notify_expiry: z
      .boolean()
      .meta({
        description:
          'If set to true, reminder notification will be sent when psk is about to expire',
      })
      .exactOptional(),
    notify_on_create_or_edit: z.boolean().default(false).exactOptional(),
    org_id: z.string().meta({ readOnly: true }).exactOptional(),
    passphrase_rules: z
      .object({
        alphaberts_enabled: z.boolean().default(true).exactOptional(),
        length: z.int().min(8).max(63).exactOptional(),
        max_length: z
          .int()
          .min(8)
          .max(63)
          .meta({
            description:
              'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          })
          .exactOptional(),
        min_length: z
          .int()
          .min(8)
          .max(63)
          .meta({
            description:
              'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          })
          .exactOptional(),
        numerics_enabled: z.boolean().default(true).exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['()[]{}_%@#&$'] })
          .exactOptional(),
        symbols_enabled: z.boolean().default(true).exactOptional(),
      })
      .exactOptional(),
    required_fields: z
      .array(z.string())
      .meta({ description: 'what information to ask for (email is required by default)' })
      .exactOptional(),
    role: z.string().exactOptional(),
    ssid: z.string().meta({ description: 'intended SSID' }),
    sso: z
      .object({
        allowed_roles: z
          .array(z.string())
          .meta({
            description:
              '// allowed roles for accessing psk portal, if none, any role is permitted',
          })
          .exactOptional(),
        idp_cert: z.string().exactOptional(),
        idp_sign_algo: z.string().exactOptional(),
        idp_sso_url: z.string().exactOptional(),
        issuer: z.string().exactOptional(),
        nameid_format: z.string().exactOptional(),
        role_mapping: z
          .record(z.string(), z.string())
          .meta({
            description: 'Property key is the role name, property value is the SSO Attribute',
          })
          .exactOptional(),
        use_sso_role_for_psk_role: z
          .boolean()
          .meta({ description: 'if enabled, the `role` above will be ignored' })
          .exactOptional(),
      })
      .meta({ description: 'if `auth`==`sso`' })
      .exactOptional(),
    template_url: z.string().meta({ description: 'UI customization' }).exactOptional(),
    thumbnail_url: z.string().exactOptional(),
    type: z
      .enum(['byod', 'admin'])
      .meta({ description: 'for personal psk portal' })
      .exactOptional(),
    vlan_id: z.int().exactOptional(),
  })
  .meta({ ref: 'psk_portal' })

export type PskPortal = z.infer<typeof PskPortalSchema>

export const ResponseInventorySchema = z
  .object({
    added: z.array(z.string()).exactOptional(),
    duplicated: z.array(z.string()).exactOptional(),
    error: z.array(z.string()).exactOptional(),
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
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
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
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'response_inventory' })

export type ResponseInventory = z.infer<typeof ResponseInventorySchema>

export const RfdiagSchema = z
  .object({
    duration: z
      .int()
      .max(180)
      .default(180)
      .meta({ description: 'recording length in seconds, max is 180. Default value is also 180.' })
      .exactOptional(),
    mac: z
      .string()
      .meta({ description: 'if `type`==`client` or `asset`, mac of the device' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'name of the recording, the name of the sdk client would be a good default choice',
      }),
    sdkclient_id: z
      .uuid()
      .meta({ description: 'if `type`==`sdkclient`, sdkclient_id of this recording' })
      .exactOptional(),
    type: z
      .enum(['sdkclient', 'client', 'asset'])
      .meta({ description: 'sdkclient / client/ asset' }),
  })
  .meta({ description: 'RF Diag' })
  .meta({ ref: 'rfdiag' })

export type Rfdiag = z.infer<typeof RfdiagSchema>

export const RfdiagResponseSchema = z
  .array(
    z.object({
      asset_id: z
        .uuid()
        .meta({ description: 'if `type`==`asset`, id of the asset' })
        .exactOptional(),
      asset_name: z
        .string()
        .meta({ description: 'if `type`==`asset`, name of the asset' })
        .exactOptional(),
      client_name: z
        .string()
        .meta({ description: 'if `type`==`client`, hostname of the client' })
        .exactOptional(),
      duration: z.int().meta({ description: 'recording length in seconds, max is 120' }),
      end_time: z.int().meta({ description: 'timestamp of end of recording' }),
      frame_count: z.int().meta({ description: 'Number of frames in the output' }),
      id: z.string().meta({ readOnly: true }).exactOptional(),
      mac: z
        .string()
        .meta({ description: 'if `type`==`client` or `asset`, mac of the device' })
        .exactOptional(),
      map_id: z.uuid(),
      name: z.string(),
      next: z
        .string()
        .meta({
          description: 'Optional. id of the next recoding if present. Only valid for site survey.',
        })
        .exactOptional(),
      raw_events: z
        .string()
        .meta({
          description: 'URL to a JSON file that contains array of raw location diag events',
        }),
      ready: z.boolean().meta({ description: 'whether it’s ready for playback' }),
      sdkclient_id: z
        .uuid()
        .meta({ description: 'if `type`==`sdkclient`, sdkclient_id of this recording' })
        .exactOptional(),
      sdkclient_name: z
        .string()
        .meta({ description: 'if `type`==`sdkclient`, name of the sdkclient' })
        .exactOptional(),
      sdkclient_uuid: z
        .uuid()
        .meta({ description: 'if `type`==`sdkclient`, device_id of sdkclient' })
        .exactOptional(),
      start_time: z.int().meta({ description: 'timestamp of the recording (the start)' }),
      type: z
        .enum(['sdkclient', 'client', 'asset'])
        .meta({ description: 'sdkclient / client / asset' }),
      url: z
        .string()
        .meta({
          description:
            'URL to a JSON file that contains an array of frames, each frame is the same format',
        }),
    }),
  )
  .min(1)
  .refine((val) => new Set(val).size === val.length)
  .meta({ description: 'RF Diag response' })
  .meta({ ref: 'rfdiag.response' })

export type RfdiagResponse = z.infer<typeof RfdiagResponseSchema>

export const RftemplateSchema = z
  .object({
    ant_gain_24: z.int().exactOptional(),
    ant_gain_5: z.int().exactOptional(),
    band_24: ApRadioBandSchema.exactOptional(),
    band_24_usage: z
      .enum(['24', '5', 'auto'])
      .default('24')
      .meta({
        description:
          'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
      })
      .exactOptional(),
    band_5: ApRadioBandSchema.exactOptional(),
    band_5_on_24_radio: ApRadioBandSchema.exactOptional(),
    country_code: z
      .string()
      .meta({
        description:
          'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    model_specific: z
      .record(
        z.string(),
        z.object({
          band_24: ApRadioBandSchema.exactOptional(),
          band_5: ApRadioBandSchema.exactOptional(),
        }),
      )
      .meta({
        description:
          'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the RF template' }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    scanning_enabled: z
      .boolean()
      .meta({ description: 'whether scanning radio is enabled' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'RF Template' })
  .meta({ ref: 'rftemplate' })

export type Rftemplate = z.infer<typeof RftemplateSchema>

export const RrmBandSchema = z
  .object({
    bandwidth: z
      .union([z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
      .meta({ description: 'proposed bandwidth' })
      .exactOptional(),
    channel: z.int().meta({ description: 'proposed channel' }).exactOptional(),
    curr_bandwidht: z
      .union([z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
      .meta({ description: 'current bandwidth' })
      .exactOptional(),
    curr_channel: z.int().meta({ description: 'current channel' }).exactOptional(),
    curr_power: z.int().meta({ description: 'current tx power' }).exactOptional(),
    curr_usage: z.string().min(1).meta({ description: 'current radio band' }).exactOptional(),
    power: z.int().meta({ description: 'proposed tx power' }).exactOptional(),
    usage: z.string().min(1).meta({ description: 'proposed radio band' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'rrm_band' })

export type RrmBand = z.infer<typeof RrmBandSchema>

export const RrmBandMetricSchema = z
  .object({
    cochannel_neighbors: z.number().meta({ description: 'average number of co-channel neighbors' }),
    density: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'defined by how APs can hear from one and another, 0 - 1 (everyone can hear everyone)',
      }),
    neighbors: z.number().meta({ description: 'average number of neighbors' }),
    noise: z.number().meta({ description: 'average noise in dBm' }),
  })
  .meta({ description: '' })
  .meta({ ref: 'rrm_band_metric' })

export type RrmBandMetric = z.infer<typeof RrmBandMetricSchema>

export const RrmSchema = z
  .object({
    band_24: z
      .record(z.string(), RrmBandSchema)
      .meta({ description: 'proposal on band 2.4G, key is ap_id, value is the proposal' }),
    band_24_metric: RrmBandMetricSchema,
    band_5: z
      .record(z.string(), RrmBandSchema)
      .meta({ description: 'proposal on band 5G, key is ap_id, value is the proposal' }),
    band_5_metric: RrmBandMetricSchema,
    band_6: z
      .record(z.string(), RrmBandSchema)
      .meta({ description: 'proposal on band 6G, key is ap_id, value is the proposal' })
      .exactOptional(),
    band_6_metric: RrmBandMetricSchema.exactOptional(),
    rftemplate: RftemplateSchema,
    rftemplate_id: z.uuid(),
    rftemplate_name: z.string(),
    status: z.enum(['unknown', 'updating', 'ready']),
    timestamp: z.number().meta({ description: 'time where the status was updated' }),
  })
  .meta({ description: 'RRM' })
  .meta({ ref: 'rrm' })

export type Rrm = z.infer<typeof RrmSchema>

export const RssizoneSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    devices: z
      .array(
        z.object({ device_id: z.uuid(), rssi: z.int().meta({ description: 'RSSI threshold' }) }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'List of devices and the respective RSSI values to be considered in the zone',
      }),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the zone' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'RSSI Zone' })
  .meta({ ref: 'rssizone' })

export type Rssizone = z.infer<typeof RssizoneSchema>

export const SdkinviteSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    enabled: z.boolean().default(true).exactOptional(),
    expire_time: z.int().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name, will show up in mobile' }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    quota: z.int().meta({ description: 'number of time this invite can be used' }).exactOptional(),
    quota_limited: z
      .boolean()
      .default(false)
      .meta({ description: 'whether quota limiting is enabled' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'SDK invite' })
  .meta({ ref: 'sdkinvite' })

export type Sdkinvite = z.infer<typeof SdkinviteSchema>

export const SdktemplateSchema = z
  .object({
    bg_image: z.string().exactOptional(),
    btn_flr_bgcolor: z.string().exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    default: z
      .boolean()
      .meta({
        description: 'whether this is the default template when there are multiple templates',
      })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    header_txt: z.string().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name for identification purpose' }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    search_txtcolor: z.string().exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    welcome_msg: z.string().exactOptional(),
  })
  .meta({ description: 'SDK Template' })
  .meta({ ref: 'sdktemplate' })

export type Sdktemplate = z.infer<typeof SdktemplateSchema>

export const WlanAirwatchSchema = z
  .object({
    api_key: z.string().meta({ description: 'API Key' }).exactOptional(),
    console_url: z.string().meta({ description: 'console URL' }).exactOptional(),
    enabled: z.boolean().exactOptional(),
    password: z.string().meta({ description: 'password' }).exactOptional(),
    username: z.string().meta({ description: 'username' }).exactOptional(),
  })
  .meta({ description: 'airwatch wlan settings' })
  .meta({ ref: 'wlan_airwatch' })

export type WlanAirwatch = z.infer<typeof WlanAirwatchSchema>

export const WlanAppQosSchema = z
  .object({
    apps: z
      .object({
        'skype-business-video': z
          .object({
            dscp: z.int().exactOptional(),
            dst_subnet: z.string().exactOptional(),
            src_subnet: z.string().exactOptional(),
          })
          .exactOptional(),
        'skype-business-voice': z.object({ dscp: z.int().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    others: z
      .array(
        z.object({
          dscp: z.int().exactOptional(),
          dst_subnet: z.string().exactOptional(),
          port_ranges: z.string().exactOptional(),
          protocol: z.string().exactOptional(),
          src_subnet: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'app qos wlan settings' })
  .meta({ ref: 'wlan_app_qos' })

export type WlanAppQos = z.infer<typeof WlanAppQosSchema>

export const WlanAuthSchema = z
  .object({
    anticlog_threshold: z
      .int()
      .min(16)
      .max(32)
      .default(16)
      .meta({ description: 'SAE anti-clogging token threshold' })
      .exactOptional(),
    eap_reauth: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to trigger EAP reauth when the session ends' })
      .exactOptional(),
    enable_mac_auth: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable MAC Auth, uses the same auth_servers' })
      .exactOptional(),
    key_idx: z
      .int()
      .min(1)
      .max(4)
      .default(1)
      .meta({ description: 'when type=wep' })
      .exactOptional(),
    keys: z
      .array(z.string().nullable())
      .meta({
        description:
          'when type=wep, four 10-character or 26-character hex string, null can be used. All keys, if provided, have to be in the same length',
      })
      .exactOptional(),
    multi_psk_only: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to only use multi_psk' })
      .exactOptional(),
    owe: z.string().exactOptional(),
    pairwise: z
      .array(z.string().nullable())
      .default(['wpa2-ccmp'])
      .meta({
        description:
          'when type=psk / eap, one or more of wpa2-ccmp / wpa1-tkip / wpa1-ccmp / wpa2-tkip',
      })
      .exactOptional(),
    private_wlan: z
      .boolean()
      .meta({ description: 'whether private wlan is enabled. only applicable to multi_psk mode' })
      .exactOptional(),
    psk: z
      .string()
      .min(8)
      .max(64)
      .nullable()
      .meta({ description: 'when type=psk, 8-64 characters, or 64 hex characters' })
      .exactOptional(),
    type: z.enum(['open', 'psk', 'wep', 'eap', 'psk-tkip', 'psk-wpa2-tkip']).default('open'),
    wep_as_secondary_auth: z
      .boolean()
      .meta({ description: 'enable WEP as secondary auth' })
      .exactOptional(),
  })
  .meta({ description: 'authentication wlan settings' })
  .meta({ ref: 'wlan_auth' })

export type WlanAuth = z.infer<typeof WlanAuthSchema>

export const WlanBonjourSchema = z
  .object({
    additional_vlan_ids: z
      .array(z.int())
      .meta({
        description:
          'additional VLAN IDs (on the LAN side or from other WLANs) should we be forwarding bonjour queries/responses',
      }),
    enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to enable bonjour for this WLAN. Once enabled, limit_bcast is assumed true, allow_mdns is assumed false',
      })
      .exactOptional(),
    services: z
      .record(
        z.string(),
        z.object({
          disable_local: z
            .boolean()
            .default(false)
            .meta({
              description:
                'whether to prevent wireless clients to discover bonjour devices on the same WLAN',
            })
            .exactOptional(),
          radius_groups: z
            .array(z.string())
            .meta({
              description:
                'optional, if the service is further restricted for certain RADIUS groups',
            })
            .exactOptional(),
          scope: z
            .string()
            .meta({
              description:
                'how bonjour services should be discovered for the same WLAN, same_site (default) / same_map / same_ap',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'what services are allowed' }),
  })
  .meta({ description: 'bonjour gateway wlan settings' })
  .meta({ ref: 'wlan_bonjour' })

export type WlanBonjour = z.infer<typeof WlanBonjourSchema>

export const WlanCiscoCwaSchema = z
  .object({
    allowed_hostnames: z
      .array(z.string())
      .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
      .exactOptional(),
    allowed_subnets: z.array(z.string()).meta({ description: 'list of CIDRs' }).exactOptional(),
    blocked_subnets: z
      .array(z.string().meta({ examples: ['192.168.0.0/16'] }))
      .meta({ description: 'list of blocked CIDRs' })
      .exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      'Cisco CWA (central web authentication) required RADIUS with COA in order to work. See CWA: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/115732-central-web-auth-00.html\n',
  })
  .meta({ ref: 'wlan_cisco_cwa' })

export type WlanCiscoCwa = z.infer<typeof WlanCiscoCwaSchema>

export const WlanHotspot20Schema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'whether to enable hotspot 2.0 config' })
      .exactOptional(),
    operators: z
      .array(z.string())
      .meta({
        description:
          'list of operators to support, options: att, google, tmobile, charter, boingo, hughes_systique, single_digits, global_reach',
      })
      .exactOptional(),
    venue_name: z
      .string()
      .meta({ description: 'venue name, default is site name' })
      .exactOptional(),
  })
  .meta({ description: 'hostspot 2.0 wlan settings' })
  .meta({ ref: 'wlan_hotspot_20' })

export type WlanHotspot20 = z.infer<typeof WlanHotspot20Schema>

export const WlanPortalSchema = z
  .object({
    amazon_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'amazon OAuth2 client id. This is optional. If not provided, it will use a default one.',
      })
      .exactOptional(),
    amazon_client_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'amazon OAuth2 client secret. If amazon_client_id was provided, provide a correspoinding value. Else leave blank.',
      })
      .exactOptional(),
    amazon_email_domains: z
      .array(z.string())
      .meta({
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      })
      .exactOptional(),
    amazon_enabled: z
      .boolean()
      .meta({ description: 'whether amazon is enabled as a login method' })
      .exactOptional(),
    auth: z
      .enum(['none', 'email', 'external', 'sso'])
      .nullable()
      .default('none')
      .meta({ description: 'authentication scheme' })
      .exactOptional(),
    azure_client_id: z
      .string()
      .nullable()
      .meta({ description: 'azure active directory app client id' })
      .exactOptional(),
    azure_client_secret: z
      .string()
      .nullable()
      .meta({ description: 'azure active directory app client secret' })
      .exactOptional(),
    azure_enabled: z
      .boolean()
      .meta({ description: 'whether Azure Active Directory is enabled as a login method' })
      .exactOptional(),
    azure_tenant_id: z
      .string()
      .nullable()
      .meta({ description: 'azure active directory tenant id.' })
      .exactOptional(),
    broadnet_password: z
      .string()
      .meta({ description: 'when `sms_provider`==`broadnet`' })
      .exactOptional(),
    broadnet_sid: z
      .string()
      .meta({ description: 'when `sms_provider`==`broadnet`' })
      .exactOptional(),
    broadnet_user_id: z
      .string()
      .meta({ description: 'when `sms_provider`==`broadnet`' })
      .exactOptional(),
    bypass_when_cloud_down: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to bypass the guest portal when cloud not reachable (and apply the default policies)',
      })
      .exactOptional(),
    clickatell_api_key: z
      .string()
      .meta({ description: 'when `sms_provider`==`clickatell`' })
      .exactOptional(),
    cross_site: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to allow guest to roam between sites of same org without reauthentication',
      })
      .exactOptional(),
    email_enabled: z
      .boolean()
      .meta({
        description: 'whether email (access code verification) is enabled as a login method',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether guest portal is enabled' })
      .exactOptional(),
    expire: z
      .number()
      .default(1440)
      .meta({ description: 'how long to remain authorized, in minutes' })
      .exactOptional(),
    external_portal_url: z
      .string()
      .meta({
        description:
          'external portal URL (e.g. https://host/url) where we can append our query parameters to',
      })
      .exactOptional(),
    facebook_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'facebook OAuth2 app id. This is optional. If not provided, it will use a default one.',
      })
      .exactOptional(),
    facebook_client_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'facebook OAuth2 app secret. If facebook_client_id was provided, provide a correspoinding value. Else leave blank.',
      })
      .exactOptional(),
    facebook_email_domains: z
      .array(z.string())
      .meta({
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      })
      .exactOptional(),
    facebook_enabled: z
      .boolean()
      .meta({ description: 'whether facebook is enabled as a login method' })
      .exactOptional(),
    forward: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to forward the user to another URL after authorized' })
      .exactOptional(),
    forward_url: z
      .string()
      .nullable()
      .meta({ description: 'the URL to forward the user to' })
      .exactOptional(),
    google_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Google OAuth2 app id. This is optional. If not provided, it will use a default one.',
      })
      .exactOptional(),
    google_client_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'Google OAuth2 app secret. If google_client_id was provided, provide a correspoinding value. Else leave blank.',
      })
      .exactOptional(),
    google_email_domains: z
      .array(z.string())
      .meta({
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      })
      .exactOptional(),
    google_enabled: z
      .boolean()
      .meta({ description: 'whether google is enabled as login method' })
      .exactOptional(),
    gupshup_password: z
      .string()
      .meta({ description: 'when `sms_provider`==`gupshup`' })
      .exactOptional(),
    gupshup_userid: z
      .string()
      .meta({ description: 'when `sms_provider`==`gupshup`' })
      .exactOptional(),
    microsoft_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'microsoft 365 OAuth2 client id. This is optional. If not provided, it will use a default one.',
      })
      .exactOptional(),
    microsoft_client_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'microsoft 365 OAuth2 client secret. If microsoft_client_id was provided, provide a correspoinding value. Else leave blank.',
      })
      .exactOptional(),
    microsoft_email_domains: z
      .array(z.string())
      .meta({
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      })
      .exactOptional(),
    microsoft_enabled: z
      .boolean()
      .meta({ description: 'whether microsoft 365 is enabled as a login method' })
      .exactOptional(),
    passphrase_enabled: z
      .boolean()
      .meta({ description: 'whether password is enabled' })
      .exactOptional(),
    password: z.string().nullable().meta({ description: 'passphrase' }).exactOptional(),
    portal_allowed_hostnames: z
      .string()
      .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
      .exactOptional(),
    portal_allowed_subnets: z.string().meta({ description: 'list of CIDRs' }).exactOptional(),
    portal_api_secret: z
      .string()
      .meta({
        description:
          'api secret (auto-generated) that can be used to sign guest authorization requests',
      })
      .exactOptional(),
    portal_denied_hostnames: z
      .string()
      .meta({
        description:
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      })
      .exactOptional(),
    portal_image: z
      .string()
      .meta({ description: 'Url of portal background image' })
      .exactOptional(),
    portal_sso_url: z
      .string()
      .meta({ description: 'for SAML, this is used as the ACS URL' })
      .exactOptional(),
    predefined_sponsors_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'whether to show list of sponsor emails mentioned in `sponsors` object as a dropdown. If both `sponsor_notify_all` and `predefined_sponsors_enabled` are false, behaviour is acc to `sponsor_email_domains\\',
      })
      .exactOptional(),
    privacy: z.boolean().exactOptional(),
    puzzel_password: z
      .string()
      .meta({ description: 'when `sms_provider`==`puzzel`' })
      .exactOptional(),
    puzzel_service_id: z
      .string()
      .meta({ description: 'when `sms_provider`==`puzzel`' })
      .exactOptional(),
    puzzel_username: z
      .string()
      .meta({ description: 'when `sms_provider`==`puzzel`' })
      .exactOptional(),
    smsMessageFormat: z.string().exactOptional(),
    sms_enabled: z
      .boolean()
      .meta({ description: 'whether sms is enabled as a login method' })
      .exactOptional(),
    sms_provider: z
      .enum(['manual', 'twilio', 'broadnet', 'clickatell', 'puzzel', 'gupshup', 'telstra'])
      .default('manual')
      .exactOptional(),
    sponsor_auto_approve: z
      .boolean()
      .default(false)
      .meta({ description: 'if `sponsor_auto_approve`==`false' })
      .exactOptional(),
    sponsor_email_domains: z
      .array(z.string())
      .meta({
        description:
          'list of domain allowed for sponsor email. Required if `sponsor_enabled` is `true` and `sponsors` is empty.',
      })
      .exactOptional(),
    sponsor_enabled: z
      .boolean()
      .meta({ description: 'whether sponsor is enabled' })
      .exactOptional(),
    sponsor_link_validity_duration: z
      .string()
      .meta({
        description:
          'how long to remain valid sponsored guest request approve/deny link received in email, in minutes.',
      })
      .exactOptional(),
    sponsor_notify_all: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to notify all sponsors that are mentioned in `sponsors` object. Both `sponsor_notify_all` and `predefined_sponsors_enabled` should be true in order to notify sponsors. If true, email sent to 10 sponsors in no particular order.',
      })
      .exactOptional(),
    sponsors: z
      .record(z.string(), z.string())
      .meta({
        description:
          'object of allowed sponsors email with name. Required if `sponsor_enabled` is `true` and `sponsor_email_domains` is empty.',
      })
      .exactOptional(),
    sso_default_role: z
      .string()
      .meta({
        description:
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      })
      .exactOptional(),
    sso_forced_role: z.string().exactOptional(),
    sso_idp_cert: z
      .string()
      .meta({ description: 'IDP Cert (used to verify the signed response)' })
      .exactOptional(),
    sso_idp_sign_algo: z
      .string()
      .meta({ description: 'signing algorithm for SAML Assertion' })
      .exactOptional(),
    sso_idp_sso_url: z.string().meta({ description: 'IDP Single-Sign-On URL' }).exactOptional(),
    sso_issuer: z.string().meta({ description: 'IDP issuer URL' }).exactOptional(),
    sso_nameid_format: z.enum(['email', 'unspecified']).default('email').exactOptional(),
    telstra_client_id: z
      .string()
      .meta({ description: 'when `sms_provider`==`telstra`, Client ID provided by Telstra' })
      .exactOptional(),
    telstra_client_secret: z
      .string()
      .meta({ description: 'when `sms_provider`==`telstra`, Client secret provided by Telstra' })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'Url of portal background image thumbnail' })
      .exactOptional(),
    twilio_auth_token: z
      .string()
      .nullable()
      .meta({
        description: 'when `sms_provider`==`twilio`, Auth token account with twilio account',
      })
      .exactOptional(),
    twilio_phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'when `sms_provider`==`twilio`, Twilio phone number associated with the account. See example for accepted format.',
      })
      .exactOptional(),
    twilio_sid: z
      .string()
      .nullable()
      .meta({ description: 'when `sms_provider`==`twilio`, Account SID provided by Twilio' })
      .exactOptional(),
  })
  .meta({ description: 'portal wlan settings' })
  .meta({ ref: 'wlan_portal' })

export type WlanPortal = z.infer<typeof WlanPortalSchema>

export const WlanDataratesSchema = z
  .object({
    ht: z
      .string()
      .nullable()
      .meta({
        description:
          'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 00ff 00f0 001f limits HT rates to MCS 0-7 for 1 stream, MCS 4-7 for 2 stream (i.e. MCS 12-15), MCS 1-5 for 3 stream (i.e. MCS 16-20)',
      })
      .exactOptional(),
    legacy: z
      .array(z.string())
      .meta({
        description:
          'list of supported rates (IE=1) and extended supported rates (IE=50) for custom template, append ‘b’ at the end to indicate a rate being basic/mandatory. If `template`==`custom` is configured and legacy does not define at least one basic rate, it will use `no-legacy` default values',
      })
      .exactOptional(),
    min_rssi: z
      .int()
      .meta({ description: 'Minimum RSSI for client to connect, 0 means not enforcing' })
      .exactOptional(),
    template: z
      .string()
      .nullable()
      .meta({
        description:
          '* `no-legacy`: no 11b\n* `compatible`: all, like before, default setting that Broadcom/Atheros used\n* `legacy-only`: disable 802.11n and 802.11ac \n* `high-density`: no 11b, no low rates\n* `custom`: user defined',
      })
      .exactOptional(),
    vht: z
      .string()
      .meta({
        description:
          'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 03ff 01ff 00ff limits VHT rates to MCS 0-9 for 1 stream, MCS 0-8 for 2 streams, and MCS 0-7 for 3 streams.',
      })
      .exactOptional(),
  })
  .meta({ description: 'data rates wlan settings' })
  .meta({ ref: 'wlan_datarates' })

export type WlanDatarates = z.infer<typeof WlanDataratesSchema>

export const WlanSchema = z
  .object({
    acct_interim_interval: z
      .int()
      .min(0)
      .max(65535)
      .default(0)
      .meta({
        description:
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      })
      .exactOptional(),
    acct_servers: z
      .array(AcctServerSchema)
      .meta({
        description:
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
      })
      .exactOptional(),
    airwatch: WlanAirwatchSchema.exactOptional(),
    allow_ipv6_ndp: z
      .boolean()
      .default(true)
      .meta({
        description:
          'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
      })
      .exactOptional(),
    allow_mdns: z
      .boolean()
      .default(false)
      .meta({
        description:
          'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
      })
      .exactOptional(),
    allow_ssdp: z
      .boolean()
      .default(false)
      .meta({ description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP' })
      .exactOptional(),
    ap_ids: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'list of device ids' })
      .exactOptional(),
    app_limit: z
      .object({
        apps: z
          .object({})
          .meta({
            description:
              'map from app key to bandwidth in kbps. app key defined in Get Application List',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        wxtag_ids: z
          .object({})
          .meta({ description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps' })
          .exactOptional(),
      })
      .meta({ description: 'bandwidth limiting for apps (applies to up/down)' })
      .exactOptional(),
    app_qos: WlanAppQosSchema.exactOptional(),
    apply_to: z.enum(['site', 'wxtags', 'aps']).nullable().exactOptional(),
    arp_filter: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable smart arp filter' })
      .exactOptional(),
    auth: WlanAuthSchema.exactOptional(),
    auth_server_selection: z
      .enum(['ordered', 'unordered'])
      .nullable()
      .default('ordered')
      .meta({
        description: 'When ordered, AP will prefer and go back to the first server if possible',
      })
      .exactOptional(),
    auth_servers: z
      .array(AuthServerSchema)
      .meta({
        description:
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
      })
      .exactOptional(),
    auth_servers_nas_id: z
      .string()
      .nullable()
      .meta({
        description:
          'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
      })
      .exactOptional(),
    auth_servers_nas_ip: z
      .string()
      .nullable()
      .meta({ description: 'optional, NAS-IP-ADDRESS to use' })
      .exactOptional(),
    auth_servers_retries: z
      .int()
      .default(2)
      .meta({ description: 'radius auth session retries' })
      .exactOptional(),
    auth_servers_timeout: z
      .int()
      .default(5)
      .meta({ description: 'radius auth session timeout' })
      .exactOptional(),
    band: z
      .string()
      .meta({
        description: '`band` is deprecated and kept for backward compability. Use bands instead',
        deprecated: true,
      })
      .exactOptional(),
    band_steer: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable band_steering, this works only when band==both' })
      .exactOptional(),
    band_steer_force_band5: z
      .boolean()
      .default(false)
      .meta({ description: 'force dual-band capable client to connect to 5G' })
      .exactOptional(),
    bands: z
      .array(z.enum(['24', '5', '6']))
      .default(['24', '5'])
      .meta({ description: 'list of radios that the wlan should apply to' })
      .exactOptional(),
    block_blacklist_clients: z
      .boolean()
      .meta({ description: 'whether to block the clients in the blacklist (up to first 256 macs)' })
      .exactOptional(),
    bonjour: WlanBonjourSchema.exactOptional(),
    cisco_cwa: WlanCiscoCwaSchema.exactOptional(),
    client_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
    client_limit_down_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if downlink limiting per-client is enabled' })
      .exactOptional(),
    client_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
    client_limit_up_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if uplink limiting per-client is enabled' })
      .exactOptional(),
    coa_servers: z
      .array(CoaServerSchema)
      .nullable()
      .meta({ description: 'list of COA (change of authorization) servers, optional' })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    disable_11ax: z
      .boolean()
      .default(false)
      .meta({ description: 'some old WLAN drivers may not be compatible' })
      .exactOptional(),
    disable_ht_vht_rates: z
      .boolean()
      .default(false)
      .meta({ description: 'to disable ht or vht rates' })
      .exactOptional(),
    disable_uapsd: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable U-APSD' })
      .exactOptional(),
    disable_v1_roam_notify: z
      .boolean()
      .default(true)
      .meta({ description: 'disable sending v2 roam notification messages' })
      .exactOptional(),
    disable_v2_roam_notify: z
      .boolean()
      .default(false)
      .meta({ description: 'disable sending v2 roam notification messages' })
      .exactOptional(),
    disable_wmm: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable WMM' })
      .exactOptional(),
    dns_server_rewrite: z
      .object({
        enabled: z.boolean().exactOptional(),
        radius_groups: z
          .object({})
          .meta({ description: 'map between radius_group and the desired DNS server (IPv4 only)' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
      })
      .exactOptional(),
    dtim: z.int().default(2).exactOptional(),
    dynamic_psk: z
      .object({
        default_psk: z
          .string()
          .min(8)
          .max(63)
          .meta({
            description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
          })
          .exactOptional(),
        default_vlan_id: z.int().nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        source: z.enum(['radius', 'cloud_psks']).default('radius').exactOptional(),
        vlan_ids: z.array(z.int().min(1).max(4094).nullable()).exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
      })
      .exactOptional(),
    dynamic_vlan: z
      .object({
        default_vlan_id: z
          .int()
          .min(1)
          .max(4094)
          .nullable()
          .default(999)
          .meta({ description: 'vlan_id to use when there’s no match from RADIUS' })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable dynamic vlan' })
          .exactOptional(),
        local_vlan_ids: z
          .array(z.int().min(1).max(4094).nullable())
          .meta({ description: 'vlan_ids to be locally bridged' })
          .exactOptional(),
        type: z
          .enum(['standard', 'airespace-interface-name'])
          .nullable()
          .meta({
            description:
              'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
          })
          .exactOptional(),
        vlans: z
          .record(z.string(), z.string())
          .meta({
            description:
              'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'for 802.1x' })
      .exactOptional(),
    enable_local_keycaching: z
      .boolean()
      .default(false)
      .meta({ description: 'enable AP-AP keycaching via multicast' })
      .exactOptional(),
    enable_wireless_bridging: z
      .boolean()
      .meta({
        description:
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'if this wlan is enabled' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    hide_ssid: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to hide SSID in beacon' })
      .exactOptional(),
    hostname_ie: z
      .boolean()
      .default(false)
      .meta({ description: 'include hostname inside IE in AP beacons / probe responses' })
      .exactOptional(),
    hotspot20: WlanHotspot20Schema.exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    interface: z
      .enum(['all', 'eth0', 'eth1', 'eth2', 'eth3', 'wxtunnel', 'mxtunnel', 'site_mxedge'])
      .default('all')
      .meta({ description: 'where this WLAN will be connected to' })
      .exactOptional(),
    isolation: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to allow clients to talk to each other' })
      .exactOptional(),
    l2_isolation: z
      .boolean()
      .default(false)
      .meta({
        description: 'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
      })
      .exactOptional(),
    legacy_overds: z
      .boolean()
      .meta({
        description:
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
      })
      .exactOptional(),
    limit_bcast: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
      })
      .exactOptional(),
    limit_probe_response: z
      .boolean()
      .meta({ description: 'limit probe response base on some heuristic rules' })
      .exactOptional(),
    max_idletime: z
      .int()
      .min(60)
      .max(86400)
      .default(1800)
      .meta({ description: 'max idle time in seconds' })
      .exactOptional(),
    mist_nac: z
      .object({
        enabled: z
          .boolean()
          .meta({
            description:
              'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
          })
          .exactOptional(),
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mxtunnel: z
      .object({})
      .meta({
        description:
          'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
      })
      .exactOptional(),
    mxtunnel_id: z
      .uuid()
      .nullable()
      .meta({ description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel' })
      .exactOptional(),
    mxtunnel_name: z
      .string()
      .nullable()
      .default('default')
      .meta({
        description:
          'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
      })
      .exactOptional(),
    no_static_dns: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to only allow client to use DNS that we’ve learned from DHCP response',
      })
      .exactOptional(),
    no_static_ip: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to only allow client that we’ve learned from DHCP exchange to talk',
      })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    portal: WlanPortalSchema.exactOptional(),
    portal_allowed_hostnames: z
      .array(z.string())
      .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
      .exactOptional(),
    portal_allowed_subnets: z
      .array(z.string())
      .meta({ description: 'list of CIDRs' })
      .exactOptional(),
    portal_api_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'api secret (auto-generated) that can be used to sign guest authorization requests',
      })
      .exactOptional(),
    portal_denied_hostnames: z
      .array(z.string())
      .meta({
        description:
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      })
      .exactOptional(),
    portal_image: z
      .url()
      .nullable()
      .meta({ description: 'Url of portal background image' })
      .exactOptional(),
    portal_sso_url: z.string().nullable().exactOptional(),
    portal_template_url: z
      .string()
      .nullable()
      .meta({
        description:
          'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
      })
      .exactOptional(),
    qos: z
      .object({
        class: z
          .enum(['background', 'best_effort', 'video', 'voice'])
          .default('best_effort')
          .exactOptional(),
        overwrite: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to overwrite QoS' })
          .exactOptional(),
      })
      .exactOptional(),
    radsec: RadsecSchema.exactOptional(),
    rateset: z
      .object({
        '5': WlanDataratesSchema.exactOptional(),
        '24': WlanDataratesSchema.exactOptional(),
      })
      .exactOptional(),
    roam_mode: z.enum(['none', 'NONE', 'OKC', '11r']).nullable().default('none').exactOptional(),
    schedule: z
      .object({
        enabled: z.boolean().default(false).exactOptional(),
        hours: z
          .object({})
          .meta({
            description:
              'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
          })
          .exactOptional(),
      })
      .meta({ description: 'WLAN operating schedule, default is disabled' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    sle_excluded: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to exclude this WLAN from SLE metrics' })
      .exactOptional(),
    ssid: z.string().meta({ description: 'the name of the SSID' }),
    template_id: z.uuid().nullable().exactOptional(),
    thumbnail: z
      .url()
      .nullable()
      .meta({ description: 'Url of portal background image thumbnail' })
      .exactOptional(),
    use_eapol_v1: z
      .boolean()
      .default(false)
      .meta({
        description:
          'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
      })
      .exactOptional(),
    vlan_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if vlan tagging is enabled' })
      .exactOptional(),
    vlan_id: z.int().min(1).max(4094).nullable().exactOptional(),
    vlan_ids: z
      .array(z.int().min(1).max(4094).nullable())
      .meta({ description: 'list of VLAN ids' })
      .exactOptional(),
    vlan_pooling: z
      .boolean()
      .default(false)
      .meta({
        description:
          'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
      })
      .exactOptional(),
    wlan_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
    wlan_limit_down_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if downlink limiting for whole wlan is enabled' })
      .exactOptional(),
    wlan_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
    wlan_limit_up_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if uplink limiting for whole wlan is enabled' })
      .exactOptional(),
    wxtag_ids: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'list of wxtag_ids' })
      .exactOptional(),
    wxtunnel_id: z
      .string()
      .nullable()
      .meta({ description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel' })
      .exactOptional(),
    wxtunnel_remote_id: z
      .string()
      .nullable()
      .meta({ description: 'when `interface`=`wxtunnel`, remote tunnel identifier' })
      .exactOptional(),
  })
  .meta({
    description:
      'WLAN\n\n**Note**: portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
  })
  .meta({ ref: 'wlan' })

export type Wlan = z.infer<typeof WlanSchema>

export const SecpolicySchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    wlans: z
      .array(WlanSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({
    description:
      'Security Policy is designed to audit / catch discripancies between “what’s intended to be running” versus “what’s actually running” in a network. Many big organizations have separated Security and IT team (for good reasons). Each site can be assigned a security policy. Whenever an AP is provisioned, the configuration will be checked against the security policy. Any violations will be flagged in Device Config History where you can search for the when and where the violation occurs.',
  })
  .meta({ ref: 'secpolicy' })

export type Secpolicy = z.infer<typeof SecpolicySchema>

export const ServiceSchema = z
  .object({
    addresses: z
      .array(z.string())
      .meta({
        description:
          'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
      })
      .exactOptional(),
    app_caetgories: z
      .array(z.string())
      .meta({
        description:
          'list of application categories are available through /api/v1/const/app_categories',
      })
      .exactOptional(),
    apps: z
      .array(z.string())
      .meta({
        description:
          'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
      })
      .exactOptional(),
    created_time: z.int().meta({ readOnly: true }).exactOptional(),
    description: z.string().exactOptional(),
    dscp: z.int().meta({ description: 'when `traffic_type`==`custom`' }).exactOptional(),
    failover_policy: z.enum(['revertable', 'non-revertable']).default('revertable').exactOptional(),
    hostnames: z.array(z.string()).meta({ description: 'if `type`==`custom`' }).exactOptional(),
    id: z.uuid().exactOptional(),
    max_jitter: z
      .int()
      .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
      .exactOptional(),
    max_latency: z
      .string()
      .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
      .exactOptional(),
    max_loss: z
      .int()
      .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
      .exactOptional(),
    modified_time: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    sle_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable measure SLE' })
      .exactOptional(),
    specs: z
      .array(
        z.object({
          port_range: z.int().exactOptional(),
          protocol: z
            .string()
            .default('any')
            .meta({
              description:
                '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
            })
            .exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'when `type`==`addresses` or `type`==`hostnames`' })
      .exactOptional(),
    traffic_class: z
      .enum(['best_effort', 'high', 'medium', 'low'])
      .default('best_effort')
      .meta({ description: 'when `traffic_type`==`custom`' })
      .exactOptional(),
    traffic_type: z
      .string()
      .default('data_best_effort')
      .meta({
        description:
          "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
      })
      .exactOptional(),
    type: z.enum(['app', 'app_categories', 'custom']).default('custom').exactOptional(),
    vpn_name: z.enum(['addresses', 'apps', 'local', 'hostname']).exactOptional(),
  })
  .meta({ description: 'WIP' })
  .meta({ ref: 'service' })

export type Service = z.infer<typeof ServiceSchema>

export const ServicePolicySchema = z
  .object({
    action: z.enum(['allow', 'deny']).default('allow'),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_id: z.string().meta({ readOnly: true }).exactOptional(),
    services: z.array(z.string()),
    tenants: z.array(z.string()),
  })
  .meta({ description: '' })
  .meta({ ref: 'service_policy' })

export type ServicePolicy = z.infer<typeof ServicePolicySchema>

export const SiteSchema = z
  .object({
    '': z.uuid().meta({ description: 'Site Template ID' }).exactOptional(),
    address: z
      .string()
      .meta({
        description: 'full address of the site',
        examples: ['1601 S. Deanza Blvd., Cupertino, CA, 95014'],
      })
      .exactOptional(),
    alarmtemplate_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
        examples: ['684dfc5c-fe77-2290-eb1d-ef3d677fe168'],
      })
      .exactOptional(),
    aptemplate_id: z
      .string()
      .meta({
        description: 'AP Template ID, used by APs',
        examples: ['16bdf952-ade2-4491-80b0-85ce506c760b'],
      })
      .exactOptional(),
    country_code: z
      .string()
      .meta({
        description: 'country code for the site (for AP config generation), in two-character',
        examples: ['US'],
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    gatewaytemplate_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Gateway Template ID, used by gateways',
        examples: ['6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f'],
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    latlng: z
      .object({
        lat: z
          .number()
          .meta({ description: 'latitude', examples: [37.295833] })
          .exactOptional(),
        lng: z
          .number()
          .meta({ description: 'longitude', examples: [-122.032946] })
          .exactOptional(),
      })
      .meta({ description: 'site location' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ examples: ['Mist Office'] }),
    networktemplate_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Network Template ID, this takes precedence over Site Settings',
        examples: ['12ae9bd2-e0ab-107b-72e8-a7a005565ec2'],
      })
      .exactOptional(),
    notes: z.string().meta({ description: 'optional, any notes about the site' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    rftemplate_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'RF Template ID, this takes precedence over Site Settings',
        examples: ['bb8a9017-1e36-5d6c-6f2b-551abe8a76a2'],
      })
      .exactOptional(),
    secpolicy_id: z
      .uuid()
      .nullable()
      .meta({ description: 'SecPolicy ID', examples: ['3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef'] })
      .exactOptional(),
    sitegroup_ids: z
      .array(z.uuid())
      .meta({ description: 'sitegroups this site belongs to' })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: 'Timezone the site is at', examples: ['America/Los_Angeles'] })
      .exactOptional(),
  })
  .meta({ description: 'Site' })
  .meta({ ref: 'site' })

export type Site = z.infer<typeof SiteSchema>

export const SiteAutoUpgradeSchema = z
  .object({
    custom_versions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'custom versions for different models. The property key is the model name (e.g. "AP41")',
      })
      .exactOptional(),
    day_of_week: z
      .enum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', ''])
      .nullable()
      .exactOptional(),
    enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether auto upgrade should happen (Note that Mist may auto-upgrade if the version is not supported)',
      })
      .exactOptional(),
    time_of_day: z
      .string()
      .meta({
        description:
          'any / HH:MM (24-hour format), upgrade will happen within up to 1-hour from this time',
      })
      .exactOptional(),
    version: z
      .enum(['beta', 'stable', 'custom'])
      .default('stable')
      .meta({ description: 'desired version' })
      .exactOptional(),
  })
  .meta({ description: 'Auto Upgrade Settings' })
  .meta({ ref: 'site_auto_upgrade' })

export type SiteAutoUpgrade = z.infer<typeof SiteAutoUpgradeSchema>

export const SiteEngagementSchema = z
  .object({
    dwell_tag_names: z.object({
      bounce: z.string(),
      engaged: z.string(),
      passerby: z.string(),
      stationed: z.string(),
    }),
    dwell_tags: z
      .object({
        bounce: z.string().nullable().exactOptional(),
        engaged: z.string().nullable().exactOptional(),
        passerby: z.string().nullable().exactOptional(),
        stationed: z.string().nullable().exactOptional(),
      })
      .meta({
        description:
          'add tags to visits within the duration (in seconds), available tags (passerby, bounce, engaged, stationed)',
      })
      .exactOptional(),
    hours: z
      .object({
        fri: z.string().exactOptional(),
        mon: z.string().exactOptional(),
        sta: z.string().exactOptional(),
        sun: z.string().exactOptional(),
        thu: z.string().exactOptional(),
        tue: z.string().exactOptional(),
        wed: z.string().exactOptional(),
      })
      .meta({
        description:
          'hours of operation filter, the available days (mon, tue, wed, thu, fri, sat, sun). \n\n**Note**: If the dow is not defined then it’s treated as 00:00-23:59.',
      })
      .exactOptional(),
    max_dwell: z
      .int()
      .max(68400)
      .default(43200)
      .meta({ description: 'max time, default is 43200(12h), max is 68400 (18h)' })
      .exactOptional(),
    min_dwell: z.int().min(0).meta({ description: 'min time' }).exactOptional(),
  })
  .meta({
    description:
      '**Note**: if hours does not exist, it’s treated as everyday of the week, 00:00-23:59. Currently we don’t allow multiple ranges for the same day\n\n**Note**: default values for `dwell_tags`: passerby (1,300) bounce (301, 14400) engaged (14401, 28800) stationed (28801, 42000)\n\n**Note**: default values for `dwell_tag_names`: passerby = “Passerby”, bounce = “Visitor”, engaged = “Associates”, stationed = “Assets”',
  })
  .meta({ ref: 'site_engagement' })

export type SiteEngagement = z.infer<typeof SiteEngagementSchema>

export const SiteGatewaySchema = z
  .object({
    admin_sshkeys: z
      .array(z.string())
      .meta({ description: 'for SSR only, as direct root access is not allowed' })
      .exactOptional(),
    app_probing: z
      .object({
        apps: z.array(z.string()).exactOptional(),
        custom_apps: z
          .array(
            z.object({
              app_type: z.string().exactOptional(),
              hostname: z.array(z.string()).exactOptional(),
              name: z.string().exactOptional(),
              protocol: z.enum(['http', 'tcp', 'udp']).default('http').exactOptional(),
            }),
          )
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
      })
      .exactOptional(),
    app_usage: z
      .boolean()
      .meta({ description: 'consumes uplink bandwidth, requires WA license' })
      .exactOptional(),
    config_revert_timer: z
      .number()
      .min(1)
      .max(30)
      .default(10)
      .meta({ description: 'he rollback timer for commit confirmed' })
      .exactOptional(),
    probe_hosts: z.array(z.string()).exactOptional(),
    root_password: z.string().meta({ description: 'for SRX only' }).exactOptional(),
    security_log_source_address: z.string().exactOptional(),
    security_log_source_interface: z.string().exactOptional(),
  })
  .meta({ description: 'Gateway Site settings' })
  .meta({ ref: 'site_gateway' })

export type SiteGateway = z.infer<typeof SiteGatewaySchema>

export const SiteMxtunnelSchema = z
  .object({
    ap_subnets: z
      .array(z.string())
      .meta({ description: 'list of subnets where we allow AP to establish Mist Tunnels from' })
      .exactOptional(),
    clusters: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          tunterm_hosts: z.array(z.string()).exactOptional(),
        }),
      )
      .meta({ description: 'for AP, how to connect to tunterm or radsecproxy' })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    hello_interval: z
      .int()
      .min(1)
      .max(300)
      .default(60)
      .meta({
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries',
      })
      .exactOptional(),
    hello_retries: z.int().min(2).max(30).default(7).exactOptional(),
    hosts: z
      .array(z.string())
      .meta({
        description:
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mtu: z
      .int()
      .min(0)
      .max(1500)
      .default(0)
      .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    protocol: z.enum(['udp', 'ip']).exactOptional(),
    radsec: z
      .object({
        acct_servers: z.array(AcctServerSchema).exactOptional(),
        auth_servers: z.array(AuthServerSchema).exactOptional(),
        enabled: z.boolean().exactOptional(),
        use_mxedge: z.boolean().exactOptional(),
      })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vlan_ids: z
      .array(z.union([z.int(), z.string()]))
      .meta({ description: 'list of vlan_ids that will be use' })
      .exactOptional(),
  })
  .meta({ description: 'Site MxTunnel' })
  .meta({ ref: 'site_mxtunnel' })

export type SiteMxtunnel = z.infer<typeof SiteMxtunnelSchema>

export const SiteOccupancyAnalyticsSchema = z
  .object({
    assets_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'indicate whether named BLE assets should be included in the zone occupancy calculation',
      })
      .exactOptional(),
    clients_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'indicate whether connected WiFi clients should be included in the zone occupancy calculation',
      })
      .exactOptional(),
    min_duration: z.int().default(3000).meta({ description: 'minimum duration' }).exactOptional(),
    sdkclients_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'indicate whether SDK clients should be included in the zone occupancy calculation',
      })
      .exactOptional(),
    unconnected_clients_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'indicate whether unconnected WiFi clients should be included in the zone occupancy calculation',
      })
      .exactOptional(),
  })
  .meta({ description: 'Occupancy Analytics settings' })
  .meta({ ref: 'site_occupancy_analytics' })

export type SiteOccupancyAnalytics = z.infer<typeof SiteOccupancyAnalyticsSchema>

export const SiteRogueSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'whether or not rogue detection is enabled' })
      .exactOptional(),
    honeypot_enabled: z
      .boolean()
      .meta({ description: 'whether or not honeypot detection is enabled' })
      .exactOptional(),
    min_duration: z
      .int()
      .max(59)
      .default(10)
      .meta({ description: 'minimum duration for a bssid to be considered rogue' })
      .exactOptional(),
    min_rssi: z
      .int()
      .min(-85)
      .default(-80)
      .meta({
        description: 'minimum RSSI for an AP to be considered rogue (ignoring APs that’s far away)',
      })
      .exactOptional(),
    whitelisted_bssids: z
      .array(z.string())
      .meta({
        description:
          'list of BSSIDs to whitelist. Ex: "cc-:8e-:6f-:d4-:bf-:16", "cc-8e-6f-d4-bf-16", "cc-73-*", "cc:82:*"',
      })
      .exactOptional(),
    whitelisted_ssids: z
      .array(z.string())
      .meta({ description: 'list of SSIDs to whitelist' })
      .exactOptional(),
  })
  .meta({ description: 'Rogue site settings' })
  .meta({ ref: 'site_rogue' })

export type SiteRogue = z.infer<typeof SiteRogueSchema>

export const SiteSsrSchema = z
  .object({
    conductor_hosts: z
      .array(z.string().meta({ examples: ['"1.1.1.1", "2.2.2.2"'] }))
      .exactOptional(),
    disable_stats: z.boolean().exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'site_ssr' })

export type SiteSsr = z.infer<typeof SiteSsrSchema>

export const SiteSwitchSchema = z
  .object({
    ap_affinity_threshold: z
      .int()
      .default(10)
      .meta({
        description:
          'ap_affinity_threshold ap_affinity_threshold can be added as a field under site/setting. By default this value is set to 12. If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
      })
      .exactOptional(),
    config_revert_timer: z
      .number()
      .min(1)
      .max(30)
      .default(10)
      .meta({ description: 'the rollback timer for commit confirmed' })
      .exactOptional(),
    dhcp_option_fqdn: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable to provide the FQDN with DHCP option 81' })
      .exactOptional(),
    mxedge_proxy_host: z.string().exactOptional(),
    mxedge_proxy_port: z.int().default(2222).exactOptional(),
    protect_re: z
      .object({
        allowed_services: z
          .array(z.string().meta({ examples: ['["snmp", "icmp"]'] }))
          .meta({ description: "optionally, services we'll allow" })
          .exactOptional(),
        custom: z
          .array(
            z.object({
              port_range: z
                .string()
                .min(0)
                .max(6553)
                .meta({ description: 'matched dst port, `0` means any' })
                .exactOptional(),
              protocol: z.enum(['tcp', 'udp', 'icmp', 'any']).default('any').exactOptional(),
              subnets: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'when enabled, all traffic that is not essential to our operation will be dropped\ne.g. ntp / dns / traffic to mist will be allowed by default',
          })
          .exactOptional(),
        trusted_hosts: z
          .array(z.string().meta({ examples: ['["10.242.3.0/24"]'] }))
          .meta({
            description:
              "when `enabled`==`true`, all traffic that is not essential to our operation will be dropped (e.g. if dhcpd is enabled, we'll make sure it works)",
          })
          .exactOptional(),
      })
      .meta({ description: 'restrict inbound-traffic to host  (draft)' })
      .exactOptional(),
    root_password: z.string().exactOptional(),
    use_mxedge_proxy: z.boolean().meta({ description: 'to use mxedge as proxy' }).exactOptional(),
  })
  .meta({ description: 'Switch site settings' })
  .meta({ ref: 'site_switch' })

export type SiteSwitch = z.infer<typeof SiteSwitchSchema>

export const SiteWidsSchema = z
  .object({
    repeated_auth_failures: z
      .object({
        duration: z
          .number()
          .meta({
            description:
              'window where a trigger will be detected and action to be taken (in seconds)',
          })
          .exactOptional(),
        threshold: z.int().meta({ description: 'count of events to trigger' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'WIDS site settings' })
  .meta({ ref: 'site_wids' })

export type SiteWids = z.infer<typeof SiteWidsSchema>

export const SiteWifiSchema = z
  .object({
    cisco_enabled: z.boolean().exactOptional(),
    disable_11k: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable 11k' })
      .exactOptional(),
    disable_radios_when_power_constrained: z.boolean().exactOptional(),
    enable_arp_spoof_check: z
      .boolean()
      .default(false)
      .meta({ description: 'when proxy_arp is enabled, check for arp spoofing.' })
      .exactOptional(),
    enable_channel_144: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to enable channel 144 (some older clients may not support it)',
      })
      .exactOptional(),
    enable_shared_radio_scanning: z.boolean().exactOptional(),
    enable_vna: z
      .boolean()
      .default(false)
      .meta({ description: 'enable Virtual Network Assistant (using SUB-VNA license)' })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'enable WIFI feature (using SUB-MAN license)' })
      .exactOptional(),
    locate_connected: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to locate connected clients' })
      .exactOptional(),
    locate_unconnected: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to locate unconnected clients' })
      .exactOptional(),
    mesh_allow_dfs: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to allow Mesh to use DFS channels. For DFS channels, Remote Mesh AP would have to do CAC when scanning for new Base AP, which is slow and will distrupt the connection. If roaming is desired, keep it disabled.',
      })
      .exactOptional(),
    mesh_enable_crm: z
      .boolean()
      .meta({ description: 'used to enable/disable CRM' })
      .exactOptional(),
    mesh_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable Mesh feature for the site' })
      .exactOptional(),
    mesh_psk: z
      .string()
      .meta({
        description: 'optional passphrase of mesh networking, default is generated randomly',
      })
      .exactOptional(),
    mesh_ssid: z
      .string()
      .meta({ description: 'optional ssid of mesh networking, default is based on site_id' })
      .exactOptional(),
    proxy_arp: z
      .enum(['default', 'enabled', 'disabled'])
      .meta({ description: 'default / enabled / disabled' })
      .exactOptional(),
  })
  .meta({ description: 'Wi-Fi site settings' })
  .meta({ ref: 'site_wifi' })

export type SiteWifi = z.infer<typeof SiteWifiSchema>

export const SiteZoneOccupancyAlertSchema = z
  .object({
    email_notifiers: z
      .array(z.string())
      .meta({
        description:
          'list of email addresses to send email notifications when the alert threshold is reached',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'indicate whether zone occupancy alert is enabled for the site' })
      .exactOptional(),
    threshold: z
      .int()
      .min(0)
      .max(30)
      .default(5)
      .meta({
        description:
          'sending zone-occupancy-alert webhook message only if a zone stays non-compliant (i.e. actual occupancy > occupancy_limit) for a minimum duration specified in the threshold, in minutes',
      })
      .exactOptional(),
  })
  .meta({ description: 'Zone Occupancy alert site settings' })
  .meta({ ref: 'site_zone_occupancy_alert' })

export type SiteZoneOccupancyAlert = z.infer<typeof SiteZoneOccupancyAlertSchema>

export const SiteSettingSchema = z
  .object({
    additional_config_cmds: z
      .array(z.string())
      .meta({ description: 'additional CLI commands to append to the generated switches config ' })
      .exactOptional(),
    analytic: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'enable Advanced Analytic feature (using SUB-ANA license)' })
          .exactOptional(),
      })
      .exactOptional(),
    ap_matching: z
      .object({
        enabled: z.boolean().exactOptional(),
        rules: z
          .array(
            z.object({
              match_model: z.string().exactOptional(),
              name: z.string().exactOptional(),
              port_config: z
                .record(z.string(), ApPortConfigSchema)
                .meta({ description: 'The property key is the interface(s) (e.g. "eth1,eth2")' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    ap_port_config: z
      .object({
        model_specific: z
          .record(
            z.string(),
            z
              .record(z.string(), ApPortConfigSchema)
              .meta({ description: 'the property key is the interface(s) (e.g. "eth1,eth2")' }),
          )
          .meta({ description: 'the property key is the AP model (e.g "AP32")' })
          .exactOptional(),
      })
      .exactOptional(),
    auto_placement: z
      .object({
        orientation: z.number().exactOptional(),
        x: z.number().exactOptional(),
        y: z.number().exactOptional(),
      })
      .meta({
        description: "if we're able to determine its x/y/orientation, this will be populated",
      })
      .exactOptional(),
    auto_preemption: AutoPreemptionSchema.exactOptional(),
    auto_upgrade: SiteAutoUpgradeSchema.exactOptional(),
    blacklist_url: z.string().meta({ readOnly: true }).exactOptional(),
    ble_config: ApBleSchema.exactOptional(),
    config_auto_revert: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable ap auto config revert' })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    device_updown_threshold: z
      .int()
      .min(0)
      .max(30)
      .default(0)
      .meta({
        description:
          'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
      })
      .exactOptional(),
    dns_servers: z.array(z.string()).meta({ description: 'list of NTP servers' }).exactOptional(),
    dns_suffix: z.array(z.string()).meta({ description: 'list of NTP servers' }).exactOptional(),
    enable_channel_144: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to enable channel 144 (some older clients may not support it)',
      })
      .exactOptional(),
    engagement: SiteEngagementSchema.exactOptional(),
    evpn_options: JunosEvpnOptionsSchema.exactOptional(),
    flags: z
      .record(z.string(), z.string())
      .meta({ description: 'name/val pair objects for location engine to use' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    gateway_additional_config_cmds: z
      .array(z.string())
      .meta({
        description:
          'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
      })
      .exactOptional(),
    gateway_mgmt: SiteGatewaySchema.exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    led: ApLedSchema.exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mxedge: z
      .object({
        mist_das: MxedgeDasSchema.exactOptional(),
        radsec: MxclusterRadsecSchema.exactOptional(),
      })
      .meta({ description: 'site mist edges form a cluster of radsecproxy servers' })
      .exactOptional(),
    mxedge_mgmt: MxedgeMgmtSchema.exactOptional(),
    mxtunnels: SiteMxtunnelSchema.exactOptional(),
    networks: z
      .record(z.string(), JunosNetworksSchema)
      .meta({ description: 'the property key is the network name' })
      .exactOptional(),
    ntp_servers: z.array(z.string()).meta({ description: 'list of NTP servers' }).exactOptional(),
    occupancy: SiteOccupancyAnalyticsSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ospf_areas: z
      .record(z.string(), JunosOspfAreasSchema)
      .meta({ description: 'the property key is the OSPF area' })
      .exactOptional(),
    persist_config_on_device: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to store the config on AP' })
      .exactOptional(),
    port_usages: z
      .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
        ),
      )
      .meta({ description: 'the property key is the port usage name' })
      .exactOptional(),
    proxy: z
      .object({ url: z.string().exactOptional() })
      .meta({ description: 'Proxy Configuration for APs and Site Edges to talk to Mist' })
      .exactOptional(),
    radio_config: ApRadioSchema.exactOptional(),
    radius_config: JunosRadiusConfigSchema.exactOptional(),
    remote_syslog: RemoteSyslogSchema.exactOptional(),
    report_gatt: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
      })
      .exactOptional(),
    rogue: SiteRogueSchema.exactOptional(),
    rtsa: z
      .object({
        app_waking: z.boolean().default(false).exactOptional(),
        disable_dead_reckoning: z.boolean().exactOptional(),
        disable_pressure_sensor: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        track_asset: z.boolean().meta({ description: 'asset tracking related' }).exactOptional(),
      })
      .meta({ description: 'managed mobility' })
      .exactOptional(),
    simple_alert: SimpleAlertSchema.exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    skyatp: z
      .object({
        enabled: z.boolean().exactOptional(),
        send_ip_mac_mapping: z.boolean().exactOptional(),
      })
      .exactOptional(),
    srx_app: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
    ssh_keys: z
      .array(z.string())
      .meta({
        description:
          'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
      })
      .exactOptional(),
    ssr: SiteSsrSchema.exactOptional(),
    status_portal: z
      .object({
        enabled: z.boolean().exactOptional(),
        hostnames: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    switch_matching: z
      .object({
        additional_config_cmds: z
          .array(z.string())
          .meta({
            description:
              'additional CLI commands to append if this rule matches\nNOTE: no check is done',
          })
          .exactOptional(),
        enabled: z.boolean().default(false).exactOptional(),
        rules: z
          .array(
            z.object({
              additionalProperty: z
                .string()
                .meta({
                  description:
                    'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
                })
                .exactOptional(),
              match_model: z.string().exactOptional(),
              name: z.string().exactOptional(),
              port_config: z
                .record(z.string(), z.object({ usage: z.string().exactOptional() }))
                .meta({
                  description:
                    'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    switch_mgmt: SiteSwitchSchema.exactOptional(),
    track_anonymous_devices: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
      })
      .exactOptional(),
    tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
    tunterm_monitoring_disabled: z.boolean().exactOptional(),
    vars: z
      .record(z.string(), z.string().meta({ description: 'the property key is the var name' }))
      .exactOptional(),
    vna: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
          })
          .exactOptional(),
      })
      .exactOptional(),
    vrf_instances: z
      .record(z.string(), JunosVrfInstanceSchema)
      .meta({ description: 'the property key is the network name' })
      .exactOptional(),
    vrrp_groups: z
      .record(z.string(), JunosVrrpGroupSchema)
      .meta({ description: 'the property key is the vrrp group' })
      .exactOptional(),
    wan_vna: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
    watched_station_url: z.string().meta({ readOnly: true }).exactOptional(),
    whitelist_url: z.string().meta({ readOnly: true }).exactOptional(),
    wids: SiteWidsSchema.exactOptional(),
    wifi: SiteWifiSchema.exactOptional(),
    wired_vna: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
    zone_occupancy_alert: SiteZoneOccupancyAlertSchema.exactOptional(),
  })
  .meta({ description: 'Site Settings' })
  .meta({ ref: 'site_setting' })

export type SiteSetting = z.infer<typeof SiteSettingSchema>

export const SitegroupSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_ids: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'Sites Group' })
  .meta({ ref: 'sitegroup' })

export type Sitegroup = z.infer<typeof SitegroupSchema>

export const SitetemplateSchema = z
  .object({
    auto_upgrade: z
      .object({
        day_of_week: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        time_of_day: z.string().exactOptional(),
        version: z.string().exactOptional(),
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    vars: z
      .object({ SSID_STR: z.string().exactOptional(), VLAN_ID: z.string().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'sitetemplate' })

export type Sitetemplate = z.infer<typeof SitetemplateSchema>

export const SleClassifierSummarySchema = z
  .object({
    classifier: z.object({
      impact: z.object({ num_aps: z.number(), num_users: z.number() }),
      interval: z.number(),
      name: z.string().min(1),
      samples: z.object({
        degraded: z.array(z.number()),
        duration: z.array(z.number()),
        total: z.array(z.number()),
      }),
      x_label: z.string().min(1),
      y_label: z.string().min(1),
    }),
    end: z.number(),
    failures: z.array(z.object({})),
    impact: z.object({
      num_aps: z.number(),
      num_users: z.number(),
      total_aps: z.number(),
      total_users: z.number(),
    }),
    metric: z.string().min(1),
    start: z.number(),
  })
  .meta({ description: '' })
  .meta({ ref: 'sle_classifier_summary' })

export type SleClassifierSummary = z.infer<typeof SleClassifierSummarySchema>

export const SleHistogramSchema = z
  .object({
    data: z
      .array(z.object({ range: z.array(z.number().nullable()).exactOptional(), value: z.number() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    end: z.number(),
    metric: z.string().min(1),
    start: z.number(),
    x_label: z.string().min(1),
    y_label: z.string().min(1),
  })
  .meta({ description: '' })
  .meta({ ref: 'sle_histogram' })

export type SleHistogram = z.infer<typeof SleHistogramSchema>

export const SleImpactSummarySchema = z
  .object({
    ap: z
      .array(
        z.object({
          ap_mac: z.string().min(1),
          degraded: z.number(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    band: z
      .array(
        z.object({
          band: z.string().min(1),
          degraded: z.number(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    classifier: z.string(),
    device_os: z
      .array(
        z.object({
          degraded: z.number(),
          device_os: z.string(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    device_type: z
      .array(
        z.object({
          degraded: z.number(),
          device_type: z.string(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    end: z.number(),
    failure: z.string(),
    metric: z.string().min(1),
    start: z.number(),
    wlan: z
      .array(
        z.object({
          degraded: z.number(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
          wlan_id: z.string().min(1),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: '' })
  .meta({ ref: 'sle_impact_summary' })

export type SleImpactSummary = z.infer<typeof SleImpactSummarySchema>

export const SleImpactedApplicationsSchema = z
  .object({
    apps: z
      .array(
        z.object({
          app: z.string().exactOptional(),
          degraded: z.int().exactOptional(),
          duration: z.int().exactOptional(),
          name: z.string().exactOptional(),
          threshold: z.int().exactOptional(),
          total: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    classifier: z.string().exactOptional(),
    end: z.int().exactOptional(),
    failure: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    metric: z.string().exactOptional(),
    page: z.int().exactOptional(),
    start: z.int().exactOptional(),
    total_count: z.int().exactOptional(),
  })
  .meta({ ref: 'sle_impacted_applications' })

export type SleImpactedApplications = z.infer<typeof SleImpactedApplicationsSchema>

export const SleImpactedApsSchema = z
  .object({
    aps: z
      .array(
        z.object({
          ap_mac: z.string().min(1),
          degraded: z.number(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    classifier: z.string(),
    end: z.number(),
    failure: z.string(),
    limit: z.number(),
    metric: z.string().min(1),
    page: z.number(),
    start: z.number(),
    total_count: z.number(),
  })
  .meta({ description: '' })
  .meta({ ref: 'sle_impacted_aps' })

export type SleImpactedAps = z.infer<typeof SleImpactedApsSchema>

export const SleImpactedChassisSchema = z
  .object({
    chassis: z
      .array(
        z.object({
          chassis: z.string().exactOptional(),
          degraded: z.number().exactOptional(),
          duration: z.number().exactOptional(),
          role: z.string().exactOptional(),
          switch_mac: z.string().exactOptional(),
          switch_name: z.string().exactOptional(),
          total: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    classifier: z.string().exactOptional(),
    end: z.int().exactOptional(),
    failure: z.string().exactOptional(),
    limit: z.int().exactOptional(),
    metric: z.string().exactOptional(),
    page: z.int().exactOptional(),
    start: z.int().exactOptional(),
    total_count: z.int().exactOptional(),
  })
  .meta({ ref: 'sle_impacted_chassis' })

export type SleImpactedChassis = z.infer<typeof SleImpactedChassisSchema>

export const SleImpactedClientsSchema = z
  .object({
    classifier: z.string().exactOptional(),
    clients: z
      .array(
        z.object({
          degraded: z.int().exactOptional(),
          duration: z.int().exactOptional(),
          mac: z.string().exactOptional(),
          name: z.string().exactOptional(),
          switches: z
            .array(
              z.object({
                interfaces: z.array(z.string()).exactOptional(),
                switch_mac: z.string().exactOptional(),
                switch_name: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          total: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    end: z.int().exactOptional(),
    failure: z.string().exactOptional(),
    limit: z.int().exactOptional(),
    metric: z.string().exactOptional(),
    page: z.int().exactOptional(),
    start: z.int().exactOptional(),
    total_count: z.int().exactOptional(),
  })
  .meta({ ref: 'sle_impacted_clients' })

export type SleImpactedClients = z.infer<typeof SleImpactedClientsSchema>

export const SleImpactedGatewaysSchema = z
  .object({
    classifier: z.string().exactOptional(),
    end: z.int().exactOptional(),
    failure: z.string().exactOptional(),
    gateways: z
      .array(
        z.object({
          degraded: z.number().exactOptional(),
          duration: z.int().exactOptional(),
          gateway_mac: z.string().exactOptional(),
          gateway_model: z.string().exactOptional(),
          gateway_version: z.string().exactOptional(),
          name: z.string().exactOptional(),
          total: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    limit: z.int().exactOptional(),
    metric: z.string().exactOptional(),
    page: z.int().exactOptional(),
    start: z.int().exactOptional(),
    total_count: z.int().exactOptional(),
  })
  .meta({ ref: 'sle_impacted_gateways' })

export type SleImpactedGateways = z.infer<typeof SleImpactedGatewaysSchema>

export const SleImpactedInterfacesSchema = z
  .object({
    classifier: z.string().exactOptional(),
    end: z.int().exactOptional(),
    failure: z.string().exactOptional(),
    interfaces: z
      .array(
        z.object({
          degraded: z.number().exactOptional(),
          duration: z.number().exactOptional(),
          interface_name: z.string().exactOptional(),
          switch_mac: z.string().exactOptional(),
          switch_name: z.string().exactOptional(),
          total: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    limit: z.int().exactOptional(),
    metric: z.string().exactOptional(),
    page: z.int().exactOptional(),
    start: z.int().exactOptional(),
    total_count: z.int().exactOptional(),
  })
  .meta({ ref: 'sle_impacted_interfaces' })

export type SleImpactedInterfaces = z.infer<typeof SleImpactedInterfacesSchema>

export const SleImpactedSwitchesSchema = z
  .object({
    classifier: z.string().exactOptional(),
    end: z.int().exactOptional(),
    failure: z.string().exactOptional(),
    limit: z.int().exactOptional(),
    metric: z.string().exactOptional(),
    page: z.int().exactOptional(),
    start: z.int().exactOptional(),
    switches: z
      .array(
        z.object({
          degraded: z.number().exactOptional(),
          duration: z.number().exactOptional(),
          interface: z.array(z.string()).exactOptional(),
          name: z.string().exactOptional(),
          switch_mac: z.string().exactOptional(),
          switch_model: z.string().exactOptional(),
          switch_version: z.string().exactOptional(),
          total: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    total_count: z.int().exactOptional(),
  })
  .meta({ ref: 'sle_impacted_switches' })

export type SleImpactedSwitches = z.infer<typeof SleImpactedSwitchesSchema>

export const SleImpactedUsersSchema = z
  .object({
    classifier: z.string(),
    end: z.number(),
    failure: z.string(),
    limit: z.number(),
    metric: z.string().min(1),
    page: z.number(),
    start: z.number(),
    total_count: z.number(),
    users: z
      .array(
        z.object({
          ap_mac: z.string().min(1),
          ap_name: z.string().min(1),
          degraded: z.number(),
          device_os: z.string().min(1),
          device_type: z.string().min(1),
          duration: z.number(),
          mac: z.string().min(1),
          name: z.string().min(1),
          ssid: z.string().min(1),
          total: z.number(),
          wlan_id: z.string().min(1),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: '' })
  .meta({ ref: 'sle_impacted_users' })

export type SleImpactedUsers = z.infer<typeof SleImpactedUsersSchema>

export const SleSummarySchema = z
  .object({
    classifiers: z
      .array(
        z.object({
          impact: z
            .object({
              num_aps: z.number(),
              num_users: z.number(),
              total_aps: z.number(),
              total_users: z.number(),
            })
            .exactOptional(),
          interval: z.number(),
          name: z.string().min(1),
          samples: z
            .object({
              degraded: z.array(z.number()),
              duration: z.array(z.number()),
              total: z.array(z.number()),
            })
            .exactOptional(),
          x_label: z.string().min(1),
          y_label: z.string().min(1),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    end: z.number(),
    events: z.array(z.object({})),
    impact: z.object({
      num_aps: z.number(),
      num_users: z.number(),
      total_aps: z.number(),
      total_users: z.number(),
    }),
    sle: z.object({
      interval: z.number(),
      name: z.string().min(1),
      samples: z.object({
        degraded: z.array(z.number()),
        total: z.array(z.number()),
        value: z.array(z.number()),
      }),
      x_label: z.string().min(1),
      y_label: z.string().min(1),
    }),
    start: z.number(),
  })
  .meta({ description: '' })
  .meta({ ref: 'sle_summary' })

export type SleSummary = z.infer<typeof SleSummarySchema>

export const SleThresholdSchema = z
  .object({
    default: z.number().meta({ readOnly: true }).exactOptional(),
    direction: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    maximum: z.number().exactOptional(),
    metric: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    minimum: z.number().exactOptional(),
    threshold: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    units: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'sle_threshold' })

export type SleThreshold = z.infer<typeof SleThresholdSchema>

export const SsoSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    custom_logout_url: z
      .string()
      .meta({
        description:
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
      })
      .exactOptional(),
    default_role: z
      .string()
      .meta({
        description:
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      })
      .exactOptional(),
    domain: z.string().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    idp_cert: z
      .string()
      .meta({ description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)' })
      .exactOptional(),
    idp_sign_algo: z
      .string()
      .meta({ description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion' })
      .exactOptional(),
    idp_sso_url: z.string().meta({ description: 'IDP Single-Sign-On URL' }).exactOptional(),
    idp_type: z.enum(['saml', 'ldap', 'oauth']).default('saml').exactOptional(),
    ignore_unmatched_roles: z
      .boolean()
      .meta({
        description:
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
      })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'if `idp_type`==`saml`. IDP issuer URL' })
      .exactOptional(),
    ldap_base_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_bind_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_bind_password: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_certs: z.array(z.string()).meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_client_cert: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_client_key: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_group_attr: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_group_dn: z.string().meta({ description: 'if `ldap_type`==`custom`' }).exactOptional(),
    ldap_group_filter: z.string().meta({ description: 'if `ldap_type`==`custom`' }).exactOptional(),
    ldap_server_hosts: z
      .array(z.string())
      .meta({ description: 'if `idp_type`==`ldap`' })
      .exactOptional(),
    ldap_type: z
      .enum(['ad', 'okta', 'custom'])
      .default('ad')
      .meta({ description: 'if `idp_type`==`ldap`' })
      .exactOptional(),
    ldap_user_filter: z
      .string()
      .meta({
        description:
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name' }),
    nameid_format: z
      .enum(['email', 'unspecified'])
      .default('email')
      .meta({ description: 'if `idp_type`==`saml`' })
      .exactOptional(),
    oauth_cc_client_id: z
      .string()
      .meta({
        description: 'if `oauth_type`==`okta`, Client Credentials',
        examples: ['e60da615-7def-4c5a-8196-43675f45e174'],
      })
      .exactOptional(),
    oauth_cc_client_secret: z
      .string()
      .meta({
        description:
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
        examples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'],
      })
      .exactOptional(),
    oauth_discovery_url: z.string().meta({ description: 'if `idp_type`==`oauth`' }).exactOptional(),
    oauth_ropc_client_id: z
      .string()
      .meta({
        description: 'ropc = Resource Owner Password Credentials',
        examples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'],
      })
      .exactOptional(),
    oauth_ropc_secret: z
      .string()
      .meta({
        description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
        examples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'],
      })
      .exactOptional(),
    oauth_tenant_id: z
      .string()
      .meta({ description: 'if `oauth_type`==`okta`, oauth_tenant_id', examples: ['dev-88336535'] })
      .exactOptional(),
    oauth_type: z.enum(['azure', 'okta']).default('azure').exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    role_attr_extraction: z
      .string()
      .meta({
        description:
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
      })
      .exactOptional(),
    role_attr_from: z
      .string()
      .default('role')
      .meta({ description: ' name of the attribute in SAML Assertion to extract role from' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'SSO' })
  .meta({ ref: 'sso' })

export type Sso = z.infer<typeof SsoSchema>

export const SsoroleSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    privileges: z
      .array(PrivilegesSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'SSO Role response' })
  .meta({ ref: 'ssorole' })

export type Ssorole = z.infer<typeof SsoroleSchema>

export const SsrUpgradeResponseSchema = z
  .object({
    channel: z.string().min(1),
    counts: z.object({ failed: z.int(), queued: z.int(), success: z.int(), upgrading: z.int() }),
    device_type: z.string(),
    id: z.string().min(1),
    status: z.string().min(1),
    strategy: z.string().min(1),
    versions: z.object({}),
  })
  .meta({ description: '' })
  .meta({ ref: 'ssr_upgrade_response' })

export type SsrUpgradeResponse = z.infer<typeof SsrUpgradeResponseSchema>

export const StatsAssetSchema = z
  .object({
    battery_voltage: z.number().meta({ description: 'battery voltage, in mV' }).exactOptional(),
    eddystone_uid_instance: z.string().exactOptional(),
    eddystone_uid_namespace: z.string().exactOptional(),
    eddystone_url_url: z.string().exactOptional(),
    ibeacon_major: z.int().exactOptional(),
    ibeacon_minor: z.int().exactOptional(),
    ibeacon_uuid: z.uuid().exactOptional(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }).exactOptional(),
    mac: z.string().meta({ description: 'bluetooth MAC' }),
    map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
    name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
    rssizones: z
      .array(z.object({ id: z.uuid().exactOptional(), since: z.number().exactOptional() }))
      .meta({ description: 'only send this for individual asset stat' })
      .exactOptional(),
    x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
    y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
    zones: z
      .array(z.object({ id: z.uuid().exactOptional(), since: z.number().exactOptional() }))
      .meta({ description: 'only send this for individual asset stat' })
      .exactOptional(),
  })
  .meta({ description: 'Asset statistics' })
  .meta({ ref: 'stats_asset' })

export type StatsAsset = z.infer<typeof StatsAssetSchema>

export const StatsBeaconSchema = z
  .array(
    z.object({
      battery_voltage: z.number().meta({ description: 'battery voltage, in mV' }).exactOptional(),
      eddystone_instance: z.string().exactOptional(),
      eddystone_namespace: z.string().exactOptional(),
      last_seen: z.number(),
      mac: z.string(),
      map_id: z.uuid(),
      name: z.string(),
      power: z.int(),
      type: z.string(),
      x: z.number(),
      y: z.number(),
    }),
  )
  .min(1)
  .refine((val) => new Set(val).size === val.length)
  .meta({ description: 'Beacon statistics' })
  .meta({ ref: 'stats_beacon' })

export type StatsBeacon = z.infer<typeof StatsBeaconSchema>

export const StatsBgpSchema = z
  .object({
    for_overlay: z
      .boolean()
      .meta({ description: 'if this is created for overlay' })
      .exactOptional(),
    local_as: z.int().meta({ description: 'AS' }).exactOptional(),
    mac: z.string().meta({ description: 'router mac address' }).exactOptional(),
    neighbor: z.string().exactOptional(),
    neighbor_as: z.int().exactOptional(),
    neighbor_mac: z
      .string()
      .meta({ description: "if it's another device in the same org" })
      .exactOptional(),
    org_id: z.string().meta({ description: 'router org ID' }).exactOptional(),
    rx_pkts: z.int().exactOptional(),
    rx_routes: z.int().meta({ description: 'number of received routes' }).exactOptional(),
    site_id: z.string().meta({ description: 'router site ID' }).exactOptional(),
    state: z
      .enum(['idle', 'connect', 'active', 'open_sent', 'open_config', 'established'])
      .exactOptional(),
    timestamp: z.number().exactOptional(),
    tx_pkts: z.int().exactOptional(),
    tx_routes: z.int().exactOptional(),
    up: z.boolean().exactOptional(),
    uptime: z.int().exactOptional(),
    vrf_name: z.string().exactOptional(),
  })
  .meta({ ref: 'stats_bgp' })

export type StatsBgp = z.infer<typeof StatsBgpSchema>

export const StatsCallSchema = z
  .object({
    app: z.string().exactOptional(),
    audio_quality: z.int().exactOptional(),
    end_time: z.int().exactOptional(),
    mac: z.string().exactOptional(),
    meeting_id: z.string().exactOptional(),
    org_id: z.string().exactOptional(),
    rating: z.int().exactOptional(),
    screen_share_quality: z.int().exactOptional(),
    site_id: z.string().exactOptional(),
    start_time: z.int().exactOptional(),
    video_quality: z.int().exactOptional(),
  })
  .meta({ ref: 'stats_call' })

export type StatsCall = z.infer<typeof StatsCallSchema>

export const StatsClientSchema = z
  .object({
    _ttl: z.number().meta({ description: 'TTL of the validity of the stat' }),
    accuracy: z
      .int()
      .meta({ description: 'estimated clinet location accuracy, in meter' })
      .exactOptional(),
    airespace_ifname: z.string().exactOptional(),
    airwatch: z
      .object({ authorized: z.boolean() })
      .meta({ description: 'information if airwatch enabled' })
      .exactOptional(),
    ap_id: z.uuid().meta({ description: 'AP ID the client is connected to' }),
    ap_mac: z.string().meta({ description: 'AP the client is connected to' }),
    band: z.enum(['24', '5']),
    channel: z.int().meta({ description: 'current channel' }),
    dual_band: z
      .boolean()
      .meta({
        description:
          'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
      }),
    family: z
      .string()
      .meta({
        description:
          'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
      }),
    guest: z
      .object({
        authorized: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this guest is authorized' }),
        authorized_expiring_time: z
          .number()
          .meta({ description: 'when the guest authorization will expire' }),
        authorized_time: z.number().meta({ description: 'when the guest is authorized' }),
        company: z.string(),
        email: z.string(),
        field1: z.string(),
        name: z.string(),
      })
      .meta({ description: 'information about this portal' })
      .exactOptional(),
    hostname: z.string().meta({ description: 'hostname that we learned from sniffing DHCP' }),
    idle_time: z
      .number()
      .meta({
        description: 'how long, in seconds, has the client been idle (since the last RX packet)',
      }),
    ip: z.ipv4(),
    ip6: z.ipv6().exactOptional(),
    is_guest: z.boolean().default(false).meta({ description: 'whether this is a guest' }),
    key_mgmt: z.string().meta({ description: 'e.g. WPA2-PSK/CCMP' }),
    last_seen: z.number().meta({ description: 'last seen timestamp' }),
    mac: z.string().meta({ description: 'client mac' }),
    manufacture: z
      .string()
      .meta({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: z.uuid().meta({ description: 'estimated client location - map_id' }).exactOptional(),
    model: z
      .string()
      .meta({ description: 'device model, may be available if we can identify them' }),
    num_locating_aps: z
      .int()
      .meta({ description: 'number of APs used to locate this client' })
      .exactOptional(),
    os: z.string().meta({ description: 'device os, through fingerprinting' }),
    power_saving: z.boolean().meta({ description: 'if it’s currently in power-save mode' }),
    proto: z.enum(['a', 'b', 'g', 'n', 'ac', 'ax']),
    psk_id: z.uuid().meta({ description: 'PSK id (if multi-psk is used)' }).exactOptional(),
    rssi: z.number().meta({ description: 'signal strength' }),
    rx_bps: z
      .number()
      .meta({
        description: 'rate of receiving traffic from the clients, bits/seconds, last known',
      }),
    rx_bytes: z
      .number()
      .meta({ description: 'amount of traffic received from client since client connects' }),
    rx_packets: z
      .number()
      .meta({ description: 'amount of traffic received from client since client connects' }),
    rx_rate: z.number().meta({ description: 'RX Rate, Mbps' }),
    rx_retries: z.number().meta({ description: 'amount of rx retries' }),
    snr: z.number().meta({ description: 'signal over noise' }),
    ssid: z.string().meta({ description: 'SSID the client is connected to' }),
    tx_bps: z
      .number()
      .meta({
        description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
      }),
    tx_bytes: z
      .number()
      .meta({ description: 'amount of traffic sent to client since client connects' }),
    tx_packets: z
      .number()
      .meta({ description: 'amount of traffic sent to client since client connects' }),
    tx_rate: z.number().meta({ description: 'TX Rate, Mbps' }),
    tx_retries: z.number().meta({ description: 'amount of tx retries' }),
    type: z
      .string()
      .meta({
        description:
          'client’s type, regular / vip / resource / blocked (if client object is created)',
      })
      .exactOptional(),
    uptime: z.number().meta({ description: 'how long, in seconds, has the client been connected' }),
    username: z
      .string()
      .meta({
        description: 'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
      }),
    vlan_id: z
      .int()
      .meta({ description: 'vlan id, could be empty (from older AP)' })
      .exactOptional(),
    wlan_id: z.uuid().meta({ description: 'WLAN ID the client is connected to' }),
    x: z.number().meta({ description: 'estimated client location in pixels' }).exactOptional(),
    x_m: z.number().meta({ description: 'estimated client location in meter' }).exactOptional(),
    y: z.number().meta({ description: 'estimated client location in pixels' }).exactOptional(),
    y_m: z.number().meta({ description: 'estimated client location in meter' }).exactOptional(),
  })
  .meta({ description: 'Client statistics' })
  .meta({ ref: 'stats_client' })

export type StatsClient = z.infer<typeof StatsClientSchema>

export const StatsClientDetailSchema = z
  .array(
    z.object({
      _ttl: z.number().meta({ description: 'TTL of the validity of the stat' }),
      accuracy: z
        .int()
        .meta({ description: 'estimated client location accuracy, in meter' })
        .exactOptional(),
      airespace_ifname: z.string().exactOptional(),
      airwatch: z
        .object({ authorized: z.boolean() })
        .meta({ description: 'information if airwatch enabled' })
        .exactOptional(),
      ap_id: z.uuid().meta({ description: 'AP ID the client is connected to' }),
      ap_mac: z.string().meta({ description: 'AP the client is connected to' }),
      band: z.enum(['24', '5']),
      channel: z.int().meta({ description: 'current channel' }),
      dual_band: z
        .boolean()
        .meta({
          description:
            'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
        }),
      family: z
        .string()
        .meta({
          description:
            'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
        }),
      guest: z
        .object({
          authorized: z
            .boolean()
            .default(false)
            .meta({ description: 'whether this guest is authorized' }),
          authorized_expiring_time: z
            .number()
            .meta({ description: 'when the guest authorization will expire' }),
          authorized_time: z.number().meta({ description: 'when the guest is authorized' }),
          company: z.string(),
          email: z.string(),
          field1: z.string(),
          name: z.string(),
        })
        .meta({ description: 'information about this portal' })
        .exactOptional(),
      hostname: z.string().meta({ description: 'hostname that we learned from sniffing DHCP' }),
      idle_time: z
        .number()
        .meta({
          description: 'how long, in seconds, has the client been idle (since the last RX packet)',
        }),
      ip: z.string(),
      is_guest: z.boolean().default(false).meta({ description: 'whether this is a guest' }),
      key_mgmt: z.string().meta({ description: 'e.g. WPA2-PSK/CCMP' }),
      last_seen: z.number().meta({ description: 'last seen timestamp' }),
      mac: z.string().meta({ description: 'client mac' }),
      manufacture: z
        .string()
        .meta({ description: 'device manufacture, through fingerprinting or OUI' }),
      map_id: z.uuid().meta({ description: 'estimated client location - map_id' }).exactOptional(),
      model: z
        .string()
        .meta({ description: 'device model, may be available if we can identify them' }),
      num_locating_aps: z
        .int()
        .meta({ description: 'number of APs used to locate this client' })
        .exactOptional(),
      os: z.string().meta({ description: 'device os, through fingerprinting' }),
      power_saving: z.boolean().meta({ description: 'if it’s currently in power-save mode' }),
      proto: z.enum(['a', 'b', 'g', 'n', 'ac', 'ax']),
      psk_id: z.uuid().meta({ description: 'PSK id (if multi-psk is used)' }).exactOptional(),
      rssi: z.number().meta({ description: 'signal strength' }),
      rssizones: z
        .array(z.object({ id: z.uuid().exactOptional(), since: z.int().exactOptional() }))
        .meta({ description: 'list of rssizone_id’s where client is in and since when (if known)' })
        .exactOptional(),
      rx_bps: z
        .number()
        .meta({
          description: 'rate of receiving traffic from the clients, bits/seconds, last known',
        }),
      rx_bytes: z
        .number()
        .meta({ description: 'amount of traffic received from client since client connects' }),
      rx_packets: z
        .number()
        .meta({ description: 'amount of traffic received from client since client connects' }),
      rx_rate: z.number().meta({ description: 'RX Rate, Mbps' }),
      rx_retries: z.number().meta({ description: 'amount of rx retries' }),
      snr: z.number().meta({ description: 'signal over noise' }),
      ssid: z.string().meta({ description: 'SSID the client is connected to' }),
      tx_bps: z
        .number()
        .meta({
          description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
        }),
      tx_bytes: z
        .number()
        .meta({ description: 'amount of traffic sent to client since client connects' }),
      tx_packets: z
        .number()
        .meta({ description: 'amount of traffic sent to client since client connects' }),
      tx_rate: z.number().meta({ description: 'TX Rate, Mbps' }),
      tx_retries: z.number().meta({ description: 'amount of tx retries' }),
      type: z
        .string()
        .meta({
          description:
            'client’s type, regular / vip / resource / blocked (if client object is created)',
        })
        .exactOptional(),
      uptime: z
        .number()
        .meta({ description: 'how long, in seconds, has the client been connected' }),
      username: z
        .string()
        .meta({
          description:
            'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
        }),
      vbeacons: z
        .array(z.object({ id: z.uuid().exactOptional(), since: z.int().exactOptional() }))
        .meta({
          description: 'list of beacon_id’s where the client is in and since when (if known)',
        })
        .exactOptional(),
      vlan_id: z
        .int()
        .meta({ description: 'vlan id, could be empty (from older AP)' })
        .exactOptional(),
      wlan_id: z.uuid().meta({ description: 'WLAN ID the client is connected to' }),
      wxrule_id: z
        .uuid()
        .meta({
          description:
            'current WxlanRule using for a Client or an authorized Guest (portal user). null if default rule is matched.',
        })
        .exactOptional(),
      wxrule_usage: z
        .array(z.object({ tag_id: z.uuid().exactOptional(), usage: z.int().exactOptional() }))
        .meta({ description: 'current WxlanRule usage per tag_id' })
        .exactOptional(),
      x: z.number().meta({ description: 'estimated clinet location in pixels' }).exactOptional(),
      x_m: z.number().meta({ description: 'estimated client location in meter' }).exactOptional(),
      y: z.number().meta({ description: 'estimated clinet location in pixels' }).exactOptional(),
      y_m: z.number().meta({ description: 'estimated client location in meter' }).exactOptional(),
      zones: z
        .array(z.object({ id: z.uuid().exactOptional(), since: z.int().exactOptional() }))
        .meta({ description: 'list of zone_id’s where client is in and since when (if known)' })
        .exactOptional(),
    }),
  )
  .min(1)
  .refine((val) => new Set(val).size === val.length)
  .meta({ description: 'Client statistics' })
  .meta({ ref: 'stats_client_detail' })

export type StatsClientDetail = z.infer<typeof StatsClientDetailSchema>

export const StatsClientWiredSchema = z
  .object({
    _id: z.string().min(1).exactOptional(),
    _ttl: z.number().meta({ description: 'TTL of the validity of the stat' }).exactOptional(),
    auth_state: z
      .string()
      .min(1)
      .meta({ description: 'client authorization status' })
      .exactOptional(),
    device_id: z
      .string()
      .min(1)
      .meta({ description: 'Device ID the client is connected to' })
      .exactOptional(),
    eth_port: z
      .string()
      .min(1)
      .meta({ description: 'port on AP where the wired client is connected' })
      .exactOptional(),
    last_seen: z.number().meta({ description: 'time when last Tx/Rx observed' }).exactOptional(),
    mac: z.string().min(1).meta({ description: 'client mac' }),
    rx_bytes: z
      .number()
      .meta({ description: 'amount of traffic sent to client since client connects' })
      .exactOptional(),
    rx_pkts: z
      .number()
      .meta({ description: 'amount of traffic sent to client since client connects' })
      .exactOptional(),
    site_id: z.string().min(1).exactOptional(),
    tx_bytes: z
      .number()
      .meta({ description: '\tamount of traffic received from client since client connects' })
      .exactOptional(),
    tx_pkts: z
      .number()
      .meta({ description: 'amount of traffic received from client since client connects' })
      .exactOptional(),
    uptime: z
      .number()
      .meta({ description: 'how long, in seconds, has the client been connected' })
      .exactOptional(),
    vlan_id: z.number().meta({ description: 'vlan id, could be empty' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'stats_client_wired' })

export type StatsClientWired = z.infer<typeof StatsClientWiredSchema>

export const StatsDeviceApSchema = z
  .object({
    ble_config: z
      .object({
        beacon_rate: z.int().exactOptional(),
        beacon_rate_model: z.string().exactOptional(),
        beam_disabled: z.array(z.int()).exactOptional(),
        power: z.int().exactOptional(),
        power_mode: z.string().exactOptional(),
      })
      .exactOptional(),
    ble_stat: z
      .object({
        beacon_rate: z.int().exactOptional(),
        eddystone_uid_enabled: z.boolean().exactOptional(),
        eddystone_uid_freq_msec: z.int().exactOptional(),
        eddystone_uid_instance: z.string().exactOptional(),
        eddystone_uid_namespace: z.string().exactOptional(),
        eddystone_url_enabled: z.boolean().exactOptional(),
        eddystone_url_freq_msec: z
          .int()
          .meta({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' })
          .exactOptional(),
        eddystone_url_url: z.string().exactOptional(),
        ibeacon_enabled: z.boolean().exactOptional(),
        ibeacon_major: z.int().exactOptional(),
        ibeacon_minor: z.int().exactOptional(),
        ibeacon_uuid: z.uuid().exactOptional(),
        major: z.int().exactOptional(),
        minors: z.array(z.int()).exactOptional(),
        power: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        rx_pkts: z.int().exactOptional(),
        tx_bytes: z.int().exactOptional(),
        tx_pkts: z.int().exactOptional(),
        tx_resets: z.int().meta({ description: 'resets due to tx hung' }).exactOptional(),
        uuid: z.uuid().exactOptional(),
      })
      .exactOptional(),
    cert_expiry: z.number().exactOptional(),
    env_stat: z
      .object({
        accel_x: z.number().exactOptional(),
        accel_y: z.number().exactOptional(),
        accel_z: z.number().exactOptional(),
        ambient_temp: z.int().exactOptional(),
        attitude: z.int().exactOptional(),
        cpu_temp: z.int().exactOptional(),
        humidity: z.int().exactOptional(),
        magne_x: z.number().exactOptional(),
        magne_y: z.number().exactOptional(),
        magne_z: z.number().exactOptional(),
        pressure: z.int().exactOptional(),
        vcore_voltage: z.number().exactOptional(),
      })
      .meta({
        description:
          'device environment, including CPU temperature, Ambient temperature, Humidity, Attitude, Pressure, Accelerometers, Magnetometers and vCore Voltage',
      })
      .exactOptional(),
    ext_ip: z.string().exactOptional(),
    fwupdate: z
      .object({
        progress: z.int().exactOptional(),
        status: z.string().exactOptional(),
        status_id: z.int().exactOptional(),
        timestamp: z.int().exactOptional(),
      })
      .exactOptional(),
    iot_stat: z
      .object({ DI2: z.object({ value: z.int().exactOptional() }).exactOptional() })
      .exactOptional(),
    ip: z.string().exactOptional(),
    ip_config: z
      .object({
        dns: z.array(z.string()).exactOptional(),
        dns_suffix: z.array(z.string()).exactOptional(),
        gateway: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        netmask: z.string().exactOptional(),
        type: z.string().exactOptional(),
      })
      .exactOptional(),
    ip_stat: z
      .object({
        dns: z.array(z.string()).exactOptional(),
        dns_suffix: z.array(z.string()).exactOptional(),
        gateway: z.string().exactOptional(),
        gateway6: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ip6: z.string().exactOptional(),
        ips: z
          .record(z.string(), z.string().meta({ description: 'the property key is the VLAN name' }))
          .exactOptional(),
        netmask: z.string().exactOptional(),
        netmask6: z.string().exactOptional(),
      })
      .exactOptional(),
    l2tp_stat: z
      .record(
        z.string(),
        z
          .object({
            sessions: z
              .array(
                z.object({
                  local_sid: z
                    .int()
                    .meta({
                      description:
                        'remote sessions id (dynamically unless Tunnel is said to be static)',
                    })
                    .exactOptional(),
                  remote_id: z
                    .string()
                    .meta({ description: 'WxlanTunnel Remote ID (user-configured)' })
                    .exactOptional(),
                  remote_sid: z
                    .int()
                    .meta({
                      description:
                        'remote sessions id (dynamically unless Tunnel is said to be static)',
                    })
                    .exactOptional(),
                  state: z.string().exactOptional(),
                }),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'list of sessions' })
              .exactOptional(),
            state: z
              .string()
              .meta({
                description:
                  'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
              })
              .exactOptional(),
            uptime: z.int().meta({ description: 'uptime' }).exactOptional(),
            wxtunnel_id: z.uuid().meta({ description: 'WxlanTunnel ID' }).exactOptional(),
          })
          .meta({ description: 'the property key is the L2TP tunnel id' }),
      )
      .meta({ description: 'l2tp tunnel status (key is the wxtunnel_id)' })
      .exactOptional(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }).exactOptional(),
    last_trouble: z.object({ code: z.string(), timestamp: z.int() }).exactOptional(),
    led: z
      .object({ brightness: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
      .exactOptional(),
    lldp_stat: z
      .object({
        chassis_id: z.string().exactOptional(),
        lldp_med_supported: z
          .boolean()
          .meta({ description: 'whether it support LLDP-MED' })
          .exactOptional(),
        mgmt_addr: z
          .string()
          .meta({
            description: 'switch’s management address (if advertised), can be IPv4, IPv6, or MAC',
          })
          .exactOptional(),
        port_desc: z
          .string()
          .meta({ description: 'port description, e.g. “2/20”, “Port 2 on Switch0”' })
          .exactOptional(),
        power_allocated: z
          .number()
          .meta({ description: 'in mW, provided/allocated by PSE' })
          .exactOptional(),
        power_draw: z
          .number()
          .meta({ description: 'in mW, total power needed by PD' })
          .exactOptional(),
        power_request_count: z
          .int()
          .meta({
            description:
              'number of negotiations, if it keeps increasing, we don’t have a stable power',
          })
          .exactOptional(),
        power_requested: z
          .number()
          .meta({ description: 'in mW, the current power requested by PD' })
          .exactOptional(),
        system_desc: z
          .string()
          .meta({
            description: 'description provided by switch, e.g. “HP J9729A 2920-48G-POE+ Switch”',
          })
          .exactOptional(),
        system_name: z
          .string()
          .meta({ description: 'name of the switch, e.g. “TC2-OWL-Stack-01”' })
          .exactOptional(),
      })
      .meta({ description: 'LLDP Stat (neighbor information, power negotiations)' })
      .exactOptional(),
    locating: z.boolean().exactOptional(),
    locked: z
      .boolean()
      .meta({
        description:
          'whether this AP is considered locked (placement / orientation has been vetted)',
      })
      .exactOptional(),
    mac: z.string().meta({ description: 'device mac' }),
    map_id: z.uuid().exactOptional(),
    mesh_downlinks: z
      .record(
        z.string(),
        z
          .object({
            band: z.string().exactOptional(),
            channel: z.int().exactOptional(),
            idle_time: z.int().exactOptional(),
            last_seen: z.int().exactOptional(),
            proto: z.string().exactOptional(),
            rssi: z.int().exactOptional(),
            rx_bps: z.int().exactOptional(),
            rx_bytes: z.int().exactOptional(),
            rx_packets: z.int().exactOptional(),
            rx_rate: z.int().exactOptional(),
            rx_retries: z.int().exactOptional(),
            site_id: z.uuid().exactOptional(),
            snr: z.int().exactOptional(),
            tx_bps: z.int().exactOptional(),
            tx_bytes: z.int().exactOptional(),
            tx_packets: z.int().exactOptional(),
            tx_rate: z.int().exactOptional(),
            tx_retries: z.int().exactOptional(),
          })
          .meta({ description: 'the property key is the mesh downlink id' }),
      )
      .exactOptional(),
    mesh_uplink: z
      .object({
        band: z.string().exactOptional(),
        channel: z.int().exactOptional(),
        idle_time: z.int().exactOptional(),
        last_seen: z.int().exactOptional(),
        proto: z.string().exactOptional(),
        rssi: z.int().exactOptional(),
        rx_bps: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        rx_packets: z.int().exactOptional(),
        rx_rate: z.int().exactOptional(),
        rx_retries: z.int().exactOptional(),
        snr: z.int().exactOptional(),
        tx_bps: z.int().exactOptional(),
        tx_bytes: z.int().exactOptional(),
        tx_packets: z.int().exactOptional(),
        tx_rate: z.int().exactOptional(),
        tx_retries: z.int().exactOptional(),
        uplink_ap_id: z.uuid().exactOptional(),
        uplink_site_id: z.uuid().exactOptional(),
      })
      .exactOptional(),
    model: z.string().meta({ description: 'device model' }),
    mount: z
      .string()
      .meta({ examples: ['faceup'] })
      .exactOptional(),
    name: z.string().exactOptional(),
    num_clients: z
      .int()
      .meta({ description: 'how many wireless clients are currently connected' })
      .exactOptional(),
    port_stat: z
      .record(
        z.string(),
        z.object({
          full_duplex: z.boolean().exactOptional(),
          rx_bytes: z.number().exactOptional(),
          rx_errors: z.number().exactOptional(),
          rx_pkts: z.number().exactOptional(),
          speed: z.int().exactOptional(),
          tx_bytes: z.number().exactOptional(),
          tx_pkts: z.number().exactOptional(),
          up: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    power_budget: z
      .number()
      .meta({ description: 'in mW, surplus if positie or deficit if negative' })
      .exactOptional(),
    power_src: z
      .string()
      .meta({ description: 'DC Input / PoE 802.3at / PoE 802.3af / LLDP / ? (unknown)' })
      .exactOptional(),
    radio_config: z
      .object({
        band_24: z
          .object({
            bandwidth: z.number().exactOptional(),
            channel: z.int().exactOptional(),
            dynamic_chaining_enabled: z.boolean().exactOptional(),
            power: z.number().exactOptional(),
            rx_chain: z.int().exactOptional(),
            tx_chain: z.int().exactOptional(),
          })
          .exactOptional(),
        band_5: z
          .object({
            bandwidth: z.number().exactOptional(),
            channel: z.int().exactOptional(),
            dynamic_chaining_enabled: z.boolean().exactOptional(),
            power: z.number().exactOptional(),
            rx_chain: z.int().exactOptional(),
            tx_chain: z.int().exactOptional(),
          })
          .exactOptional(),
        band_6: z
          .object({
            bandwidth: z.number().exactOptional(),
            channel: z.int().exactOptional(),
            dynamic_chaining_enabled: z.boolean().exactOptional(),
            power: z.number().exactOptional(),
            rx_chain: z.int().exactOptional(),
            tx_chain: z.int().exactOptional(),
          })
          .exactOptional(),
        scanning_enabled: z.boolean().exactOptional(),
      })
      .exactOptional(),
    radio_stat: z
      .object({
        band_24: z
          .object({
            bandwidth: z
              .union([z.literal(20), z.literal(40)])
              .meta({ description: 'current channel bandwidth' })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'current channel the radio is running on' })
              .exactOptional(),
            dynamic_chaining_enalbed: z
              .boolean()
              .meta({ description: 'Use dynamic chaining for downlink' })
              .exactOptional(),
            mac: z
              .string()
              .meta({
                description:
                  'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
              })
              .exactOptional(),
            num_clients: z.int().meta({ description: 'number of clients' }).exactOptional(),
            power: z.int().meta({ description: 'transmit power (in dBm)' }).exactOptional(),
            rx_bytes: z.number().exactOptional(),
            rx_pkts: z.number().exactOptional(),
            tx_bytes: z.number().exactOptional(),
            tx_pkts: z.number().exactOptional(),
            util_all: z
              .int()
              .meta({ description: 'all utilization in percentage' })
              .exactOptional(),
            util_non_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
              })
              .exactOptional(),
            util_rx_in_bss: z
              .int()
              .meta({
                description:
                  'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
              })
              .exactOptional(),
            util_rx_other_bss: z
              .int()
              .meta({
                description:
                  'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
              })
              .exactOptional(),
            util_tx: z
              .int()
              .meta({ description: 'transmission utilization in percentage' })
              .exactOptional(),
            util_unknown_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
              })
              .exactOptional(),
          })
          .meta({ description: 'radio stat of 2.4G radio' })
          .exactOptional(),
        band_5: z
          .object({
            bandwidth: z
              .union([z.literal(20), z.literal(40), z.literal(80)])
              .meta({ description: 'current channel bandwidth' })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'current channel the radio is running on' })
              .exactOptional(),
            dynamic_chaining_enalbed: z
              .boolean()
              .meta({ description: 'Use dynamic chaining for downlink' })
              .exactOptional(),
            mac: z
              .string()
              .meta({
                description:
                  'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
              })
              .exactOptional(),
            num_clients: z.number().exactOptional(),
            power: z.int().meta({ description: 'transmit power (in dBm)' }).exactOptional(),
            rx_bytes: z.number().exactOptional(),
            rx_pkts: z.number().exactOptional(),
            tx_bytes: z.number().exactOptional(),
            tx_pkts: z.number().exactOptional(),
            util_all: z
              .int()
              .meta({ description: 'all utilization in percentage' })
              .exactOptional(),
            util_non_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
              })
              .exactOptional(),
            util_rx_in_bss: z
              .int()
              .meta({
                description:
                  'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
              })
              .exactOptional(),
            util_rx_other_bss: z
              .int()
              .meta({
                description:
                  'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
              })
              .exactOptional(),
            util_tx: z
              .int()
              .meta({ description: 'transmission utilization in percentage' })
              .exactOptional(),
            util_unknown_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
              })
              .exactOptional(),
          })
          .meta({ description: 'radio stat of 5G radio' })
          .exactOptional(),
        band_6: z
          .object({
            bandwidth: z
              .union([z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
              .meta({ description: 'current channel bandwidth' })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'current channel the radio is running on' })
              .exactOptional(),
            dynamic_chaining_enalbed: z
              .boolean()
              .meta({ description: 'Use dynamic chaining for downlink' })
              .exactOptional(),
            mac: z
              .string()
              .meta({
                description:
                  'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
              })
              .exactOptional(),
            num_clients: z.number().exactOptional(),
            power: z.int().meta({ description: 'transmit power (in dBm)' }).exactOptional(),
            rx_bytes: z.number().exactOptional(),
            rx_pkts: z.number().exactOptional(),
            tx_bytes: z.number().exactOptional(),
            tx_pkts: z.number().exactOptional(),
            util_all: z
              .int()
              .meta({ description: 'all utilization in percentage' })
              .exactOptional(),
            util_non_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
              })
              .exactOptional(),
            util_rx_in_bss: z
              .int()
              .meta({
                description:
                  'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
              })
              .exactOptional(),
            util_rx_other_bss: z
              .int()
              .meta({
                description:
                  'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
              })
              .exactOptional(),
            util_tx: z
              .int()
              .meta({ description: 'transmission utilization in percentage' })
              .exactOptional(),
            util_unknown_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
              })
              .exactOptional(),
          })
          .meta({ description: 'radio stat of 6G radio' })
          .exactOptional(),
      })
      .meta({ description: 'a map of radio stats, key can be band_24 / band_5' })
      .exactOptional(),
    rx_bps: z.number().exactOptional(),
    rx_bytes: z.int().exactOptional(),
    rx_pkts: z.int().exactOptional(),
    serial: z.string().meta({ description: 'serial' }).exactOptional(),
    status: z.enum(['connected', 'disconnected', 'restarting', 'upgrading']).exactOptional(),
    tx_bps: z.number().exactOptional(),
    tx_bytes: z.number().exactOptional(),
    tx_pkts: z.number().exactOptional(),
    type: z.string().meta({ description: 'device type, ap / ble' }).exactOptional(),
    uptime: z
      .number()
      .meta({ description: 'how long, in seconds, has the device been up (or rebooted)' })
      .exactOptional(),
    usb_stat: z
      .object({
        channel: z.int().exactOptional(),
        connected: z.boolean().exactOptional(),
        last_activity: z.int().exactOptional(),
        type: z.string().exactOptional(),
        up: z.boolean().exactOptional(),
      })
      .exactOptional(),
    version: z.string().exactOptional(),
    x: z.number().exactOptional(),
    y: z.number().exactOptional(),
  })
  .meta({ description: 'AP statistics' })
  .meta({ ref: 'stats_device_ap' })

export type StatsDeviceAp = z.infer<typeof StatsDeviceApSchema>

export const StatsDeviceGatewaySchema = z
  .object({
    cluster_stat: z
      .record(z.string(), z.object({ status: z.string().exactOptional() }))
      .exactOptional(),
    cpu2_stat: z.string().exactOptional(),
    cpu_stat: z
      .object({
        idle: z.number().exactOptional(),
        interrupt: z.number().exactOptional(),
        load_avg: z.array(z.object({})).exactOptional(),
        system: z.number().exactOptional(),
        user: z.number().exactOptional(),
      })
      .exactOptional(),
    hostname: z.string().exactOptional(),
    ip: z.string().meta({ description: 'IP address' }).exactOptional(),
    ip_stat: z
      .object({
        dns: z.array(z.object({})).exactOptional(),
        dns_suffix: z.array(z.object({})).exactOptional(),
        gateway: z.string().exactOptional(),
        gateway6: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ip6: z.string().exactOptional(),
        ips: z.object({ '{vlan}': z.string().exactOptional() }).exactOptional(),
        netmask: z.string().exactOptional(),
        netmask6: z.string().exactOptional(),
      })
      .exactOptional(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }).exactOptional(),
    mac: z.string().meta({ description: 'device mac' }),
    memory_stat: z.object({ usage: z.number() }).exactOptional(),
    model: z.string().meta({ description: 'device model' }).exactOptional(),
    module2_stat: z.string().exactOptional(),
    module_stat: z
      .array(
        z.object({
          fans: z
            .array(
              z.object({
                airflow: z.string().exactOptional(),
                name: z.string().exactOptional(),
                status: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          model: z.string().exactOptional(),
          poe: z
            .object({
              max_power: z.number().exactOptional(),
              power_draw: z.number().exactOptional(),
            })
            .exactOptional(),
          psus: z
            .array(
              z.object({ name: z.string().exactOptional(), status: z.string().exactOptional() }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          serial: z.string().exactOptional(),
          temperatures: z
            .array(
              z.object({
                celsius: z.number().exactOptional(),
                name: z.string().exactOptional(),
                status: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          vc_links: z
            .array(
              z.object({
                neighbor_module_idx: z.int().exactOptional(),
                neighbor_port_id: z.string().exactOptional(),
                port_id: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          vc_role: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    serial: z.string().meta({ description: 'serial' }).exactOptional(),
    spu2_stat: z.string().exactOptional(),
    spu_stat: z
      .object({
        cpu: z.number().exactOptional(),
        memory: z.number().exactOptional(),
        sessions: z
          .object({
            current: z.number().exactOptional(),
            max: z.number().exactOptional(),
            pending: z.number().exactOptional(),
            valid: z.number().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    uptime: z.number().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ description: 'Gateway statistics' })
  .meta({ ref: 'stats_device_gateway' })

export type StatsDeviceGateway = z.infer<typeof StatsDeviceGatewaySchema>

export const StatsDeviceOtherSchema = z
  .object({
    last_config: z.int().exactOptional(),
    last_seen: z.int().exactOptional(),
    mac: z.string().exactOptional(),
    uptime: z.int().exactOptional(),
    vendor: z.string().exactOptional(),
    vendor_specific: z.object({}).exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ ref: 'stats_device_other' })

export type StatsDeviceOther = z.infer<typeof StatsDeviceOtherSchema>

export const StatsDeviceSwitchSchema = z
  .object({
    cpu_stat: z
      .object({
        idle: z.int().meta({ description: 'Percentage of CPU time that is idle' }).exactOptional(),
        interrupt: z
          .int()
          .meta({ description: 'Percentage of CPU time being used by interrupts' })
          .exactOptional(),
        load_avg: z
          .array(z.object({}))
          .meta({ description: 'Load averages for the last 1, 5, and 15 minutes' })
          .exactOptional(),
        system: z
          .int()
          .meta({ description: 'Percentage of CPU time being used by system processes' })
          .exactOptional(),
        user: z
          .int()
          .meta({ description: 'Percentage of CPU time being used by user processe' })
          .exactOptional(),
      })
      .exactOptional(),
    hostname: z.string().exactOptional(),
    if_stat: z
      .record(
        z.string(),
        z.object({
          ips: z.array(z.string()).exactOptional(),
          port_id: z.string().exactOptional(),
          rx_bytes: z.int().exactOptional(),
          rx_pkts: z.int().exactOptional(),
          tx_bytes: z.int().exactOptional(),
          tx_pkts: z.int().exactOptional(),
          up: z.boolean().exactOptional(),
        }),
      )
      .meta({ description: 'Property key is the interface name' })
      .exactOptional(),
    ip: z.string().exactOptional(),
    ip_stat: z
      .object({
        dns: z.array(z.object({})).exactOptional(),
        dns_suffix: z.array(z.object({})).exactOptional(),
        gateway: z.string().exactOptional(),
        gateway6: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ip6: z.string().exactOptional(),
        ips: z
          .object({
            vlan1: z.string().exactOptional(),
            vlan193: z.string().exactOptional(),
            vlan3157: z.string().exactOptional(),
          })
          .exactOptional(),
        netmask: z.string().exactOptional(),
        netmask6: z.string().exactOptional(),
      })
      .exactOptional(),
    last_seen: z.number().exactOptional(),
    last_trouble: z
      .object({
        code: z
          .string()
          .meta({
            description:
              'Codes:\n- 102   No DHCP lease received on any interface\n- 103   No default gateway\n- 104   Gateway unreachable\n- 105   No DNS server\n- 106   DNS lookup failed\n- 108   Agent cannot connect to controller\n- 109   Authentication failed\n- 110   Underlying service (i.e. Netconf/SSH/HTTPS) is down\n- 113   DNS failure with Mist cloud\n- 114   Empty DNS response with Mist cloud',
          })
          .exactOptional(),
        timestamp: z.int().exactOptional(),
      })
      .meta({ description: 'last trouble code of switch' })
      .exactOptional(),
    mac: z.string().exactOptional(),
    memory_stat: z
      .object({ usage: z.number().exactOptional() })
      .meta({ description: 'memory usage stat (for virtual chassis, memory usage of master RE)' })
      .exactOptional(),
    model: z.string().exactOptional(),
    module_stat: z
      .array(
        z.object({
          fans: z
            .array(
              z.object({
                airflow: z.string().exactOptional(),
                name: z.string().exactOptional(),
                status: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          model: z.string().exactOptional(),
          pics: z
            .object({
              idx: z.int().exactOptional(),
              port_groups: z
                .array(
                  z.object({ count: z.int().exactOptional(), type: z.string().exactOptional() }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          poe: z
            .object({
              max_power: z.number().exactOptional(),
              power_draw: z.number().exactOptional(),
            })
            .exactOptional(),
          psus: z
            .array(
              z.object({ name: z.string().exactOptional(), status: z.string().exactOptional() }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          serial: z.string().exactOptional(),
          temperatures: z
            .array(
              z.object({
                celsius: z.number().exactOptional(),
                name: z.string().exactOptional(),
                status: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          vc_links: z
            .array(
              z.object({
                neighbor_module_idx: z.int().exactOptional(),
                neighbor_port_id: z.string().exactOptional(),
                port_id: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          vc_role: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    uptime: z.number().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ description: 'Switch statistics' })
  .meta({ ref: 'stats_device_switch' })

export type StatsDeviceSwitch = z.infer<typeof StatsDeviceSwitchSchema>

export const StatsMxedgeSchema = z
  .object({
    cpu_stat: z
      .object({
        cpus: z
          .record(
            z.string(),
            z.object({
              idle: z.int().exactOptional(),
              interrupt: z.int().exactOptional(),
              system: z.int().exactOptional(),
              usage: z.int().exactOptional(),
              user: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        idle: z
          .int()
          .meta({ description: 'percentage of Idle, Idle/(Idle + Busy) since last sampling' })
          .exactOptional(),
        interrupt: z
          .int()
          .meta({
            description:
              'percentage of Interrupt, (Irq + SoftIrq)/(Idle + Busy) since last sampling',
          })
          .exactOptional(),
        system: z
          .int()
          .meta({ description: 'percentage of System, System/(Idle + Busy) since last sampling' })
          .exactOptional(),
        usage: z
          .int()
          .meta({ description: 'percentage of load, Busy/(Idle + Busy) since last sampling' })
          .exactOptional(),
        user: z
          .int()
          .meta({ description: 'percentage of User, User/(Idle + Busy) since last sampling' })
          .exactOptional(),
      })
      .meta({ description: 'CPU/core stats list' })
      .exactOptional(),
    created_time: z.int().exactOptional(),
    for_site: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    ip_stat: z
      .object({
        ip: z.string().exactOptional(),
        ips: z
          .record(z.string(), z.string())
          .meta({ description: 'Property key is the interface name. IPs for each net interface' })
          .exactOptional(),
        macs: z
          .record(
            z.string(),
            z.string().meta({ description: 'MAC addresses for each net interface' }),
          )
          .meta({ description: 'Property key is the interface name. MAC for each net interface' })
          .exactOptional(),
      })
      .meta({ description: 'OOBM IP stats' })
      .exactOptional(),
    lag_stat: z
      .record(
        z.string(),
        z.object({
          active_ports: z
            .array(z.string())
            .meta({ description: 'list of ports active on the LAG defined by the LACP' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Stat for LAG (Link Aggregation Group). Property key is the LAG name' })
      .exactOptional(),
    last_seen: z.int().exactOptional(),
    mac: z.string().exactOptional(),
    memory_stat: z
      .object({
        active: z
          .int()
          .meta({
            description:
              'The amount of memory, in kibibytes, that has been used more recently and is usually not reclaimed unless absolutely necessary.',
          })
          .exactOptional(),
        available: z
          .int()
          .meta({
            description:
              'An estimate of how much memory is available for starting new applications, without swapping.',
          })
          .exactOptional(),
        buffers: z
          .int()
          .meta({
            description: 'The amount, in kibibytes, of temporary storage for raw disk blocks.',
          })
          .exactOptional(),
        cached: z
          .int()
          .meta({ description: 'The amount of physical RAM, in kibibytes, used as cache memory.' })
          .exactOptional(),
        free: z
          .int()
          .meta({
            description: 'The amount of physical RAM, in kibibytes, left unused by the system',
          })
          .exactOptional(),
        inactive: z
          .int()
          .meta({
            description:
              'The amount of memory, in kibibytes, that has been used less recently and is more eligible to be reclaimed for other purposes.',
          })
          .exactOptional(),
        swap_cached: z
          .int()
          .meta({
            description:
              'The amount of memory, in kibibytes, that has once been moved into swap, then back into the main memory, but still also remains in the swapfile.',
          })
          .exactOptional(),
        swap_free: z
          .int()
          .meta({ description: 'The total amount of swap free, in kibibytes.' })
          .exactOptional(),
        swap_total: z
          .int()
          .meta({ description: 'The total amount of swap available, in kibibytes.' })
          .exactOptional(),
        total: z
          .int()
          .meta({
            description:
              'Total amount of usable RAM, in kibibytes, which is physical RAM minus a number of reserved bits and the kernel binary code',
          })
          .exactOptional(),
        usage: z.int().exactOptional(),
      })
      .meta({ description: 'Memory usage' })
      .exactOptional(),
    model: z.string().exactOptional(),
    modified_time: z.int().exactOptional(),
    mxagent_registered: z.boolean().exactOptional(),
    mxcluster_id: z.uuid().exactOptional(),
    name: z.string().meta({ description: 'The name of the tunnel' }).exactOptional(),
    num_tunnels: z.int().exactOptional(),
    org_id: z.uuid().exactOptional(),
    port_stat: z
      .record(
        z.string(),
        z.object({
          full_duplex: z.boolean().exactOptional(),
          mac: z.string().exactOptional(),
          rx_bytes: z.number().exactOptional(),
          rx_errors: z.int().exactOptional(),
          rx_pkts: z.int().exactOptional(),
          speed: z.int().exactOptional(),
          state: z.string().exactOptional(),
          tx_bytes: z.int().exactOptional(),
          tx_errors: z.int().exactOptional(),
          tx_pkts: z.int().exactOptional(),
          up: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    sensor_stat: z.object({}).exactOptional(),
    service_stat: z
      .object({
        mxagent: z
          .object({
            ext_ip: z
              .string()
              .meta({
                description:
                  'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
              })
              .exactOptional(),
            last_seen: z
              .int()
              .meta({
                description:
                  'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
              })
              .exactOptional(),
            package_state: z
              .string()
              .meta({ description: 'package/service installation state.' })
              .exactOptional(),
            package_version: z
              .string()
              .meta({ description: 'package/service installation state.' })
              .exactOptional(),
            running_state: z
              .string()
              .meta({ description: 'service running state.' })
              .exactOptional(),
            uptime: z.int().meta({ description: 'service uptime.' }).exactOptional(),
          })
          .exactOptional(),
        tunterm: z
          .object({
            ext_ip: z
              .string()
              .meta({
                description:
                  'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
              })
              .exactOptional(),
            last_seen: z
              .int()
              .meta({
                description:
                  'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
              })
              .exactOptional(),
            package_state: z
              .string()
              .meta({ description: 'package/service installation state.' })
              .exactOptional(),
            package_version: z
              .string()
              .meta({ description: 'package/service installation state.' })
              .exactOptional(),
            running_state: z
              .string()
              .meta({ description: 'service running state.' })
              .exactOptional(),
            uptime: z.int().meta({ description: 'service uptime.' }).exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: 'stat for each services' })
      .exactOptional(),
    services: z.array(z.object({})).exactOptional(),
    site_id: z.uuid().exactOptional(),
    status: z.string().exactOptional(),
    tunterm_id: z.uuid().exactOptional(),
    tunterm_ip_config: z
      .object({
        gateway: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        netmask: z.string().exactOptional(),
      })
      .exactOptional(),
    tunterm_port_config: z
      .object({
        downstream_ports: z.array(z.object({})).exactOptional(),
        separate_upstream_downstream: z.boolean().exactOptional(),
        upstream_ports: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    tunterm_registered: z.boolean().exactOptional(),
    tunterm_stat: z.object({ monitoring_failed: z.boolean().exactOptional() }).exactOptional(),
    uptime: z.int().exactOptional(),
    virtualization_type: z
      .string()
      .meta({ description: 'Virtualization environment' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'stats_mxedge' })

export type StatsMxedge = z.infer<typeof StatsMxedgeSchema>

export const StatsMxtunnelSchema = z
  .object({
    ap: z.string().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    last_seen: z.int().meta({ readOnly: true }).exactOptional(),
    mxcluster_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mxedge_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mxtunnel_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    peer_mxedge_id: z
      .uuid()
      .meta({ description: 'MxEdge ID of the peer(mist edge to mist edge tunnel)', readOnly: true })
      .exactOptional(),
    remote_ip: z.string().meta({ readOnly: true }).exactOptional(),
    remote_port: z.int().meta({ readOnly: true }).exactOptional(),
    rx_control_pkts: z.int().meta({ readOnly: true }).exactOptional(),
    sessions: z
      .array(
        z.object({
          local_sid: z
            .int()
            .meta({
              description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
            }),
          remote_id: z.string().meta({ description: 'WxlanTunnel Remote ID' }),
          remote_sid: z
            .int()
            .meta({
              description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
            }),
          state: z.string(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of sessions\n', readOnly: true })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    state: z
      .enum([
        'idle',
        'wait-ctrl-reply',
        'wait-ctrl-conn',
        'established',
        'established_with_session',
      ])
      .meta({
        description:
          'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
        readOnly: true,
      })
      .exactOptional(),
    tx_control_pkts: z.int().meta({ readOnly: true }).exactOptional(),
    uptime: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'MxTunnels statistics ' })
  .meta({ ref: 'stats_mxtunnel' })

export type StatsMxtunnel = z.infer<typeof StatsMxtunnelSchema>

export const StatsOrgSchema = z
  .object({
    alarmtemplate_id: z.uuid(),
    allow_mist: z.boolean(),
    created_time: z.number(),
    id: z.uuid(),
    modified_time: z.number(),
    msp_id: z.uuid(),
    name: z.string(),
    num_devices: z.int(),
    num_devices_connected: z.int(),
    num_devices_disconnected: z.int(),
    num_inventory: z.int(),
    num_sites: z.int(),
    orggroup_ids: z.array(z.uuid()),
    session_expiry: z.int(),
    sle: z
      .array(
        z.object({
          path: z.string(),
          user_minutes: z.object({ ok: z.number(), total: z.number() }).exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: 'Org statistics' })
  .meta({ ref: 'stats_org' })

export type StatsOrg = z.infer<typeof StatsOrgSchema>

export const StatsSdkclientSchema = z
  .object({
    id: z.uuid(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }),
    map_id: z
      .uuid()
      .nullable()
      .meta({ description: 'map_id of the sdk client (if known), or null' })
      .exactOptional(),
    name: z.string().meta({ description: 'name of the sdk client (if provided)' }).exactOptional(),
    network_connection: z
      .object({ mac: z.string(), rssi: z.number(), signal_level: z.number(), type: z.string() })
      .meta({
        description:
          'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
      }),
    uuid: z.uuid().meta({ description: 'uuid of the sdk client' }),
    x: z
      .number()
      .meta({ description: 'x (in pixels) of user location on the map (if known)' })
      .exactOptional(),
    y: z
      .number()
      .meta({ description: 'y (in pixels) of user location on the map (if known)' })
      .exactOptional(),
  })
  .meta({ description: 'SDK Client statistics' })
  .meta({ ref: 'stats_sdkclient' })

export type StatsSdkclient = z.infer<typeof StatsSdkclientSchema>

export const StatsSdkclientDetailsSchema = z
  .object({
    id: z.uuid(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }),
    map_id: z
      .uuid()
      .nullable()
      .meta({ description: 'map_id of the sdk client (if known), or null' })
      .exactOptional(),
    name: z.string().meta({ description: 'name of the sdk client (if provided)' }).exactOptional(),
    network_connection: z
      .object({ mac: z.string(), rssi: z.number(), signal_level: z.number(), type: z.string() })
      .meta({
        description:
          'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
      })
      .exactOptional(),
    uuid: z.uuid().meta({ description: 'uuid of the sdk client' }),
    vbeacons: z
      .array(z.object({ id: z.uuid(), since: z.number() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'list of beacon_id’s of the sdk client is in and since when (if known)',
      })
      .exactOptional(),
    x: z
      .number()
      .meta({ description: 'x (in pixels) of user location on the map (if known)' })
      .exactOptional(),
    y: z
      .number()
      .meta({ description: 'y (in pixels) of user location on the map (if known)' })
      .exactOptional(),
    zones: z
      .array(z.object({ id: z.uuid(), since: z.number() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of zone_id’s of the sdk client is in and since when (if known)' })
      .exactOptional(),
  })
  .meta({ description: 'SDK Client Details statistics' })
  .meta({ ref: 'stats_sdkclient_details' })

export type StatsSdkclientDetails = z.infer<typeof StatsSdkclientDetailsSchema>

export const StatsSiteSchema = z
  .object({
    address: z.string(),
    alarmtemplate_id: z.uuid(),
    country_code: z.string(),
    created_time: z.number(),
    id: z.uuid(),
    lat: z.number(),
    latlng: z.object({ lat: z.number(), lng: z.number() }),
    lng: z.number(),
    modified_time: z.number(),
    msp_id: z.string(),
    name: z.string(),
    networktemplate_id: z.uuid(),
    num_ap: z.int(),
    num_ap_connected: z.int(),
    num_clients: z.int(),
    num_devices: z.int(),
    num_devices_connected: z.int(),
    num_gateway: z.int(),
    num_gateway_connected: z.int(),
    num_switch: z.int(),
    num_switch_connected: z.int(),
    org_id: z.uuid(),
    rftemplate_id: z.uuid(),
    secpolicy_id: z.any().exactOptional(),
    sitegroup_ids: z.array(z.uuid()),
    timezone: z.string(),
    tzoffset: z.int(),
  })
  .meta({ description: 'Site statistics' })
  .meta({ ref: 'stats_site' })

export type StatsSite = z.infer<typeof StatsSiteSchema>

export const StatsSwitchPortSchema = z
  .object({
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    mac: z.string().meta({ readOnly: true }),
    neighbor_mac: z
      .string()
      .meta({ description: 'chassis identifier of the chassis type listed', readOnly: true }),
    neighbor_port_desc: z
      .string()
      .meta({
        description:
          'description supplied by the system on the interface E.g. “GigabitEthernet2/0/39”',
        readOnly: true,
      })
      .exactOptional(),
    neighbor_system_name: z
      .string()
      .meta({
        description:
          'name supplied by the system on the interface E.g. neighbor system name E.g. “Kumar-Acc-SW.mist.local”',
        readOnly: true,
      })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }),
    poe_disabled: z
      .boolean()
      .meta({ description: 'is the POE configured not be disabled.', readOnly: true })
      .exactOptional(),
    port_id: z.string().meta({ readOnly: true }),
    port_mac: z.string().meta({ description: 'interface mac address', readOnly: true }),
    rx_bytes: z.int().meta({ description: 'rx bytes', readOnly: true }),
    rx_pkts: z.int().meta({ description: 'rx packets', readOnly: true }),
    site_id: z.uuid().meta({ readOnly: true }),
    speed: z.int().meta({ description: 'port speed', readOnly: true }).exactOptional(),
    tx_bytes: z.int().meta({ description: 'tx bytes', readOnly: true }),
    tx_pkts: z.int().meta({ description: 'tx packets', readOnly: true }),
    up: z
      .boolean()
      .meta({ description: 'indicates if interface is up', readOnly: true })
      .exactOptional(),
    xcvr_part_number: z.string().exactOptional(),
  })
  .meta({ description: 'Switch port statistics' })
  .meta({ ref: 'stats_switch_port' })

export type StatsSwitchPort = z.infer<typeof StatsSwitchPortSchema>

export const StatsUnconnectedClientsSchema = z
  .object({
    ap_mac: z.string().meta({ description: 'mac address of the AP that heard the client' }),
    last_seen: z.number().meta({ description: 'last seen timestamp' }),
    mac: z.string().meta({ description: 'mac address of the (unconnected) client' }),
    manufacture: z
      .string()
      .meta({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: z
      .uuid()
      .nullable()
      .meta({ description: 'map_id of the client (if known), or null' })
      .exactOptional(),
    rssi: z
      .int()
      .meta({ description: 'client RSSI observered by the AP that heard the client (in dBm)' }),
    x: z
      .int()
      .meta({ description: 'x (in pixels) of user location on the map (if known)' })
      .exactOptional(),
    y: z.int().meta({ description: 'y (in pixels) of user location on the map (if known)' }),
  })
  .meta({ description: 'Unconnected clients statistics' })
  .meta({ ref: 'stats_unconnected_clients' })

export type StatsUnconnectedClients = z.infer<typeof StatsUnconnectedClientsSchema>

export const StatsWantunnelSchema = z
  .object({
    auth_algo: z.string().meta({ description: 'authentication algorithm' }).exactOptional(),
    encrypt_algo: z.string().meta({ description: 'encryption algorithm' }).exactOptional(),
    ike_version: z.string().meta({ description: 'ike version' }).exactOptional(),
    ip: z.string().meta({ description: 'ip address' }).exactOptional(),
    last_event: z
      .string()
      .meta({ description: 'reason of why the tunnel is down' })
      .exactOptional(),
    mac: z.string().meta({ description: 'router mac address' }).exactOptional(),
    node: z.string().meta({ description: 'node0/node1' }).exactOptional(),
    org_id: z.string().exactOptional(),
    peer_host: z.string().meta({ description: 'peer host' }).exactOptional(),
    peer_ip: z.string().meta({ description: 'peer ip address' }).exactOptional(),
    protocol: z.enum(['ipsec', 'gre']).exactOptional(),
    rx_bytes: z.int().exactOptional(),
    rx_pkts: z.int().exactOptional(),
    site_id: z.string().exactOptional(),
    tunnel_name: z.string().meta({ description: 'Mist Tunnel Name' }).exactOptional(),
    tx_bytes: z.int().exactOptional(),
    tx_pkts: z.int().exactOptional(),
    up: z.boolean().exactOptional(),
    uptime: z
      .int()
      .meta({ description: 'duration from first (or last) SA was established' })
      .exactOptional(),
  })
  .meta({ ref: 'stats_wantunnel' })

export type StatsWantunnel = z.infer<typeof StatsWantunnelSchema>

export const StatsWxruleSchema = z
  .object({
    action: z.string(),
    client_mac: z.array(z.string()),
    dst_allow_wxtags: z.array(z.string()),
    dst_deny_wxtags: z.array(z.string()),
    dst_wxtags: z.array(z.string()),
    name: z.string(),
    order: z.int(),
    src_wxtags: z.array(z.string()),
    usage: z.object({}),
  })
  .meta({ description: 'Wxrule statistics' })
  .meta({ ref: 'stats_wxrule' })

export type StatsWxrule = z.infer<typeof StatsWxruleSchema>

export const StatsZoneSchema = z
  .object({
    assets_waits: z
      .object({
        avg: z.number().meta({ description: 'average wait time in seconds' }),
        max: z.number().meta({ description: 'longest wait time in seconds' }),
        min: z.number().meta({ description: 'shortest wait time in seconds' }),
        p95: z.number().meta({ description: '95th percentile of all the wait time(s)' }),
      })
      .meta({ description: 'ble asset wait time right now' })
      .exactOptional(),
    clients_waits: z
      .object({
        avg: z.number().meta({ description: 'average wait time in seconds' }),
        max: z.number().meta({ description: 'longest wait time in seconds' }),
        min: z.number().meta({ description: 'shortest wait time in seconds' }),
        p95: z.number().meta({ description: '95th percentile of all the wait time(s)' }),
      })
      .meta({ description: 'client wait time right now' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'id of the zone' }),
    map_id: z.uuid().meta({ description: 'map_id of the zone' }),
    name: z.string().meta({ description: 'name of the zone' }),
    num_assets: z.int().meta({ description: 'number of assets' }).exactOptional(),
    num_clients: z
      .int()
      .meta({ description: 'number of wifi clients (unconnected + connected)' })
      .exactOptional(),
    num_sdkclients: z.int().meta({ description: 'number of sdk clients' }),
    sdkclients_waits: z
      .object({
        avg: z.number().meta({ description: 'average wait time in seconds' }),
        max: z.number().meta({ description: 'longest wait time in seconds' }),
        min: z.number().meta({ description: 'shortest wait time in seconds' }),
        p95: z.number().meta({ description: '95th percentile of all the wait time(s)' }),
      })
      .meta({ description: 'sdkclient wait time right now' })
      .exactOptional(),
  })
  .meta({ description: 'Zone statistics' })
  .meta({ ref: 'stats_zone' })

export type StatsZone = z.infer<typeof StatsZoneSchema>

export const StatsZoneDetailsSchema = z
  .object({
    assets: z
      .array(z.string())
      .meta({ description: 'list of ble assets currently in the zone and when they entered' })
      .exactOptional(),
    client_waits: z
      .object({
        avg: z.int().meta({ description: 'average wait time in seconds' }),
        max: z.int().meta({ description: 'longest wait time in seconds' }),
        min: z.int().meta({ description: 'shortest wait time in seconds' }),
        p95: z.int().meta({ description: '95th percentile of all the wait time(s)' }),
      })
      .meta({ description: 'client wait time right now' }),
    clients: z
      .array(z.string())
      .meta({ description: 'list of clients currently in the zone and when they entered' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'id of the zone' }),
    map_id: z.uuid().meta({ description: 'map_id of the zone' }),
    name: z.string().meta({ description: 'name of the zone' }),
    num_clients: z.int(),
    num_sdkclients: z.int().meta({ description: 'sdkclient wait time right now' }),
    sdkclients: z
      .array(z.string())
      .meta({ description: 'list of sdkclients currently in the zone and when they entered' })
      .exactOptional(),
  })
  .meta({ description: 'Zone details statistics' })
  .meta({ ref: 'stats_zone_details' })

export type StatsZoneDetails = z.infer<typeof StatsZoneDetailsSchema>

export const TemplateSchema = z
  .object({
    applies: z
      .object({
        org_id: z
          .uuid()
          .meta({
            description:
              'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
          })
          .exactOptional(),
        site_ids: z.array(z.uuid()).meta({ description: 'list of site ids' }).exactOptional(),
        sitegroup_ids: z
          .array(z.uuid())
          .meta({ description: 'list of sitegroup ids' })
          .exactOptional(),
      })
      .meta({
        description:
          'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    deviceprofile_ids: z
      .array(z.uuid())
      .meta({ description: 'list of Device Profile ids' })
      .exactOptional(),
    exceptions: z
      .object({
        site_ids: z.array(z.uuid()).meta({ description: 'list of site ids' }).exactOptional(),
        sitegroup_ids: z
          .array(z.uuid())
          .meta({ description: 'list of sitegroup ids' })
          .exactOptional(),
      })
      .meta({ description: 'where this template should not be applied to (takes precedence)' })
      .exactOptional(),
    filter_by_deviceprofile: z
      .boolean()
      .meta({ description: 'whether to further filter by Device Profile' })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Template' })
  .meta({ ref: 'template' })

export type Template = z.infer<typeof TemplateSchema>

export const TicketSchema = z
  .object({
    case_number: z.string().meta({ readOnly: true }).exactOptional(),
    comments: z
      .array(
        z.object({
          attachments: z
            .array(
              z.object({
                content_type: z.string().exactOptional(),
                content_url: z.string().exactOptional(),
                size: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
          author: z.string(),
          comment: z.string(),
          created_at: z.int(),
        }),
      )
      .exactOptional(),
    created_at: z.int().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    requester: z.string().meta({ readOnly: true }).exactOptional(),
    requester_email: z.email().meta({ description: 'email of the requester' }).exactOptional(),
    status: z
      .enum(['open', 'pending', 'solved', 'closed'])
      .meta({
        description:
          'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
      })
      .exactOptional(),
    subject: z.string(),
    type: z.string().meta({ description: 'question (default) / bug / critical' }),
    updated_at: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Support Ticket' })
  .meta({ ref: 'ticket' })

export type Ticket = z.infer<typeof TicketSchema>

export const VbeaconSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    major: z.int().meta({ description: 'bluetooth tag major' }).exactOptional(),
    map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
    message: z
      .string()
      .meta({
        description: 'a message that can be displayed when the sdkclient gets near the vbeacon',
      })
      .exactOptional(),
    minor: z.int().meta({ description: 'bluetooth tag minor' }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    power: z
      .int()
      .min(-30)
      .max(100)
      .default(4)
      .meta({
        description:
          'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
      })
      .exactOptional(),
    power_mode: z
      .enum(['default', 'custom'])
      .default('default')
      .meta({ description: 'default / custom' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    url: z.string().meta({ description: 'URL to show, optional' }).exactOptional(),
    uuid: z.uuid().meta({ description: 'bluetooth tag UUID' }).exactOptional(),
    wayfinding_nodename: z
      .string()
      .meta({ description: 'the name to be used in wayfinding_path or wayfinding_grid blob' })
      .exactOptional(),
    x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
    y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
  })
  .meta({ description: 'vBeacon' })
  .meta({ ref: 'vbeacon' })

export type Vbeacon = z.infer<typeof VbeaconSchema>

export const VpnSchema = z
  .object({
    created_time: z.int().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    paths: z.record(
      z.string(),
      z.object({
        bfd_profile: z.enum(['broadband', 'lte']).default('broadband').exactOptional(),
        ip: z
          .string()
          .min(1)
          .meta({ description: 'if different from the wan port' })
          .exactOptional(),
      }),
    ),
  })
  .meta({ description: '' })
  .meta({ ref: 'vpn' })

export type Vpn = z.infer<typeof VpnSchema>

export const WebhookSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'whether webhook is enabled' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    headers: z
      .object({})
      .nullable()
      .meta({
        description:
          'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().meta({ description: 'name of the webhook' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    secret: z
      .string()
      .nullable()
      .meta({
        description:
          'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
      })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    splunk_token: z
      .string()
      .nullable()
      .meta({
        description:
          'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
      })
      .exactOptional(),
    topics: z
      .array(
        z.enum([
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
        ]),
      )
      .default([])
      .meta({
        description:
          'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
      })
      .exactOptional(),
    type: z
      .enum(['http-post', 'splunk'])
      .nullable()
      .meta({ description: 'http-post (default) / splunk / google-pubsub / aws-sns' })
      .exactOptional(),
    url: z.string().nullable().exactOptional(),
    verify_cert: z
      .boolean()
      .default(false)
      .meta({ description: 'when url uses HTTPS, whether to verify the certificate' })
      .exactOptional(),
  })
  .meta({ ref: 'webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookAlarmsSchema = z
  .object({
    events: z
      .array(
        z.object({
          aps: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
          bssids: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
          count: z
            .int()
            .meta({
              description:
                'If present, represents number of events of given type occurred in current interval, default=1',
              readOnly: true,
            })
            .exactOptional(),
          event_id: z.uuid().meta({ description: 'event id', readOnly: true }).exactOptional(),
          for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
          id: z.uuid().meta({ readOnly: true }),
          last_seen: z.number().meta({ readOnly: true }),
          org_id: z.uuid().meta({ description: 'org id', readOnly: true }),
          site_id: z.uuid().meta({ description: 'site id', readOnly: true }),
          ssids: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
          timestamp: z.int().meta({ readOnly: true }),
          type: z.string().meta({ description: 'event type', readOnly: true }),
          update: z
            .boolean()
            .meta({
              description:
                'If presents, represents that this is an update to event with given id sent earlier. default=false',
              readOnly: true,
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('alarms').meta({ description: 'topic subscribed to' }),
  })
  .meta({
    description:
      '**N.B.**: Fields like `aps`, `bssids`, `ssids` are event specific. They are relevant to this event type ( rogue-ap-detected). For a different event type, different fields may be sent. These don’t contain all affected entities and are representative samples of entities (capped at 10). For marvis action related events, we expose `details` to include more event specific details.\n\nEvents specific fields for other alarm event type can be found with API https://api.mist.com/api/v1/const/alarm_defs, under “fields” array of /alarm_defs response object.',
  })
  .meta({ ref: 'webhook_alarms' })

export type WebhookAlarms = z.infer<typeof WebhookAlarmsSchema>

export const WebhookAssetRawSchema = z
  .object({
    events: z
      .array(
        z.object({
          asset_id: z.uuid().meta({ description: 'asset id' }),
          beam: z
            .int()
            .meta({ description: 'antenna index, from 1-8, clock-wise starting from the LED' }),
          device_id: z.uuid().meta({ description: 'device where the asset reading is from' }),
          ibeacon_major: z.int().meta({ description: 'iBeacon major' }).exactOptional(),
          ibeacon_minor: z.int().meta({ description: 'iBeacon minor' }).exactOptional(),
          ibeacon_uuid: z.uuid().meta({ description: 'iBeacon UUID' }).exactOptional(),
          mac: z.string().meta({ description: 'MAC of the beacon' }),
          map_id: z.uuid().meta({ description: 'map id' }),
          mfg_company_id: z
            .number()
            .meta({ description: 'optional, BLE manufacturing company ID' }),
          mfg_data: z
            .string()
            .meta({
              description:
                'optional, BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
            }),
          rssi: z.number().meta({ description: 'signal strength' }),
          service_data_data: z
            .string()
            .meta({ description: 'optional, data from service data' })
            .exactOptional(),
          service_data_last_rx_time: z
            .int()
            .meta({ description: 'optional, last data transmit time from service data' })
            .exactOptional(),
          service_data_rx_cnt: z
            .int()
            .meta({ description: 'optional, data transmit count from service data' })
            .exactOptional(),
          service_data_uuid: z
            .uuid()
            .meta({ description: 'optional, UUID from service data' })
            .exactOptional(),
          service_packets: z
            .array(
              z.object({
                service_data: z
                  .string()
                  .meta({ description: 'ata from service data' })
                  .exactOptional(),
                service_uuid: z
                  .string()
                  .meta({ description: 'UUID from service data' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'list of service data packets heard from the asset/ beacon' })
            .exactOptional(),
          site_id: z.uuid().meta({ description: 'site id' }),
          timestamp: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('asset-raw').meta({ description: 'topic subscribed to' }),
  })
  .meta({ description: 'asset raw webhook' })
  .meta({ ref: 'webhook_asset_raw' })

export type WebhookAssetRaw = z.infer<typeof WebhookAssetRawSchema>

export const WebhookAuditsSchema = z
  .object({
    events: z
      .array(
        z.object({
          admin_name: z.string(),
          device_id: z.uuid(),
          id: z.uuid(),
          message: z.string(),
          org_id: z.uuid(),
          site_id: z.uuid(),
          src_ip: z.string(),
          timestamp: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('audits'),
  })
  .meta({ description: 'audit webhook' })
  .meta({ ref: 'webhook_audits' })

export type WebhookAudits = z.infer<typeof WebhookAuditsSchema>

export const WebhookClientJoinSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap: z.string().meta({ description: 'mac address of the AP the client connected to' }),
          ap_name: z
            .string()
            .meta({ description: 'user-friendly name of the AP the client connected to.' }),
          band: z.string().meta({ description: '5GHz or 2.4GHz band' }),
          bssid: z.string(),
          connect: z.int().meta({ description: 'time when the user connects' }),
          connect_float: z
            .number()
            .meta({ description: 'floating point connect timestamp with millisecond precision' }),
          mac: z.string().meta({ description: 'the client’s mac' }),
          org_id: z.uuid(),
          rssi: z.number().meta({ description: 'RSSI when the client associated' }),
          site_id: z.uuid(),
          site_name: z.string(),
          ssid: z.string().meta({ description: 'ESSID' }),
          timestamp: z.number(),
          version: z.number().meta({ description: 'schema version of this message' }),
          wlan_id: z.uuid(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('client-join'),
  })
  .meta({ description: 'client join webhook' })
  .meta({ ref: 'webhook_client_join' })

export type WebhookClientJoin = z.infer<typeof WebhookClientJoinSchema>

export const WebhookClientSessionsSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap: z
            .string()
            .meta({ description: 'mac address of the AP the client roamed or disconnected from' }),
          ap_name: z
            .string()
            .meta({
              description: 'user-friendly name of the AP the client roamed or disconnected from.',
            }),
          band: z.string().meta({ description: '5GHz or 2.4GHz band' }),
          bssid: z.string(),
          client_family: z
            .string()
            .meta({ description: 'device family E.g. “Mac”, “iPhone”, “Apple watch”' }),
          client_manufacture: z.string().meta({ description: 'device manufacturer E.g. “Apple”' }),
          client_model: z.string().meta({ description: 'device model E.g. “8+”, “XS”' }),
          client_os: z
            .string()
            .meta({ description: 'device operating system E.g. “Mojave”, “Windows 10”, “Linux”' }),
          connect: z.int().meta({ description: 'time when the user connects' }),
          connect_float: z
            .number()
            .meta({ description: 'floating point connect timestamp with millisecond precision' }),
          disconnect: z.int().meta({ description: 'time when the user disconnects' }),
          disconnect_float: z
            .number()
            .meta({
              description: 'floating point disconnect timestamp with millisecond precision',
            }),
          duration: z
            .int()
            .meta({
              description:
                'the duration of the roamed or complete session indicated by termination_reason field.',
            }),
          mac: z.string().meta({ description: 'the client’s mac' }),
          next_ap: z.string().meta({ description: 'the AP the client has roamed to.' }),
          org_id: z.uuid(),
          rssi: z.number().meta({ description: 'latest average RSSI before the user disconnects' }),
          site_id: z.uuid(),
          site_name: z.string(),
          ssid: z.string(),
          termination_reason: z
            .int()
            .meta({
              description:
                '1 disassociate - when the client disassociates. 2 inactive - when the client is timeout. 3 roamed - when the client is roamed between APs',
            }),
          timestamp: z.number(),
          version: z.number().meta({ description: 'schema version of this message' }),
          wlan_id: z.uuid(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('client-sessions'),
  })
  .meta({ description: 'client session webhook' })
  .meta({ ref: 'webhook_client_sessions' })

export type WebhookClientSessions = z.infer<typeof WebhookClientSessionsSchema>

export const WebhookDeviceEventsSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap: z
            .string()
            .meta({ description: '(will be deprecated soon; please use mac instead) ap mac' })
            .exactOptional(),
          ap_name: z
            .string()
            .meta({
              description: '(will be deprecated soon; please use device_name instead) ap name',
            })
            .exactOptional(),
          audit_id: z.uuid().meta({ description: '(optional) audit id' }).exactOptional(),
          device_name: z.string().meta({ description: 'device name' }),
          device_type: z
            .enum(['ap', 'switch', 'gateway'])
            .meta({ description: 'device type (ap/switch/gateway)' }),
          ev_type: z
            .enum(['notice', 'warn'])
            .meta({ description: '(optional) event advisory (notice/warn)' }),
          mac: z.string().meta({ description: 'device mac' }),
          org_id: z.uuid().meta({ description: 'org id' }),
          reason: z.string().meta({ description: '(optional) event reason' }).exactOptional(),
          site_id: z.uuid().meta({ description: 'site id' }).exactOptional(),
          site_name: z.string().meta({ description: 'site name' }).exactOptional(),
          text: z.string().meta({ description: '(optional) event description' }).exactOptional(),
          timestamp: z.int().meta({ description: 'time the event occurred e.g. 1565987313' }),
          type: z.string().meta({ description: 'event type' }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('device-events').meta({ description: 'topic subscribed to' }),
  })
  .meta({ description: 'device event  webhook' })
  .meta({ ref: 'webhook_device_events' })

export type WebhookDeviceEvents = z.infer<typeof WebhookDeviceEventsSchema>

export const WebhookDeviceUpdownsSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap: z.string().meta({ readOnly: true }),
          ap_name: z.string().meta({ readOnly: true }),
          for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
          org_id: z.uuid().meta({ readOnly: true }),
          site_id: z.uuid().meta({ readOnly: true }),
          site_name: z.string().meta({ readOnly: true }),
          timestamp: z.number(),
          type: z.string().meta({ readOnly: true }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('device-updowns'),
  })
  .meta({ description: 'device up/down webhook' })
  .meta({ ref: 'webhook_device_updowns' })

export type WebhookDeviceUpdowns = z.infer<typeof WebhookDeviceUpdownsSchema>

export const WebhookDiscoveredRawRssiSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap_loc: z
            .array(z.number())
            .meta({
              description: 'coordinates (if any) of reporting AP (updated once in 60s per client)',
            })
            .exactOptional(),
          beam: z
            .int()
            .meta({ description: 'antenna index, from 1-8, clock-wise starting from the LED' }),
          device_id: z.uuid().meta({ description: 'device id of the reporting AP' }),
          ibeacon_major: z.int().exactOptional(),
          ibeacon_minor: z.int().exactOptional(),
          ibeacon_uuid: z.uuid().exactOptional(),
          is_asset: z.boolean().exactOptional(),
          mac: z.string().meta({ description: 'MAC of the asset/ beacon' }),
          map_id: z.uuid(),
          mfg_company_id: z
            .string()
            .meta({ description: 'BLE manufacturing company ID' })
            .exactOptional(),
          mfg_data: z
            .string()
            .meta({
              description: 'BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
            })
            .exactOptional(),
          org_id: z.uuid(),
          rssi: z.number().meta({ description: 'signal strength' }),
          service_packets: z
            .array(
              z.object({
                service_data: z.string().exactOptional(),
                service_uuid: z.uuid().exactOptional(),
              }),
            )
            .exactOptional(),
          site_id: z.uuid(),
          timestamp: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    topic: z.string(),
  })
  .meta({ ref: 'webhook_discovered_raw_rssi' })

export type WebhookDiscoveredRawRssi = z.infer<typeof WebhookDiscoveredRawRssiSchema>

export const WebhookLocationSchema = z
  .object({
    events: z
      .array(
        z.object({
          battery_voltage: z.int().exactOptional(),
          eddystone_uid_instance: z.string().exactOptional(),
          eddystone_uid_namespace: z.string().exactOptional(),
          eddystone_url_url: z.string().exactOptional(),
          ibeacon_major: z.int().exactOptional(),
          ibeacon_minor: z.int().exactOptional(),
          ibeacon_uuid: z.uuid().exactOptional(),
          id: z
            .uuid()
            .meta({
              description:
                'unique id of the client (a client would have different id for different org)',
            }),
          mac: z.string().exactOptional(),
          map_id: z.uuid().meta({ description: 'map id' }),
          mfg_company_id: z
            .int()
            .meta({ description: 'optional, BLE manufacturing company ID' })
            .exactOptional(),
          mfg_data: z
            .string()
            .meta({
              description:
                'optional, BLE manufacturing data in hex byte-string format (ie "112233AABBCC")',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'name of the client, may be empty' })
            .exactOptional(),
          site_id: z.uuid(),
          timestamp: z.int().meta({ description: 'timestamp of the event, epoch' }),
          type: z.string(),
          wifi_beacon_extended_info: z
            .array(
              z.object({
                frame_ctrl: z
                  .int()
                  .meta({ description: 'frame control field of 802.11 header' })
                  .exactOptional(),
                payload: z
                  .string()
                  .meta({ description: 'Extended Info Payload associated with frame' })
                  .exactOptional(),
                seq_ctrl: z
                  .int()
                  .meta({ description: 'sequence control field of 802.11 header' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'optional, list of extended beacon info packets heard from the client, frame and sequence control included with the payload',
            })
            .exactOptional(),
          x: z.int().meta({ description: 'x, in meter' }),
          y: z.int().meta({ description: 'y, in meter' }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('location').meta({ description: 'topic subscribed to' }),
  })
  .meta({ description: 'location  webhook' })
  .meta({ ref: 'webhook_location' })

export type WebhookLocation = z.infer<typeof WebhookLocationSchema>

export const WebhookOccupancyAlertsSchema = z
  .object({
    events: z
      .array(
        z.object({
          alert_events: z
            .array(
              z.object({
                current_occupancy: z.int(),
                map_id: z.uuid(),
                occupancy_limit: z.int(),
                org_id: z.uuid(),
                timestamp: z.number(),
                type: z
                  .enum(['COMPLIANCE-VIOLATION', 'COMPLIANCE-OK'])
                  .meta({ description: 'event type (COMPLIANCE-VIOLATION / COMPLIANCE-OK)' }),
                zone_id: z.uuid(),
                zone_name: z.string(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description:
                'list of occupancy alerts for non-compliance zones within the site detected around the same time',
              readOnly: true,
            })
            .exactOptional(),
          for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
          site_id: z.uuid().meta({ readOnly: true }),
          site_name: z.string().meta({ readOnly: true }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('occupancy-alerts'),
  })
  .meta({ description: 'occupancy alert  webhook' })
  .meta({ ref: 'webhook_occupancy_alerts' })

export type WebhookOccupancyAlerts = z.infer<typeof WebhookOccupancyAlertsSchema>

export const WebhookPingSchema = z
  .object({
    events: z
      .array(z.object({ id: z.uuid(), name: z.string(), site_id: z.uuid(), timestamp: z.number() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('ping'),
  })
  .meta({ description: 'ping webhook' })
  .meta({ ref: 'webhook_ping' })

export type WebhookPing = z.infer<typeof WebhookPingSchema>

export const WebhookSdkclientScanDataSchema = z
  .object({
    events: z
      .array(
        z.object({
          connection_ap: z
            .string()
            .min(1)
            .meta({ description: 'mac address of the AP the client is connected to' }),
          connection_band: z
            .string()
            .min(1)
            .meta({ description: '5GHz or 2.4GHz band, of the BSSID the client is connected to' }),
          connection_bssid: z
            .string()
            .min(1)
            .meta({ description: 'BSSID of the AP the client is connected to' }),
          connection_channel: z
            .int()
            .meta({ description: 'channel of the band the client is connected to' }),
          connection_rssi: z
            .number()
            .meta({ description: 'RSSI of the client’s connection to the AP/BSSID' }),
          last_seen: z.number().meta({ description: 'time client last seen with scan data' }),
          mac: z.string().min(1).meta({ description: 'the client’s mac' }),
          scan_data: z
            .array(
              z.object({
                ap: z
                  .string()
                  .min(1)
                  .meta({ description: 'mac address of the AP associated with the BSSID scanned' }),
                band: z
                  .enum(['2.4', '5'])
                  .meta({ description: '5GHz or 2.4GHz band, associated with the BSSID scanned' }),
                bssid: z
                  .string()
                  .min(1)
                  .meta({ description: 'BSSID found during client’s background scan for wifi' }),
                channel: z.int().meta({ description: 'channel of the band found in the scan' }),
                rssi: z
                  .number()
                  .meta({ description: 'client’s RSSI relative to the BSSID scanned' }),
                ssid: z.string().min(1).meta({ description: 'ESSID containing the BSSID scanned' }),
                timestamp: z
                  .number()
                  .meta({ description: 'time the scan of the particular BSSID occurred' }),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          site_id: z.string().min(1).meta({ description: 'Site ID' }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true }),
    topic: z.literal('sdkclient-scan-data').default('sdkclient-scan-data'),
  })
  .meta({ description: '' })
  .meta({ ref: 'webhook_sdkclient-scan-data' })

export type WebhookSdkclientScanData = z.infer<typeof WebhookSdkclientScanDataSchema>

export const WebhookZoneSchema = z
  .object({
    events: z
      .array(
        z.object({
          asset_id: z.uuid().meta({ description: 'uuid of named asset' }).exactOptional(),
          id: z.uuid().meta({ description: 'uuid of SDK-client' }),
          mac: z
            .string()
            .meta({ description: 'mac address of wifi client or asset' })
            .exactOptional(),
          map_id: z.uuid().meta({ description: 'map id' }),
          name: z
            .string()
            .meta({ description: 'name of the client, may be empty' })
            .exactOptional(),
          site_id: z.uuid().meta({ description: 'site id' }),
          timestamp: z.int().meta({ description: 'timestamp of the event, epoch' }),
          trigger: z.enum(['enter', 'exit']).meta({ description: 'enter / exit' }),
          type: z.string(),
          zone_id: z.uuid().meta({ description: 'zone id' }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('zone').meta({ description: 'topic subscribed to' }),
  })
  .meta({ description: 'zone webhook' })
  .meta({ ref: 'webhook_zone' })

export type WebhookZone = z.infer<typeof WebhookZoneSchema>

export const WiredClientResponseSchema = z
  .object({
    device_mac: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    device_mac_port: z
      .array(
        z
          .object({
            device_mac: z.string().min(1).exactOptional(),
            ip: z.string().meta({ readOnly: true }).exactOptional(),
            port_id: z.string().meta({ readOnly: true }).exactOptional(),
            port_parent: z.string().exactOptional(),
            start: z.string().meta({ readOnly: true }).exactOptional(),
            vlan: z.int().meta({ readOnly: true }).exactOptional(),
            when: z.string().meta({ readOnly: true }).exactOptional(),
          })
          .meta({ readOnly: true }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true })
      .exactOptional(),
    ip: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    mac: z.string().meta({ readOnly: true }).exactOptional(),
    org_id: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    port_id: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    site_id: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    timestamp: z.number().meta({ readOnly: true }).exactOptional(),
    vlan: z
      .array(z.int().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'wired_client.response' })

export type WiredClientResponse = z.infer<typeof WiredClientResponseSchema>

export const WlanPortalTemplateSchema = z
  .object({
    accessCodeAlternateEmail: z
      .string()
      .meta({ description: '“Please provide valid alternate email”' })
      .exactOptional(),
    alignment: z
      .string()
      .meta({ description: 'defines alignment on portal. “left” is default.' })
      .exactOptional(),
    authButtonAmazon: z
      .string()
      .meta({ description: 'label for Amazon auth button' })
      .exactOptional(),
    authButtonAzure: z
      .string()
      .meta({ description: 'label for Azure auth button' })
      .exactOptional(),
    authButtonEmail: z
      .string()
      .meta({ description: 'label for Email auth button' })
      .exactOptional(),
    authButtonFacebook: z
      .string()
      .meta({ description: 'label for Facebook auth button' })
      .exactOptional(),
    authButtonGoogle: z
      .string()
      .meta({ description: 'label for Google auth button' })
      .exactOptional(),
    authButtonMicrosoft: z
      .string()
      .meta({ description: 'label for Microsoft auth button' })
      .exactOptional(),
    authButtonPassphrase: z
      .string()
      .meta({ description: 'label for passphrase auth button' })
      .exactOptional(),
    authButtonSms: z.string().meta({ description: 'label for SMS auth button' }).exactOptional(),
    authButtonSponsor: z
      .string()
      .meta({ description: 'label for Sponsor auth button' })
      .exactOptional(),
    authLabel: z.string().meta({ description: '“Connect to WiFi with”' }).exactOptional(),
    backLink: z
      .string()
      .meta({ description: 'label of the link to go back to /logon' })
      .exactOptional(),
    color: z.string().meta({ description: '“#1074bc”' }).exactOptional(),
    colorDark: z.string().meta({ description: '“#0b5183”' }).exactOptional(),
    colorLight: z.string().meta({ description: '“#3589c6”' }).exactOptional(),
    company: z
      .boolean()
      .default(false)
      .meta({ description: 'whether company field is required' })
      .exactOptional(),
    companyError: z
      .string()
      .meta({ description: 'error message when company not provided' })
      .exactOptional(),
    companyLabel: z.string().meta({ description: 'label of company field' }).exactOptional(),
    email: z
      .boolean()
      .default(false)
      .meta({ description: 'whether email field is required' })
      .exactOptional(),
    emailAccessDomainError: z
      .string()
      .meta({
        description:
          'error message when a user has valid social login but doesn’t match specified email domains.',
      })
      .exactOptional(),
    emailCancel: z
      .string()
      .meta({ description: 'Label for cancel confirmation code submission using email auth' })
      .exactOptional(),
    emailCodeCancel: z.string().exactOptional(),
    emailCodeError: z
      .string()
      .meta({ description: '“Please provide valid alternate email”' })
      .exactOptional(),
    emailCodeFieldLabel: z.string().meta({ description: '“Confirmation Code”' }).exactOptional(),
    emailCodeMessage: z
      .string()
      .meta({ description: '“Enter the access number that was sent to your email address.”' })
      .exactOptional(),
    emailCodeSubmit: z.string().meta({ description: '“Sign In' }).exactOptional(),
    emailCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
    emailError: z
      .string()
      .meta({ description: 'error message when email not provided' })
      .exactOptional(),
    emailFieldLabel: z.string().meta({ description: '“Enter your email address”' }).exactOptional(),
    emailLabel: z.string().meta({ description: 'label of email field' }).exactOptional(),
    emailMessage: z
      .string()
      .meta({
        description:
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      })
      .exactOptional(),
    emailSubmit: z
      .string()
      .meta({ description: 'Label for confirmation code submit button using email auth' })
      .exactOptional(),
    emailTitle: z.string().meta({ description: '“Sign in with Email”' }).exactOptional(),
    field1: z.boolean().meta({ description: 'whether to ask field1' }).exactOptional(),
    field1Error: z
      .string()
      .meta({ description: 'error message when field1 not provided' })
      .exactOptional(),
    field1Label: z.string().meta({ description: 'label of field1' }).exactOptional(),
    field1Required: z
      .boolean()
      .meta({ description: 'whether field1 is required field' })
      .exactOptional(),
    field2: z.boolean().meta({ description: 'whether to ask field2' }).exactOptional(),
    field2Error: z
      .string()
      .meta({ description: 'error message when field2 not provided' })
      .exactOptional(),
    field2Label: z.string().meta({ description: 'label of field2' }).exactOptional(),
    field2Required: z
      .boolean()
      .meta({ description: 'whether field2 is required field' })
      .exactOptional(),
    field3: z.boolean().meta({ description: 'whether to ask field3' }).exactOptional(),
    field3Error: z
      .string()
      .meta({ description: 'error message when field3 not provided' })
      .exactOptional(),
    field3Label: z.string().meta({ description: 'label of field3' }).exactOptional(),
    field3Required: z
      .boolean()
      .meta({ description: 'whether field3 is required field' })
      .exactOptional(),
    field4: z.boolean().meta({ description: 'whether to ask field4' }).exactOptional(),
    field4Error: z
      .string()
      .meta({ description: 'error message when field4 not provided' })
      .exactOptional(),
    field4Label: z.string().meta({ description: 'label of field4' }).exactOptional(),
    field4Required: z
      .boolean()
      .meta({ description: 'whether field4 is required field' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: '“Please enjoy the complimentary Wifi”' })
      .exactOptional(),
    name: z
      .boolean()
      .default(false)
      .meta({ description: 'whether name field is required' })
      .exactOptional(),
    nameError: z
      .string()
      .meta({ description: 'error message when name not provided' })
      .exactOptional(),
    nameLabel: z.string().meta({ description: 'label of name field' }).exactOptional(),
    optout: z
      .boolean()
      .meta({ description: 'whether to display “Do Not Store My Personal Information”' })
      .exactOptional(),
    optoutLabel: z
      .string()
      .meta({ description: 'label for “Do Not Store My Personal Information”' })
      .exactOptional(),
    pageTitle: z.string().meta({ description: '“Welcome”' }),
    passphraseCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    passphraseError: z
      .string()
      .meta({ description: 'error message when invalid passphrase is provided' })
      .exactOptional(),
    passphraseLabel: z.string().meta({ description: 'Passphrase' }).exactOptional(),
    passphraseMessage: z.string().meta({ description: '“Login using passphrase”' }).exactOptional(),
    passphraseSubmit: z.string().meta({ description: '“Sign in”' }).exactOptional(),
    passphraseTitle: z
      .string()
      .meta({ description: 'Title for passphrase details page' })
      .exactOptional(),
    poweredBy: z
      .boolean()
      .default(true)
      .meta({ description: 'whether to show “Powered by Mist”' })
      .exactOptional(),
    requiredFieldLabel: z
      .string()
      .meta({ description: 'label to denote required field' })
      .exactOptional(),
    signInLabel: z.string().meta({ description: 'label of the button to /signin' }).exactOptional(),
    smsCarrierDefault: z.string().meta({ description: '“Please Select”' }).exactOptional(),
    smsCarrierError: z
      .string()
      .meta({ description: '“Please select a mobile carrier”' })
      .exactOptional(),
    smsCarrierFieldLabel: z
      .string()
      .meta({ description: 'label for mobile carrier drop-down list' })
      .exactOptional(),
    smsCodeCancel: z
      .string()
      .meta({ description: 'Label for cancel confirmation code submission' })
      .exactOptional(),
    smsCodeError: z
      .string()
      .meta({ description: 'error message when confirmation code is invalid' })
      .exactOptional(),
    smsCodeFieldLabel: z.string().meta({ description: '“Confirmation Code”' }).exactOptional(),
    smsCodeMessage: z
      .string()
      .meta({ description: '“Enter the confirmation code”' })
      .exactOptional(),
    smsCodeSubmit: z
      .string()
      .meta({ description: 'Label for confirmation code submit button' })
      .exactOptional(),
    smsCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
    smsCountryFieldLabel: z.string().meta({ description: '“Country Code”' }).exactOptional(),
    smsCountryFormat: z.string().meta({ description: '“+1”' }).exactOptional(),
    smsHaveAccessCode: z
      .string()
      .meta({ description: 'Label for checkbox to specify that the user has access code' })
      .exactOptional(),
    smsMessageFormat: z
      .string()
      .meta({
        description:
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      })
      .exactOptional(),
    smsNumberCancel: z
      .string()
      .meta({ description: 'label for canceling mobile details for SMS auth' })
      .exactOptional(),
    smsNumberError: z.string().meta({ description: '“Invalid Mobile Number”' }).exactOptional(),
    smsNumberFieldLabel: z
      .string()
      .meta({ description: 'label for field to provide mobile number' })
      .exactOptional(),
    smsNumberFormat: z.string().meta({ description: '“2125551212 (digits only)”' }).exactOptional(),
    smsNumberMessage: z
      .string()
      .meta({
        description:
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      })
      .exactOptional(),
    smsNumberSubmit: z
      .string()
      .meta({ description: 'label for submit button for code generation' })
      .exactOptional(),
    smsNumberTitle: z
      .string()
      .meta({ description: 'Title for phone number details' })
      .exactOptional(),
    smsUsernameFormat: z.string().meta({ description: '“username”' }).exactOptional(),
    smsValidityDuration: z
      .int()
      .meta({ description: 'how long confirmation code should be considered valid (in minutes)' })
      .exactOptional(),
    sponsorBackLink: z
      .string()
      .meta({ description: '“Go back and edit request form”' })
      .exactOptional(),
    sponsorCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    sponsorEmail: z.string().meta({ description: 'label for Sponsor Email' }).exactOptional(),
    sponsorEmailError: z
      .string()
      .meta({ description: '“Please provide valid sponsor email”' })
      .exactOptional(),
    sponsorEmailTemplate: z
      .string()
      .meta({
        description:
          'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
      })
      .exactOptional(),
    sponsorInfoApproved: z
      .string()
      .meta({ description: '“Your request was approved by”' })
      .exactOptional(),
    sponsorInfoDenied: z
      .string()
      .meta({ description: '“Your request was denied by”' })
      .exactOptional(),
    sponsorInfoPending: z
      .string()
      .meta({ description: '“Your notification has been sent to”' })
      .exactOptional(),
    sponsorName: z.string().meta({ description: 'label for Sponsor Name' }).exactOptional(),
    sponsorNameError: z
      .string()
      .meta({ description: '“Please provide sponsor’s name”' })
      .exactOptional(),
    sponsorNotePending: z
      .string()
      .meta({ description: '“Please wait for them to acknowledge.”' })
      .exactOptional(),
    sponsorRequestAccess: z
      .string()
      .meta({
        description:
          '‘submit button label request Wifi Access and notify sponsor about guest request',
      })
      .exactOptional(),
    sponsorSelectEmail: z.string().meta({ description: '“Select Sponsor”' }).exactOptional(),
    sponsorStatusApproved: z
      .string()
      .meta({ description: 'text to display if sponsor approves request' })
      .exactOptional(),
    sponsorStatusDenied: z
      .string()
      .meta({ description: 'text to display when sponsor denies request' })
      .exactOptional(),
    sponsorStatusPending: z
      .string()
      .meta({ description: 'text to display if request is still pending' })
      .exactOptional(),
    sponsorSubmit: z
      .string()
      .meta({ description: 'submit button label to notify sponsor about guest request' })
      .exactOptional(),
    sponsorsError: z.string().meta({ description: '“Please select a sponsor”' }).exactOptional(),
    sponsorsInfoApproved: z
      .string()
      .meta({ description: '“Your request was approved”' })
      .exactOptional(),
    sponsorsInfoDenied: z
      .string()
      .meta({ description: '“Your request was denied”' })
      .exactOptional(),
    sponsorsInfoPending: z
      .string()
      .meta({ description: '“Your notification has been sent to the sponsors”' })
      .exactOptional(),
    tos: z.boolean().default(true).exactOptional(),
    tosAcceptLabel: z
      .string()
      .meta({ description: 'prefix of the label of the link to go to /tos' })
      .exactOptional(),
    tosError: z
      .string()
      .meta({ description: 'error message when tos not accepted' })
      .exactOptional(),
    tosLink: z.string().meta({ description: 'label of the link to go to /tos' }).exactOptional(),
    tosText: z.string().meta({ description: 'text of the Terms of Service' }).exactOptional(),
  })
  .meta({ description: 'portal template wlan settings' })
  .meta({ ref: 'wlan_portal_template' })

export type WlanPortalTemplate = z.infer<typeof WlanPortalTemplateSchema>

export const WxlanRuleSchema = z
  .object({
    action: z
      .enum(['allow', 'block'])
      .meta({ description: 'type of action, allow / block' })
      .exactOptional(),
    blocked_apps: z
      .array(z.string())
      .meta({
        description:
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    dst_allow_wxtags: z
      .array(z.string())
      .meta({ description: 'tag list to indicate these tags are allowed access' })
      .exactOptional(),
    dst_deny_wxtags: z
      .array(z.string())
      .meta({ description: 'tag list to indicate these tags are blocked access' })
      .exactOptional(),
    enabled: z.boolean().default(true).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    order: z
      .number()
      .meta({
        description:
          'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
      }),
    org_id: z.uuid().exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    src_wxtags: z
      .array(z.string())
      .meta({ description: 'tag list to determine if this rule would match' }),
  })
  .meta({ description: 'WXlan' })
  .meta({ ref: 'wxlan_rule' })

export type WxlanRule = z.infer<typeof WxlanRuleSchema>

export const WxlanTagSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    last_ips: z.array(z.string()).exactOptional(),
    mac: z.string().nullable().exactOptional(),
    match: z
      .enum([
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
      ])
      .nullable()
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name' }),
    op: z.enum(['in', 'not_in']).default('in').exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    resource_mac: z.string().nullable().exactOptional(),
    services: z.array(z.string()).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    specs: z
      .array(
        z.object({
          port_range: z
            .string()
            .default('0')
            .meta({ description: 'matched dst port, "0" means any' })
            .exactOptional(),
          protocol: z
            .string()
            .default('any')
            .meta({
              description:
                'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
            })
            .exactOptional(),
          subnets: z
            .array(z.string())
            .default(['0.0.0.0/0'])
            .meta({ description: 'matched dst subnet' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    subnet: z.string().exactOptional(),
    type: z.enum(['match', 'client', 'resource', 'subnet', 'spec']),
    values: z.array(z.string()).meta({ description: 'list of values to match' }).exactOptional(),
  })
  .meta({
    description:
      'WxLAN Tag\n* type:\n** client: created manually (e.g. on wireless client table, when they spot a device of interest, they can create an wxlan tag for it\n** resource: created automatically when we discover a network resource\n** subnet: create automatically when a subnet is discovered\n\n* match:\n** wlan_id, ap_id: values are a list of Wlan / Device ids\n** client_mac: values are a list of MAC addresses\n\n* radius_group: this is a smart tag that matches RADIUS-Filter-ID, Airespace-ACL-Name (VendorID=14179, VendorType=6) / Aruba-User-Role (VendorID=14823, VendorType=1)\n* radius_username: this matches the ATTR-User-Name(1)\n* radius_class: thie matches the ATTR-Class(25)\n* radius_attr: the values are [ “6=1”, “26=10.2.3.4” ], this support other RADIUS attributes where we know the type\n* radius_vendor: the values are [ “14179.10=1”, “14178.16=1.2.3.4” ], this matches vendor attributes and will be dynamically evaluated',
  })
  .meta({ ref: 'wxlan_tag' })

export type WxlanTag = z.infer<typeof WxlanTagSchema>

export const WxlanTunnelSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    dmvpn: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether DMVPN is enabled' })
          .exactOptional(),
        holding_time: z
          .int()
          .meta({
            description:
              'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
          })
          .exactOptional(),
        host_routes: z
          .array(z.string())
          .meta({
            description:
              'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
          })
          .exactOptional(),
      })
      .meta({ description: 'Dynamic Multipoint VPN configurations' })
      .exactOptional(),
    for_mgmt: z
      .boolean()
      .default(false)
      .meta({
        description:
          'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
      })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    hello_interval: z
      .int()
      .min(1)
      .max(300)
      .default(60)
      .meta({
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
      })
      .exactOptional(),
    hello_retries: z.int().min(2).max(30).default(7).exactOptional(),
    hostname: z
      .string()
      .meta({
        description:
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ipsec: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether ipsec is enabled, requires DMVPN be enabled' })
          .exactOptional(),
        psk: z.string().meta({ description: 'ipsec pre-shared key' }),
      })
      .meta({ description: 'IPSec-related configurations; requires DMVPN be enabled' })
      .exactOptional(),
    is_static: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mtu: z
      .int()
      .min(0)
      .max(1500)
      .default(0)
      .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the tunnel' }),
    org_id: z.uuid().exactOptional(),
    peers: z
      .array(z.string())
      .meta({ description: 'list of remote peers’ IP or hostname' })
      .exactOptional(),
    router_id: z
      .string()
      .meta({
        description:
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
      })
      .exactOptional(),
    secret: z.string().meta({ description: 'secret, ‘’ if no auth is used' }).exactOptional(),
    sessions: z
      .array(
        z.object({
          ap_as_session_id: z
            .string()
            .meta({
              description:
                'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
            })
            .exactOptional(),
          comment: z
            .string()
            .meta({ description: 'optional, user-specified string for display purpose' })
            .exactOptional(),
          enable_cookie: z.boolean().exactOptional(),
          ethertype: z.enum(['ethernet', 'vlan']).exactOptional(),
          local_session_id: z
            .int()
            .min(1)
            .max(4294967295)
            .meta({ description: '1-4294967295' })
            .exactOptional(),
          'pseudo_802.1ad_enabled': z
            .boolean()
            .default(false)
            .meta({
              description:
                'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
            })
            .exactOptional(),
          remote_id: z
            .string()
            .meta({ description: 'remote-id of the session, has to be unique in the same tunnel' })
            .exactOptional(),
          remote_session_id: z
            .int()
            .min(1)
            .max(4294967295)
            .meta({ description: '1-4294967295' })
            .exactOptional(),
          use_ap_as_session_ids: z
            .boolean()
            .default(false)
            .meta({
              description: 'whether to use AP (last 4 bytes of MAC currently) as session ids',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
      })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    udp_port: z.int().meta({ description: 'udp port if `use_udp`==`true`' }).exactOptional(),
    use_udp: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
      })
      .exactOptional(),
  })
  .meta({ description: 'WxLAn Tunnel' })
  .meta({ ref: 'wxlan_tunnel' })

export type WxlanTunnel = z.infer<typeof WxlanTunnelSchema>

export const ZoneSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    map_id: z.uuid().meta({ description: 'map where this zone is defined' }),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the zone' }),
    org_id: z.uuid().exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vertices: z
      .array(
        z.object({
          x: z.number().meta({ description: 'x in pixel' }),
          y: z.number().meta({ description: 'y in pixel' }),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
      }),
  })
  .meta({ description: 'Zone' })
  .meta({ ref: 'zone' })

export type Zone = z.infer<typeof ZoneSchema>

export const AdminIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const AlarmIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const AlarmtemplateIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const ApitokenIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const AptemplateIdParamsSchema = resolver(z.uuid())
export const AssetIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const AssetfilterIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const BeaconIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const ClientMacParamsSchema = resolver(
  z
    .string()
    .regex(/^[0-9a-fA-F]{12}$/)
    .meta({ examples: ['0000000000ab'] }),
)
export const CountryCodeParamsSchema = resolver(
  z
    .string()
    .regex(/^[a-zA-Z]{2}$/)
    .meta({ examples: ['US'] }),
)
export const DeviceIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const DeviceMacParamsSchema = resolver(
  z
    .string()
    .regex(/^[0-9a-fA-F]{12}$/)
    .meta({ examples: ['0000000000ab'] }),
)
export const DeviceprofileIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const DurationParamsSchema = resolver(
  z
    .string()
    .default('1d')
    .meta({ examples: ['10m'] }),
)
export const EndParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    )
    .default(0),
)
export const EvpnTopologyIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const GatewaytemplateIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const GuestMacParamsSchema = resolver(
  z
    .string()
    .regex(/^[0-9a-fA-F]{12}$/)
    .meta({ examples: ['0000000000ab'] }),
)
export const ImageNameParamsSchema = resolver(z.string())
export const IntervalParamsSchema = resolver(z.string().meta({ examples: ['10m'] }))
export const InviteIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const IpParamsSchema = resolver(z.ipv4().meta({ examples: ['192.168.1.1'] }))
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    )
    .default(100),
)
export const MapIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const MetricParamsSchema = resolver(z.string())
export const MspIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const MxclusterIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const MxedgeIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const MxtunnelIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const NacruleIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const NactagIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const NameParamsSchema = resolver(z.string().default(''))
export const NetworkIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const NetworktemplateIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const OrgIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const OrggroupIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const PageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    )
    .default(1),
)
export const PskIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const PskIdQueryParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const PskportalIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const QParamsSchema = resolver(
  z
    .string()
    .default('')
    .meta({ examples: ['search'] }),
)
export const ResolutionParamsSchema = resolver(z.enum(['default', 'fine']).default('default'))
export const RfdiagIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const RftemplateIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const RogueBssidParamsSchema = resolver(
  z
    .string()
    .regex(/^[0-9a-fA-F]{12}$/)
    .meta({ examples: ['0000000000ab'] }),
)
export const RogueTypeParamsSchema = resolver(z.enum(['honeypot', 'lan', 'others', 'spoof']))
export const RssizoneIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SdkclientIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SdkinviteIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SdktemplateIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SecpolicyIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SecretParamsSchema = resolver(z.string())
export const ServiceIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const ServicepolicyIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SiteIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SiteNameParamsSchema = resolver(z.string())
export const SitegroupIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SitetemplateIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SsoIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const SsoroleIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const StartParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    )
    .default(0),
)
export const TemplateIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const TicketIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const TokenParamsSchema = resolver(z.string())
export const UisettingIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const UpgradeIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const VbeaconIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const VpnIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const WebhookIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const WlanIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const WxrulesIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const WxtagIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const WxtunnelIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const ZoneIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
)
export const ZoneTypeParamsSchema = resolver(z.enum(['zones', 'rssizones']))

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
        z
          .array(AdminSchema)
          .min(0)
          .refine((val) => new Set(val).size === val.length),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(AlarmSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int(),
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
      schema: resolver(z.array(AlarmtemplateSchema)),
    },
  },
  description: 'OK',
}
export const AnomalyMetricsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          end: z.int(),
          limit: z.int(),
          page: z.int(),
          results: z
            .array(AnomalySchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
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
      schema: resolver(z.array(ApitokenSchema)),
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
      schema: resolver(z.array(AptemplateSchema)),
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
      schema: resolver(z.array(AssetOfInterestSchema)),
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
  content: { 'application/json': { schema: resolver(z.array(AssetFilterSchema)) } },
  description: 'OK',
}
export const AssetsArrayResponse = {
  content: { 'application/json': { schema: resolver(z.array(AssetSchema)) } },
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
      schema: resolver(z.array(StatsAssetSchema)),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(StatsAssetSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int(),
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
      schema: resolver(z.array(BeaconSchema).min(0)),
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
        z.object({
          end: z.number().exactOptional(),
          limit: z.int().exactOptional(),
          results: z.array(StatsBgpSchema).exactOptional(),
          start: z.number().exactOptional(),
          total: z.int().exactOptional(),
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
        z.object({
          end: z.int().exactOptional(),
          limit: z.int().exactOptional(),
          results: z.array(EventCallSchema).exactOptional(),
          start: z.int().exactOptional(),
          total: z.int().exactOptional(),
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
        z.object({
          end: z.number().exactOptional(),
          limit: z.int().exactOptional(),
          next: z.string().exactOptional(),
          results: z.array(StatsCallSchema).exactOptional(),
          start: z.number().exactOptional(),
          total: z.int().exactOptional(),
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
      schema: resolver(z.object({ cert: z.string() })),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(EventsClientSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(
              z.object({
                ap: z.string().meta({ readOnly: true }),
                band: z.string().meta({ readOnly: true }),
                client_manufacture: z.string().meta({ readOnly: true }),
                connect: z.number().meta({ readOnly: true }),
                disconnect: z.number().meta({ readOnly: true }),
                duration: z.number().meta({ readOnly: true }),
                mac: z.string().meta({ readOnly: true }),
                org_id: z.uuid().meta({ readOnly: true }),
                site_id: z.uuid().meta({ readOnly: true }),
                ssid: z.string().meta({ readOnly: true }),
                tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
                timestamp: z.number(),
                wlan_id: z.uuid(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(EventsClientSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(
              z.object({
                channel_24: z.int(),
                channel_5: z.int(),
                radio_macs: z.array(z.string()).exactOptional(),
                radios: z
                  .array(z.object({ band: z.string(), channel: z.int() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                secpolicy_violated: z.boolean(),
                ssids: z.array(z.string()).exactOptional(),
                ssids_24: z.array(z.string()).exactOptional(),
                ssids_5: z.array(z.string()).exactOptional(),
                timestamp: z.number(),
                version: z.string(),
                wlans: z
                  .array(
                    z.object({
                      auth: z.string(),
                      bands: z.array(z.string()).exactOptional(),
                      id: z.uuid(),
                      ssid: z.string(),
                      vlan_ids: z.array(z.string()).exactOptional(),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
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
        z.array(
          z.object({
            app_id: z.boolean().exactOptional(),
            app_image_url: z.string().exactOptional(),
            app_probe: z.boolean().exactOptional(),
            group: z.string().exactOptional(),
            key: z.string().exactOptional(),
            name: z.string().exactOptional(),
            signature_based: z.boolean().exactOptional(),
            ssr_app_id: z.boolean().exactOptional(),
          }),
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
        z.array(
          z.union([
            ConstDeviceApSchema,
            ConstDeviceSwitchSchema,
            ConstDeviceGatewaySchema,
            ConstDeviceUnknownSchema,
          ]),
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
      schema: resolver(z.xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema])),
    },
  },
  description: 'OK',
}
export const DeviceConfigCmdResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { cli: ['set system hostname corp-a135'] } } },
      schema: resolver(z.object({ cli: z.array(z.string()) })),
    },
  },
  description: 'OK',
}
export const DeviceIotResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { A1: 1, DO: 0 } } },
      schema: resolver(
        z
          .record(z.string(), z.int())
          .meta({ description: 'The property key is the IoT port name (e.g. "A1")' }),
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
        z.object({
          end: z.int(),
          interval: z.int(),
          results: z.array(z.xor([z.string(), z.int()])),
          rt: z.array(z.string()).exactOptional(),
          start: z.int(),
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
      schema: resolver(z.array(DeviceOtherSchema)),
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
        z.object({
          band24_40mhz_allowed: z.boolean(),
          band24_channels: z.object({}),
          band24_enabled: z.boolean(),
          band5_channels: z.object({}),
          band5_enabled: z.boolean(),
          certified: z.boolean(),
          code: z.int(),
          dfs_ok: z.boolean(),
          key: z.string(),
          name: z.string(),
          uses: z.string(),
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
      schema: resolver(z.array(DeviceUpgradeResponseSchema)),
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
        z
          .array(
            z.object({
              model: z.string().meta({ description: 'AP model (as seen in the device stats)' }),
              tag: z
                .string()
                .meta({
                  description:
                    'annotation, stable / beta / alpha. Or it can be empty or nothing which is likely a dev build',
                })
                .exactOptional(),
              version: z.string().meta({ description: 'firmware version' }),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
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
      schema: resolver(z.array(DeviceprofileSchema)),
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
      schema: resolver(z.array(z.union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]))),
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
        z.array(z.union([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema])),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(z.union([DeviceSearchApSchema, DeviceSearchSwitchGatewaySchema]))
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z
            .string()
            .meta({
              description:
                'the link to query next set of results. value is null if no next page exists.',
            })
            .exactOptional(),
          results: z
            .array(
              z.object({
                ap_mac: z.string(),
                client_mac: z.string(),
                fromap: z.string(),
                latency: z.number(),
                ssid: z.string(),
                subtype: z.string().exactOptional(),
                timestamp: z.number().meta({ description: 'timestamp of the event in nsec' }),
                type: z
                  .enum(['success', 'fail', 'none', 'poor', 'pingpong', 'slow'])
                  .meta({ description: 'success / fail / none / poor/ pingpong / slow' })
                  .exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          page: z.int(),
          results: z
            .array(
              z.object({
                ap_id: z.uuid(),
                band: z.int(),
                channel_util: z.number(),
                channels: z.array(z.int()).exactOptional(),
                rssi: z.number(),
                source: z.string(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(EventsClientSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int(),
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
  content: { 'application/json': { schema: resolver(z.file().meta({ description: 'File' })) } },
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
      schema: resolver(z.array(GatewaytemplateSchema)),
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
      schema: resolver(z.array(GuestSchema)),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string(),
          results: z
            .array(
              z.object({
                ap: z.string(),
                auth_method: z.string(),
                authorized_expiring_time: z.number(),
                authorized_time: z.number(),
                company: z.string(),
                email: z.string(),
                name: z.string(),
                ssid: z.string(),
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
}
export const IdResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { id: '470f6eca-6276-4993-bfeb-53cbbbba6f48' } } },
      schema: resolver(z.object({ id: z.uuid().meta({ readOnly: true }).exactOptional() })),
    },
  },
  description: 'OK',
}
export const InsightMetricResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { end: 0, interval: 0, results: [{}], start: 0 } } },
      schema: resolver(
        z.object({
          end: z.int(),
          interval: z.int(),
          results: z
            .array(z.object({}))
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .meta({ description: 'results depends on the `metric`' }),
          start: z.int(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z
            .string()
            .meta({
              description:
                'link to next set of results. If more results aren’t present, next is null.',
            })
            .exactOptional(),
          results: z
            .array(
              z.object({
                ap_mac: z
                  .string()
                  .meta({
                    description:
                      'mac of the device that had strongest signal strength for ssid/bssid pair',
                  }),
                avg_rssi: z
                  .number()
                  .meta({ description: 'average signal strength of ap_mac for ssid/bssid pair' }),
                bssid: z.string().meta({ description: 'bssid of the network detected as threat' }),
                channel: z
                  .string()
                  .meta({ description: 'channel over which ap_mac heard ssid/bssid pair' }),
                delta_x: z
                  .number()
                  .meta({ description: 'X position relative to the reporting AP (`ap_mac`)' })
                  .exactOptional(),
                delta_y: z
                  .number()
                  .meta({ description: 'Y position relative to the reporting AP (`ap_mac`)' })
                  .exactOptional(),
                num_aps: z.int().meta({ description: 'num of aps that heard the ssid/bssid pair' }),
                seen_on_lan: z
                  .boolean()
                  .meta({
                    description:
                      'whether the reporting AP see a wireless client (on LAN) connecting to it',
                  })
                  .exactOptional(),
                ssid: z
                  .string()
                  .meta({ description: 'ssid of the network detected as threat' })
                  .exactOptional(),
                times_heard: z
                  .int()
                  .meta({
                    description:
                      'represents number of times the pair was heard in the interval. Each count roughly corresponds to a minute.',
                  })
                  .exactOptional(),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string(),
          results: z
            .array(
              z.object({
                annotation: z.string(),
                ap_mac: z.string(),
                avg_rssi: z.number(),
                band: z.string(),
                bssid: z.string(),
                client_mac: z.string(),
                num_aps: z.int(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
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
        z
          .array(
            z.object({
              for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
              fully_loaded: z
                .record(z.string(), z.int().meta({ readOnly: true }))
                .meta({
                  description: 'The property key is the service name (e.g. "SUB-MAN")',
                  readOnly: true,
                })
                .exactOptional(),
              num_devices: z.int().meta({ readOnly: true }),
              site_id: z.uuid().meta({ readOnly: true }),
              usages: z
                .record(z.string(), z.int().meta({ readOnly: true }))
                .meta({
                  description:
                    'subscriptions and their quantities. The property key is the service name (e.g. "SUB-MAN")',
                  readOnly: true,
                }),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(
              z.object({
                admin_id: z.uuid().nullable().meta({ description: 'admin id', readOnly: true }),
                admin_name: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'name of the admin that performs the action',
                    readOnly: true,
                  }),
                after: z
                  .object({})
                  .meta({ description: 'field values after the change', readOnly: true })
                  .exactOptional(),
                before: z
                  .object({})
                  .meta({ description: 'field values prior to the change', readOnly: true })
                  .exactOptional(),
                for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
                id: z.uuid().meta({ readOnly: true }).exactOptional(),
                message: z.string().meta({ description: 'log message', readOnly: true }),
                org_id: z.uuid().meta({ description: 'org id', readOnly: true }),
                site_id: z.uuid().meta({ description: 'site id', readOnly: true }),
                timestamp: z.number().meta({ description: 'start time, in epoch', readOnly: true }),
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
}
export const MacsArrayResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { macs: ['18-65-90-de-f4-c6', '84-89-ad-5d-69-0d'] } } },
      schema: resolver(z.object({ macs: z.array(z.string()).exactOptional() })),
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
        z.object({
          aps: z
            .array(
              z.object({
                action: z.enum([
                  'placed',
                  'assigned-placed',
                  'named-placed',
                  'assigned-named-placed',
                  'ignored',
                ]),
                floorplan_id: z.uuid(),
                height: z.number().exactOptional(),
                mac: z.string(),
                map_id: z.uuid(),
                orientation: z.number(),
                reason: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          floorplans: z
            .array(
              z.object({
                action: z.string(),
                id: z.uuid(),
                map_id: z.uuid(),
                name: z.string(),
                reason: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
          site_id: z.uuid(),
          summary: z.object({
            num_ap_assigned: z.int(),
            num_inv_assigned: z.int(),
            num_map_assigned: z.int(),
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
      schema: resolver(z.array(MapSchema)),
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
        z
          .array(z.object({}))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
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
        z.object({
          end: z.int(),
          interval: z.int(),
          start: z.int(),
          updates: z
            .array(
              z.object({
                client_type: z.string(),
                completed: z.number(),
                int: z.number(),
                level: z.number(),
                ple: z.number(),
                timestamp: z.number(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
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
  content: { 'application/json': { schema: resolver(z.array(MxedgeUpgradeResponseSchema)) } },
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
      schema: resolver(z.array(MxclusterSchema)),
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
        z
          .array(
            z.object({
              default: z.boolean().exactOptional(),
              package: z.string(),
              version: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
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
      schema: resolver(z.array(MxedgeSchema)),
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
      schema: resolver(z.array(StatsMxedgeSchema)),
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
      schema: resolver(z.array(MxtunnelSchema)),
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
      schema: resolver(z.array(NacRuleSchema)),
    },
  },
  description: 'Example response',
}
export const NacTagResponse = {
  content: { 'application/json': { schema: resolver(NacTagSchema) } },
  description: 'Example response',
}
export const NacTagsArrayResponse = {
  content: { 'application/json': { schema: resolver(z.array(NacTagSchema)) } },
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
      schema: resolver(z.array(NetworkSchema)),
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
      schema: resolver(z.array(NetworktemplateSchema)),
    },
  },
  description: 'OK',
}
export const OKResponse = {
  content: { 'application/json': { schema: resolver(z.object({})) } },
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
        z.object({
          results: z
            .array(z.object({ mac: z.string(), name: z.string() }))
            .min(1)
            .refine((val) => new Set(val).size === val.length),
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
      schema: resolver(z.array(InventorySchema)),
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
      schema: resolver(
        z.object({
          error: z.array(z.string()),
          op: z.enum(['delete', 'assign']),
          success: z.array(z.string()),
        }),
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
        z.union([
          OrgSiteSleWifiResponseSchema,
          OrgSiteSleWiredResponseSchema,
          OrgSiteSleWanResponseSchema,
        ]),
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
      schema: resolver(z.array(OrggroupSchema)),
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
        z.object({
          limit: z.int(),
          next: z.string().exactOptional(),
          page: z.int(),
          results: z
            .array(z.object({ id: z.uuid(), text: z.string(), type: z.string() }))
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          total: z.int(),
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
      schema: resolver(z.array(OrgSchema)),
    },
  },
  description: 'OK',
}
export const OrgsArrayStatsResponse = {
  content: { 'application/json': { schema: resolver(z.array(StatsOrgSchema)) } },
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
        z.object({
          end: z.number().meta({ readOnly: true }),
          limit: z.int().meta({ readOnly: true }),
          next: z.string().exactOptional(),
          results: z
            .array(
              z.object({
                msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
                name: z.string().meta({ description: 'org name', readOnly: true }).exactOptional(),
                num_aps: z.int().meta({ readOnly: true }).exactOptional(),
                num_gateways: z.int().meta({ readOnly: true }).exactOptional(),
                num_sites: z.int().meta({ readOnly: true }).exactOptional(),
                num_switches: z.int().meta({ readOnly: true }).exactOptional(),
                num_unassigned_aps: z.int().meta({ readOnly: true }).exactOptional(),
                org_id: z.uuid().meta({ description: 'org id', readOnly: true }).exactOptional(),
                sub_ana_entitled: z.int().meta({ readOnly: true }).exactOptional(),
                sub_ana_required: z.int().meta({ readOnly: true }).exactOptional(),
                sub_ast_entitled: z.int().meta({ readOnly: true }).exactOptional(),
                sub_ast_required: z.int().meta({ readOnly: true }).exactOptional(),
                sub_eng_entitled: z.int().meta({ readOnly: true }).exactOptional(),
                sub_eng_required: z.int().meta({ readOnly: true }).exactOptional(),
                sub_ex12_required: z.int().meta({ readOnly: true }).exactOptional(),
                sub_insufficient: z
                  .boolean()
                  .meta({ description: 'if this org has sufficient subscription', readOnly: true })
                  .exactOptional(),
                sub_man_entitled: z.int().meta({ readOnly: true }).exactOptional(),
                sub_man_required: z.int().meta({ readOnly: true }).exactOptional(),
                sub_me_entitled: z.int().meta({ readOnly: true }).exactOptional(),
                sub_vna_entitled: z.int().meta({ readOnly: true }).exactOptional(),
                sub_vna_required: z.int().meta({ readOnly: true }).exactOptional(),
                timestamp: z.number().meta({ readOnly: true }).exactOptional(),
                trial_enabled: z
                  .boolean()
                  .meta({ description: 'if this org is under trial period', readOnly: true })
                  .exactOptional(),
                usage_types: z
                  .array(z.string())
                  .meta({ description: 'a list of types that enabled by usage', readOnly: true })
                  .exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.number().meta({ readOnly: true }),
          total: z.int().meta({ readOnly: true }),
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
        z
          .object({
            ap_count: z.int().exactOptional(),
            aps: z.array(z.string()).exactOptional(),
            client_mac: z.string().nullable().exactOptional(),
            duration: z.number().exactOptional(),
            enabled: z.boolean().exactOptional(),
            expiry: z.number().exactOptional(),
            format: z.string().exactOptional(),
            id: z.uuid(),
            include_mcast: z.boolean().exactOptional(),
            invalid_aps: z.object({}).exactOptional(),
            max_pkt_len: z.int().exactOptional(),
            num_packets: z.int().exactOptional(),
            org_id: z.uuid(),
            raw: z.boolean().exactOptional(),
            site_id: z.uuid(),
            ssid: z.string().nullable().exactOptional(),
            tcpdump_parser_expression: z.string().nullable().exactOptional(),
            timestamp: z.number(),
            type: z.string(),
          })
          .meta({ description: '' }),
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
        z.object({
          ap_mac: z.string().nullable().exactOptional(),
          aps: z
            .array(z.string())
            .meta({ description: 'List of target APs to capture packets' })
            .exactOptional(),
          client_mac: z
            .string()
            .nullable()
            .meta({ examples: ['60a10a773412'] })
            .exactOptional(),
          duration: z
            .int()
            .meta({ examples: [300] })
            .exactOptional(),
          failed: z
            .array(z.string())
            .meta({ description: 'List of APs where configuration attempt failed' })
            .exactOptional(),
          gateways: z
            .array(z.string())
            .meta({
              description:
                'List of target Gateways to capture packets if a gateway capture type is specified',
            })
            .exactOptional(),
          id: z.uuid().meta({ description: 'unique id for the capture' }),
          includes_mcast: z.boolean().exactOptional(),
          max_num_packets: z
            .int()
            .meta({ description: 'max number of packets configured by user', examples: [1000] })
            .exactOptional(),
          max_pkt_len: z
            .int()
            .meta({ examples: [128] })
            .exactOptional(),
          num_packets: z
            .int()
            .meta({
              description:
                'total number of packets captured by all AP, not applicable for type [client, new_assoc]',
            })
            .exactOptional(),
          ok: z
            .array(z.string())
            .meta({ description: 'List of target APs successfully configured to capture packets' })
            .exactOptional(),
          radiotap_tcpdump_expression: z
            .string()
            .meta({
              description:
                'when `type`==`radiotap`, radiotap_tcpdump_expression expression provided by the user',
            })
            .exactOptional(),
          scan_tcpdump_expression: z
            .string()
            .meta({
              description: 'when `type`==`scan`, scan_tcpdump_expression provided by the user',
            })
            .exactOptional(),
          ssid: z.string().nullable().exactOptional(),
          started_time: z
            .int()
            .meta({ examples: [1435080709] })
            .exactOptional(),
          tcpdump_expression: z
            .string()
            .meta({ description: 'tcpdump expression provided by the user (common)' })
            .exactOptional(),
          type: z
            .enum(['new_assoc', 'client', 'wired', 'wireless', 'radiotap', 'gateway'])
            .meta({ examples: ['client'] }),
          wired_tcpdump_expression: z
            .string()
            .meta({
              description: 'when `type`==`wired`, wired_tcpdump_expression provided by the user',
            })
            .exactOptional(),
          wireless_tcpdump_expression: z
            .string()
            .meta({
              description:
                'when `type`==`‘wireless’`, wireless_tcpdump_expression provided by the user',
            })
            .exactOptional(),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string(),
          results: z
            .array(
              z.object({
                ap_macs: z.array(z.string()).exactOptional(),
                timestamp: z.number(),
                type: z.string(),
                url: z.string(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int().exactOptional(),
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
  content: { 'application/json': { schema: resolver(z.array(PskPortalSchema)) } },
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
      schema: resolver(z.array(PskSchema)),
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
      schema: resolver(z.array(RfdiagResponseSchema)),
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
      schema: resolver(z.array(RftemplateSchema)),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(EventsRogueSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int(),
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
        z.object({
          results: z
            .array(
              z.object({
                channel: z.int(),
                noise: z.number(),
                other_rssi: z
                  .number()
                  .meta({
                    description:
                      'the avg RSSI heard from other APs (that does NOT belongs to the same site)',
                  })
                  .exactOptional(),
                other_ssid: z
                  .string()
                  .meta({ description: 'SSID from other AP that we heard from with the max RSSI' })
                  .exactOptional(),
                util_score: z
                  .number()
                  .meta({
                    description:
                      'utilization score, 0-1, lower means less utilization (cleaner RF)',
                  }),
                util_score_non_wifi: z
                  .number()
                  .meta({
                    description:
                      'non-wifi utilization score, 0-1, lower means less utilization (cleaner RF)',
                  }),
                util_score_other: z
                  .number()
                  .meta({
                    description:
                      'other utilization score, 0-1, lower means less utilization (cleaner RF)',
                  }),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z
            .string()
            .meta({
              description:
                'the link to query next set of results. value is null if no next page exists.',
            })
            .exactOptional(),
          results: z
            .array(
              z.object({
                ap_id: z.uuid(),
                band: z.enum(['24', '5', '6']).meta({ description: '' }),
                bandwidth: z
                  .union([z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
                  .meta({ description: 'channel width for the band' }),
                channel: z.int().meta({ description: 'channel for the band from rrm' }),
                event: z
                  .enum([
                    'triggered-site-rrm',
                    'interference-ap-co-channel',
                    'rrm-radar',
                    'scheduled-site-rrm',
                    'interference-ap-non-wifi',
                    'radar-detected',
                    'neighbor-ap-down',
                    'neighbor-ap-recovered',
                  ])
                  .meta({
                    description:
                      'schedule-site-rrm / triggered-site-rrm / interference-ap-co-channel / rrm-radar',
                  }),
                power: z.int().meta({ description: 'tx power of the radio' }),
                pre_bandwidth: z
                  .union([
                    z.literal(0),
                    z.literal(20),
                    z.literal(40),
                    z.literal(80),
                    z.literal(160),
                  ])
                  .meta({
                    description:
                      '(previously) channel width for the band , 0 means no previously available',
                  }),
                pre_channel: z
                  .int()
                  .meta({
                    description:
                      '(previously) channel for the band, 0 means no previously available',
                  }),
                pre_power: z
                  .number()
                  .meta({
                    description:
                      '(previously) tx power of the radio, 0 means no previously available',
                  }),
                pre_usage: z.string(),
                timestamp: z.number().meta({ description: 'timestamp of the event' }),
                usage: z.string(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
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
      schema: resolver(z.array(RssizoneSchema)),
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
      schema: resolver(z.array(SdkinviteSchema)),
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
      schema: resolver(z.array(SdktemplateSchema)),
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
      schema: resolver(z.array(SecpolicySchema)),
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
  content: { 'application/json': { schema: resolver(z.array(ServicePolicySchema)) } },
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
      schema: resolver(z.array(ServiceSchema)),
    },
  },
  description: 'OK',
}
export const SessionResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { session: 'session_id' } } },
      schema: resolver(z.object({ session: z.string() })),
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
      schema: resolver(z.array(SitetemplateSchema)),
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
        z
          .array(SitegroupSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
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
      schema: resolver(z.array(SiteSchema)),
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
        z
          .object({
            end: z.int(),
            limit: z.int(),
            next: z.string().exactOptional(),
            results: z
              .array(
                z.object({
                  auto_upgrade_enabled: z.boolean(),
                  auto_upgrade_version: z.string().meta({ readOnly: true }),
                  country_code: z.string().nullable().meta({ readOnly: true }),
                  honeypot_enabled: z.boolean(),
                  id: z.uuid().meta({ readOnly: true }),
                  name: z.string().meta({ readOnly: true }),
                  org_id: z.uuid().meta({ readOnly: true }),
                  site_id: z.uuid().meta({ readOnly: true }),
                  timestamp: z.number().meta({ readOnly: true }),
                  timezone: z.string().meta({ readOnly: true }),
                  vna_enabled: z.boolean(),
                  wifi_enabled: z.boolean(),
                }),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
            start: z.int(),
            total: z.int(),
          })
          .meta({ description: '' }),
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
        z.object({
          results: z
            .array(
              z.object({
                detail: z.string(),
                saml_assertion_xml: z.string(),
                timestamp: z.number(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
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
        z.object({
          acs_url: z
            .string()
            .meta({
              examples: ['https://api.mist.com/api/v1/saml/llDfa13f/login'],
              readOnly: true,
            }),
          entity_id: z
            .string()
            .meta({
              examples: ['https://api.mist.com/api/v1/saml/llDfa13f/login'],
              readOnly: true,
            }),
          logout_url: z
            .string()
            .meta({
              examples: ['https://api.mist.com/api/v1/saml/llDfa13f/logout'],
              readOnly: true,
            }),
          metadata_xml: z
            .string()
            .meta({
              examples: [
                '<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/llDfa13f/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol"><md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat><md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/llDfa13f/login" index="0" isDefault="true"/></md:SPSSODescriptor></md:EntityDescriptor>',
              ],
              readOnly: true,
            }),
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
  content: { 'application/json': { schema: resolver(z.array(SsoroleSchema)) } },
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
      schema: resolver(z.array(SsoSchema)),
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
      schema: resolver(z.array(SsrUpgradeResponseSchema)),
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
      schema: resolver(z.array(TemplateSchema)),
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
      schema: resolver(z.array(TicketSchema)),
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
        z.object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z.array(z.union([StatsMxtunnelSchema, StatsWantunnelSchema])),
          start: z.int(),
          total: z.int(),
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
        z.object({
          status: z.enum(['starting', 'inprogress', 'success', 'error', 'scheduled']),
          status_id: z.int().meta({ description: 'the internal status id' }),
          timestamp: z.number().meta({ description: 'timestamp' }),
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
      schema: resolver(z.array(VbeaconSchema)),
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
      schema: resolver(z.object({ id: DeviceSwitchVcSchema.exactOptional() })),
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
      schema: resolver(z.array(VpnSchema)),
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
      schema: resolver(z.array(WebhookSchema)),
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
        z.object({
          end: z.number(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(WiredClientResponseSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.number(),
          total: z.int(),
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
        z.object({
          end: z.number(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(
              z.object({
                ap: z.string().meta({ readOnly: true }),
                band: z.string().meta({ readOnly: true }),
                client_manufacture: z.string().nullable().meta({ readOnly: true }),
                connect: z.int().meta({ readOnly: true }),
                disconnect: z.int().meta({ readOnly: true }),
                duration: z.number().meta({ readOnly: true }),
                for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
                mac: z.string().meta({ readOnly: true }),
                org_id: z.uuid().meta({ readOnly: true }),
                site_id: z.uuid().meta({ readOnly: true }),
                ssid: z.string().meta({ readOnly: true }),
                tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
                timestamp: z.number().meta({ readOnly: true }),
                wlan_id: z.uuid().meta({ readOnly: true }),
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
      schema: resolver(z.array(WlanSchema)),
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
      schema: resolver(z.array(WxlanRuleSchema)),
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
        z
          .array(z.object({ group: z.string(), key: z.string(), name: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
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
      schema: resolver(z.array(WxlanTagSchema)),
    },
  },
  description: 'OK',
}
export const WxtagClientsResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: [{ mac: '5684dae9ac8b', since: 1428939600 }] } },
      schema: resolver(
        z
          .array(z.object({ mac: z.string(), since: z.number() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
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
      schema: resolver(z.array(WxlanTunnelSchema).min(0)),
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
      schema: resolver(z.array(ZoneSchema)),
    },
  },
  description: 'OK',
}
export const AssignSuccessResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { success: ['5c5b350e0001'] } } },
      schema: resolver(z.object({ success: z.array(z.string()) })),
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
        z.object({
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
          license_added: z
            .array(z.object({ end: z.int(), quantity: z.int(), start: z.int(), type: z.string() }))
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          license_duplicated: z
            .array(z.object({ end: z.int(), quantity: z.int(), start: z.int(), type: z.string() }))
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          license_error: z
            .array(z.object({ order: z.string(), reason: z.string() }))
            .min(1)
            .refine((val) => new Set(val).size === val.length),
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
      schema: resolver(z.object({ id: z.uuid(), magic: z.string() }).meta({ description: '' })),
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
        z.object({
          distinct: z.string(),
          end: z.int(),
          limit: z.int(),
          results: z
            .array(
              z
                .looseObject({ count: z.int() })
                .refine((val) =>
                  Object.entries(val).every(
                    ([key, value]) =>
                      ['count'].includes(key) || z.string().safeParse(value).success,
                  ),
                ),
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
        z.object({
          org_entitled: z
            .record(z.string(), z.int())
            .meta({ description: 'license entitlement for the entire org' }),
          svna_enabled: z
            .boolean()
            .meta({
              description: 'license entitlement for the Switch device whether SVNA enabled',
            }),
          trial_enabled: z.boolean(),
          usages: z
            .record(z.string(), z.int())
            .meta({ description: 'subscriptions and their quantities' }),
          vna_enabled: z
            .boolean()
            .meta({ description: 'license entitlement for the AP device whether VNA enabled' }),
          wvna_enabled: z
            .boolean()
            .meta({
              description: 'license entitlement for the Gateway device whether WVNA enabled',
            }),
        }),
      ),
    },
  },
  description: 'OK',
}
