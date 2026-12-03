import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of this target group' }),
        ),
        scope: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' },
        ],
      }),
    },
  },
}
export const UpdateNetworkApplianceFirewallInboundFirewallRulesUpdatenetworkappliancefirewallinboundfirewallrulesRequestBody =
  {
    content: {
      'application/json': {
        schema: Schema.Struct({
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
                srcCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
                srcPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of the firewall rules (not including the default rule)',
            }),
          ),
          syslogDefaultRule: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              rules: [
                {
                  comment: 'Allow TCP traffic to subnet with HTTP servers.',
                  destCidr: '192.168.1.0/24',
                  destPort: '443',
                  policy: 'allow',
                  protocol: 'tcp',
                  srcCidr: 'Any',
                  srcPort: 'Any',
                  syslogEnabled: false,
                },
              ],
            },
          ],
        }),
      },
    },
  }

export const getDevicesSerialCameraAnalyticsLiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getDevicesSerialCameraAnalyticsOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getDevicesSerialCameraAnalyticsRecentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getDevicesSerialCameraAnalyticsZonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getDevicesSerialCameraAnalyticsZonesZoneIdHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, zoneId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      resolution: Schema.optionalKey(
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
      objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getDevicesSerialCameraQualityAndRetentionSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putDevicesSerialCameraQualityAndRetentionSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      audioRecordingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
        }),
      ),
      motionBasedRetentionEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
        }),
      ),
      motionDetectorVersion: Schema.optionalKey(
        Schema.Literals([1, 2]).annotate({
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        }),
      ),
      profileId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
        }),
      ),
      quality: Schema.optionalKey(
        Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
          description:
            "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
        }),
      ),
      resolution: Schema.optionalKey(
        Schema.Literals(['1080x1080', '1280x720', '1920x1080', '2058x2058']).annotate({
          description:
            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
        }),
      ),
      restrictedBandwidthModeEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          audioRecordingEnabled: false,
          motionBasedRetentionEnabled: false,
          motionDetectorVersion: 2,
          profileId: '1234',
          quality: 'Standard',
          resolution: '1280x720',
          restrictedBandwidthModeEnabled: false,
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getDevicesSerialCameraVideoSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putDevicesSerialCameraVideoSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      externalRtspEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Boolean indicating if external rtsp stream is exposed',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ externalRtspEnabled: true }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getDevicesSerialCellularGatewaySettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putDevicesSerialCellularGatewaySettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fixedIpAssignments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ip: Schema.String.annotate({
              description: 'The IP address you want to assign to a specific server or device',
            }),
            mac: Schema.String.annotate({
              description:
                'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'A descriptive name of the assignment' }),
            ),
          }),
        ).annotate({ description: 'list of all fixed IP assignments for a single MG' }),
      ),
      reservedIpRanges: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.String.annotate({
              description: 'Comment explaining the reserved IP range',
            }),
            end: Schema.String.annotate({
              description: 'Ending IP included in the reserved range of IPs',
            }),
            start: Schema.String.annotate({
              description: 'Starting IP included in the reserved range of IPs',
            }),
          }),
        ).annotate({ description: 'list of all reserved IP ranges for a single MG' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          deviceLanIp: '192.168.0.33',
          deviceName: 'name of the MG',
          deviceSubnet: '192.168.0.32/27',
          fixedIpAssignments: [
            { ip: '192.168.0.10', mac: '0b:00:00:00:00:ac', name: 'server 1' },
            { ip: '192.168.0.20', mac: '0b:00:00:00:00:ab', name: 'server 2' },
          ],
          reservedIpRanges: [
            { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description:
                '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            }),
            allowedIps: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
              }),
            ),
            lanIp: Schema.String.annotate({
              description:
                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            }),
            localPort: Schema.String.annotate({
              description:
                'A port or port ranges that will receive the forwarded traffic from the WAN',
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'A descriptive name for the rule' }),
            ),
            protocol: Schema.String.annotate({ description: 'TCP or UDP' }),
            publicPort: Schema.String.annotate({
              description: 'A port or port ranges that will be forwarded to the host on the LAN',
            }),
          }),
        ).annotate({ description: 'An array of port forwarding params' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              access: 'any',
              lanIp: '172.31.128.5',
              localPort: '4',
              name: 'test',
              protocol: 'tcp',
              publicPort: '11-12',
              uplink: 'both',
            },
            {
              access: 'restricted',
              allowedIps: ['10.10.10.10', '10.10.10.11'],
              lanIp: '172.31.128.5',
              localPort: '5',
              name: 'test 2',
              protocol: 'tcp',
              publicPort: '99',
              uplink: 'both',
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getDevicesSerialClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postDevicesSerialSwitchPortsCycleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ports: Schema.Array(Schema.String).annotate({
        description:
          'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
      }),
    }).annotate({
      jsonSchemaExamples: [
        { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getDevicesSerialSwitchPortStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getDevicesSerialSwitchPortStatusesPacketsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const putDevicesSerialWirelessBluetoothSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      major: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
      minor: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
      uuid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      major: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
      minor: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
      uuid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
    }),
  ),
})

export const getNetworksNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      disableMyMerakiCom: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        }),
      ),
      disableRemoteStatusPage: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        }),
      ),
      enrollmentString: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the network' })),
      tags: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A space-separated list of tags to be applied to the network',
        }),
      ),
      timeZone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          disableMyMerakiCom: false,
          name: 'Main Office',
          tags: ' tag1 tag2 ',
          timeZone: 'America/Los_Angeles',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
})

export const getNetworksNetworkIdAccessPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdAirMarshalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdAlertSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdAlertSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      alerts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            alertDestinations: Schema.optionalKey(
              Schema.Struct({
                allAdmins: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If true, then all network admins will receive emails for this alert',
                  }),
                ),
                emails: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'A list of emails that will receive information about the alert',
                  }),
                ),
                httpServerIds: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'A list of HTTP server IDs to send a Webhook to for this alert',
                  }),
                ),
                snmp: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                  }),
                ),
              }).annotate({ description: 'A hash of destinations for this specific alert' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'A boolean depicting if the alert is turned on or off',
              }),
            ),
            filters: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
              }),
            ),
            type: Schema.String.annotate({ description: 'The type of alert' }),
          }),
        ).annotate({
          description:
            'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
        }),
      ),
      defaultDestinations: Schema.optionalKey(
        Schema.Struct({
          allAdmins: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, then all network admins will receive emails.',
            }),
          ),
          emails: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of emails that will recieve the alert(s).',
            }),
          ),
          httpServerIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of HTTP server IDs to send a Webhook to',
            }),
          ),
          snmp: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
            }),
          ),
        }).annotate({
          description: 'The network-wide destinations for all alerts on the network.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          alerts: [
            {
              alertDestinations: {
                allAdmins: false,
                emails: ['miles@meraki.com'],
                httpServerIds: ['aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M='],
                snmp: false,
              },
              enabled: true,
              filters: { timeout: 60 },
              type: 'gatewayDown',
            },
          ],
          defaultDestinations: {
            allAdmins: true,
            emails: ['miles@meraki.com'],
            httpServerIds: ['aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M='],
            snmp: true,
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description of the rule (optional)' }),
            ),
            destCidr: Schema.String.annotate({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: Schema.Literals(['allow', 'deny']).annotate({
              description: "'allow' or 'deny' traffic specified by this rule",
            }),
            protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            }),
            srcCidr: Schema.String.annotate({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            }),
            srcPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
        ).annotate({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        }),
      ),
      syslogDefaultRule: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              comment: 'Allow TCP traffic to subnet with HTTP servers.',
              destCidr: '192.168.1.0/24',
              destPort: '443',
              policy: 'allow',
              protocol: 'tcp',
              srcCidr: 'Any',
              srcPort: 'Any',
              syslogEnabled: false,
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdAppliancePortsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdAppliancePortsAppliancePortIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, appliancePortId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdAppliancePortsAppliancePortIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, appliancePortId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      accessPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
        }),
      ),
      allowedVlans: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
        }),
      ),
      dropUntaggedTraffic: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'The status of the port' }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: "The type of the port: 'access' or 'trunk'." }),
      ),
      vlan: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          accessPolicy: 'open',
          dropUntaggedTraffic: false,
          enabled: true,
          type: 'access',
          vlan: 3,
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postNetworksNetworkIdBindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      autoBind: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
        }),
      ),
      configTemplateId: Schema.String.annotate({
        description: 'The ID of the template to which the network should be bound.',
      }),
    }).annotate({ jsonSchemaExamples: [{ autoBind: false, configTemplateId: 'N_23952905' }] }),
  ),
})

export const getNetworksNetworkIdBluetoothClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
      includeConnectivityHistory: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdBluetoothClientsBluetoothClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, bluetoothClientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeConnectivityHistory: Schema.optionalKey(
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
      connectivityHistoryTimespan: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdBluetoothSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      advertisingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether APs will advertise beacons.' }),
      ),
      major: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        }),
      ),
      majorMinorAssignmentMode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        }),
      ),
      minor: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        }),
      ),
      scanningEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether APs will scan for Bluetooth enabled clients.',
        }),
      ),
      uuid: Schema.optionalKey(
        Schema.String.annotate({ description: 'The UUID to be used in the beacon identifier.' }),
      ),
    }),
  ),
})

export const putNetworksNetworkIdBluetoothSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      advertisingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether APs will advertise beacons.' }),
      ),
      major: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        }),
      ),
      majorMinorAssignmentMode: Schema.optionalKey(
        Schema.Literals(['Non-unique', 'Unique']).annotate({
          description:
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        }),
      ),
      minor: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        }),
      ),
      scanningEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether APs will scan for Bluetooth enabled clients.',
        }),
      ),
      uuid: Schema.optionalKey(
        Schema.String.annotate({ description: 'The UUID to be used in the beacon identifier.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          advertisingEnabled: true,
          major: 1,
          majorMinorAssignmentMode: 'Non-unique',
          minor: 1,
          scanningEnabled: true,
          uuid: '00000000-0000-0000-000-000000000000',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      advertisingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether APs will advertise beacons.' }),
      ),
      major: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        }),
      ),
      majorMinorAssignmentMode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        }),
      ),
      minor: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        }),
      ),
      scanningEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether APs will scan for Bluetooth enabled clients.',
        }),
      ),
      uuid: Schema.optionalKey(
        Schema.String.annotate({ description: 'The UUID to be used in the beacon identifier.' }),
      ),
    }),
  ),
})

export const getNetworksNetworkIdCameraQualityRetentionProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdCameraQualityRetentionProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      audioRecordingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not to record audio. Can be either true or false. Defaults to false.',
        }),
      ),
      cloudArchiveEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        }),
      ),
      maxRetentionDays: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
        }),
      ),
      motionBasedRetentionEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        }),
      ),
      motionDetectorVersion: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the new profile. Must be unique. This parameter is required.',
      }),
      restrictedBandwidthModeEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        }),
      ),
      scheduleId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Schedule for which this camera will record video, or 'null' to always record.",
        }),
      ),
      videoSettings: Schema.optionalKey(
        Schema.Struct({
          'MV12/MV22/MV72': Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1280x720', '1920x1080']).annotate({
                description: "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
              }),
            }).annotate({
              description: 'Quality and resolution for MV12/MV22/MV72 camera models.',
            }),
          ),
          MV12WE: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1280x720', '1920x1080']).annotate({
                description: "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV12WE camera models.' }),
          ),
          MV13: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1080x1080', '2688x1512']).annotate({
                description: "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV13 camera models.' }),
          ),
          'MV21/MV71': Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literal('1280x720').annotate({
                description: "Resolution of the camera. Can be one of '1280x720'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV21/MV71 camera models.' }),
          ),
          'MV22X/MV72X': Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1280x720', '1920x1080', '2688x1512']).annotate({
                description:
                  "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV22X/MV72X camera models.' }),
          ),
          MV32: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1080x1080', '2058x2058']).annotate({
                description: "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV32 camera models.' }),
          ),
          MV33: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1080x1080', '2112x2112']).annotate({
                description: "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV33 camera models.' }),
          ),
          MV52: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals([
                '1280x720',
                '1920x1080',
                '2688x1512',
                '3840x2160',
              ]).annotate({
                description:
                  "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV52 camera models.' }),
          ),
          MV63: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1920x1080', '2688x1512']).annotate({
                description: "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV63 camera models.' }),
          ),
          MV63X: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1920x1080', '2688x1512', '3840x2160']).annotate({
                description:
                  "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV63X camera models.' }),
          ),
          MV93: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1080x1080', '2112x2112']).annotate({
                description: "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV93 camera models.' }),
          ),
          MV93X: Schema.optionalKey(
            Schema.Struct({
              quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                description:
                  "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
              }),
              resolution: Schema.Literals(['1080x1080', '2112x2112', '2880x2880']).annotate({
                description:
                  "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
              }),
            }).annotate({ description: 'Quality and resolution for MV93X camera models.' }),
          ),
        }).annotate({
          description: 'Video quality and resolution settings for all the camera models.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ name: 'Sample quality retention profile' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ networkId: Schema.String, qualityRetentionProfileId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Struct({})),
  })

export const putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ networkId: Schema.String, qualityRetentionProfileId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        audioRecordingEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether or not to record audio. Can be either true or false. Defaults to false.',
          }),
        ),
        cloudArchiveEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
          }),
        ),
        maxRetentionDays: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
          }),
        ),
        motionBasedRetentionEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          }),
        ),
        motionDetectorVersion: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the new profile. Must be unique.' }),
        ),
        restrictedBandwidthModeEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          }),
        ),
        scheduleId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Schedule for which this camera will record video, or 'null' to always record.",
          }),
        ),
        videoSettings: Schema.optionalKey(
          Schema.Struct({
            'MV12/MV22/MV72': Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1280x720', '1920x1080']).annotate({
                  description: "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                }),
              }).annotate({
                description: 'Quality and resolution for MV12/MV22/MV72 camera models.',
              }),
            ),
            MV12WE: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1280x720', '1920x1080']).annotate({
                  description: "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV12WE camera models.' }),
            ),
            MV13: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1080x1080', '2688x1512']).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV13 camera models.' }),
            ),
            'MV21/MV71': Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literal('1280x720').annotate({
                  description: "Resolution of the camera. Can be one of '1280x720'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV21/MV71 camera models.' }),
            ),
            'MV22X/MV72X': Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1280x720', '1920x1080', '2688x1512']).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV22X/MV72X camera models.' }),
            ),
            MV32: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1080x1080', '2058x2058']).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV32 camera models.' }),
            ),
            MV33: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1080x1080', '2112x2112']).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV33 camera models.' }),
            ),
            MV52: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals([
                  '1280x720',
                  '1920x1080',
                  '2688x1512',
                  '3840x2160',
                ]).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV52 camera models.' }),
            ),
            MV63: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1920x1080', '2688x1512']).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV63 camera models.' }),
            ),
            MV63X: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1920x1080', '2688x1512', '3840x2160']).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV63X camera models.' }),
            ),
            MV93: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1080x1080', '2112x2112']).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV93 camera models.' }),
            ),
            MV93X: Schema.optionalKey(
              Schema.Struct({
                quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
                resolution: Schema.Literals(['1080x1080', '2112x2112', '2880x2880']).annotate({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                }),
              }).annotate({ description: 'Quality and resolution for MV93X camera models.' }),
            ),
          }).annotate({
            description: 'Video quality and resolution settings for all the camera models.',
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{}] }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Struct({})),
  })

export const deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ networkId: Schema.String, qualityRetentionProfileId: Schema.String }),
    ),
  })

export const getNetworksNetworkIdCameraSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdCamerasSerialSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fullframe: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ fullframe: false, timestamp: '2021-04-30T15:18:08Z' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdCamerasSerialVideoLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdCellularFirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const putNetworksNetworkIdCellularFirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description of the rule (optional)' }),
            ),
            destCidr: Schema.String.annotate({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: Schema.Literals(['allow', 'deny']).annotate({
              description: "'allow' or 'deny' traffic specified by this rule",
            }),
            protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            }),
            srcCidr: Schema.String.annotate({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            }),
            srcPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
        ).annotate({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              comment: 'Allow TCP traffic to subnet with HTTP servers.',
              destCidr: '192.168.1.0/24',
              destPort: '443',
              policy: 'allow',
              protocol: 'tcp',
              srcCidr: 'Any',
              srcPort: 'Any',
              syslogEnabled: false,
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Short description of the client' }),
      ),
      firstSeen: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Timestamp client was first seen in the network',
        }),
      ),
      groupPolicy8021x: Schema.optionalKey(
        Schema.String.annotate({ description: '802.1x group policy of the client' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the client' })),
      ip: Schema.optionalKey(
        Schema.String.annotate({ description: 'The IP address of the client' }),
      ),
      ip6: Schema.optionalKey(
        Schema.String.annotate({ description: 'The IPv6 address of the client' }),
      ),
      ip6Local: Schema.optionalKey(
        Schema.String.annotate({ description: 'Local IPv6 address of the client' }),
      ),
      lastSeen: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Timestamp client was last seen in the network',
        }),
      ),
      mac: Schema.optionalKey(
        Schema.String.annotate({ description: 'The MAC address of the client' }),
      ),
      manufacturer: Schema.optionalKey(
        Schema.String.annotate({ description: 'Manufacturer of the client' }),
      ),
      notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes on the client' })),
      os: Schema.optionalKey(
        Schema.String.annotate({ description: 'The operating system of the client' }),
      ),
      recentDeviceMac: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The MAC address of the node that the device was last connected to',
        }),
      ),
      recentDeviceName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the node the device was last connected to',
        }),
      ),
      recentDeviceSerial: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The serial of the node the device was last connected to',
        }),
      ),
      smInstalled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Status of SM for the client' }),
      ),
      ssid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the SSID that the client is connected to',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['Offline', 'Online']).annotate({
          description: 'The connection status of the client',
        }),
      ),
      switchport: Schema.optionalKey(
        Schema.String.annotate({ description: 'The switch port that the client is connected to' }),
      ),
      usage: Schema.optionalKey(
        Schema.Struct({
          recv: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Usage received by the client' }),
          ),
          sent: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Usage sent by the client' }),
          ),
        }).annotate({ description: 'Usage, sent and received' }),
      ),
      user: Schema.optionalKey(
        Schema.String.annotate({ description: 'The username of the user of the client' }),
      ),
      vlan: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the VLAN that the client is connected to',
        }),
      ),
    }),
  ),
})

export const getNetworksNetworkIdClientsConnectionStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdClientsLatencyStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdClientsProvisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      devicePolicy: Schema.Literals([
        'Allowed',
        'Blocked',
        'Group policy',
        'Normal',
        'Per connection',
        'Whitelisted',
      ]).annotate({
        description:
          "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
      }),
      groupPolicyId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
        }),
      ),
      mac: Schema.String.annotate({ description: 'The MAC address of the client. Required.' }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The display name for the client. Optional. Limited to 255 bytes.',
        }),
      ),
      policiesBySecurityAppliance: Schema.optionalKey(
        Schema.Struct({
          devicePolicy: Schema.optionalKey(
            Schema.Literals(['Blocked', 'Normal', 'Whitelisted']).annotate({
              description:
                "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
            }),
          ),
        }).annotate({
          description:
            'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
        }),
      ),
      policiesBySsid: Schema.optionalKey(
        Schema.Struct({
          '0': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '1': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '2': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '3': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '4': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '5': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '6': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '7': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '8': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '9': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '10': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '11': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '12': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '13': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
          '14': Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.Literals([
                'Blocked',
                'Group policy',
                'Normal',
                'Whitelisted',
              ]).annotate({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
              }),
              groupPolicyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                }),
              ),
            }).annotate({ description: 'The number for the SSID' }),
          ),
        }).annotate({
          description:
            "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          devicePolicy: 'Group policy',
          groupPolicyId: '101',
          mac: '00:11:22:33:44:55',
          name: "Miles's phone",
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdClientsClientIdConnectionStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdClientsClientIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdClientsClientIdLatencyHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      resolution: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdClientsClientIdLatencyStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdClientsClientIdPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdClientsClientIdPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      devicePolicy: Schema.String.annotate({
        description:
          "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
      }),
      groupPolicyId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { groupPolicyId: '101', mac: '00:11:22:33:44:55', type: 'Group policy' },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ssids: Schema.Struct({
        '0': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 0' }),
        ),
        '1': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 1' }),
        ),
        '2': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 2' }),
        ),
        '3': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 3' }),
        ),
        '4': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 4' }),
        ),
        '5': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 5' }),
        ),
        '6': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 6' }),
        ),
        '7': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 7' }),
        ),
        '8': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 8' }),
        ),
        '9': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 9' }),
        ),
        '10': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 10' }),
        ),
        '11': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 11' }),
        ),
        '12': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 12' }),
        ),
        '13': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 13' }),
        ),
        '14': Schema.optionalKey(
          Schema.Struct({
            isAuthorized: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'New authorization status for the SSID (true, false).',
              }),
            ),
          }).annotate({ description: 'Splash authorization for SSID 14' }),
        ),
      }).annotate({
        description:
          "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
      }),
    }).annotate({
      jsonSchemaExamples: [
        { ssids: { '0': { isAuthorized: true }, '2': { isAuthorized: false } } },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdClientsClientIdUsageHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdConnectionStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdContentFilteringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdContentFilteringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowedUrlPatterns: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'A list of URL patterns that are allowed',
        }),
      ),
      blockedUrlCategories: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'A list of URL categories to block' }),
      ),
      blockedUrlPatterns: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'A list of URL patterns that are blocked',
        }),
      ),
      urlCategoryListSize: Schema.optionalKey(
        Schema.Literals(['fullList', 'topSites']).annotate({
          description: "URL category list size which is either 'topSites' or 'fullList'",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          allowedUrlPatterns: ['http://www.example.org', 'http://help.com.au'],
          blockedUrlCategories: [
            'meraki:contentFiltering/category/1',
            'meraki:contentFiltering/category/7',
          ],
          blockedUrlPatterns: ['http://www.example.com', 'http://www.betting.com'],
          urlCategoryListSize: 'topSites',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdContentFilteringCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdDevicesClaimHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.optionalKey(
        Schema.String.annotate({ description: '[DEPRECATED] The serial of a device to claim' }),
      ),
      serials: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'A list of serials of devices to claim',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] }],
    }),
  ),
})

export const getNetworksNetworkIdDevicesConnectionStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdDevicesLatencyStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdDevicesSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdDevicesSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.annotate({ description: 'The address of a device' }),
      ),
      floorPlanId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        }),
      ),
      lat: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'The latitude of a device' }),
      ),
      lng: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'The longitude of a device' }),
      ),
      moveMapMarker: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of a device' })),
      notes: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The notes for the device. String. Limited to 255 characters.',
        }),
      ),
      switchProfileId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
        }),
      ),
      tags: Schema.optionalKey(Schema.String.annotate({ description: 'The tags of a device' })),
    }).annotate({
      jsonSchemaExamples: [
        {
          lat: 37.4180951010362,
          lng: -122.098531723022,
          mac: '00:11:22:33:44:55',
          name: 'My AP',
          serial: 'Q234-ABCD-5678',
          tags: ' recently-added ',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdDevicesSerialConnectionStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdDevicesSerialLatencyStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      resolution: Schema.optionalKey(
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
      uplink: Schema.optionalKey(Schema.Literals(['cellular', 'wan1', 'wan2'])),
      ip: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdDevicesSerialPerformanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postNetworksNetworkIdDevicesSerialRebootHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postNetworksNetworkIdDevicesSerialRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
})

export const getNetworksNetworkIdDevicesSerialUplinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdDevicesSerialWirelessStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, serial: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      productType: Schema.optionalKey(Schema.String),
      includedEventTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      excludedEventTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deviceMac: Schema.optionalKey(Schema.String),
      deviceSerial: Schema.optionalKey(Schema.String),
      deviceName: Schema.optionalKey(Schema.String),
      clientIp: Schema.optionalKey(Schema.String),
      clientMac: Schema.optionalKey(Schema.String),
      clientName: Schema.optionalKey(Schema.String),
      smDeviceMac: Schema.optionalKey(Schema.String),
      smDeviceName: Schema.optionalKey(Schema.String),
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdEventsEventTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdFailedConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
      clientId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdFirewalledServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdFirewalledServicesServiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, service: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdFirewalledServicesServiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, service: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.Literals(['blocked', 'restricted', 'unrestricted']).annotate({
        description:
          'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
      }),
      allowedIps: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ access: 'restricted', allowedIps: ['123.123.123.1'] }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdFloorPlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdFloorPlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bottomLeftCorner: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description: 'The longitude and latitude of the bottom left corner of your floor plan.',
        }),
      ),
      bottomRightCorner: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description: 'The longitude and latitude of the bottom right corner of your floor plan.',
        }),
      ),
      center: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description:
            "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
        }),
      ),
      imageContents: Schema.String.annotate({
        description:
          'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
      }),
      name: Schema.String.annotate({ description: 'The name of your floor plan.' }),
      topLeftCorner: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description: 'The longitude and latitude of the top left corner of your floor plan.',
        }),
      ),
      topRightCorner: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description: 'The longitude and latitude of the top right corner of your floor plan.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{}] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, floorPlanId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, floorPlanId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bottomLeftCorner: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description: 'The longitude and latitude of the bottom left corner of your floor plan.',
        }),
      ),
      bottomRightCorner: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description: 'The longitude and latitude of the bottom right corner of your floor plan.',
        }),
      ),
      center: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description:
            "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
        }),
      ),
      imageContents: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of your floor plan.' }),
      ),
      topLeftCorner: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description: 'The longitude and latitude of the top left corner of your floor plan.',
        }),
      ),
      topRightCorner: Schema.optionalKey(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude' }),
          ),
        }).annotate({
          description: 'The longitude and latitude of the top right corner of your floor plan.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{}] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, floorPlanId: Schema.String }),
  ),
})

export const getNetworksNetworkIdL3FirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const putNetworksNetworkIdL3FirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description of the rule (optional)' }),
            ),
            destCidr: Schema.String.annotate({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: Schema.Literals(['allow', 'deny']).annotate({
              description: "'allow' or 'deny' traffic specified by this rule",
            }),
            protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            }),
            srcCidr: Schema.String.annotate({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            }),
            srcPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
        ).annotate({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        }),
      ),
      syslogDefaultRule: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              comment: 'Allow TCP traffic to subnet with HTTP servers.',
              destCidr: '192.168.1.0/24',
              destPort: '443',
              policy: 'allow',
              protocol: 'tcp',
              srcCidr: 'Any',
              srcPort: 'Any',
              syslogEnabled: false,
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdL7FirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdL7FirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            policy: Schema.optionalKey(
              Schema.Literal('deny').annotate({
                description: "'Deny' traffic specified by this rule",
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals([
                'application',
                'applicationCategory',
                'host',
                'ipRange',
                'port',
              ]).annotate({
                description:
                  "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
              }),
            ),
          }),
        ).annotate({ description: 'An ordered array of the MX L7 firewall rules' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            { policy: 'deny', type: 'host', value: 'google.com' },
            { policy: 'deny', type: 'port', value: '23' },
            { policy: 'deny', type: 'ipRange', value: '10.11.12.00/24' },
            { policy: 'deny', type: 'ipRange', value: '10.11.12.00/24:5555' },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdL7FirewallRulesApplicationCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdLatencyStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
      ssid: Schema.optionalKey(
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
      apTag: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdMerakiAuthUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, merakiAuthUserId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdOneToManyNatRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdOneToManyNatRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.Array(
        Schema.Struct({
          portRules: Schema.Array(
            Schema.Struct({
              allowedIps: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                }),
              ),
              localIp: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Local IP address to which traffic will be forwarded',
                }),
              ),
              localPort: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'A description of the rule' }),
              ),
              protocol: Schema.optionalKey(
                Schema.Literals(['tcp', 'udp']).annotate({ description: "'tcp' or 'udp'" }),
              ),
              publicPort: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Destination port of the traffic that is arriving on the WAN',
                }),
              ),
            }),
          ).annotate({ description: 'An array of associated forwarding rules' }),
          publicIp: Schema.String.annotate({
            description:
              'The IP address that will be used to access the internal resource from the WAN',
          }),
          uplink: Schema.Literals(['internet1', 'internet2']).annotate({
            description:
              "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
          }),
        }),
      ).annotate({ description: 'An array of 1:Many nat rules' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              portRules: [
                {
                  allowedIps: ['any'],
                  localIp: '192.168.128.1',
                  localPort: '443',
                  name: 'Rule 1',
                  protocol: 'tcp',
                  publicPort: '9443',
                },
                {
                  allowedIps: ['10.82.110.0/24', '10.82.111.0/24'],
                  localIp: '192.168.128.1',
                  localPort: '80',
                  name: 'Rule 2',
                  protocol: 'tcp',
                  publicPort: '8080',
                },
              ],
              publicIp: '146.11.11.13',
              uplink: 'internet1',
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdOneToOneNatRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdOneToOneNatRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.Array(
        Schema.Struct({
          allowedInbound: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                allowedIps: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                  }),
                ),
                destinationPorts: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'An array of ports or port ranges that will be forwarded to the host on the LAN',
                  }),
                ),
                protocol: Schema.optionalKey(
                  Schema.Literals(['any', 'icmp-ping', 'tcp', 'udp']).annotate({
                    description: "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                  }),
                ),
              }),
            ).annotate({
              description:
                'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
            }),
          ),
          lanIp: Schema.String.annotate({
            description:
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A descriptive name for the rule' }),
          ),
          publicIp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The IP address that will be used to access the internal resource from the WAN',
            }),
          ),
          uplink: Schema.optionalKey(
            Schema.Literals(['internet1', 'internet2']).annotate({
              description:
                "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
            }),
          ),
        }),
      ).annotate({ description: 'An array of 1:1 nat rules' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              allowedInbound: [
                {
                  allowedIps: ['10.82.112.0/24', '10.82.0.0/16'],
                  destinationPorts: ['80'],
                  protocol: 'tcp',
                },
                {
                  allowedIps: ['10.81.110.5', '10.81.0.0/16'],
                  destinationPorts: ['8080'],
                  protocol: 'udp',
                },
              ],
              lanIp: '192.168.128.22',
              name: 'Service behind NAT',
              publicIp: '146.12.3.33',
              uplink: 'internet1',
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdPiiPiiKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      mac: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
      imei: Schema.optionalKey(Schema.String),
      bluetoothMac: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdPiiRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdPiiRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasets: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The email of a network user account. Only applies to "delete" requests.',
        }),
      ),
      mac: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
        }),
      ),
      smDeviceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
        }),
      ),
      smUserId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['delete', 'restrict processing']).annotate({
          description: 'One of "delete" or "restrict processing"',
        }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The username of a network log in. Only applies to "delete" requests.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { datasets: ['usage', 'events'], mac: '00:77:00:77:00:77', type: 'delete' },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdPiiRequestsRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, requestId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdPiiRequestsRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, requestId: Schema.String }),
  ),
})

export const getNetworksNetworkIdPiiSmDevicesForKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      mac: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
      imei: Schema.optionalKey(Schema.String),
      bluetoothMac: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdPiiSmOwnersForKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      mac: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
      imei: Schema.optionalKey(Schema.String),
      bluetoothMac: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdPortForwardingRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdPortForwardingRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.Array(
        Schema.Struct({
          allowedIps: Schema.Array(Schema.String).annotate({
            description:
              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
          }),
          lanIp: Schema.String.annotate({
            description:
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
          }),
          localPort: Schema.String.annotate({
            description:
              'A port or port ranges that will receive the forwarded traffic from the WAN',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A descriptive name for the rule' }),
          ),
          protocol: Schema.Literals(['tcp', 'udp']).annotate({ description: 'TCP or UDP' }),
          publicPort: Schema.String.annotate({
            description: 'A port or port ranges that will be forwarded to the host on the LAN',
          }),
          uplink: Schema.optionalKey(
            Schema.Literals(['both', 'internet1', 'internet2']).annotate({
              description:
                "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
            }),
          ),
        }),
      ).annotate({ description: 'An array of port forwarding params' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              allowedIps: ['any'],
              lanIp: '192.168.128.1',
              localPort: '442-443',
              name: 'Description of Port Forwarding Rule',
              protocol: 'tcp',
              publicPort: '8100-8101',
              uplink: 'both',
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSecurityIntrusionSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSecurityIntrusionSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      idsRulesets: Schema.optionalKey(
        Schema.Literals(['balanced', 'connectivity', 'security']).annotate({
          description:
            "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
        }),
      ),
      mode: Schema.optionalKey(
        Schema.Literals(['detection', 'disabled', 'prevention']).annotate({
          description:
            "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
        }),
      ),
      protectedNetworks: Schema.optionalKey(
        Schema.Struct({
          excludedCidr: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
            }),
          ),
          includedCidr: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
            }),
          ),
          useDefault: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
            }),
          ),
        }).annotate({
          description:
            "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          idsRulesets: 'balanced',
          mode: 'prevention',
          protectedNetworks: {
            excludedCidr: ['10.0.0.0/8', '127.0.0.0/8'],
            includedCidr: ['10.0.0.0/8', '127.0.0.0/8', '169.254.0.0/16', '172.16.0.0/12'],
            useDefault: false,
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSecurityMalwareSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSecurityMalwareSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowedFiles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.String.annotate({ description: 'Comment about the allowed entity' }),
            sha256: Schema.String.annotate({ description: 'The file sha256 hash to allow' }),
          }),
        ).annotate({
          description:
            'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
        }),
      ),
      allowedUrls: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.String.annotate({ description: 'Comment about the allowed entity' }),
            url: Schema.String.annotate({ description: 'The url to allow' }),
          }),
        ).annotate({
          description:
            'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
        }),
      ),
      mode: Schema.Literals(['disabled', 'enabled']).annotate({
        description: "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          allowedFiles: [
            {
              comment: 'allow ZIP file',
              sha256: 'e82c5f7d75004727e1f3b94426b9a11c8bc4c312a9170ac9a73abace40aef503',
            },
          ],
          allowedUrls: [
            { comment: 'allow example.org', url: 'example.org' },
            { comment: 'allow help.com.au', url: 'help.com.au' },
          ],
          mode: 'enabled',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSecurityEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSiteToSiteVpnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSiteToSiteVpnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      hubs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            hubId: Schema.String.annotate({ description: 'The network ID of the hub.' }),
            useDefaultRoute: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
              }),
            ),
          }),
        ).annotate({
          description:
            'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
        }),
      ),
      mode: Schema.Literals(['hub', 'none', 'spoke']).annotate({
        description: "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
      }),
      subnets: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            localSubnet: Schema.String.annotate({
              description: 'The CIDR notation subnet used within the VPN',
            }),
            useVpn: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Indicates the presence of the subnet in the VPN',
              }),
            ),
          }),
        ).annotate({ description: 'The list of subnets and their VPN presence.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          hubs: [
            { hubId: 'N_4901849', useDefaultRoute: true },
            { hubId: 'N_1892489', useDefaultRoute: false },
          ],
          mode: 'spoke',
          peerSgtCapable: true,
          subnets: [
            { localSubnet: '192.168.1.0/24', useVpn: true },
            { localSubnet: '192.168.128.0/24', useVpn: true },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postNetworksNetworkIdSmBypassActivationLockAttemptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Array(Schema.String).annotate({
        description: 'The ids of the devices to attempt activation lock bypass.',
      }),
    }).annotate({ jsonSchemaExamples: [{ ids: ['1284392014819', '2983092129865'] }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, attemptId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSmDeviceFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceFields: Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'New name for the device' }),
        ),
        notes: Schema.optionalKey(
          Schema.String.annotate({ description: 'New notes for the device' }),
        ),
      }).annotate({
        description: 'The new fields of the device. Each field of this object is optional.',
      }),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the device to be modified.' }),
      ),
      serial: Schema.optionalKey(
        Schema.String.annotate({ description: 'The serial of the device to be modified.' }),
      ),
      wifiMac: Schema.optionalKey(
        Schema.String.annotate({ description: 'The wifiMac of the device to be modified.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          deviceFields: { name: "Miles's phone", notes: "Here's some info about my device" },
          id: '1284392014819',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSmDeviceWipeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the device to be wiped.' }),
      ),
      pin: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
        }),
      ),
      serial: Schema.optionalKey(
        Schema.String.annotate({ description: 'The serial of the device to be wiped.' }),
      ),
      wifiMac: Schema.optionalKey(
        Schema.String.annotate({ description: 'The wifiMac of the device to be wiped.' }),
      ),
    }).annotate({ jsonSchemaExamples: [{ id: '1284392014819' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
})

export const getNetworksNetworkIdSmDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(Schema.String),
      wifiMacs: Schema.optionalKey(Schema.String),
      serials: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(Schema.String),
      scope: Schema.optionalKey(Schema.String),
      batchSize: Schema.optionalKey(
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
      batchToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSmDevicesCheckinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ids of the devices to be checked-in.' }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
        }),
      ),
      serials: Schema.optionalKey(
        Schema.String.annotate({ description: 'The serials of the devices to be checked-in.' }),
      ),
      wifiMacs: Schema.optionalKey(
        Schema.String.annotate({ description: 'The wifiMacs of the devices to be checked-in.' }),
      ),
    }).annotate({ jsonSchemaExamples: [{ ids: '"1284392014819"' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSmDevicesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ids of the devices to be modified.' }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
        }),
      ),
      serials: Schema.optionalKey(
        Schema.String.annotate({ description: 'The serials of the devices to be modified.' }),
      ),
      tags: Schema.String.annotate({ description: 'The tags to be added, deleted, or updated.' }),
      updateAction: Schema.String.annotate({
        description:
          'One of add, delete, or update. Only devices that have been modified will be returned.',
      }),
      wifiMacs: Schema.optionalKey(
        Schema.String.annotate({ description: 'The wifiMacs of the devices to be modified.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ scope: 'withAny, old_tag', tags: 'tag1,tag2', updateAction: 'add' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postNetworksNetworkIdSmDevicesDeviceIdUnenrollHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSmProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSmTargetGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withDetails: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdSmTargetGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of this target group' }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, targetGroupId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withDetails: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, targetGroupId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of this target group' }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, targetGroupId: Schema.String }),
  ),
})

export const getNetworksNetworkIdSmUserUserIdDeviceProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, userId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmUserUserIdSoftwaresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, userId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(Schema.String),
      usernames: Schema.optionalKey(Schema.String),
      emails: Schema.optionalKey(Schema.String),
      scope: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmDeviceIdCellularUsageHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmDeviceIdCertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmDeviceIdDeviceProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmDeviceIdNetworkAdaptersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmDeviceIdRestrictionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmDeviceIdSecurityCentersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmDeviceIdSoftwaresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmDeviceIdWlanListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSnmpSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSplashLoginAttemptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ssidNumber: Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14])),
          ),
      ),
      loginIdentifier: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdSplitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSsidsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSsidsNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, number: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSsidsNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, number: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      apTagsAndVlanIds: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            tags: Schema.optionalKey(
              Schema.String.annotate({ description: 'Comma-separated list of AP tags' }),
            ),
            vlanId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Numerical identifier that is assigned to the VLAN',
              }),
            ),
          }),
        ).annotate({
          description:
            "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        }),
      ),
      authMode: Schema.optionalKey(
        Schema.Literals([
          '8021x-google',
          '8021x-localradius',
          '8021x-meraki',
          '8021x-nac',
          '8021x-radius',
          'ipsk-with-radius',
          'ipsk-without-radius',
          'open',
          'open-enhanced',
          'open-with-nac',
          'open-with-radius',
          'psk',
        ]).annotate({
          description:
            "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
        }),
      ),
      availabilityTags: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
        }),
      ),
      availableOnAllAps: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
        }),
      ),
      bandSelection: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
        }),
      ),
      concentratorNetworkId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
        }),
      ),
      defaultVlanId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        }),
      ),
      disassociateClientsOnVpnFailover: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether or not the SSID is enabled' }),
      ),
      encryptionMode: Schema.optionalKey(
        Schema.Literals(['wep', 'wpa']).annotate({
          description:
            "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
        }),
      ),
      enterpriseAdminAccess: Schema.optionalKey(
        Schema.Literals(['access disabled', 'access enabled']).annotate({
          description:
            "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
        }),
      ),
      ipAssignmentMode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
        }),
      ),
      lanIsolationEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
        }),
      ),
      minBitrate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the SSID' })),
      perClientBandwidthLimitDown: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The download bandwidth limit in Kbps. (0 represents no limit.)',
        }),
      ),
      perClientBandwidthLimitUp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The upload bandwidth limit in Kbps. (0 represents no limit.)',
        }),
      ),
      psk: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
        }),
      ),
      radiusAccountingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
        }),
      ),
      radiusAccountingServers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            host: Schema.String.annotate({
              description: 'IP address to which the APs will send RADIUS accounting messages',
            }),
            port: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Port on the RADIUS server that is listening for accounting messages',
              }),
            ),
            secret: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Shared key used to authenticate messages between the APs and RADIUS server',
              }),
            ),
          }),
        ).annotate({
          description:
            "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
        }),
      ),
      radiusAttributeForGroupPolicies: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
        }),
      ),
      radiusCoaEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
        }),
      ),
      radiusFailoverPolicy: Schema.optionalKey(
        Schema.Literals(['Allow access', 'Deny access']).annotate({
          description:
            "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
        }),
      ),
      radiusLoadBalancingPolicy: Schema.optionalKey(
        Schema.Literals(['Round robin', 'Strict priority order']).annotate({
          description:
            "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
        }),
      ),
      radiusOverride: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
        }),
      ),
      radiusServers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            host: Schema.String.annotate({ description: 'IP address of your RADIUS server' }),
            port: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'UDP port the RADIUS server listens on for Access-requests',
              }),
            ),
            secret: Schema.optionalKey(
              Schema.String.annotate({ description: 'RADIUS client shared secret' }),
            ),
          }),
        ).annotate({
          description:
            "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
        }),
      ),
      secondaryConcentratorNetworkId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
        }),
      ),
      splashPage: Schema.optionalKey(
        Schema.Literals([
          'Billing',
          'Cisco ISE',
          'Click-through splash page',
          'Facebook Wi-Fi',
          'Google Apps domain',
          'Google OAuth',
          'None',
          'Password-protected with Active Directory',
          'Password-protected with LDAP',
          'Password-protected with Meraki RADIUS',
          'Password-protected with custom RADIUS',
          'SMS authentication',
          'Sponsored guest',
          'Systems Manager Sentry',
        ]).annotate({
          description:
            "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
        }),
      ),
      useVlanTagging: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        }),
      ),
      visible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
        }),
      ),
      vlanId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
        }),
      ),
      walledGardenEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
        }),
      ),
      walledGardenRanges: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
        }),
      ),
      wpaEncryptionMode: Schema.optionalKey(
        Schema.Literals([
          'WPA1 and WPA2',
          'WPA1 only',
          'WPA2 only',
          'WPA3 Transition Mode',
          'WPA3 only',
        ]).annotate({
          description:
            "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ enabled: true, name: 'My SSID' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSsidsNumberL3FirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, number: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const putNetworksNetworkIdSsidsNumberL3FirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, number: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowLanAccess: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
        }),
      ),
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description of the rule (optional)' }),
            ),
            destCidr: Schema.String.annotate({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: Schema.Literals(['allow', 'deny']).annotate({
              description: "'allow' or 'deny' traffic specified by this rule",
            }),
            protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            }),
          }),
        ).annotate({
          description:
            'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              comment: 'Allow TCP traffic to subnet with HTTP servers.',
              destCidr: '192.168.1.0/24',
              destPort: '443',
              policy: 'allow',
              protocol: 'tcp',
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSsidsNumberSplashSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, number: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSsidsNumberSplashSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, number: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      splashUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
        }),
      ),
      useSplashUrl: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ splashUrl: 'https://www.custom_splash_url.com', useSplashUrl: true }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdStaticRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdStaticRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      gatewayIp: Schema.String.annotate({
        description: 'The gateway IP (next hop) of the static route',
      }),
      name: Schema.String.annotate({ description: 'The name of the new static route' }),
      subnet: Schema.String.annotate({ description: 'The subnet of the static route' }),
    }).annotate({
      jsonSchemaExamples: [{ gatewayIp: '1.2.3.5', name: 'My route', subnet: '192.168.1.0/24' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, staticRouteId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, staticRouteId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'The enabled state of the static route' }),
      ),
      fixedIpAssignments: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
        }),
      ),
      gatewayIp: Schema.optionalKey(
        Schema.String.annotate({ description: 'The gateway IP (next hop) of the static route' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the static route' }),
      ),
      reservedIpRanges: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.String.annotate({
              description: 'A text comment for the reserved range',
            }),
            end: Schema.String.annotate({ description: 'The last IP in the reserved range' }),
            start: Schema.String.annotate({ description: 'The first IP in the reserved range' }),
          }),
        ).annotate({ description: 'The DHCP reserved IP ranges on the static route' }),
      ),
      subnet: Schema.optionalKey(
        Schema.String.annotate({ description: 'The subnet of the static route' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          fixedIpAssignments: { '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' } },
          name: 'My route',
          reservedIpRanges: [
            { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
          ],
          subnet: '192.168.1.0/24',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, staticRouteId: Schema.String }),
  ),
})

export const postNetworksNetworkIdSwapWarmSpareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSwitchLinkAggregationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdSwitchLinkAggregationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      switchPorts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            portId: Schema.String.annotate({
              description:
                'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            }),
            serial: Schema.String.annotate({ description: 'Serial number of the switch.' }),
          }),
        ).annotate({
          description:
            'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        }),
      ),
      switchProfilePorts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            portId: Schema.String.annotate({
              description:
                'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            }),
            profile: Schema.String.annotate({ description: 'Profile identifier.' }),
          }),
        ).annotate({
          description:
            'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          switchPorts: [
            { portId: '1', serial: 'Q234-ABCD-0001' },
            { portId: '2', serial: 'Q234-ABCD-0002' },
            { portId: '3', serial: 'Q234-ABCD-0003' },
            { portId: '4', serial: 'Q234-ABCD-0004' },
            { portId: '5', serial: 'Q234-ABCD-0005' },
            { portId: '6', serial: 'Q234-ABCD-0006' },
            { portId: '7', serial: 'Q234-ABCD-0007' },
            { portId: '8', serial: 'Q234-ABCD-0008' },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, linkAggregationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      switchPorts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            portId: Schema.String.annotate({
              description:
                'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            }),
            serial: Schema.String.annotate({ description: 'Serial number of the switch.' }),
          }),
        ).annotate({
          description:
            'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        }),
      ),
      switchProfilePorts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            portId: Schema.String.annotate({
              description:
                'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            }),
            profile: Schema.String.annotate({ description: 'Profile identifier.' }),
          }),
        ).annotate({
          description:
            'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          id: 'NDU2N18yXzM=',
          switchPorts: [
            { portId: '1', serial: 'Q234-ABCD-0001' },
            { portId: '2', serial: 'Q234-ABCD-0002' },
            { portId: '3', serial: 'Q234-ABCD-0003' },
            { portId: '4', serial: 'Q234-ABCD-0004' },
            { portId: '5', serial: 'Q234-ABCD-0005' },
            { portId: '6', serial: 'Q234-ABCD-0006' },
            { portId: '7', serial: 'Q234-ABCD-0007' },
            { portId: '8', serial: 'Q234-ABCD-0008' },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, linkAggregationId: Schema.String }),
  ),
})

export const getNetworksNetworkIdSwitchPortSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdSwitchPortSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name for your port schedule. Required' }),
      portSchedule: Schema.optionalKey(
        Schema.Struct({
          friday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Friday.' }),
          ),
          monday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Monday.' }),
          ),
          saturday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Saturday.' }),
          ),
          sunday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Sunday.' }),
          ),
          thursday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Thursday.' }),
          ),
          tuesday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Tuesday.' }),
          ),
          wednesday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Wednesday.' }),
          ),
        }).annotate({
          description:
            "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          name: 'Weekdays schedule',
          portSchedule: {
            friday: { active: true, from: '9:00', to: '17:00' },
            monday: { active: true, from: '9:00', to: '17:00' },
            saturday: { active: false, from: '0:00', to: '24:00' },
            sunday: { active: false, from: '0:00', to: '24:00' },
            thursday: { active: true, from: '9:00', to: '17:00' },
            tuesday: { active: true, from: '9:00', to: '17:00' },
            wednesday: { active: true, from: '9:00', to: '17:00' },
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, portScheduleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name for your port schedule.' }),
      ),
      portSchedule: Schema.optionalKey(
        Schema.Struct({
          friday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Friday.' }),
          ),
          monday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Monday.' }),
          ),
          saturday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Saturday.' }),
          ),
          sunday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Sunday.' }),
          ),
          thursday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Thursday.' }),
          ),
          tuesday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Tuesday.' }),
          ),
          wednesday: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                }),
              ),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                }),
              ),
            }).annotate({ description: 'The schedule object for Wednesday.' }),
          ),
        }).annotate({
          description:
            "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          name: 'Weekdays schedule',
          portSchedule: {
            friday: { active: true, from: '9:00', to: '17:00' },
            monday: { active: true, from: '9:00', to: '17:00' },
            saturday: { active: false, from: '0:00', to: '24:00' },
            sunday: { active: false, from: '0:00', to: '24:00' },
            thursday: { active: true, from: '9:00', to: '17:00' },
            tuesday: { active: true, from: '9:00', to: '17:00' },
            wednesday: { active: true, from: '9:00', to: '17:00' },
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, portScheduleId: Schema.String }),
  ),
})

export const getNetworksNetworkIdSwitchSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSwitchSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      powerExceptions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            powerType: Schema.Literals(['combined', 'redundant', 'useNetworkSetting']).annotate({
              description: 'Per switch exception (combined, redundant, useNetworkSetting)',
            }),
            serial: Schema.String.annotate({ description: 'Serial number of the switch' }),
          }),
        ).annotate({ description: 'Exceptions on a per switch basis to "useCombinedPower"' }),
      ),
      useCombinedPower: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
        }),
      ),
      vlan: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Management VLAN' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          powerExceptions: [
            { powerType: 'redundant', serial: 'Q234-ABCD-0001' },
            { powerType: 'combined', serial: 'Q234-ABCD-0002' },
            { powerType: 'redundant', serial: 'Q234-ABCD-0003' },
            { powerType: 'useNetworkSetting', serial: 'Q234-ABCD-0004' },
          ],
          useCombinedPower: false,
          vlan: 100,
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSwitchSettingsMtuHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSwitchSettingsMtuHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      defaultMtuSize: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'MTU size for the entire network. Default value is 9578.',
        }),
      ),
      overrides: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            mtuSize: Schema.Number.check(Schema.isInt()).annotate({
              description: 'MTU size for the switches or switch profiles.',
            }),
            switchProfiles: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of switch profile IDs. Applicable only for template network.',
              }),
            ),
            switches: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of switch serials. Applicable only for switch network.',
              }),
            ),
          }),
        ).annotate({
          description:
            'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          defaultMtuSize: 9578,
          overrides: [
            { mtuSize: 1500, switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] },
            { mtuSize: 1600, switchProfiles: ['1284392014819', '2983092129865'] },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSwitchSettingsMulticastHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSwitchSettingsMulticastHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      defaultSettings: Schema.optionalKey(
        Schema.Struct({
          floodUnknownMulticastTrafficEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flood unknown multicast traffic setting for entire network',
            }),
          ),
          igmpSnoopingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'IGMP snooping setting for entire network' }),
          ),
        }).annotate({
          description:
            'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
        }),
      ),
      overrides: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            floodUnknownMulticastTrafficEnabled: Schema.Boolean.annotate({
              description:
                'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
            }),
            igmpSnoopingEnabled: Schema.Boolean.annotate({
              description: 'IGMP snooping setting for switches, switch stacks or switch profiles',
            }),
            stacks: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of switch stack ids for non-template network',
              }),
            ),
            switchProfiles: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of switch profiles ids for template network',
              }),
            ),
            switches: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of switch serials for non-template network',
              }),
            ),
          }),
        ).annotate({
          description:
            'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          defaultSettings: { floodUnknownMulticastTrafficEnabled: true, igmpSnoopingEnabled: true },
          overrides: [
            {
              floodUnknownMulticastTrafficEnabled: true,
              igmpSnoopingEnabled: true,
              switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
            },
            {
              floodUnknownMulticastTrafficEnabled: true,
              igmpSnoopingEnabled: true,
              stacks: ['789102', '123456', '129102'],
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdSwitchSettingsQosRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      dscp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0',
        }),
      ),
      dstPort: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        }),
      ),
      dstPortRange: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        }),
      ),
      protocol: Schema.optionalKey(
        Schema.Literals(['ANY', 'TCP', 'UDP']).annotate({
          description:
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
        }),
      ),
      srcPort: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        }),
      ),
      srcPortRange: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        }),
      ),
      vlan: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          dscp: 0,
          dstPort: 3000,
          dstPortRange: '3000-3100',
          protocol: 'TCP',
          srcPort: 2000,
          srcPortRange: '70-80',
          vlan: 100,
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSwitchSettingsQosRulesOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleIds: Schema.Array(Schema.String).annotate({
        description:
          'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
      }),
    }).annotate({ jsonSchemaExamples: [{ ruleIds: ['1284392014819', '2983092129865'] }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, qosRuleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, qosRuleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      dscp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
        }),
      ),
      dstPort: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        }),
      ),
      dstPortRange: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        }),
      ),
      protocol: Schema.optionalKey(
        Schema.Literals(['ANY', 'TCP', 'UDP']).annotate({
          description:
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
        }),
      ),
      srcPort: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        }),
      ),
      srcPortRange: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        }),
      ),
      vlan: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          dscp: 0,
          dstPort: 3000,
          dstPortRange: '3000-3100',
          protocol: 'TCP',
          srcPort: 2000,
          srcPortRange: '70-80',
          vlan: 100,
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, qosRuleId: Schema.String }),
  ),
})

export const getNetworksNetworkIdSwitchSettingsStormControlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSwitchSettingsStormControlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastThreshold: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
        }),
      ),
      multicastThreshold: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
        }),
      ),
      unknownUnicastThreshold: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { broadcastThreshold: 30, multicastThreshold: 30, unknownUnicastThreshold: 30 },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSwitchStacksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdSwitchStacksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the new stack' }),
      serials: Schema.Array(Schema.String).annotate({
        description: 'An array of switch serials to be added into the new stack',
      }),
    }).annotate({
      jsonSchemaExamples: [{ name: 'A cool stack', serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'] }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSwitchStacksSwitchStackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdSwitchStacksSwitchStackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
  ),
})

export const postNetworksNetworkIdSwitchStacksSwitchStackIdAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.annotate({ description: 'The serial of the switch to be added' }),
    }).annotate({ jsonSchemaExamples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postNetworksNetworkIdSwitchStacksSwitchStackIdRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.annotate({ description: 'The serial of the switch to be removed' }),
    }).annotate({ jsonSchemaExamples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSyslogServersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const putNetworksNetworkIdSyslogServersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      servers: Schema.Array(
        Schema.Struct({
          host: Schema.String.annotate({ description: 'The IP address of the syslog server' }),
          port: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The port of the syslog server',
          }),
          roles: Schema.Array(Schema.String).annotate({
            description:
              "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
          }),
        }),
      ).annotate({ description: 'A list of the syslog servers for this network' }),
    }).annotate({
      jsonSchemaExamples: [
        { servers: [{ host: '1.2.3.4', port: 443, roles: ['Wireless event log', 'URLs'] }] },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdTrafficHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      deviceType: Schema.optionalKey(
        Schema.Literals(['appliance', 'combined', 'switch', 'wireless']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdUnbindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
})

export const getNetworksNetworkIdUplinkSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdUplinkSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bandwidthLimits: Schema.optionalKey(
        Schema.Struct({
          cellular: Schema.optionalKey(
            Schema.Struct({
              limitDown: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The maximum download limit (integer, in Kbps). null indicates no limit',
                }),
              ),
              limitUp: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The maximum upload limit (integer, in Kbps). null indicates no limit',
                }),
              ),
            }).annotate({ description: "The bandwidth settings for the 'cellular' uplink" }),
          ),
          wan1: Schema.optionalKey(
            Schema.Struct({
              limitDown: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The maximum download limit (integer, in Kbps). null indicates no limit',
                }),
              ),
              limitUp: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The maximum upload limit (integer, in Kbps). null indicates no limit',
                }),
              ),
            }).annotate({ description: "The bandwidth settings for the 'wan1' uplink" }),
          ),
          wan2: Schema.optionalKey(
            Schema.Struct({
              limitDown: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The maximum download limit (integer, in Kbps). null indicates no limit',
                }),
              ),
              limitUp: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The maximum upload limit (integer, in Kbps). null indicates no limit',
                }),
              ),
            }).annotate({ description: "The bandwidth settings for the 'wan2' uplink" }),
          ),
        }).annotate({
          description:
            'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          bandwidthLimits: {
            cellular: { limitDown: 51200, limitUp: 51200 },
            wan1: { limitDown: 1000000, limitUp: 1000000 },
            wan2: { limitDown: 1000000, limitUp: 1000000 },
          },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdVlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdVlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      applianceIp: Schema.String.annotate({
        description: 'The local IP of the appliance on the VLAN',
      }),
      groupPolicyId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The id of the desired group policy to apply to the VLAN',
        }),
      ),
      id: Schema.String.annotate({
        description: 'The VLAN ID of the new VLAN (must be between 1 and 4094)',
      }),
      name: Schema.String.annotate({ description: 'The name of the new VLAN' }),
      subnet: Schema.String.annotate({ description: 'The subnet of the VLAN' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          applianceIp: '192.168.1.2',
          groupPolicyId: '101',
          id: '1234',
          name: 'My VLAN',
          subnet: '192.168.1.0/24',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, vlanId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, vlanId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      applianceIp: Schema.optionalKey(
        Schema.String.annotate({ description: 'The local IP of the appliance on the VLAN' }),
      ),
      dhcpBootFilename: Schema.optionalKey(
        Schema.String.annotate({ description: 'DHCP boot option for boot filename' }),
      ),
      dhcpBootNextServer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'DHCP boot option to direct boot clients to the server to load the boot file from',
        }),
      ),
      dhcpBootOptionsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Use DHCP boot options specified in other properties',
        }),
      ),
      dhcpHandling: Schema.optionalKey(
        Schema.Literals([
          'Do not respond to DHCP requests',
          'Relay DHCP to another server',
          'Run a DHCP server',
        ]).annotate({
          description:
            "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
        }),
      ),
      dhcpLeaseTime: Schema.optionalKey(
        Schema.Literals([
          '1 day',
          '1 hour',
          '1 week',
          '12 hours',
          '30 minutes',
          '4 hours',
        ]).annotate({
          description:
            "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
        }),
      ),
      dhcpOptions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            code: Schema.String.annotate({
              description:
                'The code for the DHCP option. This should be an integer between 2 and 254.',
            }),
            type: Schema.Literals(['hex', 'integer', 'ip', 'text']).annotate({
              description: "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
            }),
            value: Schema.String.annotate({ description: 'The value for the DHCP option' }),
          }),
        ).annotate({
          description:
            'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
        }),
      ),
      dhcpRelayServerIps: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The IPs of the DHCP servers that DHCP requests should be relayed to',
        }),
      ),
      dnsNameservers: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
        }),
      ),
      fixedIpAssignments: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
        }),
      ),
      groupPolicyId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The id of the desired group policy to apply to the VLAN',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the VLAN' })),
      reservedIpRanges: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.String.annotate({
              description: 'A text comment for the reserved range',
            }),
            end: Schema.String.annotate({ description: 'The last IP in the reserved range' }),
            start: Schema.String.annotate({ description: 'The first IP in the reserved range' }),
          }),
        ).annotate({ description: 'The DHCP reserved IP ranges on the VLAN' }),
      ),
      subnet: Schema.optionalKey(Schema.String.annotate({ description: 'The subnet of the VLAN' })),
      vpnNatSubnet: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          applianceIp: '192.168.1.2',
          cidr: '192.168.1.0/24',
          dhcpBootFilename: 'sample.file',
          dhcpBootNextServer: '1.2.3.4',
          dhcpBootOptionsEnabled: false,
          dhcpHandling: 'Run a DHCP server',
          dhcpLeaseTime: '1 day',
          dhcpOptions: [{ code: '5', type: 'text', value: 'five' }],
          dhcpRelayServerIps: ['192.168.1.0/24', '192.168.128.0/24'],
          dnsNameservers: 'google_dns',
          fixedIpAssignments: { '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' } },
          groupPolicyId: '101',
          ipv6: {
            enabled: true,
            prefixAssignments: [
              {
                autonomous: false,
                origin: { interfaces: ['wan0'], type: 'internet' },
                staticApplianceIp6: '2001:db8:3c4d:15::1',
                staticPrefix: '2001:db8:3c4d:15::/64',
              },
            ],
          },
          mandatoryDhcp: { enabled: true },
          mask: 28,
          name: 'My VLAN',
          reservedIpRanges: [
            { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
          ],
          subnet: '192.168.1.0/24',
          templateVlanType: 'same',
          vpnNatSubnet: '192.168.1.0/24',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, vlanId: Schema.String }),
  ),
})

export const getNetworksNetworkIdVlansEnabledStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdVlansEnabledStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enabled: Schema.Boolean.annotate({
        description:
          'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
      }),
    }).annotate({ jsonSchemaExamples: [{ enabled: true }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdWarmSpareSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdWarmSpareSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enabled: Schema.Boolean.annotate({ description: 'Enable warm spare' }),
      spareSerial: Schema.optionalKey(
        Schema.String.annotate({ description: 'Serial number of the warm spare appliance' }),
      ),
      uplinkMode: Schema.optionalKey(
        Schema.String.annotate({ description: 'Uplink mode, either virtual or public' }),
      ),
      virtualIp1: Schema.optionalKey(
        Schema.String.annotate({ description: 'The WAN 1 shared IP' }),
      ),
      virtualIp2: Schema.optionalKey(
        Schema.String.annotate({ description: 'The WAN 2 shared IP' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          enabled: true,
          spareSerial: 'Q234-ABCD-5678',
          uplinkMode: 'virtual',
          virtualIp1: '1.2.3.4',
          virtualIp2: '1.2.3.4',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdWirelessRfProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeTemplateProfiles: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postNetworksNetworkIdWirelessRfProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      apBandSettings: Schema.optionalKey(
        Schema.Struct({
          bandOperationMode: Schema.optionalKey(
            Schema.Literals(['2.4ghz', '5ghz', 'dual']).annotate({
              description: "Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual.",
            }),
          ),
          bandSteeringEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Steers client to most open band. Can be either true or false. Defaults to true.',
            }),
          ),
        }).annotate({
          description: "Settings that will be enabled if selectionType is set to 'ap'.",
        }),
      ),
      bandSelectionType: Schema.Literals(['ap', 'ssid']).annotate({
        description:
          "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
      }),
      clientBalancingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Steers client to best available access point. Can be either true or false. Defaults to true.',
        }),
      ),
      fiveGhzSettings: Schema.optionalKey(
        Schema.Struct({
          channelWidth: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
            }),
          ),
          maxPower: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
            }),
          ),
          minBitrate: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
            }),
          ),
          minPower: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
            }),
          ),
          rxsop: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
            }),
          ),
          validAutoChannels: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
            }),
          ),
        }).annotate({ description: 'Settings related to 5Ghz band' }),
      ),
      minBitrateType: Schema.optionalKey(
        Schema.Literals(['band', 'ssid']).annotate({
          description: "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
        }),
      ),
      name: Schema.String.annotate({
        description:
          'The name of the new profile. Must be unique. This param is required on creation.',
      }),
      twoFourGhzSettings: Schema.optionalKey(
        Schema.Struct({
          axEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
            }),
          ),
          maxPower: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
            }),
          ),
          minBitrate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
            }),
          ),
          minPower: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
            }),
          ),
          rxsop: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
            }),
          ),
          validAutoChannels: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
            }),
          ),
        }).annotate({ description: 'Settings related to 2.4Ghz band' }),
      ),
    }).annotate({ jsonSchemaExamples: [{}] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, rfProfileId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, rfProfileId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      apBandSettings: Schema.optionalKey(
        Schema.Struct({
          bandOperationMode: Schema.optionalKey(
            Schema.Literals(['2.4ghz', '5ghz', 'dual']).annotate({
              description: "Choice between 'dual', '2.4ghz' or '5ghz'.",
            }),
          ),
          bandSteeringEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Steers client to most open band. Can be either true or false.',
            }),
          ),
        }).annotate({
          description: "Settings that will be enabled if selectionType is set to 'ap'.",
        }),
      ),
      bandSelectionType: Schema.optionalKey(
        Schema.Literals(['ap', 'ssid']).annotate({
          description: "Band selection can be set to either 'ssid' or 'ap'.",
        }),
      ),
      clientBalancingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Steers client to best available access point. Can be either true or false.',
        }),
      ),
      fiveGhzSettings: Schema.optionalKey(
        Schema.Struct({
          channelWidth: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
            }),
          ),
          maxPower: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
            }),
          ),
          minBitrate: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
            }),
          ),
          minPower: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
            }),
          ),
          rxsop: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
            }),
          ),
          validAutoChannels: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
            }),
          ),
        }).annotate({ description: 'Settings related to 5Ghz band' }),
      ),
      minBitrateType: Schema.optionalKey(
        Schema.Literals(['band', 'ssid']).annotate({
          description: "Minimum bitrate can be set to either 'band' or 'ssid'.",
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the new profile. Must be unique.' }),
      ),
      twoFourGhzSettings: Schema.optionalKey(
        Schema.Struct({
          axEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
            }),
          ),
          maxPower: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
            }),
          ),
          minBitrate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
            }),
          ),
          minPower: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
            }),
          ),
          rxsop: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
            }),
          ),
          validAutoChannels: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
            }),
          ),
        }).annotate({ description: 'Settings related to 2.4Ghz band' }),
      ),
    }).annotate({ jsonSchemaExamples: [{}] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String, rfProfileId: Schema.String }),
  ),
})

export const getNetworksNetworkIdWirelessSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdWirelessSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ipv6BridgeEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
        }),
      ),
      ledLightsOn: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
        }),
      ),
      locationAnalyticsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Toggle for enabling or disabling location analytics for your network',
        }),
      ),
      meshingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Toggle for enabling or disabling meshing in a network',
        }),
      ),
      upgradeStrategy: Schema.optionalKey(
        Schema.Literals(['minimizeClientDowntime', 'minimizeUpgradeTime']).annotate({
          description:
            "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          ipv6BridgeEnabled: false,
          ledLightsOn: false,
          locationAnalyticsEnabled: false,
          meshingEnabled: true,
          upgradeStrategy: 'minimizeUpgradeTime',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putNetworksNetworkIdSmDevicesLockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ids of the devices to be locked.' }),
      ),
      pin: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
        }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
        }),
      ),
      serials: Schema.optionalKey(
        Schema.String.annotate({ description: 'The serials of the devices to be locked.' }),
      ),
      wifiMacs: Schema.optionalKey(
        Schema.String.annotate({ description: 'The wifiMacs of the devices to be locked.' }),
      ),
    }).annotate({ jsonSchemaExamples: [{ ids: '"1284392014819"' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNetworksNetworkIdSmIdConnectivityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmIdDesktopLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmIdDeviceCommandLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getNetworksNetworkIdSmIdPerformanceHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdActionBatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['completed', 'failed', 'pending'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postOrganizationsOrganizationIdActionBatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.Array(
        Schema.Struct({
          body: Schema.Struct({})
            .pipe(Schema.withDecodingDefault(Effect.succeed({})))
            .annotate({ description: 'The body of the action' }),
          operation: Schema.String.annotate({ description: 'The operation to be used' }),
          resource: Schema.String.annotate({
            description: 'Unique identifier for the resource to be acted on',
          }),
        }),
      ).annotate({
        description:
          "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
      }),
      confirmed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
        }),
      ),
      synchronous: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          actions: [
            {
              body: { name: 'Group 1' },
              operation: 'create',
              resource: '/networks/L_XXXXX/groupPolicies',
            },
          ],
          confirmed: true,
          synchronous: false,
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putOrganizationsOrganizationIdActionBatchesActionBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, actionBatchId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirmed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
        }),
      ),
      synchronous: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ confirmed: true, synchronous: false }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteOrganizationsOrganizationIdActionBatchesActionBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, actionBatchId: Schema.String }),
  ),
})

export const getOrganizationsOrganizationIdAdminsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postOrganizationsOrganizationIdAdminsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      authenticationMethod: Schema.optionalKey(
        Schema.Literals(['Cisco SecureX Sign-On', 'Email']).annotate({
          description:
            "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
        }),
      ),
      email: Schema.String.annotate({
        description: 'The email of the dashboard administrator. This attribute can not be updated.',
      }),
      name: Schema.String.annotate({ description: 'The name of the dashboard administrator' }),
      networks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description: 'The privilege of the dashboard administrator on the network',
            }),
            id: Schema.String.annotate({ description: 'The network ID' }),
          }),
        ).annotate({
          description: 'The list of networks that the dashboard administrator has privileges on',
        }),
      ),
      orgAccess: Schema.Literals(['enterprise', 'full', 'none', 'read-only']).annotate({
        description:
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
      }),
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description: 'The privilege of the dashboard administrator on the tag',
            }),
            tag: Schema.String.annotate({ description: 'The name of the tag' }),
          }),
        ).annotate({
          description: 'The list of tags that the dashboard administrator has privileges on',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          email: 'miles@meraki.com',
          name: 'Miles Meraki',
          orgAccess: 'none',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putOrganizationsOrganizationIdAdminsAdminIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, adminId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the dashboard administrator' }),
      ),
      networks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description: 'The privilege of the dashboard administrator on the network',
            }),
            id: Schema.String.annotate({ description: 'The network ID' }),
          }),
        ).annotate({
          description: 'The list of networks that the dashboard administrator has privileges on',
        }),
      ),
      orgAccess: Schema.optionalKey(
        Schema.Literals(['enterprise', 'full', 'none', 'read-only']).annotate({
          description:
            "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description: 'The privilege of the dashboard administrator on the tag',
            }),
            tag: Schema.String.annotate({ description: 'The name of the tag' }),
          }),
        ).annotate({
          description: 'The list of tags that the dashboard administrator has privileges on',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { name: 'Miles Meraki', orgAccess: 'none', tags: [{ access: 'read-only', tag: 'west' }] },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteOrganizationsOrganizationIdAdminsAdminIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, adminId: Schema.String }),
  ),
})

export const getOrganizationsOrganizationIdApiRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
      adminId: Schema.optionalKey(Schema.String),
      path: Schema.optionalKey(Schema.String),
      method: Schema.optionalKey(Schema.String),
      responseCode: Schema.optionalKey(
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
      sourceIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdApiRequestsOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postOrganizationsOrganizationIdClaimHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      licenses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.String.annotate({ description: 'The key of the license' }),
            mode: Schema.optionalKey(
              Schema.Literals(['addDevices', 'renew']).annotate({
                description:
                  "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
              }),
            ),
          }),
        ).annotate({ description: 'The licenses that should be claimed' }),
      ),
      orders: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The numbers of the orders that should be claimed',
        }),
      ),
      serials: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The serials of the devices that should be claimed',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
          orders: ['4CXXXXXXX'],
          serials: ['Q234-ABCD-5678'],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postOrganizationsOrganizationIdCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the new organization' }),
    }).annotate({ jsonSchemaExamples: [{ name: 'My organization' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdConfigTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
    ),
  })

export const getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
  })

export const getOrganizationsOrganizationIdConfigurationChangesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
      networkId: Schema.optionalKey(Schema.String),
      adminId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdDeviceStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
      configurationUpdatedAfter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postOrganizationsOrganizationIdInsightMonitoredMediaServersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.String.annotate({
        description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
      }),
      name: Schema.String.annotate({ description: 'The name of the VoIP provider' }),
    }).annotate({
      jsonSchemaExamples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Struct({})),
  })

export const putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        address: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the VoIP provider' }),
        ),
      }).annotate({
        jsonSchemaExamples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }],
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Struct({})),
  })

export const deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
    ),
  })

export const getOrganizationsOrganizationIdInventoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeLicenseInfo: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdLicenseStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
      deviceSerial: Schema.optionalKey(Schema.String),
      networkId: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(
        Schema.Literals([
          'active',
          'expired',
          'expiring',
          'recentlyQueued',
          'unused',
          'unusedActive',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postOrganizationsOrganizationIdLicensesAssignSeatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      licenseId: Schema.String.annotate({
        description: 'The ID of the SM license to assign seats from',
      }),
      networkId: Schema.String.annotate({
        description: 'The ID of the SM network to assign the seats to',
      }),
      seatCount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
      }),
    }).annotate({
      jsonSchemaExamples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postOrganizationsOrganizationIdLicensesMoveSeatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      destOrganizationId: Schema.String.annotate({
        description: 'The ID of the organization to move the SM seats to',
      }),
      licenseId: Schema.String.annotate({
        description: 'The ID of the SM license to move the seats from',
      }),
      seatCount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
      }),
    }).annotate({
      jsonSchemaExamples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postOrganizationsOrganizationIdLicensesRenewSeatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      licenseIdToRenew: Schema.String.annotate({
        description:
          'The ID of the SM license to renew. This license must already be assigned to an SM network',
      }),
      unusedLicenseId: Schema.String.annotate({
        description:
          "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
      }),
    }).annotate({ jsonSchemaExamples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdLicensesLicenseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, licenseId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdNetworksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ configTemplateId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postOrganizationsOrganizationIdNetworksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyFromNetworkId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
        }),
      ),
      disableMyMerakiCom: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        }),
      ),
      disableRemoteStatusPage: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        }),
      ),
      name: Schema.String.annotate({ description: 'The name of the new network' }),
      tags: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A space-separated list of tags to be applied to the network',
        }),
      ),
      timeZone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        }),
      ),
      type: Schema.String.annotate({
        description:
          'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          disableMyMerakiCom: false,
          name: 'Main Office',
          tags: ' tag1 tag2 ',
          timeZone: 'America/Los_Angeles',
          type: 'appliance switch camera',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postOrganizationsOrganizationIdNetworksCombineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enrollmentString: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
        }),
      ),
      name: Schema.String.annotate({ description: 'The name of the combined network' }),
      networkIds: Schema.Array(Schema.String).annotate({
        description:
          'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
      }),
    }).annotate({
      jsonSchemaExamples: [{ name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] }],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdOpenapiSpecHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdSamlRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postOrganizationsOrganizationIdSamlRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      networks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description: 'The privilege of the SAML administrator on the network',
            }),
            id: Schema.String.annotate({ description: 'The network ID' }),
          }),
        ).annotate({
          description: 'The list of networks that the SAML administrator has privileges on',
        }),
      ),
      orgAccess: Schema.String.annotate({
        description: 'The privilege of the SAML administrator on the organization',
      }),
      role: Schema.String.annotate({ description: 'The role of the SAML administrator' }),
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description: 'The privilege of the SAML administrator on the tag',
            }),
            tag: Schema.String.annotate({ description: 'The name of the tag' }),
          }),
        ).annotate({
          description: 'The list of tags that the SAML administrator has privleges on',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          networks: [{ access: 'full', id: 'N_24329156' }],
          orgAccess: 'none',
          role: 'myrole',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, samlRoleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, samlRoleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      networks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description: 'The privilege of the SAML administrator on the network',
            }),
            id: Schema.String.annotate({ description: 'The network ID' }),
          }),
        ).annotate({
          description: 'The list of networks that the SAML administrator has privileges on',
        }),
      ),
      orgAccess: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The privilege of the SAML administrator on the organization',
        }),
      ),
      role: Schema.optionalKey(
        Schema.String.annotate({ description: 'The role of the SAML administrator' }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            access: Schema.String.annotate({
              description: 'The privilege of the SAML administrator on the tag',
            }),
            tag: Schema.String.annotate({ description: 'The name of the tag' }),
          }),
        ).annotate({
          description: 'The list of tags that the SAML administrator has privleges on',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          networks: [{ access: 'full', id: 'N_24329156' }],
          orgAccess: 'none',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdSecurityIntrusionSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putOrganizationsOrganizationIdSecurityIntrusionSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      whitelistedRules: Schema.Array(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
            }),
          ),
          ruleId: Schema.String.annotate({
            description:
              'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
          }),
        }),
      ).annotate({ description: 'Sets a list of specific SNORT signatures to allow' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          whitelistedRules: [
            { message: 'SQL sa login failed', ruleId: 'meraki:intrusion/snort/GID/01/SID/688' },
            {
              message: 'MALWARE-OTHER Trackware myway speedbar runtime detection - switch engines',
              ruleId: 'meraki:intrusion/snort/GID/01/SID/5805',
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdSecurityEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      perPage: Schema.optionalKey(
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
      startingAfter: Schema.optionalKey(Schema.String),
      endingBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdSnmpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganizationsOrganizationIdThirdPartyVPNPeersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const putOrganizationsOrganizationIdThirdPartyVPNPeersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      peers: Schema.Array(
        Schema.Struct({
          ikeVersion: Schema.Literals(['1', '2'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
            .annotate({
              description:
                "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
            }),
          ipsecPolicies: Schema.optionalKey(
            Schema.Struct({
              childAuthAlgo: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                }),
              ),
              childCipherAlgo: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                }),
              ),
              childLifetime: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The lifetime of the Phase 2 SA in seconds.',
                }),
              ),
              childPfsGroup: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                }),
              ),
              ikeAuthAlgo: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                }),
              ),
              ikeCipherAlgo: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                }),
              ),
              ikeDiffieHellmanGroup: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                }),
              ),
              ikeLifetime: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The lifetime of the Phase 1 SA in seconds.',
                }),
              ),
              ikePrfAlgo: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['default', 'prfmd5', 'prfsha1', 'prfsha256']),
                ).annotate({
                  description:
                    "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                }),
              ),
            }).annotate({
              description:
                'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
            }),
          ),
          ipsecPoliciesPreset: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the VPN peer' }),
          networkTags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
            }),
          ),
          privateSubnets: Schema.Array(Schema.String).annotate({
            description: 'The list of the private subnets of the VPN peer',
          }),
          publicIp: Schema.String.annotate({ description: 'The public IP of the VPN peer' }),
          remoteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
            }),
          ),
          secret: Schema.String.annotate({ description: 'The shared secret with the VPN peer' }),
        }),
      ).annotate({ description: 'The list of VPN peers' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          peers: [
            {
              ikeVersion: '2',
              ipsecPolicies: {
                childAuthAlgo: ['sha1'],
                childCipherAlgo: ['aes128'],
                childLifetime: 28800,
                childPfsGroup: ['disabled'],
                ikeAuthAlgo: ['sha1'],
                ikeCipherAlgo: ['tripledes'],
                ikeDiffieHellmanGroup: ['group2'],
                ikeLifetime: 28800,
                ikePrfAlgo: ['prfsha1'],
              },
              name: 'My peer 1',
              networkTags: ['all'],
              privateSubnets: ['192.168.1.0/24', '192.168.128.0/24'],
              publicIp: '123.123.123.1',
              secret: 'asdf1234',
            },
            {
              ikeVersion: '1',
              ipsecPoliciesPreset: 'default',
              name: 'My peer 2',
              networkTags: ['none'],
              privateSubnets: ['192.168.2.0/24', '192.168.129.0/24'],
              publicIp: '123.123.123.2',
              remoteId: 'miles@meraki.com',
              secret: 'asdf56785678567856785678',
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdUplinksLossAndLatencyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t0: Schema.optionalKey(Schema.String),
      t1: Schema.optionalKey(Schema.String),
      timespan: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      uplink: Schema.optionalKey(Schema.Literals(['cellular', 'wan1', 'wan2'])),
      ip: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getOrganizationsOrganizationIdVpnFirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const putOrganizationsOrganizationIdVpnFirewallRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description of the rule (optional)' }),
            ),
            destCidr: Schema.String.annotate({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
            }),
            destPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: Schema.Literals(['allow', 'deny']).annotate({
              description: "'allow' or 'deny' traffic specified by this rule",
            }),
            protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            }),
            srcCidr: Schema.String.annotate({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
            }),
            srcPort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
        ).annotate({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        }),
      ),
      syslogDefaultRule: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          rules: [
            {
              comment: 'Allow TCP traffic to subnet with HTTP servers.',
              destCidr: '192.168.1.0/24',
              destPort: '443',
              policy: 'allow',
              protocol: 'tcp',
              srcCidr: 'Any',
              srcPort: 'Any',
              syslogEnabled: false,
            },
          ],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})
