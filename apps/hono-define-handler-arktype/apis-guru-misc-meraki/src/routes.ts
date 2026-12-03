import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'name?': type('string').describe('The name of this target group'),
        'scope?': type('string').describe(
          'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        ),
      }),
    },
  },
}
export const UpdateNetworkApplianceFirewallInboundFirewallRulesUpdatenetworkappliancefirewallinboundfirewallrulesRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          'rules?': type(
            type({
              'comment?': type('string').describe('Description of the rule (optional)'),
              destCidr: type('string').describe(
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
              ),
              'destPort?': type('string').describe(
                "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              ),
              policy: type("'allow' | 'deny'").describe(
                "'allow' or 'deny' traffic specified by this rule",
              ),
              protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
                "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              ),
              srcCidr: type('string').describe(
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
              ),
              'srcPort?': type('string').describe(
                "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              ),
              'syslogEnabled?': type('boolean').describe(
                'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              ),
            }),
          )
            .array()
            .describe('An ordered array of the firewall rules (not including the default rule)'),
          'syslogDefaultRule?': type('boolean').describe(
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          ),
        }),
      },
    },
  }

export const getDevicesSerialCameraAnalyticsLiveHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getDevicesSerialCameraAnalyticsOverviewHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'objectType?': "'person' | 'vehicle'",
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getDevicesSerialCameraAnalyticsRecentHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  query: { '~standard': type({ 'objectType?': "'person' | 'vehicle'" })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getDevicesSerialCameraAnalyticsZonesHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getDevicesSerialCameraAnalyticsZonesZoneIdHistoryHandler = defineHandler({
  param: { '~standard': type({ serial: 'string', zoneId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'resolution?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'objectType?': "'person' | 'vehicle'",
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getDevicesSerialCameraQualityAndRetentionSettingsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putDevicesSerialCameraQualityAndRetentionSettingsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'audioRecordingEnabled?': type('boolean').describe(
        'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
      ),
      'motionBasedRetentionEnabled?': type('boolean').describe(
        'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
      ),
      'motionDetectorVersion?': type('1 | 2').describe(
        'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
      ),
      'profileId?': type('string').describe(
        "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
      ),
      'quality?': type("'Enhanced' | 'High' | 'Standard'").describe(
        "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
      ),
      'resolution?': type("'1080x1080' | '1280x720' | '1920x1080' | '2058x2058'").describe(
        "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
      ),
      'restrictedBandwidthModeEnabled?': type('boolean').describe(
        'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getDevicesSerialCameraVideoSettingsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putDevicesSerialCameraVideoSettingsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'externalRtspEnabled?': type('boolean').describe(
        'Boolean indicating if external rtsp stream is exposed',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getDevicesSerialCellularGatewaySettingsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putDevicesSerialCellularGatewaySettingsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'fixedIpAssignments?': type(
        type({
          ip: type('string').describe(
            'The IP address you want to assign to a specific server or device',
          ),
          mac: type('string').describe(
            'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
          ),
          'name?': type('string').describe('A descriptive name of the assignment'),
        }),
      )
        .array()
        .describe('list of all fixed IP assignments for a single MG'),
      'reservedIpRanges?': type(
        type({
          comment: type('string').describe('Comment explaining the reserved IP range'),
          end: type('string').describe('Ending IP included in the reserved range of IPs'),
          start: type('string').describe('Starting IP included in the reserved range of IPs'),
        }),
      )
        .array()
        .describe('list of all reserved IP ranges for a single MG'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'rules?': type(
        type({
          access: type('string').describe(
            '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
          ),
          'allowedIps?': type('string[]').describe(
            'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
          ),
          lanIp: type('string').describe(
            'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
          ),
          localPort: type('string').describe(
            'A port or port ranges that will receive the forwarded traffic from the WAN',
          ),
          'name?': type('string').describe('A descriptive name for the rule'),
          protocol: type('string').describe('TCP or UDP'),
          publicPort: type('string').describe(
            'A port or port ranges that will be forwarded to the host on the LAN',
          ),
        }),
      )
        .array()
        .describe('An array of port forwarding params'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getDevicesSerialClientsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postDevicesSerialSwitchPortsCycleHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  json: {
    '~standard': type({
      ports: type('string[]').describe(
        'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getDevicesSerialSwitchPortStatusesHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getDevicesSerialSwitchPortStatusesPacketsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const putDevicesSerialWirelessBluetoothSettingsHandler = defineHandler({
  param: { '~standard': type({ serial: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'major?': type('number.integer').describe(
        "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
      'minor?': type('number.integer').describe(
        "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
      'uuid?': type('string').describe(
        "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'major?': type('number.integer').describe(
        "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
      'minor?': type('number.integer').describe(
        "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
      'uuid?': type('string').describe(
        "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
    })['~standard'],
  },
})

export const getNetworksNetworkIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'disableMyMerakiCom?': type('boolean').describe(
        "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
      ),
      'disableRemoteStatusPage?': type('boolean').describe(
        "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
      ),
      'enrollmentString?': type('string').describe(
        'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
      ),
      'name?': type('string').describe('The name of the network'),
      'tags?': type('string').describe(
        'A space-separated list of tags to be applied to the network',
      ),
      'timeZone?': type('string').describe(
        "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdAccessPoliciesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdAirMarshalHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdAlertSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdAlertSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'alerts?': type(
        type({
          'alertDestinations?': type({
            'allAdmins?': type('boolean').describe(
              'If true, then all network admins will receive emails for this alert',
            ),
            'emails?': type('string[]').describe(
              'A list of emails that will receive information about the alert',
            ),
            'httpServerIds?': type('string[]').describe(
              'A list of HTTP server IDs to send a Webhook to for this alert',
            ),
            'snmp?': type('boolean').describe(
              'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
            ),
          }).describe('A hash of destinations for this specific alert'),
          'enabled?': type('boolean').describe(
            'A boolean depicting if the alert is turned on or off',
          ),
          'filters?': type({}).describe(
            'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
          ),
          type: type('string').describe('The type of alert'),
        }),
      )
        .array()
        .describe(
          'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
        ),
      'defaultDestinations?': type({
        'allAdmins?': type('boolean').describe(
          'If true, then all network admins will receive emails.',
        ),
        'emails?': type('string[]').describe('A list of emails that will recieve the alert(s).'),
        'httpServerIds?': type('string[]').describe(
          'A list of HTTP server IDs to send a Webhook to',
        ),
        'snmp?': type('boolean').describe(
          'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
        ),
      }).describe('The network-wide destinations for all alerts on the network.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'rules?': type(
        type({
          'comment?': type('string').describe('Description of the rule (optional)'),
          destCidr: type('string').describe(
            "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
          ),
          'destPort?': type('string').describe(
            "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
          ),
          policy: type("'allow' | 'deny'").describe(
            "'allow' or 'deny' traffic specified by this rule",
          ),
          protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
            "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
          ),
          srcCidr: type('string').describe(
            "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
          ),
          'srcPort?': type('string').describe(
            "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
          ),
          'syslogEnabled?': type('boolean').describe(
            'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
          ),
        }),
      )
        .array()
        .describe('An ordered array of the firewall rules (not including the default rule)'),
      'syslogDefaultRule?': type('boolean').describe(
        "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdAppliancePortsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdAppliancePortsAppliancePortIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', appliancePortId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdAppliancePortsAppliancePortIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', appliancePortId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'accessPolicy?': type('string').describe(
        "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
      ),
      'allowedVlans?': type('string').describe(
        "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
      ),
      'dropUntaggedTraffic?': type('boolean').describe(
        'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
      ),
      'enabled?': type('boolean').describe('The status of the port'),
      'type?': type('string').describe("The type of the port: 'access' or 'trunk'."),
      'vlan?': type('number.integer').describe(
        'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postNetworksNetworkIdBindHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'autoBind?': type('boolean').describe(
        "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
      ),
      configTemplateId: type('string').describe(
        'The ID of the template to which the network should be bound.',
      ),
    })['~standard'],
  },
})

export const getNetworksNetworkIdBluetoothClientsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
      'includeConnectivityHistory?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdBluetoothClientsBluetoothClientIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', bluetoothClientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeConnectivityHistory?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'connectivityHistoryTimespan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdBluetoothSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'advertisingEnabled?': type('boolean').describe('Whether APs will advertise beacons.'),
      'major?': type('number.integer').describe(
        "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      ),
      'majorMinorAssignmentMode?': type('string').describe(
        "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
      ),
      'minor?': type('number.integer').describe(
        "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      ),
      'scanningEnabled?': type('boolean').describe(
        'Whether APs will scan for Bluetooth enabled clients.',
      ),
      'uuid?': type('string').describe('The UUID to be used in the beacon identifier.'),
    })['~standard'],
  },
})

export const putNetworksNetworkIdBluetoothSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'advertisingEnabled?': type('boolean').describe('Whether APs will advertise beacons.'),
      'major?': type('number.integer').describe(
        "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      ),
      'majorMinorAssignmentMode?': type("'Non-unique' | 'Unique'").describe(
        "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
      ),
      'minor?': type('number.integer').describe(
        "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      ),
      'scanningEnabled?': type('boolean').describe(
        'Whether APs will scan for Bluetooth enabled clients.',
      ),
      'uuid?': type('string').describe('The UUID to be used in the beacon identifier.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'advertisingEnabled?': type('boolean').describe('Whether APs will advertise beacons.'),
      'major?': type('number.integer').describe(
        "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      ),
      'majorMinorAssignmentMode?': type('string').describe(
        "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
      ),
      'minor?': type('number.integer').describe(
        "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      ),
      'scanningEnabled?': type('boolean').describe(
        'Whether APs will scan for Bluetooth enabled clients.',
      ),
      'uuid?': type('string').describe('The UUID to be used in the beacon identifier.'),
    })['~standard'],
  },
})

export const getNetworksNetworkIdCameraQualityRetentionProfilesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdCameraQualityRetentionProfilesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'audioRecordingEnabled?': type('boolean').describe(
        'Whether or not to record audio. Can be either true or false. Defaults to false.',
      ),
      'cloudArchiveEnabled?': type('boolean').describe(
        'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
      ),
      'maxRetentionDays?': type('number.integer').describe(
        "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
      ),
      'motionBasedRetentionEnabled?': type('boolean').describe(
        'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
      ),
      'motionDetectorVersion?': type('number.integer').describe(
        'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
      ),
      name: type('string').describe(
        'The name of the new profile. Must be unique. This parameter is required.',
      ),
      'restrictedBandwidthModeEnabled?': type('boolean').describe(
        'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
      ),
      'scheduleId?': type('string').describe(
        "Schedule for which this camera will record video, or 'null' to always record.",
      ),
      'videoSettings?': type({
        'MV12/MV22/MV72?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1280x720' | '1920x1080'").describe(
            "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
          ),
        }).describe('Quality and resolution for MV12/MV22/MV72 camera models.'),
        'MV12WE?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1280x720' | '1920x1080'").describe(
            "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
          ),
        }).describe('Quality and resolution for MV12WE camera models.'),
        'MV13?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1080x1080' | '2688x1512'").describe(
            "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
          ),
        }).describe('Quality and resolution for MV13 camera models.'),
        'MV21/MV71?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1280x720'").describe(
            "Resolution of the camera. Can be one of '1280x720'.",
          ),
        }).describe('Quality and resolution for MV21/MV71 camera models.'),
        'MV22X/MV72X?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1280x720' | '1920x1080' | '2688x1512'").describe(
            "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
          ),
        }).describe('Quality and resolution for MV22X/MV72X camera models.'),
        'MV32?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1080x1080' | '2058x2058'").describe(
            "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
          ),
        }).describe('Quality and resolution for MV32 camera models.'),
        'MV33?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1080x1080' | '2112x2112'").describe(
            "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
          ),
        }).describe('Quality and resolution for MV33 camera models.'),
        'MV52?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1280x720' | '1920x1080' | '2688x1512' | '3840x2160'").describe(
            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
          ),
        }).describe('Quality and resolution for MV52 camera models.'),
        'MV63?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1920x1080' | '2688x1512'").describe(
            "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
          ),
        }).describe('Quality and resolution for MV63 camera models.'),
        'MV63X?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
            "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
          ),
        }).describe('Quality and resolution for MV63X camera models.'),
        'MV93?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1080x1080' | '2112x2112'").describe(
            "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
          ),
        }).describe('Quality and resolution for MV93 camera models.'),
        'MV93X?': type({
          quality: type("'Enhanced' | 'High' | 'Standard'").describe(
            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
          ),
          resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
            "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
          ),
        }).describe('Quality and resolution for MV93X camera models.'),
      }).describe('Video quality and resolution settings for all the camera models.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: {
      '~standard': type({ networkId: 'string', qualityRetentionProfileId: 'string' })['~standard'],
    },
    response: { '~standard': type({})['~standard'] },
  })

export const putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: {
      '~standard': type({ networkId: 'string', qualityRetentionProfileId: 'string' })['~standard'],
    },
    json: {
      '~standard': type({
        'audioRecordingEnabled?': type('boolean').describe(
          'Whether or not to record audio. Can be either true or false. Defaults to false.',
        ),
        'cloudArchiveEnabled?': type('boolean').describe(
          'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        ),
        'maxRetentionDays?': type('number.integer').describe(
          "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
        ),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'motionDetectorVersion?': type('number.integer').describe(
          'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        ),
        'name?': type('string').describe('The name of the new profile. Must be unique.'),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'scheduleId?': type('string').describe(
          "Schedule for which this camera will record video, or 'null' to always record.",
        ),
        'videoSettings?': type({
          'MV12/MV22/MV72?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080'").describe(
              "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
            ),
          }).describe('Quality and resolution for MV12/MV22/MV72 camera models.'),
          'MV12WE?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080'").describe(
              "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
            ),
          }).describe('Quality and resolution for MV12WE camera models.'),
          'MV13?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV13 camera models.'),
          'MV21/MV71?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720'").describe(
              "Resolution of the camera. Can be one of '1280x720'.",
            ),
          }).describe('Quality and resolution for MV21/MV71 camera models.'),
          'MV22X/MV72X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV22X/MV72X camera models.'),
          'MV32?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2058x2058'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
            ),
          }).describe('Quality and resolution for MV32 camera models.'),
          'MV33?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
            ),
          }).describe('Quality and resolution for MV33 camera models.'),
          'MV52?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV52 camera models.'),
          'MV63?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV63 camera models.'),
          'MV63X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63X camera models.'),
          'MV93?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
            ),
          }).describe('Quality and resolution for MV93 camera models.'),
          'MV93X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93X camera models.'),
        }).describe('Video quality and resolution settings for all the camera models.'),
      })['~standard'],
    },
    response: { '~standard': type({})['~standard'] },
  })

export const deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: {
      '~standard': type({ networkId: 'string', qualityRetentionProfileId: 'string' })['~standard'],
    },
  })

export const getNetworksNetworkIdCameraSchedulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdCamerasSerialSnapshotHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'fullframe?': type('boolean').describe(
        '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
      ),
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdCamerasSerialVideoLinkHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  query: { '~standard': type({ 'timestamp?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdCellularFirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const putNetworksNetworkIdCellularFirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'rules?': type(
        type({
          'comment?': type('string').describe('Description of the rule (optional)'),
          destCidr: type('string').describe(
            "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
          ),
          'destPort?': type('string').describe(
            "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
          ),
          policy: type("'allow' | 'deny'").describe(
            "'allow' or 'deny' traffic specified by this rule",
          ),
          protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
            "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
          ),
          srcCidr: type('string').describe(
            "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
          ),
          'srcPort?': type('string').describe(
            "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
          ),
          'syslogEnabled?': type('boolean').describe(
            'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
          ),
        }),
      )
        .array()
        .describe('An ordered array of the firewall rules (not including the default rule)'),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdClientsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description?': type('string').describe('Short description of the client'),
      'firstSeen?': type('number.integer').describe(
        'Timestamp client was first seen in the network',
      ),
      'groupPolicy8021x?': type('string').describe('802.1x group policy of the client'),
      'id?': type('string').describe('The ID of the client'),
      'ip?': type('string').describe('The IP address of the client'),
      'ip6?': type('string').describe('The IPv6 address of the client'),
      'ip6Local?': type('string').describe('Local IPv6 address of the client'),
      'lastSeen?': type('number.integer').describe('Timestamp client was last seen in the network'),
      'mac?': type('string').describe('The MAC address of the client'),
      'manufacturer?': type('string').describe('Manufacturer of the client'),
      'notes?': type('string').describe('Notes on the client'),
      'os?': type('string').describe('The operating system of the client'),
      'recentDeviceMac?': type('string').describe(
        'The MAC address of the node that the device was last connected to',
      ),
      'recentDeviceName?': type('string').describe(
        'The name of the node the device was last connected to',
      ),
      'recentDeviceSerial?': type('string').describe(
        'The serial of the node the device was last connected to',
      ),
      'smInstalled?': type('boolean').describe('Status of SM for the client'),
      'ssid?': type('string').describe('The name of the SSID that the client is connected to'),
      'status?': type("'Offline' | 'Online'").describe('The connection status of the client'),
      'switchport?': type('string').describe('The switch port that the client is connected to'),
      'usage?': type({
        'recv?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Usage received by the client'),
        'sent?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Usage sent by the client'),
      }).describe('Usage, sent and received'),
      'user?': type('string').describe('The username of the user of the client'),
      'vlan?': type('string').describe('The name of the VLAN that the client is connected to'),
    })['~standard'],
  },
})

export const getNetworksNetworkIdClientsConnectionStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdClientsLatencyStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
      'fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdClientsProvisionHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      devicePolicy: type(
        "'Allowed' | 'Blocked' | 'Group policy' | 'Normal' | 'Per connection' | 'Whitelisted'",
      ).describe(
        "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
      ),
      'groupPolicyId?': type('string').describe(
        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
      ),
      mac: type('string').describe('The MAC address of the client. Required.'),
      'name?': type('string').describe(
        'The display name for the client. Optional. Limited to 255 bytes.',
      ),
      'policiesBySecurityAppliance?': type({
        'devicePolicy?': type("'Blocked' | 'Normal' | 'Whitelisted'").describe(
          "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
        ),
      }).describe(
        'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
      ),
      'policiesBySsid?': type({
        '0?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '1?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '2?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '3?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '4?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '5?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '6?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '7?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '8?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '9?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '10?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '11?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '12?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '13?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
        '14?': type({
          devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          ),
          'groupPolicyId?': type('string').describe(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        }).describe('The number for the SSID'),
      }).describe(
        "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdClientsClientIdConnectionStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdClientsClientIdEventsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdClientsClientIdLatencyHistoryHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'resolution?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdClientsClientIdLatencyStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
      'fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdClientsClientIdPolicyHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdClientsClientIdPolicyHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      devicePolicy: type('string').describe(
        "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
      ),
      'groupPolicyId?': type('string').describe(
        "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      ssids: type({
        '0?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 0'),
        '1?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 1'),
        '2?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 2'),
        '3?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 3'),
        '4?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 4'),
        '5?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 5'),
        '6?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 6'),
        '7?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 7'),
        '8?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 8'),
        '9?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 9'),
        '10?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 10'),
        '11?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 11'),
        '12?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 12'),
        '13?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 13'),
        '14?': type({
          'isAuthorized?': type('boolean').describe(
            'New authorization status for the SSID (true, false).',
          ),
        }).describe('Splash authorization for SSID 14'),
      }).describe(
        "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdClientsClientIdUsageHistoryHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdConnectionStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdContentFilteringHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdContentFilteringHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'allowedUrlPatterns?': type('string[]').describe('A list of URL patterns that are allowed'),
      'blockedUrlCategories?': type('string[]').describe('A list of URL categories to block'),
      'blockedUrlPatterns?': type('string[]').describe('A list of URL patterns that are blocked'),
      'urlCategoryListSize?': type("'fullList' | 'topSites'").describe(
        "URL category list size which is either 'topSites' or 'fullList'",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdContentFilteringCategoriesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdDevicesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdDevicesClaimHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'serial?': type('string').describe('[DEPRECATED] The serial of a device to claim'),
      'serials?': type('string[]').describe('A list of serials of devices to claim'),
    })['~standard'],
  },
})

export const getNetworksNetworkIdDevicesConnectionStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdDevicesLatencyStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
      'fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdDevicesSerialHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdDevicesSerialHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'address?': type('string').describe('The address of a device'),
      'floorPlanId?': type('string').describe(
        'The floor plan to associate to this device. null disassociates the device from the floorplan.',
      ),
      'lat?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The latitude of a device'),
      'lng?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The longitude of a device'),
      'moveMapMarker?': type('boolean').describe(
        'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
      ),
      'name?': type('string').describe('The name of a device'),
      'notes?': type('string').describe(
        'The notes for the device. String. Limited to 255 characters.',
      ),
      'switchProfileId?': type('string').describe(
        "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
      ),
      'tags?': type('string').describe('The tags of a device'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdDevicesSerialConnectionStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdDevicesSerialLatencyStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
      'fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'resolution?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'uplink?': "'cellular' | 'wan1' | 'wan2'",
      ip: 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdDevicesSerialPerformanceHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postNetworksNetworkIdDevicesSerialRebootHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postNetworksNetworkIdDevicesSerialRemoveHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
})

export const getNetworksNetworkIdDevicesSerialUplinkHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdDevicesSerialWirelessStatusHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', serial: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdEventsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'productType?': 'string',
      'includedEventTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'excludedEventTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deviceMac?': 'string',
      'deviceSerial?': 'string',
      'deviceName?': 'string',
      'clientIp?': 'string',
      'clientMac?': 'string',
      'clientName?': 'string',
      'smDeviceMac?': 'string',
      'smDeviceName?': 'string',
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdEventsEventTypesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdFailedConnectionsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
      'serial?': 'string',
      'clientId?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdFirewalledServicesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdFirewalledServicesServiceHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', service: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdFirewalledServicesServiceHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', service: 'string' })['~standard'] },
  json: {
    '~standard': type({
      access: type("'blocked' | 'restricted' | 'unrestricted'").describe(
        'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
      ),
      'allowedIps?': type('string[]').describe(
        'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdFloorPlansHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdFloorPlansHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'bottomLeftCorner?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe('The longitude and latitude of the bottom left corner of your floor plan.'),
      'bottomRightCorner?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe('The longitude and latitude of the bottom right corner of your floor plan.'),
      'center?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe(
        "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
      ),
      imageContents: type('string').describe(
        'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
      ),
      name: type('string').describe('The name of your floor plan.'),
      'topLeftCorner?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe('The longitude and latitude of the top left corner of your floor plan.'),
      'topRightCorner?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe('The longitude and latitude of the top right corner of your floor plan.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', floorPlanId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', floorPlanId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'bottomLeftCorner?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe('The longitude and latitude of the bottom left corner of your floor plan.'),
      'bottomRightCorner?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe('The longitude and latitude of the bottom right corner of your floor plan.'),
      'center?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe(
        "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
      ),
      'imageContents?': type('string').describe(
        "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
      ),
      'name?': type('string').describe('The name of your floor plan.'),
      'topLeftCorner?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe('The longitude and latitude of the top left corner of your floor plan.'),
      'topRightCorner?': type({
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude'),
      }).describe('The longitude and latitude of the top right corner of your floor plan.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', floorPlanId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdL3FirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const putNetworksNetworkIdL3FirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'rules?': type(
        type({
          'comment?': type('string').describe('Description of the rule (optional)'),
          destCidr: type('string').describe(
            "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
          ),
          'destPort?': type('string').describe(
            "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
          ),
          policy: type("'allow' | 'deny'").describe(
            "'allow' or 'deny' traffic specified by this rule",
          ),
          protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
            "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
          ),
          srcCidr: type('string').describe(
            "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
          ),
          'srcPort?': type('string').describe(
            "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
          ),
          'syslogEnabled?': type('boolean').describe(
            'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
          ),
        }),
      )
        .array()
        .describe('An ordered array of the firewall rules (not including the default rule)'),
      'syslogDefaultRule?': type('boolean').describe(
        "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
      ),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdL7FirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdL7FirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'rules?': type(
        type({
          'policy?': type("'deny'").describe("'Deny' traffic specified by this rule"),
          'type?': type(
            "'application' | 'applicationCategory' | 'host' | 'ipRange' | 'port'",
          ).describe(
            "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
          ),
          'value?': type('string').describe(
            "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
          ),
        }),
      )
        .array()
        .describe('An ordered array of the MX L7 firewall rules'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdL7FirewallRulesApplicationCategoriesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdLatencyStatsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'band?': "'2.4' | '5'",
      'ssid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apTag?': 'string',
      'fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdMerakiAuthUsersHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', merakiAuthUserId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdOneToManyNatRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdOneToManyNatRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      rules: type(
        type({
          portRules: type(
            type({
              'allowedIps?': type('string[]').describe(
                "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
              ),
              'localIp?': type('string').describe(
                'Local IP address to which traffic will be forwarded',
              ),
              'localPort?': type('string').describe(
                'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
              ),
              'name?': type('string').describe('A description of the rule'),
              'protocol?': type("'tcp' | 'udp'").describe("'tcp' or 'udp'"),
              'publicPort?': type('string').describe(
                'Destination port of the traffic that is arriving on the WAN',
              ),
            }),
          )
            .array()
            .describe('An array of associated forwarding rules'),
          publicIp: type('string').describe(
            'The IP address that will be used to access the internal resource from the WAN',
          ),
          uplink: type("'internet1' | 'internet2'").describe(
            "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
          ),
        }),
      )
        .array()
        .describe('An array of 1:Many nat rules'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdOneToOneNatRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdOneToOneNatRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      rules: type(
        type({
          'allowedInbound?': type(
            type({
              'allowedIps?': type('string[]').describe(
                "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
              ),
              'destinationPorts?': type('string[]').describe(
                'An array of ports or port ranges that will be forwarded to the host on the LAN',
              ),
              'protocol?': type("'any' | 'icmp-ping' | 'tcp' | 'udp'").describe(
                "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
              ),
            }),
          )
            .array()
            .describe(
              'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
            ),
          lanIp: type('string').describe(
            'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
          ),
          'name?': type('string').describe('A descriptive name for the rule'),
          'publicIp?': type('string').describe(
            'The IP address that will be used to access the internal resource from the WAN',
          ),
          'uplink?': type("'internet1' | 'internet2'").describe(
            "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
          ),
        }),
      )
        .array()
        .describe('An array of 1:1 nat rules'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdPiiPiiKeysHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'username?': 'string',
      'email?': 'string',
      'mac?': 'string',
      'serial?': 'string',
      'imei?': 'string',
      'bluetoothMac?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdPiiRequestsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdPiiRequestsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'datasets?': type('string[]').describe(
        'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
      ),
      'email?': type('string').describe(
        'The email of a network user account. Only applies to "delete" requests.',
      ),
      'mac?': type('string').describe(
        'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
      ),
      'smDeviceId?': type('string').describe(
        'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
      ),
      'smUserId?': type('string').describe(
        'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
      ),
      'type?': type("'delete' | 'restrict processing'").describe(
        'One of "delete" or "restrict processing"',
      ),
      'username?': type('string').describe(
        'The username of a network log in. Only applies to "delete" requests.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdPiiRequestsRequestIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', requestId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdPiiRequestsRequestIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', requestId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdPiiSmDevicesForKeyHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'username?': 'string',
      'email?': 'string',
      'mac?': 'string',
      'serial?': 'string',
      'imei?': 'string',
      'bluetoothMac?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdPiiSmOwnersForKeyHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'username?': 'string',
      'email?': 'string',
      'mac?': 'string',
      'serial?': 'string',
      'imei?': 'string',
      'bluetoothMac?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdPortForwardingRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdPortForwardingRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      rules: type(
        type({
          allowedIps: type('string[]').describe(
            'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
          ),
          lanIp: type('string').describe(
            'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
          ),
          localPort: type('string').describe(
            'A port or port ranges that will receive the forwarded traffic from the WAN',
          ),
          'name?': type('string').describe('A descriptive name for the rule'),
          protocol: type("'tcp' | 'udp'").describe('TCP or UDP'),
          publicPort: type('string').describe(
            'A port or port ranges that will be forwarded to the host on the LAN',
          ),
          'uplink?': type("'both' | 'internet1' | 'internet2'").describe(
            "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
          ),
        }),
      )
        .array()
        .describe('An array of port forwarding params'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSecurityIntrusionSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSecurityIntrusionSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'idsRulesets?': type("'balanced' | 'connectivity' | 'security'").describe(
        "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
      ),
      'mode?': type("'detection' | 'disabled' | 'prevention'").describe(
        "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
      ),
      'protectedNetworks?': type({
        'excludedCidr?': type('string[]').describe(
          "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
        ),
        'includedCidr?': type('string[]').describe(
          "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
        ),
        'useDefault?': type('boolean').describe(
          'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
        ),
      }).describe(
        "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSecurityMalwareSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSecurityMalwareSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'allowedFiles?': type(
        type({
          comment: type('string').describe('Comment about the allowed entity'),
          sha256: type('string').describe('The file sha256 hash to allow'),
        }),
      )
        .array()
        .describe(
          'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
        ),
      'allowedUrls?': type(
        type({
          comment: type('string').describe('Comment about the allowed entity'),
          url: type('string').describe('The url to allow'),
        }),
      )
        .array()
        .describe(
          'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
        ),
      mode: type("'disabled' | 'enabled'").describe(
        "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSecurityEventsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSiteToSiteVpnHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSiteToSiteVpnHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'hubs?': type(
        type({
          hubId: type('string').describe('The network ID of the hub.'),
          'useDefaultRoute?': type('boolean').describe(
            "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
          ),
        }),
      )
        .array()
        .describe(
          'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
        ),
      mode: type("'hub' | 'none' | 'spoke'").describe(
        "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
      ),
      'subnets?': type(
        type({
          localSubnet: type('string').describe('The CIDR notation subnet used within the VPN'),
          'useVpn?': type('boolean').describe('Indicates the presence of the subnet in the VPN'),
        }),
      )
        .array()
        .describe('The list of subnets and their VPN presence.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postNetworksNetworkIdSmBypassActivationLockAttemptsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      ids: type('string[]').describe('The ids of the devices to attempt activation lock bypass.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', attemptId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSmDeviceFieldsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      deviceFields: type({
        'name?': type('string').describe('New name for the device'),
        'notes?': type('string').describe('New notes for the device'),
      }).describe('The new fields of the device. Each field of this object is optional.'),
      'id?': type('string').describe('The id of the device to be modified.'),
      'serial?': type('string').describe('The serial of the device to be modified.'),
      'wifiMac?': type('string').describe('The wifiMac of the device to be modified.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSmDeviceWipeHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'id?': type('string').describe('The id of the device to be wiped.'),
      'pin?': type('number.integer').describe(
        'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
      ),
      'serial?': type('string').describe('The serial of the device to be wiped.'),
      'wifiMac?': type('string').describe('The wifiMac of the device to be wiped.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdSmDevicesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'wifiMacs?': 'string',
      'serials?': 'string',
      'ids?': 'string',
      'scope?': 'string',
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'batchToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSmDevicesCheckinHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ids?': type('string').describe('The ids of the devices to be checked-in.'),
      'scope?': type('string').describe(
        'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
      ),
      'serials?': type('string').describe('The serials of the devices to be checked-in.'),
      'wifiMacs?': type('string').describe('The wifiMacs of the devices to be checked-in.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSmDevicesTagsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ids?': type('string').describe('The ids of the devices to be modified.'),
      'scope?': type('string').describe(
        'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
      ),
      'serials?': type('string').describe('The serials of the devices to be modified.'),
      tags: type('string').describe('The tags to be added, deleted, or updated.'),
      updateAction: type('string').describe(
        'One of add, delete, or update. Only devices that have been modified will be returned.',
      ),
      'wifiMacs?': type('string').describe('The wifiMacs of the devices to be modified.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postNetworksNetworkIdSmDevicesDeviceIdUnenrollHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSmProfilesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSmTargetGroupsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'withDetails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdSmTargetGroupsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('The name of this target group'),
      'scope?': type('string').describe(
        'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', targetGroupId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'withDetails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', targetGroupId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('The name of this target group'),
      'scope?': type('string').describe(
        'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', targetGroupId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdSmUserUserIdDeviceProfilesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', userId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmUserUserIdSoftwaresHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', userId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmUsersHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ids?': 'string',
      'usernames?': 'string',
      'emails?': 'string',
      'scope?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmDeviceIdCellularUsageHistoryHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmDeviceIdCertsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmDeviceIdDeviceProfilesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmDeviceIdNetworkAdaptersHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmDeviceIdRestrictionsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmDeviceIdSecurityCentersHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmDeviceIdSoftwaresHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmDeviceIdWlanListsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSnmpSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSplashLoginAttemptsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ssidNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
      'loginIdentifier?': 'string',
      'timespan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdSplitHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSsidsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSsidsNumberHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', number: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSsidsNumberHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', number: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'apTagsAndVlanIds?': type(
        type({
          'tags?': type('string').describe('Comma-separated list of AP tags'),
          'vlanId?': type('number.integer').describe(
            'Numerical identifier that is assigned to the VLAN',
          ),
        }),
      )
        .array()
        .describe(
          "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        ),
      'authMode?': type(
        "'8021x-google' | '8021x-localradius' | '8021x-meraki' | '8021x-nac' | '8021x-radius' | 'ipsk-with-radius' | 'ipsk-without-radius' | 'open' | 'open-enhanced' | 'open-with-nac' | 'open-with-radius' | 'psk'",
      ).describe(
        "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
      ),
      'availabilityTags?': type('string[]').describe(
        'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
      ),
      'availableOnAllAps?': type('boolean').describe(
        'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
      ),
      'bandSelection?': type('string').describe(
        "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
      ),
      'concentratorNetworkId?': type('string').describe(
        "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
      ),
      'defaultVlanId?': type('number.integer').describe(
        "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
      ),
      'disassociateClientsOnVpnFailover?': type('boolean').describe(
        "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
      ),
      'enabled?': type('boolean').describe('Whether or not the SSID is enabled'),
      'encryptionMode?': type("'wep' | 'wpa'").describe(
        "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
      ),
      'enterpriseAdminAccess?': type("'access disabled' | 'access enabled'").describe(
        "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
      ),
      'ipAssignmentMode?': type('string').describe(
        "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
      ),
      'lanIsolationEnabled?': type('boolean').describe(
        "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
      ),
      'minBitrate?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe(
          "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
        ),
      'name?': type('string').describe('The name of the SSID'),
      'perClientBandwidthLimitDown?': type('number.integer').describe(
        'The download bandwidth limit in Kbps. (0 represents no limit.)',
      ),
      'perClientBandwidthLimitUp?': type('number.integer').describe(
        'The upload bandwidth limit in Kbps. (0 represents no limit.)',
      ),
      'psk?': type('string').describe(
        "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
      ),
      'radiusAccountingEnabled?': type('boolean').describe(
        "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
      ),
      'radiusAccountingServers?': type(
        type({
          host: type('string').describe(
            'IP address to which the APs will send RADIUS accounting messages',
          ),
          'port?': type('number.integer').describe(
            'Port on the RADIUS server that is listening for accounting messages',
          ),
          'secret?': type('string').describe(
            'Shared key used to authenticate messages between the APs and RADIUS server',
          ),
        }),
      )
        .array()
        .describe(
          "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
        ),
      'radiusAttributeForGroupPolicies?': type('string').describe(
        "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
      ),
      'radiusCoaEnabled?': type('boolean').describe(
        'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
      ),
      'radiusFailoverPolicy?': type("'Allow access' | 'Deny access'").describe(
        "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
      ),
      'radiusLoadBalancingPolicy?': type("'Round robin' | 'Strict priority order'").describe(
        "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
      ),
      'radiusOverride?': type('boolean').describe(
        "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
      ),
      'radiusServers?': type(
        type({
          host: type('string').describe('IP address of your RADIUS server'),
          'port?': type('number.integer').describe(
            'UDP port the RADIUS server listens on for Access-requests',
          ),
          'secret?': type('string').describe('RADIUS client shared secret'),
        }),
      )
        .array()
        .describe(
          "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
        ),
      'secondaryConcentratorNetworkId?': type('string').describe(
        "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
      ),
      'splashPage?': type(
        "'Billing' | 'Cisco ISE' | 'Click-through splash page' | 'Facebook Wi-Fi' | 'Google Apps domain' | 'Google OAuth' | 'None' | 'Password-protected with Active Directory' | 'Password-protected with LDAP' | 'Password-protected with Meraki RADIUS' | 'Password-protected with custom RADIUS' | 'SMS authentication' | 'Sponsored guest' | 'Systems Manager Sentry'",
      ).describe(
        "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
      ),
      'useVlanTagging?': type('boolean').describe(
        "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
      ),
      'visible?': type('boolean').describe(
        'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
      ),
      'vlanId?': type('number.integer').describe(
        "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
      ),
      'walledGardenEnabled?': type('boolean').describe(
        'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
      ),
      'walledGardenRanges?': type('string').describe(
        "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
      ),
      'wpaEncryptionMode?': type(
        "'WPA1 and WPA2' | 'WPA1 only' | 'WPA2 only' | 'WPA3 Transition Mode' | 'WPA3 only'",
      ).describe(
        "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSsidsNumberL3FirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', number: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const putNetworksNetworkIdSsidsNumberL3FirewallRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', number: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'allowLanAccess?': type('boolean').describe(
        'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
      ),
      'rules?': type(
        type({
          'comment?': type('string').describe('Description of the rule (optional)'),
          destCidr: type('string').describe(
            "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
          ),
          'destPort?': type('string').describe(
            "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
          ),
          policy: type("'allow' | 'deny'").describe(
            "'allow' or 'deny' traffic specified by this rule",
          ),
          protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
            "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
          ),
        }),
      )
        .array()
        .describe(
          'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
        ),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSsidsNumberSplashSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', number: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSsidsNumberSplashSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', number: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'splashUrl?': type('string').describe(
        "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
      ),
      'useSplashUrl?': type('boolean').describe(
        "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdStaticRoutesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdStaticRoutesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      gatewayIp: type('string').describe('The gateway IP (next hop) of the static route'),
      name: type('string').describe('The name of the new static route'),
      subnet: type('string').describe('The subnet of the static route'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', staticRouteId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', staticRouteId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe('The enabled state of the static route'),
      'fixedIpAssignments?': type({}).describe(
        'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
      ),
      'gatewayIp?': type('string').describe('The gateway IP (next hop) of the static route'),
      'name?': type('string').describe('The name of the static route'),
      'reservedIpRanges?': type(
        type({
          comment: type('string').describe('A text comment for the reserved range'),
          end: type('string').describe('The last IP in the reserved range'),
          start: type('string').describe('The first IP in the reserved range'),
        }),
      )
        .array()
        .describe('The DHCP reserved IP ranges on the static route'),
      'subnet?': type('string').describe('The subnet of the static route'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', staticRouteId: 'string' })['~standard'] },
})

export const postNetworksNetworkIdSwapWarmSpareHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSwitchLinkAggregationsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdSwitchLinkAggregationsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'switchPorts?': type(
        type({
          portId: type('string').describe(
            'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
          ),
          serial: type('string').describe('Serial number of the switch.'),
        }),
      )
        .array()
        .describe(
          'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        ),
      'switchProfilePorts?': type(
        type({
          portId: type('string').describe(
            'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
          ),
          profile: type('string').describe('Profile identifier.'),
        }),
      )
        .array()
        .describe(
          'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', linkAggregationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'switchPorts?': type(
        type({
          portId: type('string').describe(
            'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
          ),
          serial: type('string').describe('Serial number of the switch.'),
        }),
      )
        .array()
        .describe(
          'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        ),
      'switchProfilePorts?': type(
        type({
          portId: type('string').describe(
            'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
          ),
          profile: type('string').describe('Profile identifier.'),
        }),
      )
        .array()
        .describe(
          'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', linkAggregationId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdSwitchPortSchedulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdSwitchPortSchedulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name for your port schedule. Required'),
      'portSchedule?': type({
        'friday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Friday.'),
        'monday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Monday.'),
        'saturday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Saturday.'),
        'sunday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Sunday.'),
        'thursday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Thursday.'),
        'tuesday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Tuesday.'),
        'wednesday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Wednesday.'),
      }).describe(
        "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', portScheduleId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('The name for your port schedule.'),
      'portSchedule?': type({
        'friday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Friday.'),
        'monday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Monday.'),
        'saturday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Saturday.'),
        'sunday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Sunday.'),
        'thursday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Thursday.'),
        'tuesday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Tuesday.'),
        'wednesday?': type({
          'active?': type('boolean').describe(
            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
          ),
          'from?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
          ),
          'to?': type('string').describe(
            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
          ),
        }).describe('The schedule object for Wednesday.'),
      }).describe(
        "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', portScheduleId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdSwitchSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSwitchSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'powerExceptions?': type(
        type({
          powerType: type("'combined' | 'redundant' | 'useNetworkSetting'").describe(
            'Per switch exception (combined, redundant, useNetworkSetting)',
          ),
          serial: type('string').describe('Serial number of the switch'),
        }),
      )
        .array()
        .describe('Exceptions on a per switch basis to "useCombinedPower"'),
      'useCombinedPower?': type('boolean').describe(
        'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
      ),
      'vlan?': type('number.integer').describe('Management VLAN'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSwitchSettingsMtuHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSwitchSettingsMtuHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'defaultMtuSize?': type('number.integer').describe(
        'MTU size for the entire network. Default value is 9578.',
      ),
      'overrides?': type(
        type({
          mtuSize: type('number.integer').describe('MTU size for the switches or switch profiles.'),
          'switchProfiles?': type('string[]').describe(
            'List of switch profile IDs. Applicable only for template network.',
          ),
          'switches?': type('string[]').describe(
            'List of switch serials. Applicable only for switch network.',
          ),
        }),
      )
        .array()
        .describe(
          'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
        ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSwitchSettingsMulticastHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSwitchSettingsMulticastHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'defaultSettings?': type({
        'floodUnknownMulticastTrafficEnabled?': type('boolean').describe(
          'Flood unknown multicast traffic setting for entire network',
        ),
        'igmpSnoopingEnabled?': type('boolean').describe(
          'IGMP snooping setting for entire network',
        ),
      }).describe(
        'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
      ),
      'overrides?': type(
        type({
          floodUnknownMulticastTrafficEnabled: type('boolean').describe(
            'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
          ),
          igmpSnoopingEnabled: type('boolean').describe(
            'IGMP snooping setting for switches, switch stacks or switch profiles',
          ),
          'stacks?': type('string[]').describe('List of switch stack ids for non-template network'),
          'switchProfiles?': type('string[]').describe(
            'List of switch profiles ids for template network',
          ),
          'switches?': type('string[]').describe('List of switch serials for non-template network'),
        }),
      )
        .array()
        .describe(
          'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
        ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSwitchSettingsQosRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdSwitchSettingsQosRulesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'dscp?': type('number.integer').describe(
        'DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0',
      ),
      'dstPort?': type('number.integer').describe(
        'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
      ),
      'dstPortRange?': type('string').describe(
        'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
      ),
      'protocol?': type("'ANY' | 'TCP' | 'UDP'").describe(
        'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
      ),
      'srcPort?': type('number.integer').describe(
        'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
      ),
      'srcPortRange?': type('string').describe(
        'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
      ),
      vlan: type('number.integer').describe(
        'The VLAN of the incoming packet. A null value will match any VLAN.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSwitchSettingsQosRulesOrderHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSwitchSettingsQosRulesOrderHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      ruleIds: type('string[]').describe(
        'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', qosRuleId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', qosRuleId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'dscp?': type('number.integer').describe(
        'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
      ),
      'dstPort?': type('number.integer').describe(
        'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
      ),
      'dstPortRange?': type('string').describe(
        'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
      ),
      'protocol?': type("'ANY' | 'TCP' | 'UDP'").describe(
        'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
      ),
      'srcPort?': type('number.integer').describe(
        'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
      ),
      'srcPortRange?': type('string').describe(
        'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
      ),
      'vlan?': type('number.integer').describe(
        'The VLAN of the incoming packet. A null value will match any VLAN.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', qosRuleId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdSwitchSettingsStormControlHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSwitchSettingsStormControlHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'broadcastThreshold?': type('number.integer').describe(
        'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
      ),
      'multicastThreshold?': type('number.integer').describe(
        'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
      ),
      'unknownUnicastThreshold?': type('number.integer').describe(
        'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSwitchStacksHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdSwitchStacksHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the new stack'),
      serials: type('string[]').describe(
        'An array of switch serials to be added into the new stack',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSwitchStacksSwitchStackIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', switchStackId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdSwitchStacksSwitchStackIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', switchStackId: 'string' })['~standard'] },
})

export const postNetworksNetworkIdSwitchStacksSwitchStackIdAddHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', switchStackId: 'string' })['~standard'] },
  json: {
    '~standard': type({ serial: type('string').describe('The serial of the switch to be added') })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postNetworksNetworkIdSwitchStacksSwitchStackIdRemoveHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', switchStackId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      serial: type('string').describe('The serial of the switch to be removed'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSyslogServersHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const putNetworksNetworkIdSyslogServersHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      servers: type(
        type({
          host: type('string').describe('The IP address of the syslog server'),
          port: type('number.integer').describe('The port of the syslog server'),
          roles: type('string[]').describe(
            "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
          ),
        }),
      )
        .array()
        .describe('A list of the syslog servers for this network'),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdTrafficHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'deviceType?': "'appliance' | 'combined' | 'switch' | 'wireless'",
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdUnbindHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdUplinkSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdUplinkSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'bandwidthLimits?': type({
        'cellular?': type({
          'limitDown?': type('number.integer').describe(
            'The maximum download limit (integer, in Kbps). null indicates no limit',
          ),
          'limitUp?': type('number.integer').describe(
            'The maximum upload limit (integer, in Kbps). null indicates no limit',
          ),
        }).describe("The bandwidth settings for the 'cellular' uplink"),
        'wan1?': type({
          'limitDown?': type('number.integer').describe(
            'The maximum download limit (integer, in Kbps). null indicates no limit',
          ),
          'limitUp?': type('number.integer').describe(
            'The maximum upload limit (integer, in Kbps). null indicates no limit',
          ),
        }).describe("The bandwidth settings for the 'wan1' uplink"),
        'wan2?': type({
          'limitDown?': type('number.integer').describe(
            'The maximum download limit (integer, in Kbps). null indicates no limit',
          ),
          'limitUp?': type('number.integer').describe(
            'The maximum upload limit (integer, in Kbps). null indicates no limit',
          ),
        }).describe("The bandwidth settings for the 'wan2' uplink"),
      }).describe(
        'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdVlansHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdVlansHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      applianceIp: type('string').describe('The local IP of the appliance on the VLAN'),
      'groupPolicyId?': type('string').describe(
        'The id of the desired group policy to apply to the VLAN',
      ),
      id: type('string').describe('The VLAN ID of the new VLAN (must be between 1 and 4094)'),
      name: type('string').describe('The name of the new VLAN'),
      subnet: type('string').describe('The subnet of the VLAN'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', vlanId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', vlanId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'applianceIp?': type('string').describe('The local IP of the appliance on the VLAN'),
      'dhcpBootFilename?': type('string').describe('DHCP boot option for boot filename'),
      'dhcpBootNextServer?': type('string').describe(
        'DHCP boot option to direct boot clients to the server to load the boot file from',
      ),
      'dhcpBootOptionsEnabled?': type('boolean').describe(
        'Use DHCP boot options specified in other properties',
      ),
      'dhcpHandling?': type(
        "'Do not respond to DHCP requests' | 'Relay DHCP to another server' | 'Run a DHCP server'",
      ).describe(
        "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
      ),
      'dhcpLeaseTime?': type(
        "'1 day' | '1 hour' | '1 week' | '12 hours' | '30 minutes' | '4 hours'",
      ).describe(
        "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
      ),
      'dhcpOptions?': type(
        type({
          code: type('string').describe(
            'The code for the DHCP option. This should be an integer between 2 and 254.',
          ),
          type: type("'hex' | 'integer' | 'ip' | 'text'").describe(
            "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
          ),
          value: type('string').describe('The value for the DHCP option'),
        }),
      )
        .array()
        .describe(
          'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
        ),
      'dhcpRelayServerIps?': type('string[]').describe(
        'The IPs of the DHCP servers that DHCP requests should be relayed to',
      ),
      'dnsNameservers?': type('string').describe(
        'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
      ),
      'fixedIpAssignments?': type({}).describe(
        'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
      ),
      'groupPolicyId?': type('string').describe(
        'The id of the desired group policy to apply to the VLAN',
      ),
      'name?': type('string').describe('The name of the VLAN'),
      'reservedIpRanges?': type(
        type({
          comment: type('string').describe('A text comment for the reserved range'),
          end: type('string').describe('The last IP in the reserved range'),
          start: type('string').describe('The first IP in the reserved range'),
        }),
      )
        .array()
        .describe('The DHCP reserved IP ranges on the VLAN'),
      'subnet?': type('string').describe('The subnet of the VLAN'),
      'vpnNatSubnet?': type('string').describe(
        'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', vlanId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdVlansEnabledStateHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdVlansEnabledStateHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      enabled: type('boolean').describe(
        'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdWarmSpareSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdWarmSpareSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      enabled: type('boolean').describe('Enable warm spare'),
      'spareSerial?': type('string').describe('Serial number of the warm spare appliance'),
      'uplinkMode?': type('string').describe('Uplink mode, either virtual or public'),
      'virtualIp1?': type('string').describe('The WAN 1 shared IP'),
      'virtualIp2?': type('string').describe('The WAN 2 shared IP'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdWirelessRfProfilesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeTemplateProfiles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postNetworksNetworkIdWirelessRfProfilesHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'apBandSettings?': type({
        'bandOperationMode?': type("'2.4ghz' | '5ghz' | 'dual'").describe(
          "Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual.",
        ),
        'bandSteeringEnabled?': type('boolean').describe(
          'Steers client to most open band. Can be either true or false. Defaults to true.',
        ),
      }).describe("Settings that will be enabled if selectionType is set to 'ap'."),
      bandSelectionType: type("'ap' | 'ssid'").describe(
        "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
      ),
      'clientBalancingEnabled?': type('boolean').describe(
        'Steers client to best available access point. Can be either true or false. Defaults to true.',
      ),
      'fiveGhzSettings?': type({
        'channelWidth?': type('string').describe(
          "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
        ),
        'maxPower?': type('number.integer').describe(
          'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
        ),
        'minBitrate?': type('number.integer').describe(
          "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
        ),
        'minPower?': type('number.integer').describe(
          'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
        ),
        'rxsop?': type('number.integer').describe(
          'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
        ),
        'validAutoChannels?': type('number.integer[]').describe(
          "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
        ),
      }).describe('Settings related to 5Ghz band'),
      'minBitrateType?': type("'band' | 'ssid'").describe(
        "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
      ),
      name: type('string').describe(
        'The name of the new profile. Must be unique. This param is required on creation.',
      ),
      'twoFourGhzSettings?': type({
        'axEnabled?': type('boolean').describe(
          'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
        ),
        'maxPower?': type('number.integer').describe(
          'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
        ),
        'minBitrate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
          ),
        'minPower?': type('number.integer').describe(
          'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
        ),
        'rxsop?': type('number.integer').describe(
          'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
        ),
        'validAutoChannels?': type('number.integer[]').describe(
          "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
        ),
      }).describe('Settings related to 2.4Ghz band'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', rfProfileId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', rfProfileId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'apBandSettings?': type({
        'bandOperationMode?': type("'2.4ghz' | '5ghz' | 'dual'").describe(
          "Choice between 'dual', '2.4ghz' or '5ghz'.",
        ),
        'bandSteeringEnabled?': type('boolean').describe(
          'Steers client to most open band. Can be either true or false.',
        ),
      }).describe("Settings that will be enabled if selectionType is set to 'ap'."),
      'bandSelectionType?': type("'ap' | 'ssid'").describe(
        "Band selection can be set to either 'ssid' or 'ap'.",
      ),
      'clientBalancingEnabled?': type('boolean').describe(
        'Steers client to best available access point. Can be either true or false.',
      ),
      'fiveGhzSettings?': type({
        'channelWidth?': type('string').describe(
          "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
        ),
        'maxPower?': type('number.integer').describe(
          'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
        ),
        'minBitrate?': type('number.integer').describe(
          "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
        ),
        'minPower?': type('number.integer').describe(
          'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
        ),
        'rxsop?': type('number.integer').describe(
          'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
        ),
        'validAutoChannels?': type('number.integer[]').describe(
          "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
        ),
      }).describe('Settings related to 5Ghz band'),
      'minBitrateType?': type("'band' | 'ssid'").describe(
        "Minimum bitrate can be set to either 'band' or 'ssid'.",
      ),
      'name?': type('string').describe('The name of the new profile. Must be unique.'),
      'twoFourGhzSettings?': type({
        'axEnabled?': type('boolean').describe(
          'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
        ),
        'maxPower?': type('number.integer').describe(
          'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
        ),
        'minBitrate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
          ),
        'minPower?': type('number.integer').describe(
          'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
        ),
        'rxsop?': type('number.integer').describe(
          'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
        ),
        'validAutoChannels?': type('number.integer[]').describe(
          "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
        ),
      }).describe('Settings related to 2.4Ghz band'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string', rfProfileId: 'string' })['~standard'] },
})

export const getNetworksNetworkIdWirelessSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdWirelessSettingsHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ipv6BridgeEnabled?': type('boolean').describe(
        'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
      ),
      'ledLightsOn?': type('boolean').describe(
        'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
      ),
      'locationAnalyticsEnabled?': type('boolean').describe(
        'Toggle for enabling or disabling location analytics for your network',
      ),
      'meshingEnabled?': type('boolean').describe(
        'Toggle for enabling or disabling meshing in a network',
      ),
      'upgradeStrategy?': type("'minimizeClientDowntime' | 'minimizeUpgradeTime'").describe(
        "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putNetworksNetworkIdSmDevicesLockHandler = defineHandler({
  param: { '~standard': type({ network_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ids?': type('string').describe('The ids of the devices to be locked.'),
      'pin?': type('number.integer').describe(
        'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
      ),
      'scope?': type('string').describe(
        'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
      ),
      'serials?': type('string').describe('The serials of the devices to be locked.'),
      'wifiMacs?': type('string').describe('The wifiMacs of the devices to be locked.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNetworksNetworkIdSmIdConnectivityHandler = defineHandler({
  param: { '~standard': type({ network_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmIdDesktopLogsHandler = defineHandler({
  param: { '~standard': type({ network_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmIdDeviceCommandLogsHandler = defineHandler({
  param: { '~standard': type({ network_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getNetworksNetworkIdSmIdPerformanceHistoryHandler = defineHandler({
  param: { '~standard': type({ network_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsHandler = defineHandler({
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdActionBatchesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: { '~standard': type({ 'status?': "'completed' | 'failed' | 'pending'" })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postOrganizationsOrganizationIdActionBatchesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      actions: type(
        type({
          'body?': type({}).describe('The body of the action'),
          operation: type('string').describe('The operation to be used'),
          resource: type('string').describe('Unique identifier for the resource to be acted on'),
        }),
      )
        .array()
        .describe(
          "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
        ),
      'confirmed?': type('boolean').describe(
        'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
      ),
      'synchronous?': type('boolean').describe(
        'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putOrganizationsOrganizationIdActionBatchesActionBatchIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', actionBatchId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'confirmed?': type('boolean').describe(
        'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
      ),
      'synchronous?': type('boolean').describe(
        'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteOrganizationsOrganizationIdActionBatchesActionBatchIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', actionBatchId: 'string' })['~standard'] },
})

export const getOrganizationsOrganizationIdAdminsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postOrganizationsOrganizationIdAdminsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'authenticationMethod?': type("'Cisco SecureX Sign-On' | 'Email'").describe(
        "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
      ),
      email: type('string').describe(
        'The email of the dashboard administrator. This attribute can not be updated.',
      ),
      name: type('string').describe('The name of the dashboard administrator'),
      'networks?': type(
        type({
          access: type('string').describe(
            'The privilege of the dashboard administrator on the network',
          ),
          id: type('string').describe('The network ID'),
        }),
      )
        .array()
        .describe('The list of networks that the dashboard administrator has privileges on'),
      orgAccess: type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
        "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
      ),
      'tags?': type(
        type({
          access: type('string').describe(
            'The privilege of the dashboard administrator on the tag',
          ),
          tag: type('string').describe('The name of the tag'),
        }),
      )
        .array()
        .describe('The list of tags that the dashboard administrator has privileges on'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putOrganizationsOrganizationIdAdminsAdminIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', adminId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('The name of the dashboard administrator'),
      'networks?': type(
        type({
          access: type('string').describe(
            'The privilege of the dashboard administrator on the network',
          ),
          id: type('string').describe('The network ID'),
        }),
      )
        .array()
        .describe('The list of networks that the dashboard administrator has privileges on'),
      'orgAccess?': type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
        "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
      ),
      'tags?': type(
        type({
          access: type('string').describe(
            'The privilege of the dashboard administrator on the tag',
          ),
          tag: type('string').describe('The name of the tag'),
        }),
      )
        .array()
        .describe('The list of tags that the dashboard administrator has privileges on'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteOrganizationsOrganizationIdAdminsAdminIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', adminId: 'string' })['~standard'] },
})

export const getOrganizationsOrganizationIdApiRequestsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
      'adminId?': 'string',
      'path?': 'string',
      'method?': 'string',
      'responseCode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sourceIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdApiRequestsOverviewHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postOrganizationsOrganizationIdClaimHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'licenses?': type(
        type({
          key: type('string').describe('The key of the license'),
          'mode?': type("'addDevices' | 'renew'").describe(
            "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
          ),
        }),
      )
        .array()
        .describe('The licenses that should be claimed'),
      'orders?': type('string[]').describe('The numbers of the orders that should be claimed'),
      'serials?': type('string[]').describe('The serials of the devices that should be claimed'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postOrganizationsOrganizationIdCloneHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({ name: type('string').describe('The name of the new organization') })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdConfigTemplatesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string', configTemplateId: 'string' })['~standard'],
    },
  })

export const getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string', configTemplateId: 'string' })['~standard'],
    },
    response: { '~standard': type(type({})).array()['~standard'] },
  })

export const getOrganizationsOrganizationIdConfigurationChangesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
      'networkId?': 'string',
      'adminId?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdDeviceStatusesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdDevicesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
      'configurationUpdatedAfter?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postOrganizationsOrganizationIdInsightMonitoredMediaServersHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      address: type('string').describe(
        'The IP address (IPv4 only) or hostname of the media server to monitor',
      ),
      name: type('string').describe('The name of the VoIP provider'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string', monitoredMediaServerId: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type({})['~standard'] },
  })

export const putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string', monitoredMediaServerId: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        'address?': type('string').describe(
          'The IP address (IPv4 only) or hostname of the media server to monitor',
        ),
        'name?': type('string').describe('The name of the VoIP provider'),
      })['~standard'],
    },
    response: { '~standard': type({})['~standard'] },
  })

export const deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string', monitoredMediaServerId: 'string' })[
        '~standard'
      ],
    },
  })

export const getOrganizationsOrganizationIdInventoryHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeLicenseInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdLicenseStateHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdLicensesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
      'deviceSerial?': 'string',
      'networkId?': 'string',
      'state?': "'active' | 'expired' | 'expiring' | 'recentlyQueued' | 'unused' | 'unusedActive'",
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postOrganizationsOrganizationIdLicensesAssignSeatsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      licenseId: type('string').describe('The ID of the SM license to assign seats from'),
      networkId: type('string').describe('The ID of the SM network to assign the seats to'),
      seatCount: type('number.integer').describe(
        'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postOrganizationsOrganizationIdLicensesMoveSeatsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      destOrganizationId: type('string').describe(
        'The ID of the organization to move the SM seats to',
      ),
      licenseId: type('string').describe('The ID of the SM license to move the seats from'),
      seatCount: type('number.integer').describe(
        'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postOrganizationsOrganizationIdLicensesRenewSeatsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      licenseIdToRenew: type('string').describe(
        'The ID of the SM license to renew. This license must already be assigned to an SM network',
      ),
      unusedLicenseId: type('string').describe(
        "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdLicensesLicenseIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', licenseId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdNetworksHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: { '~standard': type({ 'configTemplateId?': 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postOrganizationsOrganizationIdNetworksHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'copyFromNetworkId?': type('string').describe(
        "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
      ),
      'disableMyMerakiCom?': type('boolean').describe(
        "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
      ),
      'disableRemoteStatusPage?': type('boolean').describe(
        "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
      ),
      name: type('string').describe('The name of the new network'),
      'tags?': type('string').describe(
        'A space-separated list of tags to be applied to the network',
      ),
      'timeZone?': type('string').describe(
        "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
      ),
      type: type('string').describe(
        'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postOrganizationsOrganizationIdNetworksCombineHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'enrollmentString?': type('string').describe(
        "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
      ),
      name: type('string').describe('The name of the combined network'),
      networkIds: type('string[]').describe(
        'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdOpenapiSpecHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdSamlRolesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postOrganizationsOrganizationIdSamlRolesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'networks?': type(
        type({
          access: type('string').describe('The privilege of the SAML administrator on the network'),
          id: type('string').describe('The network ID'),
        }),
      )
        .array()
        .describe('The list of networks that the SAML administrator has privileges on'),
      orgAccess: type('string').describe(
        'The privilege of the SAML administrator on the organization',
      ),
      role: type('string').describe('The role of the SAML administrator'),
      'tags?': type(
        type({
          access: type('string').describe('The privilege of the SAML administrator on the tag'),
          tag: type('string').describe('The name of the tag'),
        }),
      )
        .array()
        .describe('The list of tags that the SAML administrator has privleges on'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', samlRoleId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', samlRoleId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'networks?': type(
        type({
          access: type('string').describe('The privilege of the SAML administrator on the network'),
          id: type('string').describe('The network ID'),
        }),
      )
        .array()
        .describe('The list of networks that the SAML administrator has privileges on'),
      'orgAccess?': type('string').describe(
        'The privilege of the SAML administrator on the organization',
      ),
      'role?': type('string').describe('The role of the SAML administrator'),
      'tags?': type(
        type({
          access: type('string').describe('The privilege of the SAML administrator on the tag'),
          tag: type('string').describe('The name of the tag'),
        }),
      )
        .array()
        .describe('The list of tags that the SAML administrator has privleges on'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdSecurityIntrusionSettingsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putOrganizationsOrganizationIdSecurityIntrusionSettingsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      whitelistedRules: type(
        type({
          'message?': type('string').describe(
            'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
          ),
          ruleId: type('string').describe(
            'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
          ),
        }),
      )
        .array()
        .describe('Sets a list of specific SNORT signatures to allow'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdSecurityEventsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': 'string',
      'endingBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdSnmpHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganizationsOrganizationIdThirdPartyVPNPeersHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const putOrganizationsOrganizationIdThirdPartyVPNPeersHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      peers: type(
        type({
          'ikeVersion?': type("'1' | '2'").describe(
            "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
          ),
          'ipsecPolicies?': type({
            'childAuthAlgo?': type('string[]').describe(
              "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
            ),
            'childCipherAlgo?': type('string[]').describe(
              "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
            ),
            'childLifetime?': type('number.integer').describe(
              'The lifetime of the Phase 2 SA in seconds.',
            ),
            'childPfsGroup?': type('string[]').describe(
              "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
            ),
            'ikeAuthAlgo?': type('string[]').describe(
              "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
            ),
            'ikeCipherAlgo?': type('string[]').describe(
              "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
            ),
            'ikeDiffieHellmanGroup?': type('string[]').describe(
              "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
            ),
            'ikeLifetime?': type('number.integer').describe(
              'The lifetime of the Phase 1 SA in seconds.',
            ),
            'ikePrfAlgo?': type("'default' | 'prfmd5' | 'prfsha1' | 'prfsha256'")
              .array()
              .describe(
                "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
              ),
          }).describe(
            'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
          ),
          'ipsecPoliciesPreset?': type('string').describe(
            "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
          ),
          name: type('string').describe('The name of the VPN peer'),
          'networkTags?': type('string[]').describe(
            "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
          ),
          privateSubnets: type('string[]').describe(
            'The list of the private subnets of the VPN peer',
          ),
          publicIp: type('string').describe('The public IP of the VPN peer'),
          'remoteId?': type('string').describe(
            '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
          ),
          secret: type('string').describe('The shared secret with the VPN peer'),
        }),
      )
        .array()
        .describe('The list of VPN peers'),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdUplinksLossAndLatencyHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      't0?': 'string',
      't1?': 'string',
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'uplink?': "'cellular' | 'wan1' | 'wan2'",
      'ip?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getOrganizationsOrganizationIdVpnFirewallRulesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const putOrganizationsOrganizationIdVpnFirewallRulesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'rules?': type(
        type({
          'comment?': type('string').describe('Description of the rule (optional)'),
          destCidr: type('string').describe(
            "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
          ),
          'destPort?': type('string').describe(
            "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
          ),
          policy: type("'allow' | 'deny'").describe(
            "'allow' or 'deny' traffic specified by this rule",
          ),
          protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
            "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
          ),
          srcCidr: type('string').describe(
            "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
          ),
          'srcPort?': type('string').describe(
            "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
          ),
          'syslogEnabled?': type('boolean').describe(
            'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
          ),
        }),
      )
        .array()
        .describe('An ordered array of the firewall rules (not including the default rule)'),
      'syslogDefaultRule?': type('boolean').describe(
        "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
      ),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})
