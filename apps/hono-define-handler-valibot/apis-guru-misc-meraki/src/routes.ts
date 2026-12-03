import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of this target group')),
            scope: v.pipe(
              v.string(),
              v.description(
                'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
        }),
      ),
    },
  },
}
export const UpdateNetworkApplianceFirewallInboundFirewallRulesUpdatenetworkappliancefirewallinboundfirewallrulesRequestBody =
  {
    content: {
      'application/json': {
        schema: v.pipe(
          v.partial(
            v.object({
              rules: v.pipe(
                v.array(
                  v.object({
                    comment: v.optional(
                      v.pipe(v.string(), v.description('Description of the rule (optional)')),
                    ),
                    destCidr: v.pipe(
                      v.string(),
                      v.description(
                        "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                      ),
                    ),
                    destPort: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                        ),
                      ),
                    ),
                    policy: v.pipe(
                      v.picklist(['allow', 'deny']),
                      v.description("'allow' or 'deny' traffic specified by this rule"),
                    ),
                    protocol: v.pipe(
                      v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                      v.description(
                        "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                      ),
                    ),
                    srcCidr: v.pipe(
                      v.string(),
                      v.description(
                        "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                      ),
                    ),
                    srcPort: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                        ),
                      ),
                    ),
                    syslogEnabled: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                        ),
                      ),
                    ),
                  }),
                ),
                v.description(
                  'An ordered array of the firewall rules (not including the default rule)',
                ),
              ),
              syslogDefaultRule: v.pipe(
                v.boolean(),
                v.description(
                  "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
                ),
              ),
            }),
          ),
          v.metadata({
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
        ),
      },
    },
  }

export const getDevicesSerialCameraAnalyticsLiveHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  response: v.object({}),
})

export const getDevicesSerialCameraAnalyticsOverviewHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      objectType: v.picklist(['person', 'vehicle']),
    }),
  ),
  response: v.array(v.object({})),
})

export const getDevicesSerialCameraAnalyticsRecentHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  query: v.partial(v.object({ objectType: v.picklist(['person', 'vehicle']) })),
  response: v.array(v.object({})),
})

export const getDevicesSerialCameraAnalyticsZonesHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  response: v.array(v.object({})),
})

export const getDevicesSerialCameraAnalyticsZonesZoneIdHistoryHandler = defineHandler({
  param: v.object({ serial: v.string(), zoneId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      resolution: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      objectType: v.picklist(['person', 'vehicle']),
    }),
  ),
  response: v.array(v.object({})),
})

export const getDevicesSerialCameraQualityAndRetentionSettingsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  response: v.object({}),
})

export const putDevicesSerialCameraQualityAndRetentionSettingsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        audioRecordingEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
          ),
        ),
        motionBasedRetentionEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
          ),
        ),
        motionDetectorVersion: v.pipe(
          v.union([v.literal(1), v.literal(2)]),
          v.description(
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          ),
        ),
        profileId: v.pipe(
          v.string(),
          v.description(
            "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
          ),
        ),
        quality: v.pipe(
          v.picklist(['Enhanced', 'High', 'Standard']),
          v.description(
            "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
          ),
        ),
        resolution: v.pipe(
          v.picklist(['1080x1080', '1280x720', '1920x1080', '2058x2058']),
          v.description(
            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
          ),
        ),
        restrictedBandwidthModeEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getDevicesSerialCameraVideoSettingsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  response: v.object({}),
})

export const putDevicesSerialCameraVideoSettingsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        externalRtspEnabled: v.pipe(
          v.boolean(),
          v.description('Boolean indicating if external rtsp stream is exposed'),
        ),
      }),
    ),
    v.metadata({ examples: [{ externalRtspEnabled: true }] }),
  ),
  response: v.object({}),
})

export const getDevicesSerialCellularGatewaySettingsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  response: v.object({}),
})

export const putDevicesSerialCellularGatewaySettingsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        fixedIpAssignments: v.pipe(
          v.array(
            v.object({
              ip: v.pipe(
                v.string(),
                v.description('The IP address you want to assign to a specific server or device'),
              ),
              mac: v.pipe(
                v.string(),
                v.description(
                  'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                ),
              ),
              name: v.optional(
                v.pipe(v.string(), v.description('A descriptive name of the assignment')),
              ),
            }),
          ),
          v.description('list of all fixed IP assignments for a single MG'),
        ),
        reservedIpRanges: v.pipe(
          v.array(
            v.object({
              comment: v.pipe(
                v.string(),
                v.description('Comment explaining the reserved IP range'),
              ),
              end: v.pipe(
                v.string(),
                v.description('Ending IP included in the reserved range of IPs'),
              ),
              start: v.pipe(
                v.string(),
                v.description('Starting IP included in the reserved range of IPs'),
              ),
            }),
          ),
          v.description('list of all reserved IP ranges for a single MG'),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  response: v.object({}),
})

export const putDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description(
                  '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                ),
              ),
              allowedIps: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  ),
                ),
              ),
              lanIp: v.pipe(
                v.string(),
                v.description(
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                ),
              ),
              localPort: v.pipe(
                v.string(),
                v.description(
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
                ),
              ),
              name: v.optional(
                v.pipe(v.string(), v.description('A descriptive name for the rule')),
              ),
              protocol: v.pipe(v.string(), v.description('TCP or UDP')),
              publicPort: v.pipe(
                v.string(),
                v.description(
                  'A port or port ranges that will be forwarded to the host on the LAN',
                ),
              ),
            }),
          ),
          v.description('An array of port forwarding params'),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getDevicesSerialClientsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const postDevicesSerialSwitchPortsCycleHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  json: v.pipe(
    v.object({
      ports: v.pipe(
        v.array(v.string()),
        v.description(
          'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
        ),
      ),
    }),
    v.metadata({
      examples: [{ ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] }],
    }),
  ),
  response: v.object({}),
})

export const getDevicesSerialSwitchPortStatusesHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const getDevicesSerialSwitchPortStatusesPacketsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const putDevicesSerialWirelessBluetoothSettingsHandler = defineHandler({
  param: v.object({ serial: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        major: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
        minor: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
        uuid: v.pipe(
          v.string(),
          v.description(
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' }],
    }),
  ),
  response: v.partial(
    v.object({
      major: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        ),
      ),
      minor: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        ),
      ),
      uuid: v.pipe(
        v.string(),
        v.description(
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        ),
      ),
    }),
  ),
})

export const getNetworksNetworkIdHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        disableMyMerakiCom: v.pipe(
          v.boolean(),
          v.description(
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
          ),
        ),
        disableRemoteStatusPage: v.pipe(
          v.boolean(),
          v.description(
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
          ),
        ),
        enrollmentString: v.pipe(
          v.string(),
          v.description(
            'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the network')),
        tags: v.pipe(
          v.string(),
          v.description('A space-separated list of tags to be applied to the network'),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          disableMyMerakiCom: false,
          name: 'Main Office',
          tags: ' tag1 tag2 ',
          timeZone: 'America/Los_Angeles',
        },
      ],
    }),
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
})

export const getNetworksNetworkIdAccessPoliciesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdAirMarshalHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdAlertSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdAlertSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        alerts: v.pipe(
          v.array(
            v.object({
              alertDestinations: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      allAdmins: v.pipe(
                        v.boolean(),
                        v.description(
                          'If true, then all network admins will receive emails for this alert',
                        ),
                      ),
                      emails: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'A list of emails that will receive information about the alert',
                        ),
                      ),
                      httpServerIds: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'A list of HTTP server IDs to send a Webhook to for this alert',
                        ),
                      ),
                      snmp: v.pipe(
                        v.boolean(),
                        v.description(
                          'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                        ),
                      ),
                    }),
                  ),
                  v.description('A hash of destinations for this specific alert'),
                ),
              ),
              enabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('A boolean depicting if the alert is turned on or off'),
                ),
              ),
              filters: v.optional(
                v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
                  ),
                ),
              ),
              type: v.pipe(v.string(), v.description('The type of alert')),
            }),
          ),
          v.description(
            'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
          ),
        ),
        defaultDestinations: v.pipe(
          v.partial(
            v.object({
              allAdmins: v.pipe(
                v.boolean(),
                v.description('If true, then all network admins will receive emails.'),
              ),
              emails: v.pipe(
                v.array(v.string()),
                v.description('A list of emails that will recieve the alert(s).'),
              ),
              httpServerIds: v.pipe(
                v.array(v.string()),
                v.description('A list of HTTP server IDs to send a Webhook to'),
              ),
              snmp: v.pipe(
                v.boolean(),
                v.description(
                  'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
                ),
              ),
            }),
          ),
          v.description('The network-wide destinations for all alerts on the network.'),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
              srcCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                ),
              ),
              srcPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              syslogEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  ),
                ),
              ),
            }),
          ),
          v.description('An ordered array of the firewall rules (not including the default rule)'),
        ),
        syslogDefaultRule: v.pipe(
          v.boolean(),
          v.description(
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdAppliancePortsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdAppliancePortsAppliancePortIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), appliancePortId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdAppliancePortsAppliancePortIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), appliancePortId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        accessPolicy: v.pipe(
          v.string(),
          v.description(
            "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
          ),
        ),
        allowedVlans: v.pipe(
          v.string(),
          v.description(
            "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
          ),
        ),
        dropUntaggedTraffic: v.pipe(
          v.boolean(),
          v.description(
            'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
          ),
        ),
        enabled: v.pipe(v.boolean(), v.description('The status of the port')),
        type: v.pipe(v.string(), v.description("The type of the port: 'access' or 'trunk'.")),
        vlan: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const postNetworksNetworkIdBindHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      autoBind: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
          ),
        ),
      ),
      configTemplateId: v.pipe(
        v.string(),
        v.description('The ID of the template to which the network should be bound.'),
      ),
    }),
    v.metadata({ examples: [{ autoBind: false, configTemplateId: 'N_23952905' }] }),
  ),
})

export const getNetworksNetworkIdBluetoothClientsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
      includeConnectivityHistory: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdBluetoothClientsBluetoothClientIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), bluetoothClientId: v.string() }),
  query: v.partial(
    v.object({
      includeConnectivityHistory: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      connectivityHistoryTimespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdBluetoothSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.partial(
    v.object({
      advertisingEnabled: v.pipe(v.boolean(), v.description('Whether APs will advertise beacons.')),
      major: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
      ),
      majorMinorAssignmentMode: v.pipe(
        v.string(),
        v.description(
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        ),
      ),
      minor: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
      ),
      scanningEnabled: v.pipe(
        v.boolean(),
        v.description('Whether APs will scan for Bluetooth enabled clients.'),
      ),
      uuid: v.pipe(v.string(), v.description('The UUID to be used in the beacon identifier.')),
    }),
  ),
})

export const putNetworksNetworkIdBluetoothSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        advertisingEnabled: v.pipe(
          v.boolean(),
          v.description('Whether APs will advertise beacons.'),
        ),
        major: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          ),
        ),
        majorMinorAssignmentMode: v.pipe(
          v.picklist(['Non-unique', 'Unique']),
          v.description(
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
          ),
        ),
        minor: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          ),
        ),
        scanningEnabled: v.pipe(
          v.boolean(),
          v.description('Whether APs will scan for Bluetooth enabled clients.'),
        ),
        uuid: v.pipe(v.string(), v.description('The UUID to be used in the beacon identifier.')),
      }),
    ),
    v.metadata({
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
  ),
  response: v.partial(
    v.object({
      advertisingEnabled: v.pipe(v.boolean(), v.description('Whether APs will advertise beacons.')),
      major: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
      ),
      majorMinorAssignmentMode: v.pipe(
        v.string(),
        v.description(
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        ),
      ),
      minor: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
      ),
      scanningEnabled: v.pipe(
        v.boolean(),
        v.description('Whether APs will scan for Bluetooth enabled clients.'),
      ),
      uuid: v.pipe(v.string(), v.description('The UUID to be used in the beacon identifier.')),
    }),
  ),
})

export const getNetworksNetworkIdCameraQualityRetentionProfilesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdCameraQualityRetentionProfilesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      audioRecordingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not to record audio. Can be either true or false. Defaults to false.',
          ),
        ),
      ),
      cloudArchiveEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
          ),
        ),
      ),
      maxRetentionDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
          ),
        ),
      ),
      motionBasedRetentionEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          ),
        ),
      ),
      motionDetectorVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          ),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the new profile. Must be unique. This parameter is required.'),
      ),
      restrictedBandwidthModeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          ),
        ),
      ),
      scheduleId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Schedule for which this camera will record video, or 'null' to always record.",
          ),
        ),
      ),
      videoSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              'MV12/MV22/MV72': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV12/MV22/MV72 camera models.'),
              ),
              MV12WE: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV12WE camera models.'),
              ),
              MV13: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV13 camera models.'),
              ),
              'MV21/MV71': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.literal('1280x720'),
                    v.description("Resolution of the camera. Can be one of '1280x720'."),
                  ),
                }),
                v.description('Quality and resolution for MV21/MV71 camera models.'),
              ),
              'MV22X/MV72X': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV22X/MV72X camera models.'),
              ),
              MV32: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2058x2058']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV32 camera models.'),
              ),
              MV33: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV33 camera models.'),
              ),
              MV52: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080', '2688x1512', '3840x2160']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV52 camera models.'),
              ),
              MV63: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1920x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV63 camera models.'),
              ),
              MV63X: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1920x1080', '2688x1512', '3840x2160']),
                    v.description(
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV63X camera models.'),
              ),
              MV93: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV93 camera models.'),
              ),
              MV93X: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112', '2880x2880']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV93X camera models.'),
              ),
            }),
          ),
          v.description('Video quality and resolution settings for all the camera models.'),
        ),
      ),
    }),
    v.metadata({ examples: [{ name: 'Sample quality retention profile' }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: v.object({ networkId: v.string(), qualityRetentionProfileId: v.string() }),
    response: v.object({}),
  })

export const putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: v.object({ networkId: v.string(), qualityRetentionProfileId: v.string() }),
    json: v.pipe(
      v.partial(
        v.object({
          audioRecordingEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Whether or not to record audio. Can be either true or false. Defaults to false.',
            ),
          ),
          cloudArchiveEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
            ),
          ),
          maxRetentionDays: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
            ),
          ),
          motionBasedRetentionEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            ),
          ),
          motionDetectorVersion: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            ),
          ),
          name: v.pipe(v.string(), v.description('The name of the new profile. Must be unique.')),
          restrictedBandwidthModeEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            ),
          ),
          scheduleId: v.pipe(
            v.string(),
            v.description(
              "Schedule for which this camera will record video, or 'null' to always record.",
            ),
          ),
          videoSettings: v.pipe(
            v.partial(
              v.object({
                'MV12/MV22/MV72': v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1280x720', '1920x1080']),
                      v.description(
                        "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV12/MV22/MV72 camera models.'),
                ),
                MV12WE: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1280x720', '1920x1080']),
                      v.description(
                        "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV12WE camera models.'),
                ),
                MV13: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1080x1080', '2688x1512']),
                      v.description(
                        "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV13 camera models.'),
                ),
                'MV21/MV71': v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.literal('1280x720'),
                      v.description("Resolution of the camera. Can be one of '1280x720'."),
                    ),
                  }),
                  v.description('Quality and resolution for MV21/MV71 camera models.'),
                ),
                'MV22X/MV72X': v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1280x720', '1920x1080', '2688x1512']),
                      v.description(
                        "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV22X/MV72X camera models.'),
                ),
                MV32: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1080x1080', '2058x2058']),
                      v.description(
                        "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV32 camera models.'),
                ),
                MV33: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1080x1080', '2112x2112']),
                      v.description(
                        "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV33 camera models.'),
                ),
                MV52: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1280x720', '1920x1080', '2688x1512', '3840x2160']),
                      v.description(
                        "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV52 camera models.'),
                ),
                MV63: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1920x1080', '2688x1512']),
                      v.description(
                        "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV63 camera models.'),
                ),
                MV63X: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1920x1080', '2688x1512', '3840x2160']),
                      v.description(
                        "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV63X camera models.'),
                ),
                MV93: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1080x1080', '2112x2112']),
                      v.description(
                        "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV93 camera models.'),
                ),
                MV93X: v.pipe(
                  v.object({
                    quality: v.pipe(
                      v.picklist(['Enhanced', 'High', 'Standard']),
                      v.description(
                        "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                      ),
                    ),
                    resolution: v.pipe(
                      v.picklist(['1080x1080', '2112x2112', '2880x2880']),
                      v.description(
                        "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                      ),
                    ),
                  }),
                  v.description('Quality and resolution for MV93X camera models.'),
                ),
              }),
            ),
            v.description('Video quality and resolution settings for all the camera models.'),
          ),
        }),
      ),
      v.metadata({ examples: [{}] }),
    ),
    response: v.object({}),
  })

export const deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler =
  defineHandler({
    param: v.object({ networkId: v.string(), qualityRetentionProfileId: v.string() }),
  })

export const getNetworksNetworkIdCameraSchedulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdCamerasSerialSnapshotHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        fullframe: v.pipe(
          v.boolean(),
          v.description(
            '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
          ),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ fullframe: false, timestamp: '2021-04-30T15:18:08Z' }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdCamerasSerialVideoLinkHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  query: v.partial(v.object({ timestamp: v.string() })),
  response: v.object({}),
})

export const getNetworksNetworkIdCellularFirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const putNetworksNetworkIdCellularFirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
              srcCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                ),
              ),
              srcPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              syslogEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  ),
                ),
              ),
            }),
          ),
          v.description('An ordered array of the firewall rules (not including the default rule)'),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdClientsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Short description of the client')),
      firstSeen: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp client was first seen in the network'),
      ),
      groupPolicy8021x: v.pipe(v.string(), v.description('802.1x group policy of the client')),
      id: v.pipe(v.string(), v.description('The ID of the client')),
      ip: v.pipe(v.string(), v.description('The IP address of the client')),
      ip6: v.pipe(v.string(), v.description('The IPv6 address of the client')),
      ip6Local: v.pipe(v.string(), v.description('Local IPv6 address of the client')),
      lastSeen: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp client was last seen in the network'),
      ),
      mac: v.pipe(v.string(), v.description('The MAC address of the client')),
      manufacturer: v.pipe(v.string(), v.description('Manufacturer of the client')),
      notes: v.pipe(v.string(), v.description('Notes on the client')),
      os: v.pipe(v.string(), v.description('The operating system of the client')),
      recentDeviceMac: v.pipe(
        v.string(),
        v.description('The MAC address of the node that the device was last connected to'),
      ),
      recentDeviceName: v.pipe(
        v.string(),
        v.description('The name of the node the device was last connected to'),
      ),
      recentDeviceSerial: v.pipe(
        v.string(),
        v.description('The serial of the node the device was last connected to'),
      ),
      smInstalled: v.pipe(v.boolean(), v.description('Status of SM for the client')),
      ssid: v.pipe(
        v.string(),
        v.description('The name of the SSID that the client is connected to'),
      ),
      status: v.pipe(
        v.picklist(['Offline', 'Online']),
        v.description('The connection status of the client'),
      ),
      switchport: v.pipe(
        v.string(),
        v.description('The switch port that the client is connected to'),
      ),
      usage: v.pipe(
        v.partial(
          v.object({
            recv: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Usage received by the client'),
            ),
            sent: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Usage sent by the client'),
            ),
          }),
        ),
        v.description('Usage, sent and received'),
      ),
      user: v.pipe(v.string(), v.description('The username of the user of the client')),
      vlan: v.pipe(
        v.string(),
        v.description('The name of the VLAN that the client is connected to'),
      ),
    }),
  ),
})

export const getNetworksNetworkIdClientsConnectionStatsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdClientsLatencyStatsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
      fields: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdClientsProvisionHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      devicePolicy: v.pipe(
        v.picklist([
          'Allowed',
          'Blocked',
          'Group policy',
          'Normal',
          'Per connection',
          'Whitelisted',
        ]),
        v.description(
          "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
        ),
      ),
      groupPolicyId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        ),
      ),
      mac: v.pipe(v.string(), v.description('The MAC address of the client. Required.')),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The display name for the client. Optional. Limited to 255 bytes.'),
        ),
      ),
      policiesBySecurityAppliance: v.optional(
        v.pipe(
          v.partial(
            v.object({
              devicePolicy: v.pipe(
                v.picklist(['Blocked', 'Normal', 'Whitelisted']),
                v.description(
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
                ),
              ),
            }),
          ),
          v.description(
            'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
          ),
        ),
      ),
      policiesBySsid: v.optional(
        v.pipe(
          v.partial(
            v.object({
              '0': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '1': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '2': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '3': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '4': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '5': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '6': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '7': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '8': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '9': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '10': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '11': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '12': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '13': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '14': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
            }),
          ),
          v.description(
            "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          devicePolicy: 'Group policy',
          groupPolicyId: '101',
          mac: '00:11:22:33:44:55',
          name: "Miles's phone",
        },
      ],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdClientsClientIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdClientsClientIdConnectionStatsHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdClientsClientIdEventsHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  query: v.partial(
    v.object({
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdClientsClientIdLatencyHistoryHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      resolution: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdClientsClientIdLatencyStatsHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
      fields: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdClientsClientIdPolicyHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdClientsClientIdPolicyHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  json: v.pipe(
    v.object({
      devicePolicy: v.pipe(
        v.string(),
        v.description(
          "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
        ),
      ),
      groupPolicyId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [{ groupPolicyId: '101', mac: '00:11:22:33:44:55', type: 'Group policy' }],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  json: v.pipe(
    v.object({
      ssids: v.pipe(
        v.partial(
          v.object({
            '0': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 0'),
            ),
            '1': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 1'),
            ),
            '2': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 2'),
            ),
            '3': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 3'),
            ),
            '4': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 4'),
            ),
            '5': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 5'),
            ),
            '6': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 6'),
            ),
            '7': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 7'),
            ),
            '8': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 8'),
            ),
            '9': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 9'),
            ),
            '10': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 10'),
            ),
            '11': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 11'),
            ),
            '12': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 12'),
            ),
            '13': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 13'),
            ),
            '14': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 14'),
            ),
          }),
        ),
        v.description(
          "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
        ),
      ),
    }),
    v.metadata({
      examples: [{ ssids: { '0': { isAuthorized: true }, '2': { isAuthorized: false } } }],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdClientsClientIdUsageHistoryHandler = defineHandler({
  param: v.object({ networkId: v.string(), clientId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdConnectionStatsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdContentFilteringHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdContentFilteringHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        allowedUrlPatterns: v.pipe(
          v.array(v.string()),
          v.description('A list of URL patterns that are allowed'),
        ),
        blockedUrlCategories: v.pipe(
          v.array(v.string()),
          v.description('A list of URL categories to block'),
        ),
        blockedUrlPatterns: v.pipe(
          v.array(v.string()),
          v.description('A list of URL patterns that are blocked'),
        ),
        urlCategoryListSize: v.pipe(
          v.picklist(['fullList', 'topSites']),
          v.description("URL category list size which is either 'topSites' or 'fullList'"),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdContentFilteringCategoriesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdDevicesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdDevicesClaimHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('[DEPRECATED] The serial of a device to claim')),
        serials: v.pipe(
          v.array(v.string()),
          v.description('A list of serials of devices to claim'),
        ),
      }),
    ),
    v.metadata({ examples: [{ serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] }] }),
  ),
})

export const getNetworksNetworkIdDevicesConnectionStatsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdDevicesLatencyStatsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
      fields: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdDevicesSerialHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdDevicesSerialHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        address: v.pipe(v.string(), v.description('The address of a device')),
        floorPlanId: v.pipe(
          v.string(),
          v.description(
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
          ),
        ),
        lat: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The latitude of a device'),
        ),
        lng: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The longitude of a device'),
        ),
        moveMapMarker: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of a device')),
        notes: v.pipe(
          v.string(),
          v.description('The notes for the device. String. Limited to 255 characters.'),
        ),
        switchProfileId: v.pipe(
          v.string(),
          v.description(
            "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
          ),
        ),
        tags: v.pipe(v.string(), v.description('The tags of a device')),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdDevicesSerialConnectionStatsHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdDevicesSerialLatencyStatsHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
      fields: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  query: v.object({
    t0: v.optional(v.string()),
    t1: v.optional(v.string()),
    timespan: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    resolution: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    uplink: v.optional(v.picklist(['cellular', 'wan1', 'wan2'])),
    ip: v.string(),
  }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdDevicesSerialPerformanceHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  response: v.object({}),
})

export const postNetworksNetworkIdDevicesSerialRebootHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  response: v.object({}),
})

export const postNetworksNetworkIdDevicesSerialRemoveHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
})

export const getNetworksNetworkIdDevicesSerialUplinkHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdDevicesSerialWirelessStatusHandler = defineHandler({
  param: v.object({ networkId: v.string(), serial: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdEventsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      productType: v.string(),
      includedEventTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      excludedEventTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      deviceMac: v.string(),
      deviceSerial: v.string(),
      deviceName: v.string(),
      clientIp: v.string(),
      clientMac: v.string(),
      clientName: v.string(),
      smDeviceMac: v.string(),
      smDeviceName: v.string(),
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdEventsEventTypesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdFailedConnectionsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
      serial: v.string(),
      clientId: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdFirewalledServicesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdFirewalledServicesServiceHandler = defineHandler({
  param: v.object({ networkId: v.string(), service: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdFirewalledServicesServiceHandler = defineHandler({
  param: v.object({ networkId: v.string(), service: v.string() }),
  json: v.pipe(
    v.object({
      access: v.pipe(
        v.picklist(['blocked', 'restricted', 'unrestricted']),
        v.description(
          'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
        ),
      ),
      allowedIps: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
          ),
        ),
      ),
    }),
    v.metadata({ examples: [{ access: 'restricted', allowedIps: ['123.123.123.1'] }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdFloorPlansHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdFloorPlansHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      bottomLeftCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the bottom left corner of your floor plan.'),
        ),
      ),
      bottomRightCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description(
            'The longitude and latitude of the bottom right corner of your floor plan.',
          ),
        ),
      ),
      center: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description(
            "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
          ),
        ),
      ),
      imageContents: v.pipe(
        v.string(),
        v.description(
          'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of your floor plan.')),
      topLeftCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the top left corner of your floor plan.'),
        ),
      ),
      topRightCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the top right corner of your floor plan.'),
        ),
      ),
    }),
    v.metadata({ examples: [{}] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), floorPlanId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), floorPlanId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        bottomLeftCorner: v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the bottom left corner of your floor plan.'),
        ),
        bottomRightCorner: v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description(
            'The longitude and latitude of the bottom right corner of your floor plan.',
          ),
        ),
        center: v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description(
            "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
          ),
        ),
        imageContents: v.pipe(
          v.string(),
          v.description(
            "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of your floor plan.')),
        topLeftCorner: v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the top left corner of your floor plan.'),
        ),
        topRightCorner: v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the top right corner of your floor plan.'),
        ),
      }),
    ),
    v.metadata({ examples: [{}] }),
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdFloorPlansFloorPlanIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), floorPlanId: v.string() }),
})

export const getNetworksNetworkIdL3FirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const putNetworksNetworkIdL3FirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
              srcCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                ),
              ),
              srcPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              syslogEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  ),
                ),
              ),
            }),
          ),
          v.description('An ordered array of the firewall rules (not including the default rule)'),
        ),
        syslogDefaultRule: v.pipe(
          v.boolean(),
          v.description(
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdL7FirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdL7FirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(
            v.partial(
              v.object({
                policy: v.pipe(
                  v.literal('deny'),
                  v.description("'Deny' traffic specified by this rule"),
                ),
                type: v.pipe(
                  v.picklist(['application', 'applicationCategory', 'host', 'ipRange', 'port']),
                  v.description(
                    "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
                  ),
                ),
                value: v.pipe(
                  v.string(),
                  v.description(
                    "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
                  ),
                ),
              }),
            ),
          ),
          v.description('An ordered array of the MX L7 firewall rules'),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdL7FirewallRulesApplicationCategoriesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdLatencyStatsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      band: v.picklist(['2.4', '5']),
      ssid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vlan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apTag: v.string(),
      fields: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdMerakiAuthUsersHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), merakiAuthUserId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdOneToManyNatRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdOneToManyNatRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      rules: v.pipe(
        v.array(
          v.object({
            portRules: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    allowedIps: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                      ),
                    ),
                    localIp: v.pipe(
                      v.string(),
                      v.description('Local IP address to which traffic will be forwarded'),
                    ),
                    localPort: v.pipe(
                      v.string(),
                      v.description(
                        'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A description of the rule')),
                    protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description("'tcp' or 'udp'")),
                    publicPort: v.pipe(
                      v.string(),
                      v.description('Destination port of the traffic that is arriving on the WAN'),
                    ),
                  }),
                ),
              ),
              v.description('An array of associated forwarding rules'),
            ),
            publicIp: v.pipe(
              v.string(),
              v.description(
                'The IP address that will be used to access the internal resource from the WAN',
              ),
            ),
            uplink: v.pipe(
              v.picklist(['internet1', 'internet2']),
              v.description(
                "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
              ),
            ),
          }),
        ),
        v.description('An array of 1:Many nat rules'),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdOneToOneNatRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdOneToOneNatRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      rules: v.pipe(
        v.array(
          v.object({
            allowedInbound: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      allowedIps: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                        ),
                      ),
                      destinationPorts: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'An array of ports or port ranges that will be forwarded to the host on the LAN',
                        ),
                      ),
                      protocol: v.pipe(
                        v.picklist(['any', 'icmp-ping', 'tcp', 'udp']),
                        v.description(
                          "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
                ),
              ),
            ),
            lanIp: v.pipe(
              v.string(),
              v.description(
                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              ),
            ),
            name: v.optional(v.pipe(v.string(), v.description('A descriptive name for the rule'))),
            publicIp: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The IP address that will be used to access the internal resource from the WAN',
                ),
              ),
            ),
            uplink: v.optional(
              v.pipe(
                v.picklist(['internet1', 'internet2']),
                v.description(
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
                ),
              ),
            ),
          }),
        ),
        v.description('An array of 1:1 nat rules'),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdPiiPiiKeysHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      username: v.string(),
      email: v.string(),
      mac: v.string(),
      serial: v.string(),
      imei: v.string(),
      bluetoothMac: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdPiiRequestsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdPiiRequestsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        datasets: v.pipe(
          v.array(v.string()),
          v.description(
            'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
          ),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email of a network user account. Only applies to "delete" requests.'),
        ),
        mac: v.pipe(
          v.string(),
          v.description(
            'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
          ),
        ),
        smDeviceId: v.pipe(
          v.string(),
          v.description(
            'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
          ),
        ),
        smUserId: v.pipe(
          v.string(),
          v.description(
            'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
          ),
        ),
        type: v.pipe(
          v.picklist(['delete', 'restrict processing']),
          v.description('One of "delete" or "restrict processing"'),
        ),
        username: v.pipe(
          v.string(),
          v.description('The username of a network log in. Only applies to "delete" requests.'),
        ),
      }),
    ),
    v.metadata({
      examples: [{ datasets: ['usage', 'events'], mac: '00:77:00:77:00:77', type: 'delete' }],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdPiiRequestsRequestIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), requestId: v.string() }),
  response: v.object({}),
})

export const deleteNetworksNetworkIdPiiRequestsRequestIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), requestId: v.string() }),
})

export const getNetworksNetworkIdPiiSmDevicesForKeyHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      username: v.string(),
      email: v.string(),
      mac: v.string(),
      serial: v.string(),
      imei: v.string(),
      bluetoothMac: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdPiiSmOwnersForKeyHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      username: v.string(),
      email: v.string(),
      mac: v.string(),
      serial: v.string(),
      imei: v.string(),
      bluetoothMac: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdPortForwardingRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdPortForwardingRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      rules: v.pipe(
        v.array(
          v.object({
            allowedIps: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
              ),
            ),
            lanIp: v.pipe(
              v.string(),
              v.description(
                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              ),
            ),
            localPort: v.pipe(
              v.string(),
              v.description(
                'A port or port ranges that will receive the forwarded traffic from the WAN',
              ),
            ),
            name: v.optional(v.pipe(v.string(), v.description('A descriptive name for the rule'))),
            protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description('TCP or UDP')),
            publicPort: v.pipe(
              v.string(),
              v.description('A port or port ranges that will be forwarded to the host on the LAN'),
            ),
            uplink: v.optional(
              v.pipe(
                v.picklist(['both', 'internet1', 'internet2']),
                v.description(
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
                ),
              ),
            ),
          }),
        ),
        v.description('An array of port forwarding params'),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSecurityIntrusionSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSecurityIntrusionSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        idsRulesets: v.pipe(
          v.picklist(['balanced', 'connectivity', 'security']),
          v.description(
            "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
          ),
        ),
        mode: v.pipe(
          v.picklist(['detection', 'disabled', 'prevention']),
          v.description(
            "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
          ),
        ),
        protectedNetworks: v.pipe(
          v.partial(
            v.object({
              excludedCidr: v.pipe(
                v.array(v.string()),
                v.description(
                  "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
                ),
              ),
              includedCidr: v.pipe(
                v.array(v.string()),
                v.description(
                  "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
                ),
              ),
              useDefault: v.pipe(
                v.boolean(),
                v.description(
                  'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
                ),
              ),
            }),
          ),
          v.description(
            "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSecurityMalwareSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSecurityMalwareSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      allowedFiles: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.pipe(v.string(), v.description('Comment about the allowed entity')),
              sha256: v.pipe(v.string(), v.description('The file sha256 hash to allow')),
            }),
          ),
          v.description(
            'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          ),
        ),
      ),
      allowedUrls: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.pipe(v.string(), v.description('Comment about the allowed entity')),
              url: v.pipe(v.string(), v.description('The url to allow')),
            }),
          ),
          v.description(
            'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          ),
        ),
      ),
      mode: v.pipe(
        v.picklist(['disabled', 'enabled']),
        v.description("Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'"),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSecurityEventsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSiteToSiteVpnHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSiteToSiteVpnHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      hubs: v.optional(
        v.pipe(
          v.array(
            v.object({
              hubId: v.pipe(v.string(), v.description('The network ID of the hub.')),
              useDefaultRoute: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
                  ),
                ),
              ),
            }),
          ),
          v.description(
            'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
          ),
        ),
      ),
      mode: v.pipe(
        v.picklist(['hub', 'none', 'spoke']),
        v.description("The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'"),
      ),
      subnets: v.optional(
        v.pipe(
          v.array(
            v.object({
              localSubnet: v.pipe(
                v.string(),
                v.description('The CIDR notation subnet used within the VPN'),
              ),
              useVpn: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Indicates the presence of the subnet in the VPN'),
                ),
              ),
            }),
          ),
          v.description('The list of subnets and their VPN presence.'),
        ),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const postNetworksNetworkIdSmBypassActivationLockAttemptsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      ids: v.pipe(
        v.array(v.string()),
        v.description('The ids of the devices to attempt activation lock bypass.'),
      ),
    }),
    v.metadata({ examples: [{ ids: ['1284392014819', '2983092129865'] }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), attemptId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSmDeviceFieldsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      deviceFields: v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('New name for the device')),
            notes: v.pipe(v.string(), v.description('New notes for the device')),
          }),
        ),
        v.description('The new fields of the device. Each field of this object is optional.'),
      ),
      id: v.optional(v.pipe(v.string(), v.description('The id of the device to be modified.'))),
      serial: v.optional(
        v.pipe(v.string(), v.description('The serial of the device to be modified.')),
      ),
      wifiMac: v.optional(
        v.pipe(v.string(), v.description('The wifiMac of the device to be modified.')),
      ),
    }),
    v.metadata({
      examples: [
        {
          deviceFields: { name: "Miles's phone", notes: "Here's some info about my device" },
          id: '1284392014819',
        },
      ],
    }),
  ),
  response: v.object({}),
})

export const putNetworksNetworkIdSmDeviceWipeHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The id of the device to be wiped.')),
        pin: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
          ),
        ),
        serial: v.pipe(v.string(), v.description('The serial of the device to be wiped.')),
        wifiMac: v.pipe(v.string(), v.description('The wifiMac of the device to be wiped.')),
      }),
    ),
    v.metadata({ examples: [{ id: '1284392014819' }] }),
  ),
  response: v.object({}),
})

export const postNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
})

export const getNetworksNetworkIdSmDevicesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      fields: v.string(),
      wifiMacs: v.string(),
      serials: v.string(),
      ids: v.string(),
      scope: v.string(),
      batchSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      batchToken: v.string(),
    }),
  ),
  response: v.object({}),
})

export const putNetworksNetworkIdSmDevicesCheckinHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        ids: v.pipe(v.string(), v.description('The ids of the devices to be checked-in.')),
        scope: v.pipe(
          v.string(),
          v.description(
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
          ),
        ),
        serials: v.pipe(v.string(), v.description('The serials of the devices to be checked-in.')),
        wifiMacs: v.pipe(
          v.string(),
          v.description('The wifiMacs of the devices to be checked-in.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ ids: '"1284392014819"' }] }),
  ),
  response: v.object({}),
})

export const putNetworksNetworkIdSmDevicesTagsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      ids: v.optional(v.pipe(v.string(), v.description('The ids of the devices to be modified.'))),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
          ),
        ),
      ),
      serials: v.optional(
        v.pipe(v.string(), v.description('The serials of the devices to be modified.')),
      ),
      tags: v.pipe(v.string(), v.description('The tags to be added, deleted, or updated.')),
      updateAction: v.pipe(
        v.string(),
        v.description(
          'One of add, delete, or update. Only devices that have been modified will be returned.',
        ),
      ),
      wifiMacs: v.optional(
        v.pipe(v.string(), v.description('The wifiMacs of the devices to be modified.')),
      ),
    }),
    v.metadata({
      examples: [{ scope: 'withAny, old_tag', tags: 'tag1,tag2', updateAction: 'add' }],
    }),
  ),
  response: v.object({}),
})

export const postNetworksNetworkIdSmDevicesDeviceIdUnenrollHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdSmProfilesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdSmTargetGroupsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      withDetails: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdSmTargetGroupsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of this target group')),
        scope: v.pipe(
          v.string(),
          v.description(
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), targetGroupId: v.string() }),
  query: v.partial(
    v.object({
      withDetails: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({}),
})

export const putNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), targetGroupId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of this target group')),
        scope: v.pipe(
          v.string(),
          v.description(
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
    }),
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), targetGroupId: v.string() }),
})

export const getNetworksNetworkIdSmUserUserIdDeviceProfilesHandler = defineHandler({
  param: v.object({ networkId: v.string(), userId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmUserUserIdSoftwaresHandler = defineHandler({
  param: v.object({ networkId: v.string(), userId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmUsersHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({ ids: v.string(), usernames: v.string(), emails: v.string(), scope: v.string() }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmDeviceIdCellularUsageHistoryHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmDeviceIdCertsHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmDeviceIdDeviceProfilesHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmDeviceIdNetworkAdaptersHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmDeviceIdRestrictionsHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmDeviceIdSecurityCentersHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmDeviceIdSoftwaresHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmDeviceIdWlanListsHandler = defineHandler({
  param: v.object({ networkId: v.string(), deviceId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSnmpSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdSplashLoginAttemptsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      ssidNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
          v.literal(8),
          v.literal(9),
          v.literal(10),
          v.literal(11),
          v.literal(12),
          v.literal(13),
          v.literal(14),
        ]),
      ),
      loginIdentifier: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdSplitHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdSsidsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSsidsNumberHandler = defineHandler({
  param: v.object({ networkId: v.string(), number: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSsidsNumberHandler = defineHandler({
  param: v.object({ networkId: v.string(), number: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        apTagsAndVlanIds: v.pipe(
          v.array(
            v.partial(
              v.object({
                tags: v.pipe(v.string(), v.description('Comma-separated list of AP tags')),
                vlanId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Numerical identifier that is assigned to the VLAN'),
                ),
              }),
            ),
          ),
          v.description(
            "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          ),
        ),
        authMode: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
          ),
        ),
        availabilityTags: v.pipe(
          v.array(v.string()),
          v.description(
            'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
          ),
        ),
        availableOnAllAps: v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
          ),
        ),
        bandSelection: v.pipe(
          v.string(),
          v.description(
            "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
          ),
        ),
        concentratorNetworkId: v.pipe(
          v.string(),
          v.description(
            "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
          ),
        ),
        defaultVlanId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          ),
        ),
        disassociateClientsOnVpnFailover: v.pipe(
          v.boolean(),
          v.description(
            "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
          ),
        ),
        enabled: v.pipe(v.boolean(), v.description('Whether or not the SSID is enabled')),
        encryptionMode: v.pipe(
          v.picklist(['wep', 'wpa']),
          v.description(
            "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
          ),
        ),
        enterpriseAdminAccess: v.pipe(
          v.picklist(['access disabled', 'access enabled']),
          v.description(
            "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
          ),
        ),
        ipAssignmentMode: v.pipe(
          v.string(),
          v.description(
            "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
          ),
        ),
        lanIsolationEnabled: v.pipe(
          v.boolean(),
          v.description(
            "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
          ),
        ),
        minBitrate: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the SSID')),
        perClientBandwidthLimitDown: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The download bandwidth limit in Kbps. (0 represents no limit.)'),
        ),
        perClientBandwidthLimitUp: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The upload bandwidth limit in Kbps. (0 represents no limit.)'),
        ),
        psk: v.pipe(
          v.string(),
          v.description(
            "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
          ),
        ),
        radiusAccountingEnabled: v.pipe(
          v.boolean(),
          v.description(
            "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          ),
        ),
        radiusAccountingServers: v.pipe(
          v.array(
            v.object({
              host: v.pipe(
                v.string(),
                v.description('IP address to which the APs will send RADIUS accounting messages'),
              ),
              port: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Port on the RADIUS server that is listening for accounting messages',
                  ),
                ),
              ),
              secret: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Shared key used to authenticate messages between the APs and RADIUS server',
                  ),
                ),
              ),
            }),
          ),
          v.description(
            "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
          ),
        ),
        radiusAttributeForGroupPolicies: v.pipe(
          v.string(),
          v.description(
            "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
          ),
        ),
        radiusCoaEnabled: v.pipe(
          v.boolean(),
          v.description(
            'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
          ),
        ),
        radiusFailoverPolicy: v.pipe(
          v.picklist(['Allow access', 'Deny access']),
          v.description(
            "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
          ),
        ),
        radiusLoadBalancingPolicy: v.pipe(
          v.picklist(['Round robin', 'Strict priority order']),
          v.description(
            "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
          ),
        ),
        radiusOverride: v.pipe(
          v.boolean(),
          v.description(
            "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
          ),
        ),
        radiusServers: v.pipe(
          v.array(
            v.object({
              host: v.pipe(v.string(), v.description('IP address of your RADIUS server')),
              port: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('UDP port the RADIUS server listens on for Access-requests'),
                ),
              ),
              secret: v.optional(v.pipe(v.string(), v.description('RADIUS client shared secret'))),
            }),
          ),
          v.description(
            "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          ),
        ),
        secondaryConcentratorNetworkId: v.pipe(
          v.string(),
          v.description(
            "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
          ),
        ),
        splashPage: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
          ),
        ),
        useVlanTagging: v.pipe(
          v.boolean(),
          v.description(
            "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          ),
        ),
        visible: v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
          ),
        ),
        vlanId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
          ),
        ),
        walledGardenEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
          ),
        ),
        walledGardenRanges: v.pipe(
          v.string(),
          v.description(
            "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
          ),
        ),
        wpaEncryptionMode: v.pipe(
          v.picklist([
            'WPA1 and WPA2',
            'WPA1 only',
            'WPA2 only',
            'WPA3 Transition Mode',
            'WPA3 only',
          ]),
          v.description(
            "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ enabled: true, name: 'My SSID' }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSsidsNumberL3FirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string(), number: v.string() }),
  response: v.array(v.object({})),
})

export const putNetworksNetworkIdSsidsNumberL3FirewallRulesHandler = defineHandler({
  param: v.object({ networkId: v.string(), number: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        allowLanAccess: v.pipe(
          v.boolean(),
          v.description(
            'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
          ),
        ),
        rules: v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
            }),
          ),
          v.description(
            'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSsidsNumberSplashSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string(), number: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSsidsNumberSplashSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string(), number: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        splashUrl: v.pipe(
          v.string(),
          v.description(
            "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
          ),
        ),
        useSplashUrl: v.pipe(
          v.boolean(),
          v.description(
            "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ splashUrl: 'https://www.custom_splash_url.com', useSplashUrl: true }],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdStaticRoutesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdStaticRoutesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      gatewayIp: v.pipe(v.string(), v.description('The gateway IP (next hop) of the static route')),
      name: v.pipe(v.string(), v.description('The name of the new static route')),
      subnet: v.pipe(v.string(), v.description('The subnet of the static route')),
    }),
    v.metadata({
      examples: [{ gatewayIp: '1.2.3.5', name: 'My route', subnet: '192.168.1.0/24' }],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), staticRouteId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), staticRouteId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(v.boolean(), v.description('The enabled state of the static route')),
        fixedIpAssignments: v.pipe(
          v.partial(v.object({})),
          v.description(
            'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
          ),
        ),
        gatewayIp: v.pipe(
          v.string(),
          v.description('The gateway IP (next hop) of the static route'),
        ),
        name: v.pipe(v.string(), v.description('The name of the static route')),
        reservedIpRanges: v.pipe(
          v.array(
            v.object({
              comment: v.pipe(v.string(), v.description('A text comment for the reserved range')),
              end: v.pipe(v.string(), v.description('The last IP in the reserved range')),
              start: v.pipe(v.string(), v.description('The first IP in the reserved range')),
            }),
          ),
          v.description('The DHCP reserved IP ranges on the static route'),
        ),
        subnet: v.pipe(v.string(), v.description('The subnet of the static route')),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdStaticRoutesStaticRouteIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), staticRouteId: v.string() }),
})

export const postNetworksNetworkIdSwapWarmSpareHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const getNetworksNetworkIdSwitchLinkAggregationsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdSwitchLinkAggregationsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        switchPorts: v.pipe(
          v.array(
            v.object({
              portId: v.pipe(
                v.string(),
                v.description(
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                ),
              ),
              serial: v.pipe(v.string(), v.description('Serial number of the switch.')),
            }),
          ),
          v.description(
            'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        ),
        switchProfilePorts: v.pipe(
          v.array(
            v.object({
              portId: v.pipe(
                v.string(),
                v.description(
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                ),
              ),
              profile: v.pipe(v.string(), v.description('Profile identifier.')),
            }),
          ),
          v.description(
            'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), linkAggregationId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        switchPorts: v.pipe(
          v.array(
            v.object({
              portId: v.pipe(
                v.string(),
                v.description(
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                ),
              ),
              serial: v.pipe(v.string(), v.description('Serial number of the switch.')),
            }),
          ),
          v.description(
            'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        ),
        switchProfilePorts: v.pipe(
          v.array(
            v.object({
              portId: v.pipe(
                v.string(),
                v.description(
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                ),
              ),
              profile: v.pipe(v.string(), v.description('Profile identifier.')),
            }),
          ),
          v.description(
            'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), linkAggregationId: v.string() }),
})

export const getNetworksNetworkIdSwitchPortSchedulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdSwitchPortSchedulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The name for your port schedule. Required')),
      portSchedule: v.optional(
        v.pipe(
          v.partial(
            v.object({
              friday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Friday.'),
              ),
              monday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Monday.'),
              ),
              saturday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Saturday.'),
              ),
              sunday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Sunday.'),
              ),
              thursday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Thursday.'),
              ),
              tuesday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Tuesday.'),
              ),
              wednesday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Wednesday.'),
              ),
            }),
          ),
          v.description(
            "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
          ),
        ),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const putNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), portScheduleId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name for your port schedule.')),
        portSchedule: v.pipe(
          v.partial(
            v.object({
              friday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Friday.'),
              ),
              monday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Monday.'),
              ),
              saturday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Saturday.'),
              ),
              sunday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Sunday.'),
              ),
              thursday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Thursday.'),
              ),
              tuesday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Tuesday.'),
              ),
              wednesday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Wednesday.'),
              ),
            }),
          ),
          v.description(
            "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), portScheduleId: v.string() }),
})

export const getNetworksNetworkIdSwitchSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSwitchSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        powerExceptions: v.pipe(
          v.array(
            v.object({
              powerType: v.pipe(
                v.picklist(['combined', 'redundant', 'useNetworkSetting']),
                v.description('Per switch exception (combined, redundant, useNetworkSetting)'),
              ),
              serial: v.pipe(v.string(), v.description('Serial number of the switch')),
            }),
          ),
          v.description('Exceptions on a per switch basis to "useCombinedPower"'),
        ),
        useCombinedPower: v.pipe(
          v.boolean(),
          v.description(
            'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
          ),
        ),
        vlan: v.pipe(v.pipe(v.number(), v.integer()), v.description('Management VLAN')),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSwitchSettingsMtuHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSwitchSettingsMtuHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        defaultMtuSize: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('MTU size for the entire network. Default value is 9578.'),
        ),
        overrides: v.pipe(
          v.array(
            v.object({
              mtuSize: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('MTU size for the switches or switch profiles.'),
              ),
              switchProfiles: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'List of switch profile IDs. Applicable only for template network.',
                  ),
                ),
              ),
              switches: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description('List of switch serials. Applicable only for switch network.'),
                ),
              ),
            }),
          ),
          v.description(
            'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSwitchSettingsMulticastHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSwitchSettingsMulticastHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        defaultSettings: v.pipe(
          v.partial(
            v.object({
              floodUnknownMulticastTrafficEnabled: v.pipe(
                v.boolean(),
                v.description('Flood unknown multicast traffic setting for entire network'),
              ),
              igmpSnoopingEnabled: v.pipe(
                v.boolean(),
                v.description('IGMP snooping setting for entire network'),
              ),
            }),
          ),
          v.description(
            'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
          ),
        ),
        overrides: v.pipe(
          v.array(
            v.object({
              floodUnknownMulticastTrafficEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
                ),
              ),
              igmpSnoopingEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'IGMP snooping setting for switches, switch stacks or switch profiles',
                ),
              ),
              stacks: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description('List of switch stack ids for non-template network'),
                ),
              ),
              switchProfiles: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description('List of switch profiles ids for template network'),
                ),
              ),
              switches: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description('List of switch serials for non-template network'),
                ),
              ),
            }),
          ),
          v.description(
            'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdSwitchSettingsQosRulesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      dscp: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0'),
        ),
      ),
      dstPort: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          ),
        ),
      ),
      dstPortRange: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          ),
        ),
      ),
      protocol: v.optional(
        v.pipe(
          v.picklist(['ANY', 'TCP', 'UDP']),
          v.description(
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
          ),
        ),
      ),
      srcPort: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          ),
        ),
      ),
      srcPortRange: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          ),
        ),
      ),
      vlan: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The VLAN of the incoming packet. A null value will match any VLAN.'),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesOrderHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSwitchSettingsQosRulesOrderHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      ruleIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
        ),
      ),
    }),
    v.metadata({ examples: [{ ruleIds: ['1284392014819', '2983092129865'] }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), qosRuleId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), qosRuleId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        dscp: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
          ),
        ),
        dstPort: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          ),
        ),
        dstPortRange: v.pipe(
          v.string(),
          v.description(
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          ),
        ),
        protocol: v.pipe(
          v.picklist(['ANY', 'TCP', 'UDP']),
          v.description(
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
          ),
        ),
        srcPort: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          ),
        ),
        srcPortRange: v.pipe(
          v.string(),
          v.description(
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          ),
        ),
        vlan: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The VLAN of the incoming packet. A null value will match any VLAN.'),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), qosRuleId: v.string() }),
})

export const getNetworksNetworkIdSwitchSettingsStormControlHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdSwitchSettingsStormControlHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        broadcastThreshold: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
          ),
        ),
        multicastThreshold: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
          ),
        ),
        unknownUnicastThreshold: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ broadcastThreshold: 30, multicastThreshold: 30, unknownUnicastThreshold: 30 }],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSwitchStacksHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdSwitchStacksHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the new stack')),
      serials: v.pipe(
        v.array(v.string()),
        v.description('An array of switch serials to be added into the new stack'),
      ),
    }),
    v.metadata({
      examples: [{ name: 'A cool stack', serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'] }],
    }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSwitchStacksSwitchStackIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), switchStackId: v.string() }),
  response: v.object({}),
})

export const deleteNetworksNetworkIdSwitchStacksSwitchStackIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), switchStackId: v.string() }),
})

export const postNetworksNetworkIdSwitchStacksSwitchStackIdAddHandler = defineHandler({
  param: v.object({ networkId: v.string(), switchStackId: v.string() }),
  json: v.pipe(
    v.object({ serial: v.pipe(v.string(), v.description('The serial of the switch to be added')) }),
    v.metadata({ examples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
  ),
  response: v.object({}),
})

export const postNetworksNetworkIdSwitchStacksSwitchStackIdRemoveHandler = defineHandler({
  param: v.object({ networkId: v.string(), switchStackId: v.string() }),
  json: v.pipe(
    v.object({
      serial: v.pipe(v.string(), v.description('The serial of the switch to be removed')),
    }),
    v.metadata({ examples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSyslogServersHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const putNetworksNetworkIdSyslogServersHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      servers: v.pipe(
        v.array(
          v.object({
            host: v.pipe(v.string(), v.description('The IP address of the syslog server')),
            port: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The port of the syslog server'),
            ),
            roles: v.pipe(
              v.array(v.string()),
              v.description(
                "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
              ),
            ),
          }),
        ),
        v.description('A list of the syslog servers for this network'),
      ),
    }),
    v.metadata({
      examples: [
        { servers: [{ host: '1.2.3.4', port: 443, roles: ['Wireless event log', 'URLs'] }] },
      ],
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdTrafficHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      deviceType: v.picklist(['appliance', 'combined', 'switch', 'wireless']),
    }),
  ),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdUnbindHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
})

export const getNetworksNetworkIdUplinkSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdUplinkSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        bandwidthLimits: v.pipe(
          v.partial(
            v.object({
              cellular: v.pipe(
                v.partial(
                  v.object({
                    limitDown: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                    limitUp: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                  }),
                ),
                v.description("The bandwidth settings for the 'cellular' uplink"),
              ),
              wan1: v.pipe(
                v.partial(
                  v.object({
                    limitDown: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                    limitUp: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                  }),
                ),
                v.description("The bandwidth settings for the 'wan1' uplink"),
              ),
              wan2: v.pipe(
                v.partial(
                  v.object({
                    limitDown: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                    limitUp: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                  }),
                ),
                v.description("The bandwidth settings for the 'wan2' uplink"),
              ),
            }),
          ),
          v.description(
            'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdVlansHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdVlansHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      applianceIp: v.pipe(v.string(), v.description('The local IP of the appliance on the VLAN')),
      groupPolicyId: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the desired group policy to apply to the VLAN'),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The VLAN ID of the new VLAN (must be between 1 and 4094)'),
      ),
      name: v.pipe(v.string(), v.description('The name of the new VLAN')),
      subnet: v.pipe(v.string(), v.description('The subnet of the VLAN')),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), vlanId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), vlanId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        applianceIp: v.pipe(v.string(), v.description('The local IP of the appliance on the VLAN')),
        dhcpBootFilename: v.pipe(v.string(), v.description('DHCP boot option for boot filename')),
        dhcpBootNextServer: v.pipe(
          v.string(),
          v.description(
            'DHCP boot option to direct boot clients to the server to load the boot file from',
          ),
        ),
        dhcpBootOptionsEnabled: v.pipe(
          v.boolean(),
          v.description('Use DHCP boot options specified in other properties'),
        ),
        dhcpHandling: v.pipe(
          v.picklist([
            'Do not respond to DHCP requests',
            'Relay DHCP to another server',
            'Run a DHCP server',
          ]),
          v.description(
            "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
          ),
        ),
        dhcpLeaseTime: v.pipe(
          v.picklist(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours']),
          v.description(
            "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
          ),
        ),
        dhcpOptions: v.pipe(
          v.array(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'The code for the DHCP option. This should be an integer between 2 and 254.',
                ),
              ),
              type: v.pipe(
                v.picklist(['hex', 'integer', 'ip', 'text']),
                v.description(
                  "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
                ),
              ),
              value: v.pipe(v.string(), v.description('The value for the DHCP option')),
            }),
          ),
          v.description(
            'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
          ),
        ),
        dhcpRelayServerIps: v.pipe(
          v.array(v.string()),
          v.description('The IPs of the DHCP servers that DHCP requests should be relayed to'),
        ),
        dnsNameservers: v.pipe(
          v.string(),
          v.description(
            'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
          ),
        ),
        fixedIpAssignments: v.pipe(
          v.partial(v.object({})),
          v.description(
            'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
          ),
        ),
        groupPolicyId: v.pipe(
          v.string(),
          v.description('The id of the desired group policy to apply to the VLAN'),
        ),
        name: v.pipe(v.string(), v.description('The name of the VLAN')),
        reservedIpRanges: v.pipe(
          v.array(
            v.object({
              comment: v.pipe(v.string(), v.description('A text comment for the reserved range')),
              end: v.pipe(v.string(), v.description('The last IP in the reserved range')),
              start: v.pipe(v.string(), v.description('The first IP in the reserved range')),
            }),
          ),
          v.description('The DHCP reserved IP ranges on the VLAN'),
        ),
        subnet: v.pipe(v.string(), v.description('The subnet of the VLAN')),
        vpnNatSubnet: v.pipe(
          v.string(),
          v.description(
            'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdVlansVlanIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), vlanId: v.string() }),
})

export const getNetworksNetworkIdVlansEnabledStateHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdVlansEnabledStateHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
        ),
      ),
    }),
    v.metadata({ examples: [{ enabled: true }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdWarmSpareSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdWarmSpareSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Enable warm spare')),
      spareSerial: v.optional(
        v.pipe(v.string(), v.description('Serial number of the warm spare appliance')),
      ),
      uplinkMode: v.optional(
        v.pipe(v.string(), v.description('Uplink mode, either virtual or public')),
      ),
      virtualIp1: v.optional(v.pipe(v.string(), v.description('The WAN 1 shared IP'))),
      virtualIp2: v.optional(v.pipe(v.string(), v.description('The WAN 2 shared IP'))),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdWirelessRfProfilesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  query: v.partial(
    v.object({
      includeTemplateProfiles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const postNetworksNetworkIdWirelessRfProfilesHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.object({
      apBandSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              bandOperationMode: v.pipe(
                v.picklist(['2.4ghz', '5ghz', 'dual']),
                v.description("Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual."),
              ),
              bandSteeringEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'Steers client to most open band. Can be either true or false. Defaults to true.',
                ),
              ),
            }),
          ),
          v.description("Settings that will be enabled if selectionType is set to 'ap'."),
        ),
      ),
      bandSelectionType: v.pipe(
        v.picklist(['ap', 'ssid']),
        v.description(
          "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
        ),
      ),
      clientBalancingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Steers client to best available access point. Can be either true or false. Defaults to true.',
          ),
        ),
      ),
      fiveGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              channelWidth: v.pipe(
                v.string(),
                v.description(
                  "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
                ),
              ),
              maxPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                ),
              ),
              minBitrate: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
                ),
              ),
              minPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
                ),
              ),
              rxsop: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                ),
              ),
              validAutoChannels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
                ),
              ),
            }),
          ),
          v.description('Settings related to 5Ghz band'),
        ),
      ),
      minBitrateType: v.optional(
        v.pipe(
          v.picklist(['band', 'ssid']),
          v.description("Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band."),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the new profile. Must be unique. This param is required on creation.',
        ),
      ),
      twoFourGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              axEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
                ),
              ),
              maxPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                ),
              ),
              minBitrate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
                ),
              ),
              minPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
                ),
              ),
              rxsop: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                ),
              ),
              validAutoChannels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
                ),
              ),
            }),
          ),
          v.description('Settings related to 2.4Ghz band'),
        ),
      ),
    }),
    v.metadata({ examples: [{}] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), rfProfileId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), rfProfileId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        apBandSettings: v.pipe(
          v.partial(
            v.object({
              bandOperationMode: v.pipe(
                v.picklist(['2.4ghz', '5ghz', 'dual']),
                v.description("Choice between 'dual', '2.4ghz' or '5ghz'."),
              ),
              bandSteeringEnabled: v.pipe(
                v.boolean(),
                v.description('Steers client to most open band. Can be either true or false.'),
              ),
            }),
          ),
          v.description("Settings that will be enabled if selectionType is set to 'ap'."),
        ),
        bandSelectionType: v.pipe(
          v.picklist(['ap', 'ssid']),
          v.description("Band selection can be set to either 'ssid' or 'ap'."),
        ),
        clientBalancingEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Steers client to best available access point. Can be either true or false.',
          ),
        ),
        fiveGhzSettings: v.pipe(
          v.partial(
            v.object({
              channelWidth: v.pipe(
                v.string(),
                v.description(
                  "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
                ),
              ),
              maxPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                ),
              ),
              minBitrate: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
                ),
              ),
              minPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                ),
              ),
              rxsop: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                ),
              ),
              validAutoChannels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
                ),
              ),
            }),
          ),
          v.description('Settings related to 5Ghz band'),
        ),
        minBitrateType: v.pipe(
          v.picklist(['band', 'ssid']),
          v.description("Minimum bitrate can be set to either 'band' or 'ssid'."),
        ),
        name: v.pipe(v.string(), v.description('The name of the new profile. Must be unique.')),
        twoFourGhzSettings: v.pipe(
          v.partial(
            v.object({
              axEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
                ),
              ),
              maxPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                ),
              ),
              minBitrate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                ),
              ),
              minPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                ),
              ),
              rxsop: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                ),
              ),
              validAutoChannels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
                ),
              ),
            }),
          ),
          v.description('Settings related to 2.4Ghz band'),
        ),
      }),
    ),
    v.metadata({ examples: [{}] }),
  ),
  response: v.object({}),
})

export const deleteNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler = defineHandler({
  param: v.object({ networkId: v.string(), rfProfileId: v.string() }),
})

export const getNetworksNetworkIdWirelessSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  response: v.object({}),
})

export const putNetworksNetworkIdWirelessSettingsHandler = defineHandler({
  param: v.object({ networkId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        ipv6BridgeEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
          ),
        ),
        ledLightsOn: v.pipe(
          v.boolean(),
          v.description(
            'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
          ),
        ),
        locationAnalyticsEnabled: v.pipe(
          v.boolean(),
          v.description('Toggle for enabling or disabling location analytics for your network'),
        ),
        meshingEnabled: v.pipe(
          v.boolean(),
          v.description('Toggle for enabling or disabling meshing in a network'),
        ),
        upgradeStrategy: v.pipe(
          v.picklist(['minimizeClientDowntime', 'minimizeUpgradeTime']),
          v.description(
            "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const putNetworksNetworkIdSmDevicesLockHandler = defineHandler({
  param: v.object({ network_id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        ids: v.pipe(v.string(), v.description('The ids of the devices to be locked.')),
        pin: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
          ),
        ),
        scope: v.pipe(
          v.string(),
          v.description(
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
          ),
        ),
        serials: v.pipe(v.string(), v.description('The serials of the devices to be locked.')),
        wifiMacs: v.pipe(v.string(), v.description('The wifiMacs of the devices to be locked.')),
      }),
    ),
    v.metadata({ examples: [{ ids: '"1284392014819"' }] }),
  ),
  response: v.object({}),
})

export const getNetworksNetworkIdSmIdConnectivityHandler = defineHandler({
  param: v.object({ network_id: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmIdDesktopLogsHandler = defineHandler({
  param: v.object({ network_id: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmIdDeviceCommandLogsHandler = defineHandler({
  param: v.object({ network_id: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getNetworksNetworkIdSmIdPerformanceHistoryHandler = defineHandler({
  param: v.object({ network_id: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getOrganizationsHandler = defineHandler({ response: v.array(v.object({})) })

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdActionBatchesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(v.object({ status: v.picklist(['completed', 'failed', 'pending']) })),
  response: v.array(v.object({})),
})

export const postOrganizationsOrganizationIdActionBatchesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      actions: v.pipe(
        v.array(
          v.object({
            body: v.pipe(
              v.optional(v.partial(v.object({})), {}),
              v.description('The body of the action'),
            ),
            operation: v.pipe(v.string(), v.description('The operation to be used')),
            resource: v.pipe(
              v.string(),
              v.description('Unique identifier for the resource to be acted on'),
            ),
          }),
        ),
        v.description(
          "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
        ),
      ),
      confirmed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
          ),
        ),
      ),
      synchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
          ),
        ),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const putOrganizationsOrganizationIdActionBatchesActionBatchIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), actionBatchId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        confirmed: v.pipe(
          v.boolean(),
          v.description(
            'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
          ),
        ),
        synchronous: v.pipe(
          v.boolean(),
          v.description(
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ confirmed: true, synchronous: false }] }),
  ),
  response: v.object({}),
})

export const deleteOrganizationsOrganizationIdActionBatchesActionBatchIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), actionBatchId: v.string() }),
})

export const getOrganizationsOrganizationIdAdminsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(v.object({})),
})

export const postOrganizationsOrganizationIdAdminsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      authenticationMethod: v.optional(
        v.pipe(
          v.picklist(['Cisco SecureX Sign-On', 'Email']),
          v.description(
            "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
          ),
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          'The email of the dashboard administrator. This attribute can not be updated.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the dashboard administrator')),
      networks: v.optional(
        v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description('The privilege of the dashboard administrator on the network'),
              ),
              id: v.pipe(v.string(), v.description('The network ID')),
            }),
          ),
          v.description('The list of networks that the dashboard administrator has privileges on'),
        ),
      ),
      orgAccess: v.pipe(
        v.picklist(['enterprise', 'full', 'none', 'read-only']),
        v.description(
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description('The privilege of the dashboard administrator on the tag'),
              ),
              tag: v.pipe(v.string(), v.description('The name of the tag')),
            }),
          ),
          v.description('The list of tags that the dashboard administrator has privileges on'),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          email: 'miles@meraki.com',
          name: 'Miles Meraki',
          orgAccess: 'none',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  ),
  response: v.object({}),
})

export const putOrganizationsOrganizationIdAdminsAdminIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), adminId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the dashboard administrator')),
        networks: v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description('The privilege of the dashboard administrator on the network'),
              ),
              id: v.pipe(v.string(), v.description('The network ID')),
            }),
          ),
          v.description('The list of networks that the dashboard administrator has privileges on'),
        ),
        orgAccess: v.pipe(
          v.picklist(['enterprise', 'full', 'none', 'read-only']),
          v.description(
            "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
          ),
        ),
        tags: v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description('The privilege of the dashboard administrator on the tag'),
              ),
              tag: v.pipe(v.string(), v.description('The name of the tag')),
            }),
          ),
          v.description('The list of tags that the dashboard administrator has privileges on'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        { name: 'Miles Meraki', orgAccess: 'none', tags: [{ access: 'read-only', tag: 'west' }] },
      ],
    }),
  ),
  response: v.object({}),
})

export const deleteOrganizationsOrganizationIdAdminsAdminIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), adminId: v.string() }),
})

export const getOrganizationsOrganizationIdApiRequestsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
      adminId: v.string(),
      path: v.string(),
      method: v.string(),
      responseCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sourceIp: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getOrganizationsOrganizationIdApiRequestsOverviewHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  response: v.object({}),
})

export const postOrganizationsOrganizationIdClaimHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        licenses: v.pipe(
          v.array(
            v.object({
              key: v.pipe(v.string(), v.description('The key of the license')),
              mode: v.optional(
                v.pipe(
                  v.picklist(['addDevices', 'renew']),
                  v.description(
                    "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  ),
                ),
              ),
            }),
          ),
          v.description('The licenses that should be claimed'),
        ),
        orders: v.pipe(
          v.array(v.string()),
          v.description('The numbers of the orders that should be claimed'),
        ),
        serials: v.pipe(
          v.array(v.string()),
          v.description('The serials of the devices that should be claimed'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
          orders: ['4CXXXXXXX'],
          serials: ['Q234-ABCD-5678'],
        },
      ],
    }),
  ),
  response: v.object({}),
})

export const postOrganizationsOrganizationIdCloneHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({ name: v.pipe(v.string(), v.description('The name of the new organization')) }),
    v.metadata({ examples: [{ name: 'My organization' }] }),
  ),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdConfigTemplatesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(v.object({})),
})

export const deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdHandler =
  defineHandler({ param: v.object({ organizationId: v.string(), configTemplateId: v.string() }) })

export const getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesHandler =
  defineHandler({
    param: v.object({ organizationId: v.string(), configTemplateId: v.string() }),
    response: v.array(v.object({})),
  })

export const getOrganizationsOrganizationIdConfigurationChangesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
      networkId: v.string(),
      adminId: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getOrganizationsOrganizationIdDeviceStatusesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(v.object({})),
})

export const getOrganizationsOrganizationIdDevicesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
      configurationUpdatedAfter: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(v.object({})),
})

export const postOrganizationsOrganizationIdInsightMonitoredMediaServersHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      address: v.pipe(
        v.string(),
        v.description('The IP address (IPv4 only) or hostname of the media server to monitor'),
      ),
      name: v.pipe(v.string(), v.description('The name of the VoIP provider')),
    }),
    v.metadata({ examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] }),
  ),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: v.object({ organizationId: v.string(), monitoredMediaServerId: v.string() }),
    response: v.object({}),
  })

export const putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: v.object({ organizationId: v.string(), monitoredMediaServerId: v.string() }),
    json: v.pipe(
      v.partial(
        v.object({
          address: v.pipe(
            v.string(),
            v.description('The IP address (IPv4 only) or hostname of the media server to monitor'),
          ),
          name: v.pipe(v.string(), v.description('The name of the VoIP provider')),
        }),
      ),
      v.metadata({ examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] }),
    ),
    response: v.object({}),
  })

export const deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler =
  defineHandler({
    param: v.object({ organizationId: v.string(), monitoredMediaServerId: v.string() }),
  })

export const getOrganizationsOrganizationIdInventoryHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      includeLicenseInfo: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.object({})),
})

export const getOrganizationsOrganizationIdLicenseStateHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdLicensesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
      deviceSerial: v.string(),
      networkId: v.string(),
      state: v.picklist([
        'active',
        'expired',
        'expiring',
        'recentlyQueued',
        'unused',
        'unusedActive',
      ]),
    }),
  ),
  response: v.array(v.object({})),
})

export const postOrganizationsOrganizationIdLicensesAssignSeatsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      licenseId: v.pipe(v.string(), v.description('The ID of the SM license to assign seats from')),
      networkId: v.pipe(
        v.string(),
        v.description('The ID of the SM network to assign the seats to'),
      ),
      seatCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
        ),
      ),
    }),
    v.metadata({ examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] }),
  ),
  response: v.object({}),
})

export const postOrganizationsOrganizationIdLicensesMoveSeatsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      destOrganizationId: v.pipe(
        v.string(),
        v.description('The ID of the organization to move the SM seats to'),
      ),
      licenseId: v.pipe(
        v.string(),
        v.description('The ID of the SM license to move the seats from'),
      ),
      seatCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
        ),
      ),
    }),
    v.metadata({ examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }] }),
  ),
  response: v.object({}),
})

export const postOrganizationsOrganizationIdLicensesRenewSeatsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      licenseIdToRenew: v.pipe(
        v.string(),
        v.description(
          'The ID of the SM license to renew. This license must already be assigned to an SM network',
        ),
      ),
      unusedLicenseId: v.pipe(
        v.string(),
        v.description(
          "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
        ),
      ),
    }),
    v.metadata({ examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
  ),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdLicensesLicenseIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), licenseId: v.string() }),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdNetworksHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(v.object({ configTemplateId: v.string() })),
  response: v.array(v.object({})),
})

export const postOrganizationsOrganizationIdNetworksHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      copyFromNetworkId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
          ),
        ),
      ),
      disableMyMerakiCom: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
          ),
        ),
      ),
      disableRemoteStatusPage: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
          ),
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the new network')),
      tags: v.optional(
        v.pipe(
          v.string(),
          v.description('A space-separated list of tags to be applied to the network'),
        ),
      ),
      timeZone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
          ),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
        ),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const postOrganizationsOrganizationIdNetworksCombineHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      enrollmentString: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
          ),
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the combined network')),
      networkIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
        ),
      ),
    }),
    v.metadata({ examples: [{ name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] }] }),
  ),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdOpenapiSpecHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdSamlRolesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(v.object({})),
})

export const postOrganizationsOrganizationIdSamlRolesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      networks: v.optional(
        v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description('The privilege of the SAML administrator on the network'),
              ),
              id: v.pipe(v.string(), v.description('The network ID')),
            }),
          ),
          v.description('The list of networks that the SAML administrator has privileges on'),
        ),
      ),
      orgAccess: v.pipe(
        v.string(),
        v.description('The privilege of the SAML administrator on the organization'),
      ),
      role: v.pipe(v.string(), v.description('The role of the SAML administrator')),
      tags: v.optional(
        v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description('The privilege of the SAML administrator on the tag'),
              ),
              tag: v.pipe(v.string(), v.description('The name of the tag')),
            }),
          ),
          v.description('The list of tags that the SAML administrator has privleges on'),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          networks: [{ access: 'full', id: 'N_24329156' }],
          orgAccess: 'none',
          role: 'myrole',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  ),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), samlRoleId: v.string() }),
  response: v.object({}),
})

export const putOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), samlRoleId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        networks: v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description('The privilege of the SAML administrator on the network'),
              ),
              id: v.pipe(v.string(), v.description('The network ID')),
            }),
          ),
          v.description('The list of networks that the SAML administrator has privileges on'),
        ),
        orgAccess: v.pipe(
          v.string(),
          v.description('The privilege of the SAML administrator on the organization'),
        ),
        role: v.pipe(v.string(), v.description('The role of the SAML administrator')),
        tags: v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description('The privilege of the SAML administrator on the tag'),
              ),
              tag: v.pipe(v.string(), v.description('The name of the tag')),
            }),
          ),
          v.description('The list of tags that the SAML administrator has privleges on'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          networks: [{ access: 'full', id: 'N_24329156' }],
          orgAccess: 'none',
          tags: [{ access: 'read-only', tag: 'west' }],
        },
      ],
    }),
  ),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdSecurityIntrusionSettingsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.object({}),
})

export const putOrganizationsOrganizationIdSecurityIntrusionSettingsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      whitelistedRules: v.pipe(
        v.array(
          v.object({
            message: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                ),
              ),
            ),
            ruleId: v.pipe(
              v.string(),
              v.description(
                'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
              ),
            ),
          }),
        ),
        v.description('Sets a list of specific SNORT signatures to allow'),
      ),
    }),
    v.metadata({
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
  ),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdSecurityEventsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      perPage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startingAfter: v.string(),
      endingBefore: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getOrganizationsOrganizationIdSnmpHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.object({}),
})

export const getOrganizationsOrganizationIdThirdPartyVPNPeersHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(v.object({})),
})

export const putOrganizationsOrganizationIdThirdPartyVPNPeersHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.object({
      peers: v.pipe(
        v.array(
          v.object({
            ikeVersion: v.pipe(
              v.optional(v.picklist(['1', '2']), '1'),
              v.description(
                "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
              ),
            ),
            ipsecPolicies: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    childAuthAlgo: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      ),
                    ),
                    childCipherAlgo: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                      ),
                    ),
                    childLifetime: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The lifetime of the Phase 2 SA in seconds.'),
                    ),
                    childPfsGroup: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                      ),
                    ),
                    ikeAuthAlgo: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      ),
                    ),
                    ikeCipherAlgo: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                      ),
                    ),
                    ikeDiffieHellmanGroup: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                      ),
                    ),
                    ikeLifetime: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The lifetime of the Phase 1 SA in seconds.'),
                    ),
                    ikePrfAlgo: v.pipe(
                      v.array(v.picklist(['default', 'prfmd5', 'prfsha1', 'prfsha256'])),
                      v.description(
                        "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                ),
              ),
            ),
            ipsecPoliciesPreset: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                ),
              ),
            ),
            name: v.pipe(v.string(), v.description('The name of the VPN peer')),
            networkTags: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                ),
              ),
            ),
            privateSubnets: v.pipe(
              v.array(v.string()),
              v.description('The list of the private subnets of the VPN peer'),
            ),
            publicIp: v.pipe(v.string(), v.description('The public IP of the VPN peer')),
            remoteId: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                ),
              ),
            ),
            secret: v.pipe(v.string(), v.description('The shared secret with the VPN peer')),
          }),
        ),
        v.description('The list of VPN peers'),
      ),
    }),
    v.metadata({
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
  ),
  response: v.array(v.object({})),
})

export const getOrganizationsOrganizationIdUplinksLossAndLatencyHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      t0: v.string(),
      t1: v.string(),
      timespan: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      uplink: v.picklist(['cellular', 'wan1', 'wan2']),
      ip: v.string(),
    }),
  ),
  response: v.array(v.object({})),
})

export const getOrganizationsOrganizationIdVpnFirewallRulesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(v.object({})),
})

export const putOrganizationsOrganizationIdVpnFirewallRulesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
              srcCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                ),
              ),
              srcPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              syslogEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  ),
                ),
              ),
            }),
          ),
          v.description('An ordered array of the firewall rules (not including the default rule)'),
        ),
        syslogDefaultRule: v.pipe(
          v.boolean(),
          v.description(
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
  response: v.array(v.object({})),
})
