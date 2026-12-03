import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          name: z.string().meta({ description: 'The name of this target group' }).exactOptional(),
          scope: z
            .string()
            .meta({
              description:
                'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
        }),
    },
  },
}
export const UpdateNetworkApplianceFirewallInboundFirewallRulesUpdatenetworkappliancefirewallinboundfirewallrulesRequestBody =
  {
    content: {
      'application/json': {
        schema: z
          .object({
            rules: z
              .array(
                z.object({
                  comment: z
                    .string()
                    .meta({ description: 'Description of the rule (optional)' })
                    .exactOptional(),
                  destCidr: z
                    .string()
                    .meta({
                      description:
                        "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                    }),
                  destPort: z
                    .string()
                    .meta({
                      description:
                        "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                    })
                    .exactOptional(),
                  policy: z
                    .enum(['allow', 'deny'])
                    .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
                  protocol: z
                    .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                    .meta({
                      description:
                        "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                    }),
                  srcCidr: z
                    .string()
                    .meta({
                      description:
                        "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                    }),
                  srcPort: z
                    .string()
                    .meta({
                      description:
                        "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                    })
                    .exactOptional(),
                  syslogEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'An ordered array of the firewall rules (not including the default rule)',
              })
              .exactOptional(),
            syslogDefaultRule: z
              .boolean()
              .meta({
                description:
                  "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
              })
              .exactOptional(),
          })
          .meta({
            examples: [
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
  param: z.object({ serial: z.string() }),
  response: z.object({}),
})

export const getDevicesSerialCameraAnalyticsOverviewHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    objectType: z.enum(['person', 'vehicle']).exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getDevicesSerialCameraAnalyticsRecentHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  query: z.object({ objectType: z.enum(['person', 'vehicle']).exactOptional() }),
  response: z.array(z.object({})),
})

export const getDevicesSerialCameraAnalyticsZonesHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  response: z.array(z.object({})),
})

export const getDevicesSerialCameraAnalyticsZonesZoneIdHistoryHandler = defineHandler({
  param: z.object({ serial: z.string(), zoneId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    resolution: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    objectType: z.enum(['person', 'vehicle']).exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getDevicesSerialCameraQualityAndRetentionSettingsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  response: z.object({}),
})

export const putDevicesSerialCameraQualityAndRetentionSettingsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  json: z
    .object({
      audioRecordingEnabled: z
        .boolean()
        .meta({
          description:
            'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
        })
        .exactOptional(),
      motionBasedRetentionEnabled: z
        .boolean()
        .meta({
          description:
            'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
        })
        .exactOptional(),
      motionDetectorVersion: z
        .union([z.literal(1), z.literal(2)])
        .meta({
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        })
        .exactOptional(),
      profileId: z
        .string()
        .meta({
          description:
            "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
        })
        .exactOptional(),
      quality: z
        .enum(['Enhanced', 'High', 'Standard'])
        .meta({
          description:
            "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
        })
        .exactOptional(),
      resolution: z
        .enum(['1080x1080', '1280x720', '1920x1080', '2058x2058'])
        .meta({
          description:
            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
        })
        .exactOptional(),
      restrictedBandwidthModeEnabled: z
        .boolean()
        .meta({
          description:
            'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getDevicesSerialCameraVideoSettingsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  response: z.object({}),
})

export const putDevicesSerialCameraVideoSettingsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  json: z
    .object({
      externalRtspEnabled: z
        .boolean()
        .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
        .exactOptional(),
    })
    .meta({ examples: [{ externalRtspEnabled: true }] }),
  response: z.object({}),
})

export const getDevicesSerialCellularGatewaySettingsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  response: z.object({}),
})

export const putDevicesSerialCellularGatewaySettingsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  json: z
    .object({
      fixedIpAssignments: z
        .array(
          z.object({
            ip: z
              .string()
              .meta({
                description: 'The IP address you want to assign to a specific server or device',
              }),
            mac: z
              .string()
              .meta({
                description:
                  'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
              }),
            name: z
              .string()
              .meta({ description: 'A descriptive name of the assignment' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'list of all fixed IP assignments for a single MG' })
        .exactOptional(),
      reservedIpRanges: z
        .array(
          z.object({
            comment: z.string().meta({ description: 'Comment explaining the reserved IP range' }),
            end: z
              .string()
              .meta({ description: 'Ending IP included in the reserved range of IPs' }),
            start: z
              .string()
              .meta({ description: 'Starting IP included in the reserved range of IPs' }),
          }),
        )
        .meta({ description: 'list of all reserved IP ranges for a single MG' })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  response: z.object({}),
})

export const putDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            access: z
              .string()
              .meta({
                description:
                  '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
              }),
            allowedIps: z
              .array(z.string())
              .meta({
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
              })
              .exactOptional(),
            lanIp: z
              .string()
              .meta({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              }),
            localPort: z
              .string()
              .meta({
                description:
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
              }),
            name: z
              .string()
              .meta({ description: 'A descriptive name for the rule' })
              .exactOptional(),
            protocol: z.string().meta({ description: 'TCP or UDP' }),
            publicPort: z
              .string()
              .meta({
                description: 'A port or port ranges that will be forwarded to the host on the LAN',
              }),
          }),
        )
        .meta({ description: 'An array of port forwarding params' })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getDevicesSerialClientsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const postDevicesSerialSwitchPortsCycleHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  json: z
    .object({
      ports: z
        .array(z.string())
        .meta({
          description:
            'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
        }),
    })
    .meta({
      examples: [{ ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] }],
    }),
  response: z.object({}),
})

export const getDevicesSerialSwitchPortStatusesHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getDevicesSerialSwitchPortStatusesPacketsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const putDevicesSerialWirelessBluetoothSettingsHandler = defineHandler({
  param: z.object({ serial: z.string() }),
  json: z
    .object({
      major: z
        .int()
        .meta({
          description:
            "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        })
        .exactOptional(),
      minor: z
        .int()
        .meta({
          description:
            "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        })
        .exactOptional(),
      uuid: z
        .string()
        .meta({
          description:
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        })
        .exactOptional(),
    })
    .meta({ examples: [{ major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' }] }),
  response: z.object({
    major: z
      .int()
      .meta({
        description:
          "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      })
      .exactOptional(),
    minor: z
      .int()
      .meta({
        description:
          "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      })
      .exactOptional(),
    uuid: z
      .string()
      .meta({
        description:
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      })
      .exactOptional(),
  }),
})

export const getNetworksNetworkIdHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      disableMyMerakiCom: z
        .boolean()
        .meta({
          description:
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        })
        .exactOptional(),
      disableRemoteStatusPage: z
        .boolean()
        .meta({
          description:
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        })
        .exactOptional(),
      enrollmentString: z
        .string()
        .meta({
          description:
            'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the network' }).exactOptional(),
      tags: z
        .string()
        .meta({ description: 'A space-separated list of tags to be applied to the network' })
        .exactOptional(),
      timeZone: z
        .string()
        .meta({
          description:
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          disableMyMerakiCom: false,
          name: 'Main Office',
          tags: ' tag1 tag2 ',
          timeZone: 'America/Los_Angeles',
        },
      ],
    }),
  response: z.object({}),
})

export const deleteNetworksNetworkIdHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
})

export const getNetworksNetworkIdAccessPoliciesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdAirMarshalHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdAlertSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdAlertSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      alerts: z
        .array(
          z.object({
            alertDestinations: z
              .object({
                allAdmins: z
                  .boolean()
                  .meta({
                    description:
                      'If true, then all network admins will receive emails for this alert',
                  })
                  .exactOptional(),
                emails: z
                  .array(z.string())
                  .meta({
                    description: 'A list of emails that will receive information about the alert',
                  })
                  .exactOptional(),
                httpServerIds: z
                  .array(z.string())
                  .meta({
                    description: 'A list of HTTP server IDs to send a Webhook to for this alert',
                  })
                  .exactOptional(),
                snmp: z
                  .boolean()
                  .meta({
                    description:
                      'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A hash of destinations for this specific alert' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'A boolean depicting if the alert is turned on or off' })
              .exactOptional(),
            filters: z
              .object({})
              .meta({
                description:
                  'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
              })
              .exactOptional(),
            type: z.string().meta({ description: 'The type of alert' }),
          }),
        )
        .meta({
          description:
            'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
        })
        .exactOptional(),
      defaultDestinations: z
        .object({
          allAdmins: z
            .boolean()
            .meta({ description: 'If true, then all network admins will receive emails.' })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({ description: 'A list of emails that will recieve the alert(s).' })
            .exactOptional(),
          httpServerIds: z
            .array(z.string())
            .meta({ description: 'A list of HTTP server IDs to send a Webhook to' })
            .exactOptional(),
          snmp: z
            .boolean()
            .meta({
              description:
                'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The network-wide destinations for all alerts on the network.' })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            comment: z
              .string()
              .meta({ description: 'Description of the rule (optional)' })
              .exactOptional(),
            destCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
              }),
            destPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            policy: z
              .enum(['allow', 'deny'])
              .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
            protocol: z
              .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
              .meta({
                description:
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              }),
            srcCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
              }),
            srcPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            syslogEnabled: z
              .boolean()
              .meta({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        })
        .exactOptional(),
      syslogDefaultRule: z
        .boolean()
        .meta({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdAppliancePortsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdAppliancePortsAppliancePortIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), appliancePortId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdAppliancePortsAppliancePortIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), appliancePortId: z.string() }),
  json: z
    .object({
      accessPolicy: z
        .string()
        .meta({
          description:
            "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
        })
        .exactOptional(),
      allowedVlans: z
        .string()
        .meta({
          description:
            "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
        })
        .exactOptional(),
      dropUntaggedTraffic: z
        .boolean()
        .meta({
          description:
            'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
        })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'The status of the port' }).exactOptional(),
      type: z
        .string()
        .meta({ description: "The type of the port: 'access' or 'trunk'." })
        .exactOptional(),
      vlan: z
        .int()
        .meta({
          description:
            'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          accessPolicy: 'open',
          dropUntaggedTraffic: false,
          enabled: true,
          type: 'access',
          vlan: 3,
        },
      ],
    }),
  response: z.object({}),
})

export const postNetworksNetworkIdBindHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      autoBind: z
        .boolean()
        .meta({
          description:
            "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
        })
        .exactOptional(),
      configTemplateId: z
        .string()
        .meta({ description: 'The ID of the template to which the network should be bound.' }),
    })
    .meta({ examples: [{ autoBind: false, configTemplateId: 'N_23952905' }] }),
})

export const getNetworksNetworkIdBluetoothClientsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
    includeConnectivityHistory: z.stringbool().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdBluetoothClientsBluetoothClientIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), bluetoothClientId: z.string() }),
  query: z.object({
    includeConnectivityHistory: z.stringbool().exactOptional(),
    connectivityHistoryTimespan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdBluetoothSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({
    advertisingEnabled: z
      .boolean()
      .meta({ description: 'Whether APs will advertise beacons.' })
      .exactOptional(),
    major: z
      .int()
      .meta({
        description:
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      })
      .exactOptional(),
    majorMinorAssignmentMode: z
      .string()
      .meta({
        description:
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
      })
      .exactOptional(),
    minor: z
      .int()
      .meta({
        description:
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      })
      .exactOptional(),
    scanningEnabled: z
      .boolean()
      .meta({ description: 'Whether APs will scan for Bluetooth enabled clients.' })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'The UUID to be used in the beacon identifier.' })
      .exactOptional(),
  }),
})

export const putNetworksNetworkIdBluetoothSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      advertisingEnabled: z
        .boolean()
        .meta({ description: 'Whether APs will advertise beacons.' })
        .exactOptional(),
      major: z
        .int()
        .meta({
          description:
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        })
        .exactOptional(),
      majorMinorAssignmentMode: z
        .enum(['Non-unique', 'Unique'])
        .meta({
          description:
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        })
        .exactOptional(),
      minor: z
        .int()
        .meta({
          description:
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        })
        .exactOptional(),
      scanningEnabled: z
        .boolean()
        .meta({ description: 'Whether APs will scan for Bluetooth enabled clients.' })
        .exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID to be used in the beacon identifier.' })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({
    advertisingEnabled: z
      .boolean()
      .meta({ description: 'Whether APs will advertise beacons.' })
      .exactOptional(),
    major: z
      .int()
      .meta({
        description:
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      })
      .exactOptional(),
    majorMinorAssignmentMode: z
      .string()
      .meta({
        description:
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
      })
      .exactOptional(),
    minor: z
      .int()
      .meta({
        description:
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      })
      .exactOptional(),
    scanningEnabled: z
      .boolean()
      .meta({ description: 'Whether APs will scan for Bluetooth enabled clients.' })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'The UUID to be used in the beacon identifier.' })
      .exactOptional(),
  }),
})

export const getNetworksNetworkIdCameraQualityRetentionProfilesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdCameraQualityRetentionProfilesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      audioRecordingEnabled: z
        .boolean()
        .meta({
          description:
            'Whether or not to record audio. Can be either true or false. Defaults to false.',
        })
        .exactOptional(),
      cloudArchiveEnabled: z
        .boolean()
        .meta({
          description:
            'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        })
        .exactOptional(),
      maxRetentionDays: z
        .int()
        .meta({
          description:
            "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
        })
        .exactOptional(),
      motionBasedRetentionEnabled: z
        .boolean()
        .meta({
          description:
            'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        })
        .exactOptional(),
      motionDetectorVersion: z
        .int()
        .meta({
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'The name of the new profile. Must be unique. This parameter is required.',
        }),
      restrictedBandwidthModeEnabled: z
        .boolean()
        .meta({
          description:
            'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        })
        .exactOptional(),
      scheduleId: z
        .string()
        .meta({
          description:
            "Schedule for which this camera will record video, or 'null' to always record.",
        })
        .exactOptional(),
      videoSettings: z
        .object({
          'MV12/MV22/MV72': z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1280x720', '1920x1080'])
                .meta({
                  description: "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV12/MV22/MV72 camera models.' })
            .exactOptional(),
          MV12WE: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1280x720', '1920x1080'])
                .meta({
                  description: "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV12WE camera models.' })
            .exactOptional(),
          MV13: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1080x1080', '2688x1512'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV13 camera models.' })
            .exactOptional(),
          'MV21/MV71': z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .literal('1280x720')
                .meta({ description: "Resolution of the camera. Can be one of '1280x720'." }),
            })
            .meta({ description: 'Quality and resolution for MV21/MV71 camera models.' })
            .exactOptional(),
          'MV22X/MV72X': z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1280x720', '1920x1080', '2688x1512'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV22X/MV72X camera models.' })
            .exactOptional(),
          MV32: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1080x1080', '2058x2058'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV32 camera models.' })
            .exactOptional(),
          MV33: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1080x1080', '2112x2112'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV33 camera models.' })
            .exactOptional(),
          MV52: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1280x720', '1920x1080', '2688x1512', '3840x2160'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV52 camera models.' })
            .exactOptional(),
          MV63: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1920x1080', '2688x1512'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV63 camera models.' })
            .exactOptional(),
          MV63X: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1920x1080', '2688x1512', '3840x2160'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV63X camera models.' })
            .exactOptional(),
          MV93: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1080x1080', '2112x2112'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV93 camera models.' })
            .exactOptional(),
          MV93X: z
            .object({
              quality: z
                .enum(['Enhanced', 'High', 'Standard'])
                .meta({
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                }),
              resolution: z
                .enum(['1080x1080', '2112x2112', '2880x2880'])
                .meta({
                  description:
                    "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                }),
            })
            .meta({ description: 'Quality and resolution for MV93X camera models.' })
            .exactOptional(),
        })
        .meta({ description: 'Video quality and resolution settings for all the camera models.' })
        .exactOptional(),
    })
    .meta({ examples: [{ name: 'Sample quality retention profile' }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() }),
    response: z.object({}),
  })

export const putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() }),
    json: z
      .object({
        audioRecordingEnabled: z
          .boolean()
          .meta({
            description:
              'Whether or not to record audio. Can be either true or false. Defaults to false.',
          })
          .exactOptional(),
        cloudArchiveEnabled: z
          .boolean()
          .meta({
            description:
              'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
          })
          .exactOptional(),
        maxRetentionDays: z
          .int()
          .meta({
            description:
              "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
          })
          .exactOptional(),
        motionBasedRetentionEnabled: z
          .boolean()
          .meta({
            description:
              'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          })
          .exactOptional(),
        motionDetectorVersion: z
          .int()
          .meta({
            description:
              'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the new profile. Must be unique.' })
          .exactOptional(),
        restrictedBandwidthModeEnabled: z
          .boolean()
          .meta({
            description:
              'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          })
          .exactOptional(),
        scheduleId: z
          .string()
          .meta({
            description:
              "Schedule for which this camera will record video, or 'null' to always record.",
          })
          .exactOptional(),
        videoSettings: z
          .object({
            'MV12/MV22/MV72': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV12/MV22/MV72 camera models.' })
              .exactOptional(),
            MV12WE: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV12WE camera models.' })
              .exactOptional(),
            MV13: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV13 camera models.' })
              .exactOptional(),
            'MV21/MV71': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .literal('1280x720')
                  .meta({ description: "Resolution of the camera. Can be one of '1280x720'." }),
              })
              .meta({ description: 'Quality and resolution for MV21/MV71 camera models.' })
              .exactOptional(),
            'MV22X/MV72X': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV22X/MV72X camera models.' })
              .exactOptional(),
            MV32: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2058x2058'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV32 camera models.' })
              .exactOptional(),
            MV33: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV33 camera models.' })
              .exactOptional(),
            MV52: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080', '2688x1512', '3840x2160'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV52 camera models.' })
              .exactOptional(),
            MV63: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1920x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV63 camera models.' })
              .exactOptional(),
            MV63X: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1920x1080', '2688x1512', '3840x2160'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV63X camera models.' })
              .exactOptional(),
            MV93: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV93 camera models.' })
              .exactOptional(),
            MV93X: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112', '2880x2880'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV93X camera models.' })
              .exactOptional(),
          })
          .meta({ description: 'Video quality and resolution settings for all the camera models.' })
          .exactOptional(),
      })
      .meta({ examples: [{}] }),
    response: z.object({}),
  })

export const deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() }),
  })

export const getNetworksNetworkIdCameraSchedulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdCamerasSerialSnapshotHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  json: z
    .object({
      fullframe: z
        .boolean()
        .meta({
          description:
            '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
        })
        .exactOptional(),
      timestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ fullframe: false, timestamp: '2021-04-30T15:18:08Z' }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdCamerasSerialVideoLinkHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  query: z.object({ timestamp: z.string().exactOptional() }),
  response: z.object({}),
})

export const getNetworksNetworkIdCellularFirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const putNetworksNetworkIdCellularFirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            comment: z
              .string()
              .meta({ description: 'Description of the rule (optional)' })
              .exactOptional(),
            destCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
              }),
            destPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            policy: z
              .enum(['allow', 'deny'])
              .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
            protocol: z
              .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
              .meta({
                description:
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              }),
            srcCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
              }),
            srcPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            syslogEnabled: z
              .boolean()
              .meta({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdClientsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.object({
    description: z
      .string()
      .meta({ description: 'Short description of the client' })
      .exactOptional(),
    firstSeen: z
      .int()
      .meta({ description: 'Timestamp client was first seen in the network' })
      .exactOptional(),
    groupPolicy8021x: z
      .string()
      .meta({ description: '802.1x group policy of the client' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the client' }).exactOptional(),
    ip: z.string().meta({ description: 'The IP address of the client' }).exactOptional(),
    ip6: z.string().meta({ description: 'The IPv6 address of the client' }).exactOptional(),
    ip6Local: z.string().meta({ description: 'Local IPv6 address of the client' }).exactOptional(),
    lastSeen: z
      .int()
      .meta({ description: 'Timestamp client was last seen in the network' })
      .exactOptional(),
    mac: z.string().meta({ description: 'The MAC address of the client' }).exactOptional(),
    manufacturer: z.string().meta({ description: 'Manufacturer of the client' }).exactOptional(),
    notes: z.string().meta({ description: 'Notes on the client' }).exactOptional(),
    os: z.string().meta({ description: 'The operating system of the client' }).exactOptional(),
    recentDeviceMac: z
      .string()
      .meta({ description: 'The MAC address of the node that the device was last connected to' })
      .exactOptional(),
    recentDeviceName: z
      .string()
      .meta({ description: 'The name of the node the device was last connected to' })
      .exactOptional(),
    recentDeviceSerial: z
      .string()
      .meta({ description: 'The serial of the node the device was last connected to' })
      .exactOptional(),
    smInstalled: z.boolean().meta({ description: 'Status of SM for the client' }).exactOptional(),
    ssid: z
      .string()
      .meta({ description: 'The name of the SSID that the client is connected to' })
      .exactOptional(),
    status: z
      .enum(['Offline', 'Online'])
      .meta({ description: 'The connection status of the client' })
      .exactOptional(),
    switchport: z
      .string()
      .meta({ description: 'The switch port that the client is connected to' })
      .exactOptional(),
    usage: z
      .object({
        recv: z.float32().meta({ description: 'Usage received by the client' }).exactOptional(),
        sent: z.float32().meta({ description: 'Usage sent by the client' }).exactOptional(),
      })
      .meta({ description: 'Usage, sent and received' })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'The username of the user of the client' })
      .exactOptional(),
    vlan: z
      .string()
      .meta({ description: 'The name of the VLAN that the client is connected to' })
      .exactOptional(),
  }),
})

export const getNetworksNetworkIdClientsConnectionStatsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdClientsLatencyStatsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
    fields: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdClientsProvisionHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      devicePolicy: z
        .enum(['Allowed', 'Blocked', 'Group policy', 'Normal', 'Per connection', 'Whitelisted'])
        .meta({
          description:
            "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
        }),
      groupPolicyId: z
        .string()
        .meta({
          description:
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
        })
        .exactOptional(),
      mac: z.string().meta({ description: 'The MAC address of the client. Required.' }),
      name: z
        .string()
        .meta({ description: 'The display name for the client. Optional. Limited to 255 bytes.' })
        .exactOptional(),
      policiesBySecurityAppliance: z
        .object({
          devicePolicy: z
            .enum(['Blocked', 'Normal', 'Whitelisted'])
            .meta({
              description:
                "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
        })
        .exactOptional(),
      policiesBySsid: z
        .object({
          '0': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '1': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '2': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '3': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '4': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '5': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '6': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '7': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '8': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '9': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '10': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '11': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '12': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '13': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
          '14': z
            .object({
              devicePolicy: z
                .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                }),
              groupPolicyId: z
                .string()
                .meta({
                  description:
                    'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The number for the SSID' })
            .exactOptional(),
        })
        .meta({
          description:
            "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          devicePolicy: 'Group policy',
          groupPolicyId: '101',
          mac: '00:11:22:33:44:55',
          name: "Miles's phone",
        },
      ],
    }),
  response: z.object({}),
})

export const getNetworksNetworkIdClientsClientIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdClientsClientIdConnectionStatsHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdClientsClientIdEventsHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdClientsClientIdLatencyHistoryHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    resolution: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdClientsClientIdLatencyStatsHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
    fields: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdClientsClientIdPolicyHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdClientsClientIdPolicyHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  json: z
    .object({
      devicePolicy: z
        .string()
        .meta({
          description:
            "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
        }),
      groupPolicyId: z
        .string()
        .meta({
          description:
            "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
        })
        .exactOptional(),
    })
    .meta({ examples: [{ groupPolicyId: '101', mac: '00:11:22:33:44:55', type: 'Group policy' }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  json: z
    .object({
      ssids: z
        .object({
          '0': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 0' })
            .exactOptional(),
          '1': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 1' })
            .exactOptional(),
          '2': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 2' })
            .exactOptional(),
          '3': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 3' })
            .exactOptional(),
          '4': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 4' })
            .exactOptional(),
          '5': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 5' })
            .exactOptional(),
          '6': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 6' })
            .exactOptional(),
          '7': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 7' })
            .exactOptional(),
          '8': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 8' })
            .exactOptional(),
          '9': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 9' })
            .exactOptional(),
          '10': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 10' })
            .exactOptional(),
          '11': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 11' })
            .exactOptional(),
          '12': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 12' })
            .exactOptional(),
          '13': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 13' })
            .exactOptional(),
          '14': z
            .object({
              isAuthorized: z
                .boolean()
                .meta({ description: 'New authorization status for the SSID (true, false).' })
                .exactOptional(),
            })
            .meta({ description: 'Splash authorization for SSID 14' })
            .exactOptional(),
        })
        .meta({
          description:
            "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
        }),
    })
    .meta({ examples: [{ ssids: { '0': { isAuthorized: true }, '2': { isAuthorized: false } } }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdClientsClientIdUsageHistoryHandler = defineHandler({
  param: z.object({ networkId: z.string(), clientId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdConnectionStatsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdContentFilteringHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdContentFilteringHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      allowedUrlPatterns: z
        .array(z.string())
        .meta({ description: 'A list of URL patterns that are allowed' })
        .exactOptional(),
      blockedUrlCategories: z
        .array(z.string())
        .meta({ description: 'A list of URL categories to block' })
        .exactOptional(),
      blockedUrlPatterns: z
        .array(z.string())
        .meta({ description: 'A list of URL patterns that are blocked' })
        .exactOptional(),
      urlCategoryListSize: z
        .enum(['fullList', 'topSites'])
        .meta({ description: "URL category list size which is either 'topSites' or 'fullList'" })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdContentFilteringCategoriesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdDevicesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdDevicesClaimHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      serial: z
        .string()
        .meta({ description: '[DEPRECATED] The serial of a device to claim' })
        .exactOptional(),
      serials: z
        .array(z.string())
        .meta({ description: 'A list of serials of devices to claim' })
        .exactOptional(),
    })
    .meta({ examples: [{ serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] }] }),
})

export const getNetworksNetworkIdDevicesConnectionStatsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdDevicesLatencyStatsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
    fields: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdDevicesSerialHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdDevicesSerialHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  json: z
    .object({
      address: z.string().meta({ description: 'The address of a device' }).exactOptional(),
      floorPlanId: z
        .string()
        .meta({
          description:
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        })
        .exactOptional(),
      lat: z.float32().meta({ description: 'The latitude of a device' }).exactOptional(),
      lng: z.float32().meta({ description: 'The longitude of a device' }).exactOptional(),
      moveMapMarker: z
        .boolean()
        .meta({
          description:
            'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of a device' }).exactOptional(),
      notes: z
        .string()
        .meta({ description: 'The notes for the device. String. Limited to 255 characters.' })
        .exactOptional(),
      switchProfileId: z
        .string()
        .meta({
          description:
            "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
        })
        .exactOptional(),
      tags: z.string().meta({ description: 'The tags of a device' }).exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdDevicesSerialConnectionStatsHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdDevicesSerialLatencyStatsHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
    fields: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    resolution: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    uplink: z.enum(['cellular', 'wan1', 'wan2']).exactOptional(),
    ip: z.string(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdDevicesSerialPerformanceHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  response: z.object({}),
})

export const postNetworksNetworkIdDevicesSerialRebootHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  response: z.object({}),
})

export const postNetworksNetworkIdDevicesSerialRemoveHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
})

export const getNetworksNetworkIdDevicesSerialUplinkHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdDevicesSerialWirelessStatusHandler = defineHandler({
  param: z.object({ networkId: z.string(), serial: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdEventsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    productType: z.string().exactOptional(),
    includedEventTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    excludedEventTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deviceMac: z.string().exactOptional(),
    deviceSerial: z.string().exactOptional(),
    deviceName: z.string().exactOptional(),
    clientIp: z.string().exactOptional(),
    clientMac: z.string().exactOptional(),
    clientName: z.string().exactOptional(),
    smDeviceMac: z.string().exactOptional(),
    smDeviceName: z.string().exactOptional(),
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdEventsEventTypesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdFailedConnectionsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdFirewalledServicesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdFirewalledServicesServiceHandler = defineHandler({
  param: z.object({ networkId: z.string(), service: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdFirewalledServicesServiceHandler = defineHandler({
  param: z.object({ networkId: z.string(), service: z.string() }),
  json: z
    .object({
      access: z
        .enum(['blocked', 'restricted', 'unrestricted'])
        .meta({
          description:
            'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
        }),
      allowedIps: z
        .array(z.string())
        .meta({
          description:
            'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ access: 'restricted', allowedIps: ['123.123.123.1'] }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdFloorPlansHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdFloorPlansHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      bottomLeftCorner: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description: 'The longitude and latitude of the bottom left corner of your floor plan.',
        })
        .exactOptional(),
      bottomRightCorner: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description: 'The longitude and latitude of the bottom right corner of your floor plan.',
        })
        .exactOptional(),
      center: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description:
            "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
        })
        .exactOptional(),
      imageContents: z
        .string()
        .meta({
          description:
            'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
        }),
      name: z.string().meta({ description: 'The name of your floor plan.' }),
      topLeftCorner: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description: 'The longitude and latitude of the top left corner of your floor plan.',
        })
        .exactOptional(),
      topRightCorner: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description: 'The longitude and latitude of the top right corner of your floor plan.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{}] }),
  response: z.object({}),
})

export const getNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), floorPlanId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), floorPlanId: z.string() }),
  json: z
    .object({
      bottomLeftCorner: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description: 'The longitude and latitude of the bottom left corner of your floor plan.',
        })
        .exactOptional(),
      bottomRightCorner: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description: 'The longitude and latitude of the bottom right corner of your floor plan.',
        })
        .exactOptional(),
      center: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description:
            "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
        })
        .exactOptional(),
      imageContents: z
        .string()
        .meta({
          description:
            "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of your floor plan.' }).exactOptional(),
      topLeftCorner: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description: 'The longitude and latitude of the top left corner of your floor plan.',
        })
        .exactOptional(),
      topRightCorner: z
        .object({
          lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
          lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
        })
        .meta({
          description: 'The longitude and latitude of the top right corner of your floor plan.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{}] }),
  response: z.object({}),
})

export const deleteNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), floorPlanId: z.string() }),
})

export const getNetworksNetworkIdL3FirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const putNetworksNetworkIdL3FirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            comment: z
              .string()
              .meta({ description: 'Description of the rule (optional)' })
              .exactOptional(),
            destCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
              }),
            destPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            policy: z
              .enum(['allow', 'deny'])
              .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
            protocol: z
              .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
              .meta({
                description:
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              }),
            srcCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
              }),
            srcPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            syslogEnabled: z
              .boolean()
              .meta({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        })
        .exactOptional(),
      syslogDefaultRule: z
        .boolean()
        .meta({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdL7FirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdL7FirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            policy: z
              .literal('deny')
              .meta({ description: "'Deny' traffic specified by this rule" })
              .exactOptional(),
            type: z
              .enum(['application', 'applicationCategory', 'host', 'ipRange', 'port'])
              .meta({
                description:
                  "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
              })
              .exactOptional(),
            value: z
              .string()
              .meta({
                description:
                  "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An ordered array of the MX L7 firewall rules' })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdL7FirewallRulesApplicationCategoriesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdLatencyStatsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    band: z.enum(['2.4', '5']).exactOptional(),
    ssid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vlan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    apTag: z.string().exactOptional(),
    fields: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdMerakiAuthUsersHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), merakiAuthUserId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdOneToManyNatRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdOneToManyNatRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            portRules: z
              .array(
                z.object({
                  allowedIps: z
                    .array(z.string())
                    .meta({
                      description:
                        "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                    })
                    .exactOptional(),
                  localIp: z
                    .string()
                    .meta({ description: 'Local IP address to which traffic will be forwarded' })
                    .exactOptional(),
                  localPort: z
                    .string()
                    .meta({
                      description:
                        'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'A description of the rule' })
                    .exactOptional(),
                  protocol: z
                    .enum(['tcp', 'udp'])
                    .meta({ description: "'tcp' or 'udp'" })
                    .exactOptional(),
                  publicPort: z
                    .string()
                    .meta({
                      description: 'Destination port of the traffic that is arriving on the WAN',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'An array of associated forwarding rules' }),
            publicIp: z
              .string()
              .meta({
                description:
                  'The IP address that will be used to access the internal resource from the WAN',
              }),
            uplink: z
              .enum(['internet1', 'internet2'])
              .meta({
                description:
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
              }),
          }),
        )
        .meta({ description: 'An array of 1:Many nat rules' }),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdOneToOneNatRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdOneToOneNatRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            allowedInbound: z
              .array(
                z.object({
                  allowedIps: z
                    .array(z.string())
                    .meta({
                      description:
                        "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                    })
                    .exactOptional(),
                  destinationPorts: z
                    .array(z.string())
                    .meta({
                      description:
                        'An array of ports or port ranges that will be forwarded to the host on the LAN',
                    })
                    .exactOptional(),
                  protocol: z
                    .enum(['any', 'icmp-ping', 'tcp', 'udp'])
                    .meta({
                      description: "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
              })
              .exactOptional(),
            lanIp: z
              .string()
              .meta({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              }),
            name: z
              .string()
              .meta({ description: 'A descriptive name for the rule' })
              .exactOptional(),
            publicIp: z
              .string()
              .meta({
                description:
                  'The IP address that will be used to access the internal resource from the WAN',
              })
              .exactOptional(),
            uplink: z
              .enum(['internet1', 'internet2'])
              .meta({
                description:
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of 1:1 nat rules' }),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdPiiPiiKeysHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    username: z.string().exactOptional(),
    email: z.string().exactOptional(),
    mac: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    imei: z.string().exactOptional(),
    bluetoothMac: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdPiiRequestsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdPiiRequestsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      datasets: z
        .array(z.string())
        .meta({
          description:
            'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description: 'The email of a network user account. Only applies to "delete" requests.',
        })
        .exactOptional(),
      mac: z
        .string()
        .meta({
          description:
            'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
        })
        .exactOptional(),
      smDeviceId: z
        .string()
        .meta({
          description:
            'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
        })
        .exactOptional(),
      smUserId: z
        .string()
        .meta({
          description:
            'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
        })
        .exactOptional(),
      type: z
        .enum(['delete', 'restrict processing'])
        .meta({ description: 'One of "delete" or "restrict processing"' })
        .exactOptional(),
      username: z
        .string()
        .meta({
          description: 'The username of a network log in. Only applies to "delete" requests.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [{ datasets: ['usage', 'events'], mac: '00:77:00:77:00:77', type: 'delete' }],
    }),
  response: z.object({}),
})

export const getNetworksNetworkIdPiiRequestsRequestIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), requestId: z.string() }),
  response: z.object({}),
})

export const deleteNetworksNetworkIdPiiRequestsRequestIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), requestId: z.string() }),
})

export const getNetworksNetworkIdPiiSmDevicesForKeyHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    username: z.string().exactOptional(),
    email: z.string().exactOptional(),
    mac: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    imei: z.string().exactOptional(),
    bluetoothMac: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdPiiSmOwnersForKeyHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    username: z.string().exactOptional(),
    email: z.string().exactOptional(),
    mac: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    imei: z.string().exactOptional(),
    bluetoothMac: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getNetworksNetworkIdPortForwardingRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdPortForwardingRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            allowedIps: z
              .array(z.string())
              .meta({
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
              }),
            lanIp: z
              .string()
              .meta({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              }),
            localPort: z
              .string()
              .meta({
                description:
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
              }),
            name: z
              .string()
              .meta({ description: 'A descriptive name for the rule' })
              .exactOptional(),
            protocol: z.enum(['tcp', 'udp']).meta({ description: 'TCP or UDP' }),
            publicPort: z
              .string()
              .meta({
                description: 'A port or port ranges that will be forwarded to the host on the LAN',
              }),
            uplink: z
              .enum(['both', 'internet1', 'internet2'])
              .meta({
                description:
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of port forwarding params' }),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdSecurityIntrusionSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSecurityIntrusionSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      idsRulesets: z
        .enum(['balanced', 'connectivity', 'security'])
        .meta({
          description:
            "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
        })
        .exactOptional(),
      mode: z
        .enum(['detection', 'disabled', 'prevention'])
        .meta({
          description:
            "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
        })
        .exactOptional(),
      protectedNetworks: z
        .object({
          excludedCidr: z
            .array(z.string())
            .meta({
              description:
                "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
            })
            .exactOptional(),
          includedCidr: z
            .array(z.string())
            .meta({
              description:
                "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
            })
            .exactOptional(),
          useDefault: z
            .boolean()
            .meta({
              description:
                'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
            })
            .exactOptional(),
        })
        .meta({
          description:
            "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdSecurityMalwareSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSecurityMalwareSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      allowedFiles: z
        .array(
          z.object({
            comment: z.string().meta({ description: 'Comment about the allowed entity' }),
            sha256: z.string().meta({ description: 'The file sha256 hash to allow' }),
          }),
        )
        .meta({
          description:
            'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
        })
        .exactOptional(),
      allowedUrls: z
        .array(
          z.object({
            comment: z.string().meta({ description: 'Comment about the allowed entity' }),
            url: z.string().meta({ description: 'The url to allow' }),
          }),
        )
        .meta({
          description:
            'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
        })
        .exactOptional(),
      mode: z
        .enum(['disabled', 'enabled'])
        .meta({
          description: "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
        }),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdSecurityEventsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSiteToSiteVpnHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSiteToSiteVpnHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      hubs: z
        .array(
          z.object({
            hubId: z.string().meta({ description: 'The network ID of the hub.' }),
            useDefaultRoute: z
              .boolean()
              .meta({
                description:
                  "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
        })
        .exactOptional(),
      mode: z
        .enum(['hub', 'none', 'spoke'])
        .meta({ description: "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'" }),
      subnets: z
        .array(
          z.object({
            localSubnet: z
              .string()
              .meta({ description: 'The CIDR notation subnet used within the VPN' }),
            useVpn: z
              .boolean()
              .meta({ description: 'Indicates the presence of the subnet in the VPN' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The list of subnets and their VPN presence.' })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const postNetworksNetworkIdSmBypassActivationLockAttemptsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      ids: z
        .array(z.string())
        .meta({ description: 'The ids of the devices to attempt activation lock bypass.' }),
    })
    .meta({ examples: [{ ids: ['1284392014819', '2983092129865'] }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), attemptId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSmDeviceFieldsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      deviceFields: z
        .object({
          name: z.string().meta({ description: 'New name for the device' }).exactOptional(),
          notes: z.string().meta({ description: 'New notes for the device' }).exactOptional(),
        })
        .meta({
          description: 'The new fields of the device. Each field of this object is optional.',
        }),
      id: z.string().meta({ description: 'The id of the device to be modified.' }).exactOptional(),
      serial: z
        .string()
        .meta({ description: 'The serial of the device to be modified.' })
        .exactOptional(),
      wifiMac: z
        .string()
        .meta({ description: 'The wifiMac of the device to be modified.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          deviceFields: { name: "Miles's phone", notes: "Here's some info about my device" },
          id: '1284392014819',
        },
      ],
    }),
  response: z.object({}),
})

export const putNetworksNetworkIdSmDeviceWipeHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      id: z.string().meta({ description: 'The id of the device to be wiped.' }).exactOptional(),
      pin: z
        .int()
        .meta({
          description:
            'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
        })
        .exactOptional(),
      serial: z
        .string()
        .meta({ description: 'The serial of the device to be wiped.' })
        .exactOptional(),
      wifiMac: z
        .string()
        .meta({ description: 'The wifiMac of the device to be wiped.' })
        .exactOptional(),
    })
    .meta({ examples: [{ id: '1284392014819' }] }),
  response: z.object({}),
})

export const postNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
})

export const getNetworksNetworkIdSmDevicesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    wifiMacs: z.string().exactOptional(),
    serials: z.string().exactOptional(),
    ids: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    batchToken: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putNetworksNetworkIdSmDevicesCheckinHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      ids: z
        .string()
        .meta({ description: 'The ids of the devices to be checked-in.' })
        .exactOptional(),
      scope: z
        .string()
        .meta({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
        })
        .exactOptional(),
      serials: z
        .string()
        .meta({ description: 'The serials of the devices to be checked-in.' })
        .exactOptional(),
      wifiMacs: z
        .string()
        .meta({ description: 'The wifiMacs of the devices to be checked-in.' })
        .exactOptional(),
    })
    .meta({ examples: [{ ids: '"1284392014819"' }] }),
  response: z.object({}),
})

export const putNetworksNetworkIdSmDevicesTagsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      ids: z
        .string()
        .meta({ description: 'The ids of the devices to be modified.' })
        .exactOptional(),
      scope: z
        .string()
        .meta({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
        })
        .exactOptional(),
      serials: z
        .string()
        .meta({ description: 'The serials of the devices to be modified.' })
        .exactOptional(),
      tags: z.string().meta({ description: 'The tags to be added, deleted, or updated.' }),
      updateAction: z
        .string()
        .meta({
          description:
            'One of add, delete, or update. Only devices that have been modified will be returned.',
        }),
      wifiMacs: z
        .string()
        .meta({ description: 'The wifiMacs of the devices to be modified.' })
        .exactOptional(),
    })
    .meta({ examples: [{ scope: 'withAny, old_tag', tags: 'tag1,tag2', updateAction: 'add' }] }),
  response: z.object({}),
})

export const postNetworksNetworkIdSmDevicesDeviceIdUnenrollHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdSmProfilesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdSmTargetGroupsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({ withDetails: z.stringbool().exactOptional() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdSmTargetGroupsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      name: z.string().meta({ description: 'The name of this target group' }).exactOptional(),
      scope: z
        .string()
        .meta({
          description:
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), targetGroupId: z.string() }),
  query: z.object({ withDetails: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), targetGroupId: z.string() }),
  json: z
    .object({
      name: z.string().meta({ description: 'The name of this target group' }).exactOptional(),
      scope: z
        .string()
        .meta({
          description:
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }] }),
  response: z.object({}),
})

export const deleteNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), targetGroupId: z.string() }),
})

export const getNetworksNetworkIdSmUserUserIdDeviceProfilesHandler = defineHandler({
  param: z.object({ networkId: z.string(), userId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmUserUserIdSoftwaresHandler = defineHandler({
  param: z.object({ networkId: z.string(), userId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmUsersHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    ids: z.string().exactOptional(),
    usernames: z.string().exactOptional(),
    emails: z.string().exactOptional(),
    scope: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmDeviceIdCellularUsageHistoryHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmDeviceIdCertsHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmDeviceIdDeviceProfilesHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmDeviceIdNetworkAdaptersHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmDeviceIdRestrictionsHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmDeviceIdSecurityCentersHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmDeviceIdSoftwaresHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmDeviceIdWlanListsHandler = defineHandler({
  param: z.object({ networkId: z.string(), deviceId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSnmpSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdSplashLoginAttemptsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    ssidNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
          z.literal(6),
          z.literal(7),
          z.literal(8),
          z.literal(9),
          z.literal(10),
          z.literal(11),
          z.literal(12),
          z.literal(13),
          z.literal(14),
        ]),
      )
      .exactOptional(),
    loginIdentifier: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdSplitHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdSsidsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSsidsNumberHandler = defineHandler({
  param: z.object({ networkId: z.string(), number: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSsidsNumberHandler = defineHandler({
  param: z.object({ networkId: z.string(), number: z.string() }),
  json: z
    .object({
      apTagsAndVlanIds: z
        .array(
          z.object({
            tags: z
              .string()
              .meta({ description: 'Comma-separated list of AP tags' })
              .exactOptional(),
            vlanId: z
              .int()
              .meta({ description: 'Numerical identifier that is assigned to the VLAN' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        })
        .exactOptional(),
      authMode: z
        .enum([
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
        ])
        .meta({
          description:
            "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
        })
        .exactOptional(),
      availabilityTags: z
        .array(z.string())
        .meta({
          description:
            'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
        })
        .exactOptional(),
      availableOnAllAps: z
        .boolean()
        .meta({
          description:
            'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
        })
        .exactOptional(),
      bandSelection: z
        .string()
        .meta({
          description:
            "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
        })
        .exactOptional(),
      concentratorNetworkId: z
        .string()
        .meta({
          description:
            "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
        })
        .exactOptional(),
      defaultVlanId: z
        .int()
        .meta({
          description:
            "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        })
        .exactOptional(),
      disassociateClientsOnVpnFailover: z
        .boolean()
        .meta({
          description:
            "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Whether or not the SSID is enabled' })
        .exactOptional(),
      encryptionMode: z
        .enum(['wep', 'wpa'])
        .meta({
          description:
            "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
        })
        .exactOptional(),
      enterpriseAdminAccess: z
        .enum(['access disabled', 'access enabled'])
        .meta({
          description:
            "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
        })
        .exactOptional(),
      ipAssignmentMode: z
        .string()
        .meta({
          description:
            "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
        })
        .exactOptional(),
      lanIsolationEnabled: z
        .boolean()
        .meta({
          description:
            "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
        })
        .exactOptional(),
      minBitrate: z
        .float32()
        .meta({
          description:
            "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the SSID' }).exactOptional(),
      perClientBandwidthLimitDown: z
        .int()
        .meta({ description: 'The download bandwidth limit in Kbps. (0 represents no limit.)' })
        .exactOptional(),
      perClientBandwidthLimitUp: z
        .int()
        .meta({ description: 'The upload bandwidth limit in Kbps. (0 represents no limit.)' })
        .exactOptional(),
      psk: z
        .string()
        .meta({
          description:
            "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
        })
        .exactOptional(),
      radiusAccountingEnabled: z
        .boolean()
        .meta({
          description:
            "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
        })
        .exactOptional(),
      radiusAccountingServers: z
        .array(
          z.object({
            host: z
              .string()
              .meta({
                description: 'IP address to which the APs will send RADIUS accounting messages',
              }),
            port: z
              .int()
              .meta({
                description: 'Port on the RADIUS server that is listening for accounting messages',
              })
              .exactOptional(),
            secret: z
              .string()
              .meta({
                description:
                  'Shared key used to authenticate messages between the APs and RADIUS server',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
        })
        .exactOptional(),
      radiusAttributeForGroupPolicies: z
        .string()
        .meta({
          description:
            "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
        })
        .exactOptional(),
      radiusCoaEnabled: z
        .boolean()
        .meta({
          description:
            'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
        })
        .exactOptional(),
      radiusFailoverPolicy: z
        .enum(['Allow access', 'Deny access'])
        .meta({
          description:
            "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
        })
        .exactOptional(),
      radiusLoadBalancingPolicy: z
        .enum(['Round robin', 'Strict priority order'])
        .meta({
          description:
            "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
        })
        .exactOptional(),
      radiusOverride: z
        .boolean()
        .meta({
          description:
            "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
        })
        .exactOptional(),
      radiusServers: z
        .array(
          z.object({
            host: z.string().meta({ description: 'IP address of your RADIUS server' }),
            port: z
              .int()
              .meta({ description: 'UDP port the RADIUS server listens on for Access-requests' })
              .exactOptional(),
            secret: z.string().meta({ description: 'RADIUS client shared secret' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
        })
        .exactOptional(),
      secondaryConcentratorNetworkId: z
        .string()
        .meta({
          description:
            "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
        })
        .exactOptional(),
      splashPage: z
        .enum([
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
        ])
        .meta({
          description:
            "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
        })
        .exactOptional(),
      useVlanTagging: z
        .boolean()
        .meta({
          description:
            "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        })
        .exactOptional(),
      visible: z
        .boolean()
        .meta({
          description:
            'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
        })
        .exactOptional(),
      vlanId: z
        .int()
        .meta({
          description:
            "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
        })
        .exactOptional(),
      walledGardenEnabled: z
        .boolean()
        .meta({
          description:
            'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
        })
        .exactOptional(),
      walledGardenRanges: z
        .string()
        .meta({
          description:
            "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
        })
        .exactOptional(),
      wpaEncryptionMode: z
        .enum(['WPA1 and WPA2', 'WPA1 only', 'WPA2 only', 'WPA3 Transition Mode', 'WPA3 only'])
        .meta({
          description:
            "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
        })
        .exactOptional(),
    })
    .meta({ examples: [{ enabled: true, name: 'My SSID' }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdSsidsNumberL3FirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string(), number: z.string() }),
  response: z.array(z.object({})),
})

export const putNetworksNetworkIdSsidsNumberL3FirewallRulesHandler = defineHandler({
  param: z.object({ networkId: z.string(), number: z.string() }),
  json: z
    .object({
      allowLanAccess: z
        .boolean()
        .meta({
          description:
            'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
        })
        .exactOptional(),
      rules: z
        .array(
          z.object({
            comment: z
              .string()
              .meta({ description: 'Description of the rule (optional)' })
              .exactOptional(),
            destCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
              }),
            destPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            policy: z
              .enum(['allow', 'deny'])
              .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
            protocol: z
              .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
              .meta({
                description:
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              }),
          }),
        )
        .meta({
          description:
            'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSsidsNumberSplashSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string(), number: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSsidsNumberSplashSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string(), number: z.string() }),
  json: z
    .object({
      splashUrl: z
        .string()
        .meta({
          description:
            "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
        })
        .exactOptional(),
      useSplashUrl: z
        .boolean()
        .meta({
          description:
            "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
        })
        .exactOptional(),
    })
    .meta({ examples: [{ splashUrl: 'https://www.custom_splash_url.com', useSplashUrl: true }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdStaticRoutesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdStaticRoutesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      gatewayIp: z.string().meta({ description: 'The gateway IP (next hop) of the static route' }),
      name: z.string().meta({ description: 'The name of the new static route' }),
      subnet: z.string().meta({ description: 'The subnet of the static route' }),
    })
    .meta({ examples: [{ gatewayIp: '1.2.3.5', name: 'My route', subnet: '192.168.1.0/24' }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), staticRouteId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), staticRouteId: z.string() }),
  json: z
    .object({
      enabled: z
        .boolean()
        .meta({ description: 'The enabled state of the static route' })
        .exactOptional(),
      fixedIpAssignments: z
        .object({})
        .meta({
          description:
            'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
        })
        .exactOptional(),
      gatewayIp: z
        .string()
        .meta({ description: 'The gateway IP (next hop) of the static route' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the static route' }).exactOptional(),
      reservedIpRanges: z
        .array(
          z.object({
            comment: z.string().meta({ description: 'A text comment for the reserved range' }),
            end: z.string().meta({ description: 'The last IP in the reserved range' }),
            start: z.string().meta({ description: 'The first IP in the reserved range' }),
          }),
        )
        .meta({ description: 'The DHCP reserved IP ranges on the static route' })
        .exactOptional(),
      subnet: z.string().meta({ description: 'The subnet of the static route' }).exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const deleteNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), staticRouteId: z.string() }),
})

export const postNetworksNetworkIdSwapWarmSpareHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const getNetworksNetworkIdSwitchLinkAggregationsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdSwitchLinkAggregationsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      switchPorts: z
        .array(
          z.object({
            portId: z
              .string()
              .meta({
                description:
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
              }),
            serial: z.string().meta({ description: 'Serial number of the switch.' }),
          }),
        )
        .meta({
          description:
            'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        })
        .exactOptional(),
      switchProfilePorts: z
        .array(
          z.object({
            portId: z
              .string()
              .meta({
                description:
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
              }),
            profile: z.string().meta({ description: 'Profile identifier.' }),
          }),
        )
        .meta({
          description:
            'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), linkAggregationId: z.string() }),
  json: z
    .object({
      switchPorts: z
        .array(
          z.object({
            portId: z
              .string()
              .meta({
                description:
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
              }),
            serial: z.string().meta({ description: 'Serial number of the switch.' }),
          }),
        )
        .meta({
          description:
            'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        })
        .exactOptional(),
      switchProfilePorts: z
        .array(
          z.object({
            portId: z
              .string()
              .meta({
                description:
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
              }),
            profile: z.string().meta({ description: 'Profile identifier.' }),
          }),
        )
        .meta({
          description:
            'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), linkAggregationId: z.string() }),
})

export const getNetworksNetworkIdSwitchPortSchedulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdSwitchPortSchedulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      name: z.string().meta({ description: 'The name for your port schedule. Required' }),
      portSchedule: z
        .object({
          friday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Friday.' })
            .exactOptional(),
          monday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Monday.' })
            .exactOptional(),
          saturday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Saturday.' })
            .exactOptional(),
          sunday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Sunday.' })
            .exactOptional(),
          thursday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Thursday.' })
            .exactOptional(),
          tuesday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Tuesday.' })
            .exactOptional(),
          wednesday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Wednesday.' })
            .exactOptional(),
        })
        .meta({
          description:
            "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const putNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), portScheduleId: z.string() }),
  json: z
    .object({
      name: z.string().meta({ description: 'The name for your port schedule.' }).exactOptional(),
      portSchedule: z
        .object({
          friday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Friday.' })
            .exactOptional(),
          monday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Monday.' })
            .exactOptional(),
          saturday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Saturday.' })
            .exactOptional(),
          sunday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Sunday.' })
            .exactOptional(),
          thursday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Thursday.' })
            .exactOptional(),
          tuesday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Tuesday.' })
            .exactOptional(),
          wednesday: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                })
                .exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
              to: z
                .string()
                .meta({
                  description:
                    "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The schedule object for Wednesday.' })
            .exactOptional(),
        })
        .meta({
          description:
            "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), portScheduleId: z.string() }),
})

export const getNetworksNetworkIdSwitchSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSwitchSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      powerExceptions: z
        .array(
          z.object({
            powerType: z
              .enum(['combined', 'redundant', 'useNetworkSetting'])
              .meta({
                description: 'Per switch exception (combined, redundant, useNetworkSetting)',
              }),
            serial: z.string().meta({ description: 'Serial number of the switch' }),
          }),
        )
        .meta({ description: 'Exceptions on a per switch basis to "useCombinedPower"' })
        .exactOptional(),
      useCombinedPower: z
        .boolean()
        .meta({
          description:
            'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
        })
        .exactOptional(),
      vlan: z.int().meta({ description: 'Management VLAN' }).exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdSwitchSettingsMtuHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSwitchSettingsMtuHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      defaultMtuSize: z
        .int()
        .meta({ description: 'MTU size for the entire network. Default value is 9578.' })
        .exactOptional(),
      overrides: z
        .array(
          z.object({
            mtuSize: z.int().meta({ description: 'MTU size for the switches or switch profiles.' }),
            switchProfiles: z
              .array(z.string())
              .meta({
                description: 'List of switch profile IDs. Applicable only for template network.',
              })
              .exactOptional(),
            switches: z
              .array(z.string())
              .meta({ description: 'List of switch serials. Applicable only for switch network.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          defaultMtuSize: 9578,
          overrides: [
            { mtuSize: 1500, switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] },
            { mtuSize: 1600, switchProfiles: ['1284392014819', '2983092129865'] },
          ],
        },
      ],
    }),
  response: z.object({}),
})

export const getNetworksNetworkIdSwitchSettingsMulticastHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSwitchSettingsMulticastHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      defaultSettings: z
        .object({
          floodUnknownMulticastTrafficEnabled: z
            .boolean()
            .meta({ description: 'Flood unknown multicast traffic setting for entire network' })
            .exactOptional(),
          igmpSnoopingEnabled: z
            .boolean()
            .meta({ description: 'IGMP snooping setting for entire network' })
            .exactOptional(),
        })
        .meta({
          description:
            'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
        })
        .exactOptional(),
      overrides: z
        .array(
          z.object({
            floodUnknownMulticastTrafficEnabled: z
              .boolean()
              .meta({
                description:
                  'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
              }),
            igmpSnoopingEnabled: z
              .boolean()
              .meta({
                description: 'IGMP snooping setting for switches, switch stacks or switch profiles',
              }),
            stacks: z
              .array(z.string())
              .meta({ description: 'List of switch stack ids for non-template network' })
              .exactOptional(),
            switchProfiles: z
              .array(z.string())
              .meta({ description: 'List of switch profiles ids for template network' })
              .exactOptional(),
            switches: z
              .array(z.string())
              .meta({ description: 'List of switch serials for non-template network' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdSwitchSettingsQosRulesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      dscp: z
        .int()
        .meta({
          description: 'DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0',
        })
        .exactOptional(),
      dstPort: z
        .int()
        .meta({
          description:
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        })
        .exactOptional(),
      dstPortRange: z
        .string()
        .meta({
          description:
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        })
        .exactOptional(),
      protocol: z
        .enum(['ANY', 'TCP', 'UDP'])
        .meta({
          description:
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
        })
        .exactOptional(),
      srcPort: z
        .int()
        .meta({
          description:
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        })
        .exactOptional(),
      srcPortRange: z
        .string()
        .meta({
          description:
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        })
        .exactOptional(),
      vlan: z
        .int()
        .meta({
          description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
        }),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesOrderHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSwitchSettingsQosRulesOrderHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      ruleIds: z
        .array(z.string())
        .meta({
          description:
            'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
        }),
    })
    .meta({ examples: [{ ruleIds: ['1284392014819', '2983092129865'] }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), qosRuleId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), qosRuleId: z.string() }),
  json: z
    .object({
      dscp: z
        .int()
        .meta({
          description:
            'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
        })
        .exactOptional(),
      dstPort: z
        .int()
        .meta({
          description:
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        })
        .exactOptional(),
      dstPortRange: z
        .string()
        .meta({
          description:
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        })
        .exactOptional(),
      protocol: z
        .enum(['ANY', 'TCP', 'UDP'])
        .meta({
          description:
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
        })
        .exactOptional(),
      srcPort: z
        .int()
        .meta({
          description:
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        })
        .exactOptional(),
      srcPortRange: z
        .string()
        .meta({
          description:
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        })
        .exactOptional(),
      vlan: z
        .int()
        .meta({ description: 'The VLAN of the incoming packet. A null value will match any VLAN.' })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), qosRuleId: z.string() }),
})

export const getNetworksNetworkIdSwitchSettingsStormControlHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdSwitchSettingsStormControlHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      broadcastThreshold: z
        .int()
        .meta({
          description:
            'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
        })
        .exactOptional(),
      multicastThreshold: z
        .int()
        .meta({
          description:
            'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
        })
        .exactOptional(),
      unknownUnicastThreshold: z
        .int()
        .meta({
          description:
            'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [{ broadcastThreshold: 30, multicastThreshold: 30, unknownUnicastThreshold: 30 }],
    }),
  response: z.object({}),
})

export const getNetworksNetworkIdSwitchStacksHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdSwitchStacksHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      name: z.string().meta({ description: 'The name of the new stack' }),
      serials: z
        .array(z.string())
        .meta({ description: 'An array of switch serials to be added into the new stack' }),
    })
    .meta({ examples: [{ name: 'A cool stack', serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'] }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdSwitchStacksSwitchStackIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), switchStackId: z.string() }),
  response: z.object({}),
})

export const deleteNetworksNetworkIdSwitchStacksSwitchStackIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), switchStackId: z.string() }),
})

export const postNetworksNetworkIdSwitchStacksSwitchStackIdAddHandler = defineHandler({
  param: z.object({ networkId: z.string(), switchStackId: z.string() }),
  json: z
    .object({ serial: z.string().meta({ description: 'The serial of the switch to be added' }) })
    .meta({ examples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
  response: z.object({}),
})

export const postNetworksNetworkIdSwitchStacksSwitchStackIdRemoveHandler = defineHandler({
  param: z.object({ networkId: z.string(), switchStackId: z.string() }),
  json: z
    .object({ serial: z.string().meta({ description: 'The serial of the switch to be removed' }) })
    .meta({ examples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdSyslogServersHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const putNetworksNetworkIdSyslogServersHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      servers: z
        .array(
          z.object({
            host: z.string().meta({ description: 'The IP address of the syslog server' }),
            port: z.int().meta({ description: 'The port of the syslog server' }),
            roles: z
              .array(z.string())
              .meta({
                description:
                  "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
              }),
          }),
        )
        .meta({ description: 'A list of the syslog servers for this network' }),
    })
    .meta({
      examples: [
        { servers: [{ host: '1.2.3.4', port: 443, roles: ['Wireless event log', 'URLs'] }] },
      ],
    }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdTrafficHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    deviceType: z.enum(['appliance', 'combined', 'switch', 'wireless']).exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdUnbindHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
})

export const getNetworksNetworkIdUplinkSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdUplinkSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      bandwidthLimits: z
        .object({
          cellular: z
            .object({
              limitDown: z
                .int()
                .meta({
                  description:
                    'The maximum download limit (integer, in Kbps). null indicates no limit',
                })
                .exactOptional(),
              limitUp: z
                .int()
                .meta({
                  description:
                    'The maximum upload limit (integer, in Kbps). null indicates no limit',
                })
                .exactOptional(),
            })
            .meta({ description: "The bandwidth settings for the 'cellular' uplink" })
            .exactOptional(),
          wan1: z
            .object({
              limitDown: z
                .int()
                .meta({
                  description:
                    'The maximum download limit (integer, in Kbps). null indicates no limit',
                })
                .exactOptional(),
              limitUp: z
                .int()
                .meta({
                  description:
                    'The maximum upload limit (integer, in Kbps). null indicates no limit',
                })
                .exactOptional(),
            })
            .meta({ description: "The bandwidth settings for the 'wan1' uplink" })
            .exactOptional(),
          wan2: z
            .object({
              limitDown: z
                .int()
                .meta({
                  description:
                    'The maximum download limit (integer, in Kbps). null indicates no limit',
                })
                .exactOptional(),
              limitUp: z
                .int()
                .meta({
                  description:
                    'The maximum upload limit (integer, in Kbps). null indicates no limit',
                })
                .exactOptional(),
            })
            .meta({ description: "The bandwidth settings for the 'wan2' uplink" })
            .exactOptional(),
        })
        .meta({
          description:
            'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          bandwidthLimits: {
            cellular: { limitDown: 51200, limitUp: 51200 },
            wan1: { limitDown: 1000000, limitUp: 1000000 },
            wan2: { limitDown: 1000000, limitUp: 1000000 },
          },
        },
      ],
    }),
  response: z.object({}),
})

export const getNetworksNetworkIdVlansHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdVlansHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      applianceIp: z.string().meta({ description: 'The local IP of the appliance on the VLAN' }),
      groupPolicyId: z
        .string()
        .meta({ description: 'The id of the desired group policy to apply to the VLAN' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The VLAN ID of the new VLAN (must be between 1 and 4094)' }),
      name: z.string().meta({ description: 'The name of the new VLAN' }),
      subnet: z.string().meta({ description: 'The subnet of the VLAN' }),
    })
    .meta({
      examples: [
        {
          applianceIp: '192.168.1.2',
          groupPolicyId: '101',
          id: '1234',
          name: 'My VLAN',
          subnet: '192.168.1.0/24',
        },
      ],
    }),
  response: z.object({}),
})

export const getNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), vlanId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), vlanId: z.string() }),
  json: z
    .object({
      applianceIp: z
        .string()
        .meta({ description: 'The local IP of the appliance on the VLAN' })
        .exactOptional(),
      dhcpBootFilename: z
        .string()
        .meta({ description: 'DHCP boot option for boot filename' })
        .exactOptional(),
      dhcpBootNextServer: z
        .string()
        .meta({
          description:
            'DHCP boot option to direct boot clients to the server to load the boot file from',
        })
        .exactOptional(),
      dhcpBootOptionsEnabled: z
        .boolean()
        .meta({ description: 'Use DHCP boot options specified in other properties' })
        .exactOptional(),
      dhcpHandling: z
        .enum([
          'Do not respond to DHCP requests',
          'Relay DHCP to another server',
          'Run a DHCP server',
        ])
        .meta({
          description:
            "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
        })
        .exactOptional(),
      dhcpLeaseTime: z
        .enum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'])
        .meta({
          description:
            "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
        })
        .exactOptional(),
      dhcpOptions: z
        .array(
          z.object({
            code: z
              .string()
              .meta({
                description:
                  'The code for the DHCP option. This should be an integer between 2 and 254.',
              }),
            type: z
              .enum(['hex', 'integer', 'ip', 'text'])
              .meta({
                description:
                  "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
              }),
            value: z.string().meta({ description: 'The value for the DHCP option' }),
          }),
        )
        .meta({
          description:
            'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
        })
        .exactOptional(),
      dhcpRelayServerIps: z
        .array(z.string())
        .meta({
          description: 'The IPs of the DHCP servers that DHCP requests should be relayed to',
        })
        .exactOptional(),
      dnsNameservers: z
        .string()
        .meta({
          description:
            'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
        })
        .exactOptional(),
      fixedIpAssignments: z
        .object({})
        .meta({
          description:
            'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
        })
        .exactOptional(),
      groupPolicyId: z
        .string()
        .meta({ description: 'The id of the desired group policy to apply to the VLAN' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the VLAN' }).exactOptional(),
      reservedIpRanges: z
        .array(
          z.object({
            comment: z.string().meta({ description: 'A text comment for the reserved range' }),
            end: z.string().meta({ description: 'The last IP in the reserved range' }),
            start: z.string().meta({ description: 'The first IP in the reserved range' }),
          }),
        )
        .meta({ description: 'The DHCP reserved IP ranges on the VLAN' })
        .exactOptional(),
      subnet: z.string().meta({ description: 'The subnet of the VLAN' }).exactOptional(),
      vpnNatSubnet: z
        .string()
        .meta({
          description:
            'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const deleteNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), vlanId: z.string() }),
})

export const getNetworksNetworkIdVlansEnabledStateHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdVlansEnabledStateHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      enabled: z
        .boolean()
        .meta({
          description:
            'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
        }),
    })
    .meta({ examples: [{ enabled: true }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdWarmSpareSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdWarmSpareSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      enabled: z.boolean().meta({ description: 'Enable warm spare' }),
      spareSerial: z
        .string()
        .meta({ description: 'Serial number of the warm spare appliance' })
        .exactOptional(),
      uplinkMode: z
        .string()
        .meta({ description: 'Uplink mode, either virtual or public' })
        .exactOptional(),
      virtualIp1: z.string().meta({ description: 'The WAN 1 shared IP' }).exactOptional(),
      virtualIp2: z.string().meta({ description: 'The WAN 2 shared IP' }).exactOptional(),
    })
    .meta({
      examples: [
        {
          enabled: true,
          spareSerial: 'Q234-ABCD-5678',
          uplinkMode: 'virtual',
          virtualIp1: '1.2.3.4',
          virtualIp2: '1.2.3.4',
        },
      ],
    }),
  response: z.object({}),
})

export const getNetworksNetworkIdWirelessRfProfilesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  query: z.object({ includeTemplateProfiles: z.stringbool().exactOptional() }),
  response: z.array(z.object({})),
})

export const postNetworksNetworkIdWirelessRfProfilesHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      apBandSettings: z
        .object({
          bandOperationMode: z
            .enum(['2.4ghz', '5ghz', 'dual'])
            .meta({ description: "Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual." })
            .exactOptional(),
          bandSteeringEnabled: z
            .boolean()
            .meta({
              description:
                'Steers client to most open band. Can be either true or false. Defaults to true.',
            })
            .exactOptional(),
        })
        .meta({ description: "Settings that will be enabled if selectionType is set to 'ap'." })
        .exactOptional(),
      bandSelectionType: z
        .enum(['ap', 'ssid'])
        .meta({
          description:
            "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
        }),
      clientBalancingEnabled: z
        .boolean()
        .meta({
          description:
            'Steers client to best available access point. Can be either true or false. Defaults to true.',
        })
        .exactOptional(),
      fiveGhzSettings: z
        .object({
          channelWidth: z
            .string()
            .meta({
              description:
                "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
            })
            .exactOptional(),
          maxPower: z
            .int()
            .meta({
              description:
                'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
            })
            .exactOptional(),
          minBitrate: z
            .int()
            .meta({
              description:
                "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
            })
            .exactOptional(),
          minPower: z
            .int()
            .meta({
              description:
                'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
            })
            .exactOptional(),
          rxsop: z
            .int()
            .meta({
              description:
                'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
            })
            .exactOptional(),
          validAutoChannels: z
            .array(z.int())
            .meta({
              description:
                "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
            })
            .exactOptional(),
        })
        .meta({ description: 'Settings related to 5Ghz band' })
        .exactOptional(),
      minBitrateType: z
        .enum(['band', 'ssid'])
        .meta({
          description: "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name of the new profile. Must be unique. This param is required on creation.',
        }),
      twoFourGhzSettings: z
        .object({
          axEnabled: z
            .boolean()
            .meta({
              description:
                'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
            })
            .exactOptional(),
          maxPower: z
            .int()
            .meta({
              description:
                'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
            })
            .exactOptional(),
          minBitrate: z
            .float32()
            .meta({
              description:
                "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
            })
            .exactOptional(),
          minPower: z
            .int()
            .meta({
              description:
                'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
            })
            .exactOptional(),
          rxsop: z
            .int()
            .meta({
              description:
                'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
            })
            .exactOptional(),
          validAutoChannels: z
            .array(z.int())
            .meta({
              description:
                "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
            })
            .exactOptional(),
        })
        .meta({ description: 'Settings related to 2.4Ghz band' })
        .exactOptional(),
    })
    .meta({ examples: [{}] }),
  response: z.object({}),
})

export const getNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), rfProfileId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), rfProfileId: z.string() }),
  json: z
    .object({
      apBandSettings: z
        .object({
          bandOperationMode: z
            .enum(['2.4ghz', '5ghz', 'dual'])
            .meta({ description: "Choice between 'dual', '2.4ghz' or '5ghz'." })
            .exactOptional(),
          bandSteeringEnabled: z
            .boolean()
            .meta({ description: 'Steers client to most open band. Can be either true or false.' })
            .exactOptional(),
        })
        .meta({ description: "Settings that will be enabled if selectionType is set to 'ap'." })
        .exactOptional(),
      bandSelectionType: z
        .enum(['ap', 'ssid'])
        .meta({ description: "Band selection can be set to either 'ssid' or 'ap'." })
        .exactOptional(),
      clientBalancingEnabled: z
        .boolean()
        .meta({
          description: 'Steers client to best available access point. Can be either true or false.',
        })
        .exactOptional(),
      fiveGhzSettings: z
        .object({
          channelWidth: z
            .string()
            .meta({
              description:
                "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
            })
            .exactOptional(),
          maxPower: z
            .int()
            .meta({
              description: 'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
            })
            .exactOptional(),
          minBitrate: z
            .int()
            .meta({
              description:
                "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
            })
            .exactOptional(),
          minPower: z
            .int()
            .meta({
              description: 'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
            })
            .exactOptional(),
          rxsop: z
            .int()
            .meta({
              description:
                'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
            })
            .exactOptional(),
          validAutoChannels: z
            .array(z.int())
            .meta({
              description:
                "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
            })
            .exactOptional(),
        })
        .meta({ description: 'Settings related to 5Ghz band' })
        .exactOptional(),
      minBitrateType: z
        .enum(['band', 'ssid'])
        .meta({ description: "Minimum bitrate can be set to either 'band' or 'ssid'." })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the new profile. Must be unique.' })
        .exactOptional(),
      twoFourGhzSettings: z
        .object({
          axEnabled: z
            .boolean()
            .meta({
              description:
                'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
            })
            .exactOptional(),
          maxPower: z
            .int()
            .meta({
              description: 'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
            })
            .exactOptional(),
          minBitrate: z
            .float32()
            .meta({
              description:
                "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
            })
            .exactOptional(),
          minPower: z
            .int()
            .meta({
              description: 'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
            })
            .exactOptional(),
          rxsop: z
            .int()
            .meta({
              description:
                'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
            })
            .exactOptional(),
          validAutoChannels: z
            .array(z.int())
            .meta({
              description:
                "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
            })
            .exactOptional(),
        })
        .meta({ description: 'Settings related to 2.4Ghz band' })
        .exactOptional(),
    })
    .meta({ examples: [{}] }),
  response: z.object({}),
})

export const deleteNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: z.object({ networkId: z.string(), rfProfileId: z.string() }),
})

export const getNetworksNetworkIdWirelessSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  response: z.object({}),
})

export const putNetworksNetworkIdWirelessSettingsHandler = defineHandler({
  param: z.object({ networkId: z.string() }),
  json: z
    .object({
      ipv6BridgeEnabled: z
        .boolean()
        .meta({
          description:
            'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
        })
        .exactOptional(),
      ledLightsOn: z
        .boolean()
        .meta({
          description:
            'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
        })
        .exactOptional(),
      locationAnalyticsEnabled: z
        .boolean()
        .meta({
          description: 'Toggle for enabling or disabling location analytics for your network',
        })
        .exactOptional(),
      meshingEnabled: z
        .boolean()
        .meta({ description: 'Toggle for enabling or disabling meshing in a network' })
        .exactOptional(),
      upgradeStrategy: z
        .enum(['minimizeClientDowntime', 'minimizeUpgradeTime'])
        .meta({
          description:
            "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          ipv6BridgeEnabled: false,
          ledLightsOn: false,
          locationAnalyticsEnabled: false,
          meshingEnabled: true,
          upgradeStrategy: 'minimizeUpgradeTime',
        },
      ],
    }),
  response: z.object({}),
})

export const putNetworksNetworkIdSmDevicesLockHandler = defineHandler({
  param: z.object({ network_id: z.string() }),
  json: z
    .object({
      ids: z.string().meta({ description: 'The ids of the devices to be locked.' }).exactOptional(),
      pin: z
        .int()
        .meta({
          description:
            'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
        })
        .exactOptional(),
      scope: z
        .string()
        .meta({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
        })
        .exactOptional(),
      serials: z
        .string()
        .meta({ description: 'The serials of the devices to be locked.' })
        .exactOptional(),
      wifiMacs: z
        .string()
        .meta({ description: 'The wifiMacs of the devices to be locked.' })
        .exactOptional(),
    })
    .meta({ examples: [{ ids: '"1284392014819"' }] }),
  response: z.object({}),
})

export const getNetworksNetworkIdSmIdConnectivityHandler = defineHandler({
  param: z.object({ network_id: z.string(), id: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmIdDesktopLogsHandler = defineHandler({
  param: z.object({ network_id: z.string(), id: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmIdDeviceCommandLogsHandler = defineHandler({
  param: z.object({ network_id: z.string(), id: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getNetworksNetworkIdSmIdPerformanceHistoryHandler = defineHandler({
  param: z.object({ network_id: z.string(), id: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getOrganizationsHandler = defineHandler({ response: z.array(z.object({})) })

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdActionBatchesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({ status: z.enum(['completed', 'failed', 'pending']).exactOptional() }),
  response: z.array(z.object({})),
})

export const postOrganizationsOrganizationIdActionBatchesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      actions: z
        .array(
          z.object({
            body: z
              .object({})
              .default({})
              .meta({ description: 'The body of the action' })
              .exactOptional(),
            operation: z.string().meta({ description: 'The operation to be used' }),
            resource: z
              .string()
              .meta({ description: 'Unique identifier for the resource to be acted on' }),
          }),
        )
        .meta({
          description:
            "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
        }),
      confirmed: z
        .boolean()
        .meta({
          description:
            'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
        })
        .exactOptional(),
      synchronous: z
        .boolean()
        .meta({
          description:
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const putOrganizationsOrganizationIdActionBatchesActionBatchIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), actionBatchId: z.string() }),
  json: z
    .object({
      confirmed: z
        .boolean()
        .meta({
          description:
            'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
        })
        .exactOptional(),
      synchronous: z
        .boolean()
        .meta({
          description:
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ confirmed: true, synchronous: false }] }),
  response: z.object({}),
})

export const deleteOrganizationsOrganizationIdActionBatchesActionBatchIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), actionBatchId: z.string() }),
})

export const getOrganizationsOrganizationIdAdminsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(z.object({})),
})

export const postOrganizationsOrganizationIdAdminsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      authenticationMethod: z
        .enum(['Cisco SecureX Sign-On', 'Email'])
        .meta({
          description:
            "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            'The email of the dashboard administrator. This attribute can not be updated.',
        }),
      name: z.string().meta({ description: 'The name of the dashboard administrator' }),
      networks: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the dashboard administrator on the network' }),
            id: z.string().meta({ description: 'The network ID' }),
          }),
        )
        .meta({
          description: 'The list of networks that the dashboard administrator has privileges on',
        })
        .exactOptional(),
      orgAccess: z
        .enum(['enterprise', 'full', 'none', 'read-only'])
        .meta({
          description:
            "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        }),
      tags: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
            tag: z.string().meta({ description: 'The name of the tag' }),
          }),
        )
        .meta({
          description: 'The list of tags that the dashboard administrator has privileges on',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          email: 'miles@meraki.com',
          name: 'Miles Meraki',
          orgAccess: 'none',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  response: z.object({}),
})

export const putOrganizationsOrganizationIdAdminsAdminIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), adminId: z.string() }),
  json: z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the dashboard administrator' })
        .exactOptional(),
      networks: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the dashboard administrator on the network' }),
            id: z.string().meta({ description: 'The network ID' }),
          }),
        )
        .meta({
          description: 'The list of networks that the dashboard administrator has privileges on',
        })
        .exactOptional(),
      orgAccess: z
        .enum(['enterprise', 'full', 'none', 'read-only'])
        .meta({
          description:
            "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        })
        .exactOptional(),
      tags: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
            tag: z.string().meta({ description: 'The name of the tag' }),
          }),
        )
        .meta({
          description: 'The list of tags that the dashboard administrator has privileges on',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        { name: 'Miles Meraki', orgAccess: 'none', tags: [{ access: 'read-only', tag: 'west' }] },
      ],
    }),
  response: z.object({}),
})

export const deleteOrganizationsOrganizationIdAdminsAdminIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), adminId: z.string() }),
})

export const getOrganizationsOrganizationIdApiRequestsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
    adminId: z.string().exactOptional(),
    path: z.string().exactOptional(),
    method: z.string().exactOptional(),
    responseCode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sourceIp: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getOrganizationsOrganizationIdApiRequestsOverviewHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postOrganizationsOrganizationIdClaimHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      licenses: z
        .array(
          z.object({
            key: z.string().meta({ description: 'The key of the license' }),
            mode: z
              .enum(['addDevices', 'renew'])
              .meta({
                description:
                  "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The licenses that should be claimed' })
        .exactOptional(),
      orders: z
        .array(z.string())
        .meta({ description: 'The numbers of the orders that should be claimed' })
        .exactOptional(),
      serials: z
        .array(z.string())
        .meta({ description: 'The serials of the devices that should be claimed' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
          orders: ['4CXXXXXXX'],
          serials: ['Q234-ABCD-5678'],
        },
      ],
    }),
  response: z.object({}),
})

export const postOrganizationsOrganizationIdCloneHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({ name: z.string().meta({ description: 'The name of the new organization' }) })
    .meta({ examples: [{ name: 'My organization' }] }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdConfigTemplatesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(z.object({})),
})

export const deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdHandler =
  defineHandler({ param: z.object({ organizationId: z.string(), configTemplateId: z.string() }) })

export const getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesHandler =
  defineHandler({
    param: z.object({ organizationId: z.string(), configTemplateId: z.string() }),
    response: z.array(z.object({})),
  })

export const getOrganizationsOrganizationIdConfigurationChangesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
    networkId: z.string().exactOptional(),
    adminId: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getOrganizationsOrganizationIdDeviceStatusesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(z.object({})),
})

export const getOrganizationsOrganizationIdDevicesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
    configurationUpdatedAfter: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(z.object({})),
})

export const postOrganizationsOrganizationIdInsightMonitoredMediaServersHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      address: z
        .string()
        .meta({
          description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
        }),
      name: z.string().meta({ description: 'The name of the VoIP provider' }),
    })
    .meta({ examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    response: z.object({}),
  })

export const putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    json: z
      .object({
        address: z
          .string()
          .meta({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the VoIP provider' }).exactOptional(),
      })
      .meta({ examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] }),
    response: z.object({}),
  })

export const deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
  })

export const getOrganizationsOrganizationIdInventoryHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({ includeLicenseInfo: z.stringbool().exactOptional() }),
  response: z.array(z.object({})),
})

export const getOrganizationsOrganizationIdLicenseStateHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdLicensesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
    deviceSerial: z.string().exactOptional(),
    networkId: z.string().exactOptional(),
    state: z
      .enum(['active', 'expired', 'expiring', 'recentlyQueued', 'unused', 'unusedActive'])
      .exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const postOrganizationsOrganizationIdLicensesAssignSeatsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      licenseId: z.string().meta({ description: 'The ID of the SM license to assign seats from' }),
      networkId: z
        .string()
        .meta({ description: 'The ID of the SM network to assign the seats to' }),
      seatCount: z
        .int()
        .meta({
          description:
            'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
        }),
    })
    .meta({ examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] }),
  response: z.object({}),
})

export const postOrganizationsOrganizationIdLicensesMoveSeatsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      destOrganizationId: z
        .string()
        .meta({ description: 'The ID of the organization to move the SM seats to' }),
      licenseId: z
        .string()
        .meta({ description: 'The ID of the SM license to move the seats from' }),
      seatCount: z
        .int()
        .meta({
          description:
            'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
        }),
    })
    .meta({ examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }] }),
  response: z.object({}),
})

export const postOrganizationsOrganizationIdLicensesRenewSeatsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      licenseIdToRenew: z
        .string()
        .meta({
          description:
            'The ID of the SM license to renew. This license must already be assigned to an SM network',
        }),
      unusedLicenseId: z
        .string()
        .meta({
          description:
            "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
        }),
    })
    .meta({ examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdLicensesLicenseIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), licenseId: z.string() }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdNetworksHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({ configTemplateId: z.string().exactOptional() }),
  response: z.array(z.object({})),
})

export const postOrganizationsOrganizationIdNetworksHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      copyFromNetworkId: z
        .string()
        .meta({
          description:
            "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
        })
        .exactOptional(),
      disableMyMerakiCom: z
        .boolean()
        .meta({
          description:
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        })
        .exactOptional(),
      disableRemoteStatusPage: z
        .boolean()
        .meta({
          description:
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the new network' }),
      tags: z
        .string()
        .meta({ description: 'A space-separated list of tags to be applied to the network' })
        .exactOptional(),
      timeZone: z
        .string()
        .meta({
          description:
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
        }),
    })
    .meta({
      examples: [
        {
          disableMyMerakiCom: false,
          name: 'Main Office',
          tags: ' tag1 tag2 ',
          timeZone: 'America/Los_Angeles',
          type: 'appliance switch camera',
        },
      ],
    }),
  response: z.object({}),
})

export const postOrganizationsOrganizationIdNetworksCombineHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      enrollmentString: z
        .string()
        .meta({
          description:
            "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the combined network' }),
      networkIds: z
        .array(z.string())
        .meta({
          description:
            'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
        }),
    })
    .meta({ examples: [{ name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] }] }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdOpenapiSpecHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdSamlRolesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(z.object({})),
})

export const postOrganizationsOrganizationIdSamlRolesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      networks: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the SAML administrator on the network' }),
            id: z.string().meta({ description: 'The network ID' }),
          }),
        )
        .meta({ description: 'The list of networks that the SAML administrator has privileges on' })
        .exactOptional(),
      orgAccess: z
        .string()
        .meta({ description: 'The privilege of the SAML administrator on the organization' }),
      role: z.string().meta({ description: 'The role of the SAML administrator' }),
      tags: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the SAML administrator on the tag' }),
            tag: z.string().meta({ description: 'The name of the tag' }),
          }),
        )
        .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          networks: [{ access: 'full', id: 'N_24329156' }],
          orgAccess: 'none',
          role: 'myrole',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), samlRoleId: z.string() }),
  response: z.object({}),
})

export const putOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), samlRoleId: z.string() }),
  json: z
    .object({
      networks: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the SAML administrator on the network' }),
            id: z.string().meta({ description: 'The network ID' }),
          }),
        )
        .meta({ description: 'The list of networks that the SAML administrator has privileges on' })
        .exactOptional(),
      orgAccess: z
        .string()
        .meta({ description: 'The privilege of the SAML administrator on the organization' })
        .exactOptional(),
      role: z.string().meta({ description: 'The role of the SAML administrator' }).exactOptional(),
      tags: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the SAML administrator on the tag' }),
            tag: z.string().meta({ description: 'The name of the tag' }),
          }),
        )
        .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          networks: [{ access: 'full', id: 'N_24329156' }],
          orgAccess: 'none',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdSecurityIntrusionSettingsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.object({}),
})

export const putOrganizationsOrganizationIdSecurityIntrusionSettingsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      whitelistedRules: z
        .array(
          z.object({
            message: z
              .string()
              .meta({
                description:
                  'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
              })
              .exactOptional(),
            ruleId: z
              .string()
              .meta({
                description:
                  'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
              }),
          }),
        )
        .meta({ description: 'Sets a list of specific SNORT signatures to allow' }),
    })
    .meta({
      examples: [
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
  response: z.object({}),
})

export const getOrganizationsOrganizationIdSecurityEventsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startingAfter: z.string().exactOptional(),
    endingBefore: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getOrganizationsOrganizationIdSnmpHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.object({}),
})

export const getOrganizationsOrganizationIdThirdPartyVPNPeersHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(z.object({})),
})

export const putOrganizationsOrganizationIdThirdPartyVPNPeersHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      peers: z
        .array(
          z.object({
            ikeVersion: z
              .enum(['1', '2'])
              .default('1')
              .meta({
                description:
                  "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
              })
              .exactOptional(),
            ipsecPolicies: z
              .object({
                childAuthAlgo: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                  })
                  .exactOptional(),
                childCipherAlgo: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                  })
                  .exactOptional(),
                childLifetime: z
                  .int()
                  .meta({ description: 'The lifetime of the Phase 2 SA in seconds.' })
                  .exactOptional(),
                childPfsGroup: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                  })
                  .exactOptional(),
                ikeAuthAlgo: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                  })
                  .exactOptional(),
                ikeCipherAlgo: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                  })
                  .exactOptional(),
                ikeDiffieHellmanGroup: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                  })
                  .exactOptional(),
                ikeLifetime: z
                  .int()
                  .meta({ description: 'The lifetime of the Phase 1 SA in seconds.' })
                  .exactOptional(),
                ikePrfAlgo: z
                  .array(z.enum(['default', 'prfmd5', 'prfsha1', 'prfsha256']))
                  .meta({
                    description:
                      "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
              })
              .exactOptional(),
            ipsecPoliciesPreset: z
              .string()
              .meta({
                description:
                  "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
              })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of the VPN peer' }),
            networkTags: z
              .array(z.string())
              .meta({
                description:
                  "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
              })
              .exactOptional(),
            privateSubnets: z
              .array(z.string())
              .meta({ description: 'The list of the private subnets of the VPN peer' }),
            publicIp: z.string().meta({ description: 'The public IP of the VPN peer' }),
            remoteId: z
              .string()
              .meta({
                description:
                  '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
              })
              .exactOptional(),
            secret: z.string().meta({ description: 'The shared secret with the VPN peer' }),
          }),
        )
        .meta({ description: 'The list of VPN peers' }),
    })
    .meta({
      examples: [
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
  response: z.array(z.object({})),
})

export const getOrganizationsOrganizationIdUplinksLossAndLatencyHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    t0: z.string().exactOptional(),
    t1: z.string().exactOptional(),
    timespan: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    uplink: z.enum(['cellular', 'wan1', 'wan2']).exactOptional(),
    ip: z.string().exactOptional(),
  }),
  response: z.array(z.object({})),
})

export const getOrganizationsOrganizationIdVpnFirewallRulesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(z.object({})),
})

export const putOrganizationsOrganizationIdVpnFirewallRulesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .object({
      rules: z
        .array(
          z.object({
            comment: z
              .string()
              .meta({ description: 'Description of the rule (optional)' })
              .exactOptional(),
            destCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
              }),
            destPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            policy: z
              .enum(['allow', 'deny'])
              .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
            protocol: z
              .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
              .meta({
                description:
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              }),
            srcCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
              }),
            srcPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            syslogEnabled: z
              .boolean()
              .meta({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        })
        .exactOptional(),
      syslogDefaultRule: z
        .boolean()
        .meta({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
  response: z.array(z.object({})),
})
