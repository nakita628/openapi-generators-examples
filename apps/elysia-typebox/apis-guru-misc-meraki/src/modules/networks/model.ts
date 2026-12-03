import { t, type UnwrapSchema } from 'elysia'

export const NetworksModel = {
  getNetworkParams: t.Object({ network_id: t.String() }),
  getNetworkResponse200: t.Object({}),
  updateNetworkParams: t.Object({ network_id: t.String() }),
  updateNetworkBody: t.Object(
    {
      disableMyMerakiCom: t.Optional(
        t.Boolean({
          description:
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        }),
      ),
      disableRemoteStatusPage: t.Optional(
        t.Boolean({
          description:
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        }),
      ),
      enrollmentString: t.Optional(
        t.String({
          description:
            'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the network' })),
      tags: t.Optional(
        t.String({ description: 'A space-separated list of tags to be applied to the network' }),
      ),
      timeZone: t.Optional(
        t.String({
          description:
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        }),
      ),
    },
    {
      example: {
        disableMyMerakiCom: false,
        name: 'Main Office',
        tags: ' tag1 tag2 ',
        timeZone: 'America/Los_Angeles',
      },
    },
  ),
  updateNetworkResponse200: t.Object({}),
  deleteNetworkParams: t.Object({ network_id: t.String() }),
  getNetworkAccessPoliciesParams: t.Object({ network_id: t.String() }),
  getNetworkAccessPoliciesResponse200: t.Array(t.Object({})),
  getNetworkAirMarshalParams: t.Object({ network_id: t.String() }),
  getNetworkAirMarshalQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
  }),
  getNetworkAirMarshalResponse200: t.Array(t.Object({})),
  getNetworkAlertSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkAlertSettingsResponse200: t.Object({}),
  updateNetworkAlertSettingsParams: t.Object({ network_id: t.String() }),
  updateNetworkAlertSettingsBody: t.Object(
    {
      alerts: t.Optional(
        t.Array(
          t.Object({
            alertDestinations: t.Optional(
              t.Object(
                {
                  allAdmins: t.Optional(
                    t.Boolean({
                      description:
                        'If true, then all network admins will receive emails for this alert',
                    }),
                  ),
                  emails: t.Optional(
                    t.Array(t.String(), {
                      description: 'A list of emails that will receive information about the alert',
                    }),
                  ),
                  httpServerIds: t.Optional(
                    t.Array(t.String(), {
                      description: 'A list of HTTP server IDs to send a Webhook to for this alert',
                    }),
                  ),
                  snmp: t.Optional(
                    t.Boolean({
                      description:
                        'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                    }),
                  ),
                },
                { description: 'A hash of destinations for this specific alert' },
              ),
            ),
            enabled: t.Optional(
              t.Boolean({ description: 'A boolean depicting if the alert is turned on or off' }),
            ),
            filters: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
                },
              ),
            ),
            type: t.String({ description: 'The type of alert' }),
          }),
          {
            description:
              'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
          },
        ),
      ),
      defaultDestinations: t.Optional(
        t.Object(
          {
            allAdmins: t.Optional(
              t.Boolean({ description: 'If true, then all network admins will receive emails.' }),
            ),
            emails: t.Optional(
              t.Array(t.String(), {
                description: 'A list of emails that will recieve the alert(s).',
              }),
            ),
            httpServerIds: t.Optional(
              t.Array(t.String(), {
                description: 'A list of HTTP server IDs to send a Webhook to',
              }),
            ),
            snmp: t.Optional(
              t.Boolean({
                description:
                  'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
              }),
            ),
          },
          { description: 'The network-wide destinations for all alerts on the network.' },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkAlertSettingsResponse200: t.Object({}),
  getNetworkApplianceFirewallInboundFirewallRulesParams: t.Object({ network_id: t.String() }),
  getNetworkApplianceFirewallInboundFirewallRulesResponse200: t.Object({}),
  updateNetworkApplianceFirewallInboundFirewallRulesParams: t.Object({ network_id: t.String() }),
  updateNetworkApplianceFirewallInboundFirewallRulesBody: t.Object(
    {
      rules: t.Optional(
        t.Array(
          t.Object({
            comment: t.Optional(t.String({ description: 'Description of the rule (optional)' })),
            destCidr: t.String({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: t.UnionEnum(['allow', 'deny'], {
              description: "'allow' or 'deny' traffic specified by this rule",
              default: undefined,
            }),
            protocol: t.UnionEnum(['any', 'icmp', 'icmp6', 'tcp', 'udp'], {
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              default: undefined,
            }),
            srcCidr: t.String({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            }),
            srcPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: t.Optional(
              t.Boolean({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
          {
            description: 'An ordered array of the firewall rules (not including the default rule)',
          },
        ),
      ),
      syslogDefaultRule: t.Optional(
        t.Boolean({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkApplianceFirewallInboundFirewallRulesResponse200: t.Object({}),
  getNetworkAppliancePortsParams: t.Object({ network_id: t.String() }),
  getNetworkAppliancePortsResponse200: t.Array(t.Object({})),
  getNetworkAppliancePortParams: t.Object({ network_id: t.String(), appliancePortId: t.String() }),
  getNetworkAppliancePortResponse200: t.Object({}),
  updateNetworkAppliancePortParams: t.Object({
    network_id: t.String(),
    appliancePortId: t.String(),
  }),
  updateNetworkAppliancePortBody: t.Object(
    {
      accessPolicy: t.Optional(
        t.String({
          description:
            "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
        }),
      ),
      allowedVlans: t.Optional(
        t.String({
          description:
            "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
        }),
      ),
      dropUntaggedTraffic: t.Optional(
        t.Boolean({
          description:
            'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
        }),
      ),
      enabled: t.Optional(t.Boolean({ description: 'The status of the port' })),
      type: t.Optional(t.String({ description: "The type of the port: 'access' or 'trunk'." })),
      vlan: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
        }),
      ),
    },
    {
      example: {
        accessPolicy: 'open',
        dropUntaggedTraffic: false,
        enabled: true,
        type: 'access',
        vlan: 3,
      },
    },
  ),
  updateNetworkAppliancePortResponse200: t.Object({}),
  bindNetworkParams: t.Object({ network_id: t.String() }),
  bindNetworkBody: t.Object(
    {
      autoBind: t.Optional(
        t.Boolean({
          description:
            "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
        }),
      ),
      configTemplateId: t.String({
        description: 'The ID of the template to which the network should be bound.',
      }),
    },
    { example: { autoBind: false, configTemplateId: 'N_23952905' } },
  ),
  getNetworkBluetoothClientsParams: t.Object({ network_id: t.String() }),
  getNetworkBluetoothClientsQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
    includeConnectivityHistory: t.Optional(t.Boolean()),
  }),
  getNetworkBluetoothClientsResponse200: t.Array(t.Object({})),
  getNetworkBluetoothClientParams: t.Object({
    network_id: t.String(),
    bluetoothClientId: t.String(),
  }),
  getNetworkBluetoothClientQuery: t.Object({
    includeConnectivityHistory: t.Optional(t.Boolean()),
    connectivityHistoryTimespan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNetworkBluetoothClientResponse200: t.Object({}),
  getNetworkBluetoothSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkBluetoothSettingsResponse200: t.Object({
    advertisingEnabled: t.Optional(
      t.Boolean({ description: 'Whether APs will advertise beacons.' }),
    ),
    major: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      }),
    ),
    majorMinorAssignmentMode: t.Optional(
      t.String({
        description:
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
      }),
    ),
    minor: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      }),
    ),
    scanningEnabled: t.Optional(
      t.Boolean({ description: 'Whether APs will scan for Bluetooth enabled clients.' }),
    ),
    uuid: t.Optional(t.String({ description: 'The UUID to be used in the beacon identifier.' })),
  }),
  updateNetworkBluetoothSettingsParams: t.Object({ network_id: t.String() }),
  updateNetworkBluetoothSettingsBody: t.Object(
    {
      advertisingEnabled: t.Optional(
        t.Boolean({ description: 'Whether APs will advertise beacons.' }),
      ),
      major: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        }),
      ),
      majorMinorAssignmentMode: t.Optional(
        t.UnionEnum(['Non-unique', 'Unique'], {
          description:
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
          default: undefined,
        }),
      ),
      minor: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        }),
      ),
      scanningEnabled: t.Optional(
        t.Boolean({ description: 'Whether APs will scan for Bluetooth enabled clients.' }),
      ),
      uuid: t.Optional(t.String({ description: 'The UUID to be used in the beacon identifier.' })),
    },
    {
      example: {
        advertisingEnabled: true,
        major: 1,
        majorMinorAssignmentMode: 'Non-unique',
        minor: 1,
        scanningEnabled: true,
        uuid: '00000000-0000-0000-000-000000000000',
      },
    },
  ),
  updateNetworkBluetoothSettingsResponse200: t.Object({
    advertisingEnabled: t.Optional(
      t.Boolean({ description: 'Whether APs will advertise beacons.' }),
    ),
    major: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      }),
    ),
    majorMinorAssignmentMode: t.Optional(
      t.String({
        description:
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
      }),
    ),
    minor: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
      }),
    ),
    scanningEnabled: t.Optional(
      t.Boolean({ description: 'Whether APs will scan for Bluetooth enabled clients.' }),
    ),
    uuid: t.Optional(t.String({ description: 'The UUID to be used in the beacon identifier.' })),
  }),
  getNetworkCameraQualityRetentionProfilesParams: t.Object({ network_id: t.String() }),
  getNetworkCameraQualityRetentionProfilesResponse200: t.Array(t.Object({})),
  createNetworkCameraQualityRetentionProfileParams: t.Object({ network_id: t.String() }),
  createNetworkCameraQualityRetentionProfileBody: t.Object(
    {
      audioRecordingEnabled: t.Optional(
        t.Boolean({
          description:
            'Whether or not to record audio. Can be either true or false. Defaults to false.',
        }),
      ),
      cloudArchiveEnabled: t.Optional(
        t.Boolean({
          description:
            'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        }),
      ),
      maxRetentionDays: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
        }),
      ),
      motionBasedRetentionEnabled: t.Optional(
        t.Boolean({
          description:
            'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        }),
      ),
      motionDetectorVersion: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        }),
      ),
      name: t.String({
        description: 'The name of the new profile. Must be unique. This parameter is required.',
      }),
      restrictedBandwidthModeEnabled: t.Optional(
        t.Boolean({
          description:
            'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        }),
      ),
      scheduleId: t.Optional(
        t.String({
          description:
            "Schedule for which this camera will record video, or 'null' to always record.",
        }),
      ),
      videoSettings: t.Optional(
        t.Object(
          {
            'MV12/MV22/MV72': t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1280x720', '1920x1080'], {
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV12/MV22/MV72 camera models.' },
              ),
            ),
            MV12WE: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1280x720', '1920x1080'], {
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV12WE camera models.' },
              ),
            ),
            MV13: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2688x1512'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV13 camera models.' },
              ),
            ),
            'MV21/MV71': t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.Literal('1280x720', {
                    description: "Resolution of the camera. Can be one of '1280x720'.",
                  }),
                },
                { description: 'Quality and resolution for MV21/MV71 camera models.' },
              ),
            ),
            'MV22X/MV72X': t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1280x720', '1920x1080', '2688x1512'], {
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV22X/MV72X camera models.' },
              ),
            ),
            MV32: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2058x2058'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV32 camera models.' },
              ),
            ),
            MV33: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2112x2112'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV33 camera models.' },
              ),
            ),
            MV52: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1280x720', '1920x1080', '2688x1512', '3840x2160'], {
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV52 camera models.' },
              ),
            ),
            MV63: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1920x1080', '2688x1512'], {
                    description:
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV63 camera models.' },
              ),
            ),
            MV63X: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1920x1080', '2688x1512', '3840x2160'], {
                    description:
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV63X camera models.' },
              ),
            ),
            MV93: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2112x2112'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV93 camera models.' },
              ),
            ),
            MV93X: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2112x2112', '2880x2880'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV93X camera models.' },
              ),
            ),
          },
          { description: 'Video quality and resolution settings for all the camera models.' },
        ),
      ),
    },
    { example: { name: 'Sample quality retention profile' } },
  ),
  createNetworkCameraQualityRetentionProfileResponse200: t.Object({}),
  getNetworkCameraQualityRetentionProfileParams: t.Object({
    network_id: t.String(),
    qualityRetentionProfileId: t.String(),
  }),
  getNetworkCameraQualityRetentionProfileResponse200: t.Object({}),
  updateNetworkCameraQualityRetentionProfileParams: t.Object({
    network_id: t.String(),
    qualityRetentionProfileId: t.String(),
  }),
  updateNetworkCameraQualityRetentionProfileBody: t.Object(
    {
      audioRecordingEnabled: t.Optional(
        t.Boolean({
          description:
            'Whether or not to record audio. Can be either true or false. Defaults to false.',
        }),
      ),
      cloudArchiveEnabled: t.Optional(
        t.Boolean({
          description:
            'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        }),
      ),
      maxRetentionDays: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
        }),
      ),
      motionBasedRetentionEnabled: t.Optional(
        t.Boolean({
          description:
            'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        }),
      ),
      motionDetectorVersion: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the new profile. Must be unique.' })),
      restrictedBandwidthModeEnabled: t.Optional(
        t.Boolean({
          description:
            'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        }),
      ),
      scheduleId: t.Optional(
        t.String({
          description:
            "Schedule for which this camera will record video, or 'null' to always record.",
        }),
      ),
      videoSettings: t.Optional(
        t.Object(
          {
            'MV12/MV22/MV72': t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1280x720', '1920x1080'], {
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV12/MV22/MV72 camera models.' },
              ),
            ),
            MV12WE: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1280x720', '1920x1080'], {
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV12WE camera models.' },
              ),
            ),
            MV13: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2688x1512'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV13 camera models.' },
              ),
            ),
            'MV21/MV71': t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.Literal('1280x720', {
                    description: "Resolution of the camera. Can be one of '1280x720'.",
                  }),
                },
                { description: 'Quality and resolution for MV21/MV71 camera models.' },
              ),
            ),
            'MV22X/MV72X': t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1280x720', '1920x1080', '2688x1512'], {
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV22X/MV72X camera models.' },
              ),
            ),
            MV32: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2058x2058'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV32 camera models.' },
              ),
            ),
            MV33: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2112x2112'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV33 camera models.' },
              ),
            ),
            MV52: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1280x720', '1920x1080', '2688x1512', '3840x2160'], {
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV52 camera models.' },
              ),
            ),
            MV63: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1920x1080', '2688x1512'], {
                    description:
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV63 camera models.' },
              ),
            ),
            MV63X: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1920x1080', '2688x1512', '3840x2160'], {
                    description:
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV63X camera models.' },
              ),
            ),
            MV93: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2112x2112'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV93 camera models.' },
              ),
            ),
            MV93X: t.Optional(
              t.Object(
                {
                  quality: t.UnionEnum(['Enhanced', 'High', 'Standard'], {
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    default: undefined,
                  }),
                  resolution: t.UnionEnum(['1080x1080', '2112x2112', '2880x2880'], {
                    description:
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    default: undefined,
                  }),
                },
                { description: 'Quality and resolution for MV93X camera models.' },
              ),
            ),
          },
          { description: 'Video quality and resolution settings for all the camera models.' },
        ),
      ),
    },
    { example: {} },
  ),
  updateNetworkCameraQualityRetentionProfileResponse200: t.Object({}),
  deleteNetworkCameraQualityRetentionProfileParams: t.Object({
    network_id: t.String(),
    qualityRetentionProfileId: t.String(),
  }),
  getNetworkCameraSchedulesParams: t.Object({ network_id: t.String() }),
  getNetworkCameraSchedulesResponse200: t.Array(t.Object({})),
  generateNetworkCameraSnapshotParams: t.Object({ network_id: t.String(), serial: t.String() }),
  generateNetworkCameraSnapshotBody: t.Object(
    {
      fullframe: t.Optional(
        t.Boolean({
          description:
            '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
        }),
      ),
      timestamp: t.Optional(
        t.Date({
          description:
            '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
        }),
      ),
    },
    { example: { fullframe: false, timestamp: '2021-04-30T15:18:08Z' } },
  ),
  generateNetworkCameraSnapshotResponse202: t.Object({}),
  getNetworkCameraVideoLinkParams: t.Object({ network_id: t.String(), serial: t.String() }),
  getNetworkCameraVideoLinkQuery: t.Object({ timestamp: t.Optional(t.String()) }),
  getNetworkCameraVideoLinkResponse200: t.Object({}),
  getNetworkCellularFirewallRulesParams: t.Object({ network_id: t.String() }),
  getNetworkCellularFirewallRulesResponse200: t.Array(t.Object({})),
  updateNetworkCellularFirewallRulesParams: t.Object({ network_id: t.String() }),
  updateNetworkCellularFirewallRulesBody: t.Object(
    {
      rules: t.Optional(
        t.Array(
          t.Object({
            comment: t.Optional(t.String({ description: 'Description of the rule (optional)' })),
            destCidr: t.String({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: t.UnionEnum(['allow', 'deny'], {
              description: "'allow' or 'deny' traffic specified by this rule",
              default: undefined,
            }),
            protocol: t.UnionEnum(['any', 'icmp', 'icmp6', 'tcp', 'udp'], {
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              default: undefined,
            }),
            srcCidr: t.String({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            }),
            srcPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: t.Optional(
              t.Boolean({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
          {
            description: 'An ordered array of the firewall rules (not including the default rule)',
          },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkCellularFirewallRulesResponse200: t.Array(t.Object({})),
  getNetworkClientsParams: t.Object({ network_id: t.String() }),
  getNetworkClientsQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getNetworkClientsResponse200: t.Object({
    description: t.Optional(t.String({ description: 'Short description of the client' })),
    firstSeen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Timestamp client was first seen in the network',
      }),
    ),
    groupPolicy8021x: t.Optional(t.String({ description: '802.1x group policy of the client' })),
    id: t.Optional(t.String({ description: 'The ID of the client' })),
    ip: t.Optional(t.String({ description: 'The IP address of the client' })),
    ip6: t.Optional(t.String({ description: 'The IPv6 address of the client' })),
    ip6Local: t.Optional(t.String({ description: 'Local IPv6 address of the client' })),
    lastSeen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Timestamp client was last seen in the network',
      }),
    ),
    mac: t.Optional(t.String({ description: 'The MAC address of the client' })),
    manufacturer: t.Optional(t.String({ description: 'Manufacturer of the client' })),
    notes: t.Optional(t.String({ description: 'Notes on the client' })),
    os: t.Optional(t.String({ description: 'The operating system of the client' })),
    recentDeviceMac: t.Optional(
      t.String({
        description: 'The MAC address of the node that the device was last connected to',
      }),
    ),
    recentDeviceName: t.Optional(
      t.String({ description: 'The name of the node the device was last connected to' }),
    ),
    recentDeviceSerial: t.Optional(
      t.String({ description: 'The serial of the node the device was last connected to' }),
    ),
    smInstalled: t.Optional(t.Boolean({ description: 'Status of SM for the client' })),
    ssid: t.Optional(
      t.String({ description: 'The name of the SSID that the client is connected to' }),
    ),
    status: t.Optional(
      t.UnionEnum(['Offline', 'Online'], {
        description: 'The connection status of the client',
        default: undefined,
      }),
    ),
    switchport: t.Optional(
      t.String({ description: 'The switch port that the client is connected to' }),
    ),
    usage: t.Optional(
      t.Object(
        {
          recv: t.Optional(
            t.Number({ format: 'float', description: 'Usage received by the client' }),
          ),
          sent: t.Optional(t.Number({ format: 'float', description: 'Usage sent by the client' })),
        },
        { description: 'Usage, sent and received' },
      ),
    ),
    user: t.Optional(t.String({ description: 'The username of the user of the client' })),
    vlan: t.Optional(
      t.String({ description: 'The name of the VLAN that the client is connected to' }),
    ),
  }),
  getNetworkClientsConnectionStatsParams: t.Object({ network_id: t.String() }),
  getNetworkClientsConnectionStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
  }),
  getNetworkClientsConnectionStatsResponse200: t.Array(t.Object({})),
  getNetworkClientsLatencyStatsParams: t.Object({ network_id: t.String() }),
  getNetworkClientsLatencyStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  getNetworkClientsLatencyStatsResponse200: t.Array(t.Object({})),
  provisionNetworkClientsParams: t.Object({ network_id: t.String() }),
  provisionNetworkClientsBody: t.Object(
    {
      devicePolicy: t.UnionEnum(
        ['Allowed', 'Blocked', 'Group policy', 'Normal', 'Per connection', 'Whitelisted'],
        {
          description:
            "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
          default: undefined,
        },
      ),
      groupPolicyId: t.Optional(
        t.String({
          description:
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
        }),
      ),
      mac: t.String({ description: 'The MAC address of the client. Required.' }),
      name: t.Optional(
        t.String({
          description: 'The display name for the client. Optional. Limited to 255 bytes.',
        }),
      ),
      policiesBySecurityAppliance: t.Optional(
        t.Object(
          {
            devicePolicy: t.Optional(
              t.UnionEnum(['Blocked', 'Normal', 'Whitelisted'], {
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
                default: undefined,
              }),
            ),
          },
          {
            description:
              'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
          },
        ),
      ),
      policiesBySsid: t.Optional(
        t.Object(
          {
            '0': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '1': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '2': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '3': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '4': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '5': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '6': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '7': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '8': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '9': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '10': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '11': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '12': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '13': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
            '14': t.Optional(
              t.Object(
                {
                  devicePolicy: t.UnionEnum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'], {
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    default: undefined,
                  }),
                  groupPolicyId: t.Optional(
                    t.String({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                },
                { description: 'The number for the SSID' },
              ),
            ),
          },
          {
            description:
              "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
          },
        ),
      ),
    },
    {
      example: {
        devicePolicy: 'Group policy',
        groupPolicyId: '101',
        mac: '00:11:22:33:44:55',
        name: "Miles's phone",
      },
    },
  ),
  provisionNetworkClientsResponse201: t.Object({}),
  getNetworkClientParams: t.Object({ network_id: t.String(), clientId: t.String() }),
  getNetworkClientResponse200: t.Object({}),
  getNetworkClientConnectionStatsParams: t.Object({ network_id: t.String(), clientId: t.String() }),
  getNetworkClientConnectionStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
  }),
  getNetworkClientConnectionStatsResponse200: t.Object({}),
  getNetworkClientEventsParams: t.Object({ network_id: t.String(), clientId: t.String() }),
  getNetworkClientEventsQuery: t.Object({
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getNetworkClientEventsResponse200: t.Array(t.Object({})),
  getNetworkClientLatencyHistoryParams: t.Object({ network_id: t.String(), clientId: t.String() }),
  getNetworkClientLatencyHistoryQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    resolution: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNetworkClientLatencyHistoryResponse200: t.Array(t.Object({})),
  getNetworkClientLatencyStatsParams: t.Object({ network_id: t.String(), clientId: t.String() }),
  getNetworkClientLatencyStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  getNetworkClientLatencyStatsResponse200: t.Object({}),
  getNetworkClientPolicyParams: t.Object({ network_id: t.String(), clientId: t.String() }),
  getNetworkClientPolicyResponse200: t.Object({}),
  updateNetworkClientPolicyParams: t.Object({ network_id: t.String(), clientId: t.String() }),
  updateNetworkClientPolicyBody: t.Object(
    {
      devicePolicy: t.String({
        description:
          "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
      }),
      groupPolicyId: t.Optional(
        t.String({
          description:
            "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
        }),
      ),
    },
    { example: { groupPolicyId: '101', mac: '00:11:22:33:44:55', type: 'Group policy' } },
  ),
  updateNetworkClientPolicyResponse200: t.Object({}),
  getNetworkClientSplashAuthorizationStatusParams: t.Object({
    network_id: t.String(),
    clientId: t.String(),
  }),
  getNetworkClientSplashAuthorizationStatusResponse200: t.Object({}),
  updateNetworkClientSplashAuthorizationStatusParams: t.Object({
    network_id: t.String(),
    clientId: t.String(),
  }),
  updateNetworkClientSplashAuthorizationStatusBody: t.Object(
    {
      ssids: t.Object(
        {
          '0': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 0' },
            ),
          ),
          '1': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 1' },
            ),
          ),
          '2': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 2' },
            ),
          ),
          '3': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 3' },
            ),
          ),
          '4': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 4' },
            ),
          ),
          '5': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 5' },
            ),
          ),
          '6': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 6' },
            ),
          ),
          '7': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 7' },
            ),
          ),
          '8': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 8' },
            ),
          ),
          '9': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 9' },
            ),
          ),
          '10': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 10' },
            ),
          ),
          '11': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 11' },
            ),
          ),
          '12': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 12' },
            ),
          ),
          '13': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 13' },
            ),
          ),
          '14': t.Optional(
            t.Object(
              {
                isAuthorized: t.Optional(
                  t.Boolean({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              },
              { description: 'Splash authorization for SSID 14' },
            ),
          ),
        },
        {
          description:
            "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
        },
      ),
    },
    { example: { ssids: { '0': { isAuthorized: true }, '2': { isAuthorized: false } } } },
  ),
  updateNetworkClientSplashAuthorizationStatusResponse200: t.Object({}),
  getNetworkClientUsageHistoryParams: t.Object({ network_id: t.String(), clientId: t.String() }),
  getNetworkClientUsageHistoryResponse200: t.Array(t.Object({})),
  getNetworkConnectionStatsParams: t.Object({ network_id: t.String() }),
  getNetworkConnectionStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
  }),
  getNetworkConnectionStatsResponse200: t.Object({}),
  getNetworkContentFilteringParams: t.Object({ network_id: t.String() }),
  getNetworkContentFilteringResponse200: t.Object({}),
  updateNetworkContentFilteringParams: t.Object({ network_id: t.String() }),
  updateNetworkContentFilteringBody: t.Object(
    {
      allowedUrlPatterns: t.Optional(
        t.Array(t.String(), { description: 'A list of URL patterns that are allowed' }),
      ),
      blockedUrlCategories: t.Optional(
        t.Array(t.String(), { description: 'A list of URL categories to block' }),
      ),
      blockedUrlPatterns: t.Optional(
        t.Array(t.String(), { description: 'A list of URL patterns that are blocked' }),
      ),
      urlCategoryListSize: t.Optional(
        t.UnionEnum(['fullList', 'topSites'], {
          description: "URL category list size which is either 'topSites' or 'fullList'",
          default: undefined,
        }),
      ),
    },
    {
      example: {
        allowedUrlPatterns: ['http://www.example.org', 'http://help.com.au'],
        blockedUrlCategories: [
          'meraki:contentFiltering/category/1',
          'meraki:contentFiltering/category/7',
        ],
        blockedUrlPatterns: ['http://www.example.com', 'http://www.betting.com'],
        urlCategoryListSize: 'topSites',
      },
    },
  ),
  updateNetworkContentFilteringResponse200: t.Object({}),
  getNetworkContentFilteringCategoriesParams: t.Object({ network_id: t.String() }),
  getNetworkContentFilteringCategoriesResponse200: t.Object({}),
  getNetworkDevicesParams: t.Object({ network_id: t.String() }),
  getNetworkDevicesResponse200: t.Array(t.Object({})),
  claimNetworkDevicesParams: t.Object({ network_id: t.String() }),
  claimNetworkDevicesBody: t.Object(
    {
      serial: t.Optional(t.String({ description: '[DEPRECATED] The serial of a device to claim' })),
      serials: t.Optional(
        t.Array(t.String(), { description: 'A list of serials of devices to claim' }),
      ),
    },
    { example: { serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] } },
  ),
  getNetworkDevicesConnectionStatsParams: t.Object({ network_id: t.String() }),
  getNetworkDevicesConnectionStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
  }),
  getNetworkDevicesConnectionStatsResponse200: t.Array(t.Object({})),
  getNetworkDevicesLatencyStatsParams: t.Object({ network_id: t.String() }),
  getNetworkDevicesLatencyStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  getNetworkDevicesLatencyStatsResponse200: t.Array(t.Object({})),
  getNetworkDeviceParams: t.Object({ network_id: t.String(), serial: t.String() }),
  getNetworkDeviceResponse200: t.Object({}),
  updateNetworkDeviceParams: t.Object({ network_id: t.String(), serial: t.String() }),
  updateNetworkDeviceBody: t.Object(
    {
      address: t.Optional(t.String({ description: 'The address of a device' })),
      floorPlanId: t.Optional(
        t.String({
          description:
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        }),
      ),
      lat: t.Optional(t.Number({ format: 'float', description: 'The latitude of a device' })),
      lng: t.Optional(t.Number({ format: 'float', description: 'The longitude of a device' })),
      moveMapMarker: t.Optional(
        t.Boolean({
          description:
            'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of a device' })),
      notes: t.Optional(
        t.String({ description: 'The notes for the device. String. Limited to 255 characters.' }),
      ),
      switchProfileId: t.Optional(
        t.String({
          description:
            "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
        }),
      ),
      tags: t.Optional(t.String({ description: 'The tags of a device' })),
    },
    {
      example: {
        lat: 37.4180951010362,
        lng: -122.098531723022,
        mac: '00:11:22:33:44:55',
        name: 'My AP',
        serial: 'Q234-ABCD-5678',
        tags: ' recently-added ',
      },
    },
  ),
  updateNetworkDeviceResponse200: t.Object({}),
  getNetworkDeviceConnectionStatsParams: t.Object({ network_id: t.String(), serial: t.String() }),
  getNetworkDeviceConnectionStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
  }),
  getNetworkDeviceConnectionStatsResponse200: t.Object({}),
  getNetworkDeviceLatencyStatsParams: t.Object({ network_id: t.String(), serial: t.String() }),
  getNetworkDeviceLatencyStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  getNetworkDeviceLatencyStatsResponse200: t.Object({}),
  getNetworkDeviceLossAndLatencyHistoryParams: t.Object({
    network_id: t.String(),
    serial: t.String(),
  }),
  getNetworkDeviceLossAndLatencyHistoryQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    resolution: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    uplink: t.Optional(t.UnionEnum(['cellular', 'wan1', 'wan2'], { default: undefined })),
    ip: t.String(),
  }),
  getNetworkDeviceLossAndLatencyHistoryResponse200: t.Array(t.Object({})),
  getNetworkDevicePerformanceParams: t.Object({ network_id: t.String(), serial: t.String() }),
  getNetworkDevicePerformanceResponse200: t.Object({}),
  rebootNetworkDeviceParams: t.Object({ network_id: t.String(), serial: t.String() }),
  rebootNetworkDeviceResponse200: t.Object({}),
  removeNetworkDeviceParams: t.Object({ network_id: t.String(), serial: t.String() }),
  getNetworkDeviceUplinkParams: t.Object({ network_id: t.String(), serial: t.String() }),
  getNetworkDeviceUplinkResponse200: t.Array(t.Object({})),
  getNetworkDeviceWirelessStatusParams: t.Object({ network_id: t.String(), serial: t.String() }),
  getNetworkDeviceWirelessStatusResponse200: t.Object({}),
  getNetworkEventsParams: t.Object({ network_id: t.String() }),
  getNetworkEventsQuery: t.Object({
    productType: t.Optional(t.String()),
    includedEventTypes: t.Optional(t.Array(t.String())),
    excludedEventTypes: t.Optional(t.Array(t.String())),
    deviceMac: t.Optional(t.String()),
    deviceSerial: t.Optional(t.String()),
    deviceName: t.Optional(t.String()),
    clientIp: t.Optional(t.String()),
    clientMac: t.Optional(t.String()),
    clientName: t.Optional(t.String()),
    smDeviceMac: t.Optional(t.String()),
    smDeviceName: t.Optional(t.String()),
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getNetworkEventsResponse200: t.Object({}),
  getNetworkEventsEventTypesParams: t.Object({ network_id: t.String() }),
  getNetworkEventsEventTypesResponse200: t.Array(t.Object({})),
  getNetworkFailedConnectionsParams: t.Object({ network_id: t.String() }),
  getNetworkFailedConnectionsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    clientId: t.Optional(t.String()),
  }),
  getNetworkFailedConnectionsResponse200: t.Array(t.Object({})),
  getNetworkFirewalledServicesParams: t.Object({ network_id: t.String() }),
  getNetworkFirewalledServicesResponse200: t.Array(t.Object({})),
  getNetworkFirewalledServiceParams: t.Object({ network_id: t.String(), service: t.String() }),
  getNetworkFirewalledServiceResponse200: t.Object({}),
  updateNetworkFirewalledServiceParams: t.Object({ network_id: t.String(), service: t.String() }),
  updateNetworkFirewalledServiceBody: t.Object(
    {
      access: t.UnionEnum(['blocked', 'restricted', 'unrestricted'], {
        description:
          'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
        default: undefined,
      }),
      allowedIps: t.Optional(
        t.Array(t.String(), {
          description:
            'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
        }),
      ),
    },
    { example: { access: 'restricted', allowedIps: ['123.123.123.1'] } },
  ),
  updateNetworkFirewalledServiceResponse200: t.Object({}),
  getNetworkFloorPlansParams: t.Object({ network_id: t.String() }),
  getNetworkFloorPlansResponse200: t.Array(t.Object({})),
  createNetworkFloorPlanParams: t.Object({ network_id: t.String() }),
  createNetworkFloorPlanBody: t.Object(
    {
      bottomLeftCorner: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          {
            description: 'The longitude and latitude of the bottom left corner of your floor plan.',
          },
        ),
      ),
      bottomRightCorner: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          {
            description:
              'The longitude and latitude of the bottom right corner of your floor plan.',
          },
        ),
      ),
      center: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          {
            description:
              "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
          },
        ),
      ),
      imageContents: t.String({
        format: 'byte',
        description:
          'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
      }),
      name: t.String({ description: 'The name of your floor plan.' }),
      topLeftCorner: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          { description: 'The longitude and latitude of the top left corner of your floor plan.' },
        ),
      ),
      topRightCorner: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          { description: 'The longitude and latitude of the top right corner of your floor plan.' },
        ),
      ),
    },
    { example: {} },
  ),
  createNetworkFloorPlanResponse201: t.Object({}),
  getNetworkFloorPlanParams: t.Object({ network_id: t.String(), floorPlanId: t.String() }),
  getNetworkFloorPlanResponse200: t.Object({}),
  updateNetworkFloorPlanParams: t.Object({ network_id: t.String(), floorPlanId: t.String() }),
  updateNetworkFloorPlanBody: t.Object(
    {
      bottomLeftCorner: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          {
            description: 'The longitude and latitude of the bottom left corner of your floor plan.',
          },
        ),
      ),
      bottomRightCorner: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          {
            description:
              'The longitude and latitude of the bottom right corner of your floor plan.',
          },
        ),
      ),
      center: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          {
            description:
              "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
          },
        ),
      ),
      imageContents: t.Optional(
        t.String({
          format: 'byte',
          description:
            "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of your floor plan.' })),
      topLeftCorner: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          { description: 'The longitude and latitude of the top left corner of your floor plan.' },
        ),
      ),
      topRightCorner: t.Optional(
        t.Object(
          {
            lat: t.Optional(t.Number({ format: 'float', description: 'Latitude' })),
            lng: t.Optional(t.Number({ format: 'float', description: 'Longitude' })),
          },
          { description: 'The longitude and latitude of the top right corner of your floor plan.' },
        ),
      ),
    },
    { example: {} },
  ),
  updateNetworkFloorPlanResponse200: t.Object({}),
  deleteNetworkFloorPlanParams: t.Object({ network_id: t.String(), floorPlanId: t.String() }),
  getNetworkL3FirewallRulesParams: t.Object({ network_id: t.String() }),
  getNetworkL3FirewallRulesResponse200: t.Array(t.Object({})),
  updateNetworkL3FirewallRulesParams: t.Object({ network_id: t.String() }),
  updateNetworkL3FirewallRulesBody: t.Object(
    {
      rules: t.Optional(
        t.Array(
          t.Object({
            comment: t.Optional(t.String({ description: 'Description of the rule (optional)' })),
            destCidr: t.String({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: t.UnionEnum(['allow', 'deny'], {
              description: "'allow' or 'deny' traffic specified by this rule",
              default: undefined,
            }),
            protocol: t.UnionEnum(['any', 'icmp', 'icmp6', 'tcp', 'udp'], {
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              default: undefined,
            }),
            srcCidr: t.String({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            }),
            srcPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: t.Optional(
              t.Boolean({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
          {
            description: 'An ordered array of the firewall rules (not including the default rule)',
          },
        ),
      ),
      syslogDefaultRule: t.Optional(
        t.Boolean({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkL3FirewallRulesResponse200: t.Array(t.Object({})),
  getNetworkL7FirewallRulesParams: t.Object({ network_id: t.String() }),
  getNetworkL7FirewallRulesResponse200: t.Object({}),
  updateNetworkL7FirewallRulesParams: t.Object({ network_id: t.String() }),
  updateNetworkL7FirewallRulesBody: t.Object(
    {
      rules: t.Optional(
        t.Array(
          t.Object({
            policy: t.Optional(
              t.Literal('deny', { description: "'Deny' traffic specified by this rule" }),
            ),
            type: t.Optional(
              t.UnionEnum(['application', 'applicationCategory', 'host', 'ipRange', 'port'], {
                description:
                  "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
                default: undefined,
              }),
            ),
            value: t.Optional(
              t.String({
                description:
                  "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
              }),
            ),
          }),
          { description: 'An ordered array of the MX L7 firewall rules' },
        ),
      ),
    },
    {
      example: {
        rules: [
          { policy: 'deny', type: 'host', value: 'google.com' },
          { policy: 'deny', type: 'port', value: '23' },
          { policy: 'deny', type: 'ipRange', value: '10.11.12.00/24' },
          { policy: 'deny', type: 'ipRange', value: '10.11.12.00/24:5555' },
        ],
      },
    },
  ),
  updateNetworkL7FirewallRulesResponse200: t.Object({}),
  getNetworkL7FirewallRulesApplicationCategoriesParams: t.Object({ network_id: t.String() }),
  getNetworkL7FirewallRulesApplicationCategoriesResponse200: t.Object({}),
  getNetworkLatencyStatsParams: t.Object({ network_id: t.String() }),
  getNetworkLatencyStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    band: t.Optional(t.UnionEnum(['2.4', '5'], { default: undefined })),
    ssid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apTag: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  getNetworkLatencyStatsResponse200: t.Object({}),
  getNetworkMerakiAuthUsersParams: t.Object({ network_id: t.String() }),
  getNetworkMerakiAuthUsersResponse200: t.Array(t.Object({})),
  getNetworkMerakiAuthUserParams: t.Object({
    network_id: t.String(),
    merakiAuthUserId: t.String(),
  }),
  getNetworkMerakiAuthUserResponse200: t.Object({}),
  getNetworkOneToManyNatRulesParams: t.Object({ network_id: t.String() }),
  getNetworkOneToManyNatRulesResponse200: t.Object({}),
  updateNetworkOneToManyNatRulesParams: t.Object({ network_id: t.String() }),
  updateNetworkOneToManyNatRulesBody: t.Object(
    {
      rules: t.Array(
        t.Object({
          portRules: t.Array(
            t.Object({
              allowedIps: t.Optional(
                t.Array(t.String(), {
                  description:
                    "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                }),
              ),
              localIp: t.Optional(
                t.String({ description: 'Local IP address to which traffic will be forwarded' }),
              ),
              localPort: t.Optional(
                t.String({
                  description:
                    'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                }),
              ),
              name: t.Optional(t.String({ description: 'A description of the rule' })),
              protocol: t.Optional(
                t.UnionEnum(['tcp', 'udp'], { description: "'tcp' or 'udp'", default: undefined }),
              ),
              publicPort: t.Optional(
                t.String({
                  description: 'Destination port of the traffic that is arriving on the WAN',
                }),
              ),
            }),
            { description: 'An array of associated forwarding rules' },
          ),
          publicIp: t.String({
            description:
              'The IP address that will be used to access the internal resource from the WAN',
          }),
          uplink: t.UnionEnum(['internet1', 'internet2'], {
            description:
              "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
            default: undefined,
          }),
        }),
        { description: 'An array of 1:Many nat rules' },
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkOneToManyNatRulesResponse200: t.Object({}),
  getNetworkOneToOneNatRulesParams: t.Object({ network_id: t.String() }),
  getNetworkOneToOneNatRulesResponse200: t.Object({}),
  updateNetworkOneToOneNatRulesParams: t.Object({ network_id: t.String() }),
  updateNetworkOneToOneNatRulesBody: t.Object(
    {
      rules: t.Array(
        t.Object({
          allowedInbound: t.Optional(
            t.Array(
              t.Object({
                allowedIps: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                  }),
                ),
                destinationPorts: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'An array of ports or port ranges that will be forwarded to the host on the LAN',
                  }),
                ),
                protocol: t.Optional(
                  t.UnionEnum(['any', 'icmp-ping', 'tcp', 'udp'], {
                    description: "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                    default: undefined,
                  }),
                ),
              }),
              {
                description:
                  'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
              },
            ),
          ),
          lanIp: t.String({
            description:
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
          }),
          name: t.Optional(t.String({ description: 'A descriptive name for the rule' })),
          publicIp: t.Optional(
            t.String({
              description:
                'The IP address that will be used to access the internal resource from the WAN',
            }),
          ),
          uplink: t.Optional(
            t.UnionEnum(['internet1', 'internet2'], {
              description:
                "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
              default: undefined,
            }),
          ),
        }),
        { description: 'An array of 1:1 nat rules' },
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkOneToOneNatRulesResponse200: t.Object({}),
  getNetworkPiiPiiKeysParams: t.Object({ network_id: t.String() }),
  getNetworkPiiPiiKeysQuery: t.Object({
    username: t.Optional(t.String()),
    email: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    imei: t.Optional(t.String()),
    bluetoothMac: t.Optional(t.String()),
  }),
  getNetworkPiiPiiKeysResponse200: t.Object({}),
  getNetworkPiiRequestsParams: t.Object({ network_id: t.String() }),
  getNetworkPiiRequestsResponse200: t.Array(t.Object({})),
  createNetworkPiiRequestParams: t.Object({ network_id: t.String() }),
  createNetworkPiiRequestBody: t.Object(
    {
      datasets: t.Optional(
        t.Array(t.String(), {
          description:
            'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
        }),
      ),
      email: t.Optional(
        t.String({
          description: 'The email of a network user account. Only applies to "delete" requests.',
        }),
      ),
      mac: t.Optional(
        t.String({
          description:
            'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
        }),
      ),
      smDeviceId: t.Optional(
        t.String({
          description:
            'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
        }),
      ),
      smUserId: t.Optional(
        t.String({
          description:
            'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['delete', 'restrict processing'], {
          description: 'One of "delete" or "restrict processing"',
          default: undefined,
        }),
      ),
      username: t.Optional(
        t.String({
          description: 'The username of a network log in. Only applies to "delete" requests.',
        }),
      ),
    },
    { example: { datasets: ['usage', 'events'], mac: '00:77:00:77:00:77', type: 'delete' } },
  ),
  createNetworkPiiRequestResponse201: t.Object({}),
  getNetworkPiiRequestParams: t.Object({ network_id: t.String(), requestId: t.String() }),
  getNetworkPiiRequestResponse200: t.Object({}),
  deleteNetworkPiiRequestParams: t.Object({ network_id: t.String(), requestId: t.String() }),
  getNetworkPiiSmDevicesForKeyParams: t.Object({ network_id: t.String() }),
  getNetworkPiiSmDevicesForKeyQuery: t.Object({
    username: t.Optional(t.String()),
    email: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    imei: t.Optional(t.String()),
    bluetoothMac: t.Optional(t.String()),
  }),
  getNetworkPiiSmDevicesForKeyResponse200: t.Object({}),
  getNetworkPiiSmOwnersForKeyParams: t.Object({ network_id: t.String() }),
  getNetworkPiiSmOwnersForKeyQuery: t.Object({
    username: t.Optional(t.String()),
    email: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    imei: t.Optional(t.String()),
    bluetoothMac: t.Optional(t.String()),
  }),
  getNetworkPiiSmOwnersForKeyResponse200: t.Object({}),
  getNetworkPortForwardingRulesParams: t.Object({ network_id: t.String() }),
  getNetworkPortForwardingRulesResponse200: t.Object({}),
  updateNetworkPortForwardingRulesParams: t.Object({ network_id: t.String() }),
  updateNetworkPortForwardingRulesBody: t.Object(
    {
      rules: t.Array(
        t.Object({
          allowedIps: t.Array(t.String(), {
            description:
              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
          }),
          lanIp: t.String({
            description:
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
          }),
          localPort: t.String({
            description:
              'A port or port ranges that will receive the forwarded traffic from the WAN',
          }),
          name: t.Optional(t.String({ description: 'A descriptive name for the rule' })),
          protocol: t.UnionEnum(['tcp', 'udp'], { description: 'TCP or UDP', default: undefined }),
          publicPort: t.String({
            description: 'A port or port ranges that will be forwarded to the host on the LAN',
          }),
          uplink: t.Optional(
            t.UnionEnum(['both', 'internet1', 'internet2'], {
              description:
                "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
              default: undefined,
            }),
          ),
        }),
        { description: 'An array of port forwarding params' },
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkPortForwardingRulesResponse200: t.Object({}),
  getNetworkSecurityIntrusionSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkSecurityIntrusionSettingsResponse200: t.Object({}),
  updateNetworkSecurityIntrusionSettingsParams: t.Object({ network_id: t.String() }),
  updateNetworkSecurityIntrusionSettingsBody: t.Object(
    {
      idsRulesets: t.Optional(
        t.UnionEnum(['balanced', 'connectivity', 'security'], {
          description:
            "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
          default: undefined,
        }),
      ),
      mode: t.Optional(
        t.UnionEnum(['detection', 'disabled', 'prevention'], {
          description:
            "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
          default: undefined,
        }),
      ),
      protectedNetworks: t.Optional(
        t.Object(
          {
            excludedCidr: t.Optional(
              t.Array(t.String(), {
                description:
                  "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
              }),
            ),
            includedCidr: t.Optional(
              t.Array(t.String(), {
                description:
                  "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
              }),
            ),
            useDefault: t.Optional(
              t.Boolean({
                description:
                  'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
              }),
            ),
          },
          {
            description:
              "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
          },
        ),
      ),
    },
    {
      example: {
        idsRulesets: 'balanced',
        mode: 'prevention',
        protectedNetworks: {
          excludedCidr: ['10.0.0.0/8', '127.0.0.0/8'],
          includedCidr: ['10.0.0.0/8', '127.0.0.0/8', '169.254.0.0/16', '172.16.0.0/12'],
          useDefault: false,
        },
      },
    },
  ),
  updateNetworkSecurityIntrusionSettingsResponse200: t.Object({}),
  getNetworkSecurityMalwareSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkSecurityMalwareSettingsResponse200: t.Object({}),
  updateNetworkSecurityMalwareSettingsParams: t.Object({ network_id: t.String() }),
  updateNetworkSecurityMalwareSettingsBody: t.Object(
    {
      allowedFiles: t.Optional(
        t.Array(
          t.Object({
            comment: t.String({ description: 'Comment about the allowed entity' }),
            sha256: t.String({ description: 'The file sha256 hash to allow' }),
          }),
          {
            description:
              'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          },
        ),
      ),
      allowedUrls: t.Optional(
        t.Array(
          t.Object({
            comment: t.String({ description: 'Comment about the allowed entity' }),
            url: t.String({ description: 'The url to allow' }),
          }),
          {
            description:
              'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          },
        ),
      ),
      mode: t.UnionEnum(['disabled', 'enabled'], {
        description: "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
        default: undefined,
      }),
    },
    {
      example: {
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
    },
  ),
  updateNetworkSecurityMalwareSettingsResponse200: t.Object({}),
  getNetworkSecurityEventsParams: t.Object({ network_id: t.String() }),
  getNetworkSecurityEventsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getNetworkSecurityEventsResponse200: t.Array(t.Object({})),
  getNetworkSiteToSiteVpnParams: t.Object({ network_id: t.String() }),
  getNetworkSiteToSiteVpnResponse200: t.Object({}),
  updateNetworkSiteToSiteVpnParams: t.Object({ network_id: t.String() }),
  updateNetworkSiteToSiteVpnBody: t.Object(
    {
      hubs: t.Optional(
        t.Array(
          t.Object({
            hubId: t.String({ description: 'The network ID of the hub.' }),
            useDefaultRoute: t.Optional(
              t.Boolean({
                description:
                  "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
              }),
            ),
          }),
          {
            description:
              'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
          },
        ),
      ),
      mode: t.UnionEnum(['hub', 'none', 'spoke'], {
        description: "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
        default: undefined,
      }),
      subnets: t.Optional(
        t.Array(
          t.Object({
            localSubnet: t.String({ description: 'The CIDR notation subnet used within the VPN' }),
            useVpn: t.Optional(
              t.Boolean({ description: 'Indicates the presence of the subnet in the VPN' }),
            ),
          }),
          { description: 'The list of subnets and their VPN presence.' },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkSiteToSiteVpnResponse200: t.Object({}),
  createNetworkSmBypassActivationLockAttemptParams: t.Object({ network_id: t.String() }),
  createNetworkSmBypassActivationLockAttemptBody: t.Object(
    {
      ids: t.Array(t.String(), {
        description: 'The ids of the devices to attempt activation lock bypass.',
      }),
    },
    { example: { ids: ['1284392014819', '2983092129865'] } },
  ),
  createNetworkSmBypassActivationLockAttemptResponse201: t.Object({}),
  getNetworkSmBypassActivationLockAttemptParams: t.Object({
    network_id: t.String(),
    attemptId: t.String(),
  }),
  getNetworkSmBypassActivationLockAttemptResponse200: t.Object({}),
  updateNetworkSmDeviceFieldsParams: t.Object({ network_id: t.String() }),
  updateNetworkSmDeviceFieldsBody: t.Object(
    {
      deviceFields: t.Object(
        {
          name: t.Optional(t.String({ description: 'New name for the device' })),
          notes: t.Optional(t.String({ description: 'New notes for the device' })),
        },
        { description: 'The new fields of the device. Each field of this object is optional.' },
      ),
      id: t.Optional(t.String({ description: 'The id of the device to be modified.' })),
      serial: t.Optional(t.String({ description: 'The serial of the device to be modified.' })),
      wifiMac: t.Optional(t.String({ description: 'The wifiMac of the device to be modified.' })),
    },
    {
      example: {
        deviceFields: { name: "Miles's phone", notes: "Here's some info about my device" },
        id: '1284392014819',
      },
    },
  ),
  updateNetworkSmDeviceFieldsResponse200: t.Object({}),
  wipeNetworkSmDeviceParams: t.Object({ network_id: t.String() }),
  wipeNetworkSmDeviceBody: t.Object(
    {
      id: t.Optional(t.String({ description: 'The id of the device to be wiped.' })),
      pin: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
        }),
      ),
      serial: t.Optional(t.String({ description: 'The serial of the device to be wiped.' })),
      wifiMac: t.Optional(t.String({ description: 'The wifiMac of the device to be wiped.' })),
    },
    { example: { id: '1284392014819' } },
  ),
  wipeNetworkSmDeviceResponse200: t.Object({}),
  refreshNetworkSmDeviceDetailsParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmDevicesParams: t.Object({ network_id: t.String() }),
  getNetworkSmDevicesQuery: t.Object({
    fields: t.Optional(t.String()),
    wifiMacs: t.Optional(t.String()),
    serials: t.Optional(t.String()),
    ids: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    batchToken: t.Optional(t.String()),
  }),
  getNetworkSmDevicesResponse200: t.Object({}),
  checkinNetworkSmDevicesParams: t.Object({ network_id: t.String() }),
  checkinNetworkSmDevicesBody: t.Object(
    {
      ids: t.Optional(t.String({ description: 'The ids of the devices to be checked-in.' })),
      scope: t.Optional(
        t.String({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
        }),
      ),
      serials: t.Optional(
        t.String({ description: 'The serials of the devices to be checked-in.' }),
      ),
      wifiMacs: t.Optional(
        t.String({ description: 'The wifiMacs of the devices to be checked-in.' }),
      ),
    },
    { example: { ids: '"1284392014819"' } },
  ),
  checkinNetworkSmDevicesResponse200: t.Object({}),
  updateNetworkSmDevicesTagsParams: t.Object({ network_id: t.String() }),
  updateNetworkSmDevicesTagsBody: t.Object(
    {
      ids: t.Optional(t.String({ description: 'The ids of the devices to be modified.' })),
      scope: t.Optional(
        t.String({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
        }),
      ),
      serials: t.Optional(t.String({ description: 'The serials of the devices to be modified.' })),
      tags: t.String({ description: 'The tags to be added, deleted, or updated.' }),
      updateAction: t.String({
        description:
          'One of add, delete, or update. Only devices that have been modified will be returned.',
      }),
      wifiMacs: t.Optional(
        t.String({ description: 'The wifiMacs of the devices to be modified.' }),
      ),
    },
    { example: { scope: 'withAny, old_tag', tags: 'tag1,tag2', updateAction: 'add' } },
  ),
  updateNetworkSmDevicesTagsResponse200: t.Object({}),
  unenrollNetworkSmDeviceParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  unenrollNetworkSmDeviceResponse200: t.Object({}),
  getNetworkSmProfilesParams: t.Object({ network_id: t.String() }),
  getNetworkSmProfilesResponse200: t.Object({}),
  getNetworkSmTargetGroupsParams: t.Object({ network_id: t.String() }),
  getNetworkSmTargetGroupsQuery: t.Object({ withDetails: t.Optional(t.Boolean()) }),
  getNetworkSmTargetGroupsResponse200: t.Array(t.Object({})),
  createNetworkSmTargetGroupParams: t.Object({ network_id: t.String() }),
  createNetworkSmTargetGroupBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'The name of this target group' })),
      scope: t.Optional(
        t.String({
          description:
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        }),
      ),
    },
    { example: { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' } },
  ),
  createNetworkSmTargetGroupResponse201: t.Object({}),
  getNetworkSmTargetGroupParams: t.Object({ network_id: t.String(), targetGroupId: t.String() }),
  getNetworkSmTargetGroupQuery: t.Object({ withDetails: t.Optional(t.Boolean()) }),
  getNetworkSmTargetGroupResponse200: t.Object({}),
  updateNetworkSmTargetGroupParams: t.Object({ network_id: t.String(), targetGroupId: t.String() }),
  updateNetworkSmTargetGroupBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'The name of this target group' })),
      scope: t.Optional(
        t.String({
          description:
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        }),
      ),
    },
    { example: { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' } },
  ),
  updateNetworkSmTargetGroupResponse200: t.Object({}),
  deleteNetworkSmTargetGroupParams: t.Object({ network_id: t.String(), targetGroupId: t.String() }),
  getNetworkSmUserDeviceProfilesParams: t.Object({ network_id: t.String(), userId: t.String() }),
  getNetworkSmUserDeviceProfilesResponse200: t.Array(t.Object({})),
  getNetworkSmUserSoftwaresParams: t.Object({ network_id: t.String(), userId: t.String() }),
  getNetworkSmUserSoftwaresResponse200: t.Array(t.Object({})),
  getNetworkSmUsersParams: t.Object({ network_id: t.String() }),
  getNetworkSmUsersQuery: t.Object({
    ids: t.Optional(t.String()),
    usernames: t.Optional(t.String()),
    emails: t.Optional(t.String()),
    scope: t.Optional(t.String()),
  }),
  getNetworkSmUsersResponse200: t.Array(t.Object({})),
  getNetworkSmCellularUsageHistoryParams: t.Object({
    network_id: t.String(),
    deviceId: t.String(),
  }),
  getNetworkSmCellularUsageHistoryResponse200: t.Array(t.Object({})),
  getNetworkSmCertsParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmCertsResponse200: t.Array(t.Object({})),
  getNetworkSmDeviceProfilesParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmDeviceProfilesResponse200: t.Array(t.Object({})),
  getNetworkSmNetworkAdaptersParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmNetworkAdaptersResponse200: t.Array(t.Object({})),
  getNetworkSmRestrictionsParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmRestrictionsResponse200: t.Array(t.Object({})),
  getNetworkSmSecurityCentersParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmSecurityCentersResponse200: t.Array(t.Object({})),
  getNetworkSmSoftwaresParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmSoftwaresResponse200: t.Array(t.Object({})),
  getNetworkSmWlanListsParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmWlanListsResponse200: t.Array(t.Object({})),
  getNetworkSnmpSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkSnmpSettingsResponse200: t.Object({}),
  getNetworkSplashLoginAttemptsParams: t.Object({ network_id: t.String() }),
  getNetworkSplashLoginAttemptsQuery: t.Object({
    ssidNumber: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    loginIdentifier: t.Optional(t.String()),
    timespan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNetworkSplashLoginAttemptsResponse200: t.Array(t.Object({})),
  splitNetworkParams: t.Object({ network_id: t.String() }),
  splitNetworkResponse200: t.Object({}),
  getNetworkSsidsParams: t.Object({ network_id: t.String() }),
  getNetworkSsidsResponse200: t.Array(t.Object({})),
  getNetworkSsidParams: t.Object({ network_id: t.String(), number: t.String() }),
  getNetworkSsidResponse200: t.Object({}),
  updateNetworkSsidParams: t.Object({ network_id: t.String(), number: t.String() }),
  updateNetworkSsidBody: t.Object(
    {
      apTagsAndVlanIds: t.Optional(
        t.Array(
          t.Object({
            tags: t.Optional(t.String({ description: 'Comma-separated list of AP tags' })),
            vlanId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Numerical identifier that is assigned to the VLAN',
              }),
            ),
          }),
          {
            description:
              "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          },
        ),
      ),
      authMode: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
            default: undefined,
          },
        ),
      ),
      availabilityTags: t.Optional(
        t.Array(t.String(), {
          description:
            'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
        }),
      ),
      availableOnAllAps: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
        }),
      ),
      bandSelection: t.Optional(
        t.String({
          description:
            "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
        }),
      ),
      concentratorNetworkId: t.Optional(
        t.String({
          description:
            "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
        }),
      ),
      defaultVlanId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        }),
      ),
      disassociateClientsOnVpnFailover: t.Optional(
        t.Boolean({
          description:
            "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
        }),
      ),
      enabled: t.Optional(t.Boolean({ description: 'Whether or not the SSID is enabled' })),
      encryptionMode: t.Optional(
        t.UnionEnum(['wep', 'wpa'], {
          description:
            "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
          default: undefined,
        }),
      ),
      enterpriseAdminAccess: t.Optional(
        t.UnionEnum(['access disabled', 'access enabled'], {
          description:
            "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
          default: undefined,
        }),
      ),
      ipAssignmentMode: t.Optional(
        t.String({
          description:
            "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
        }),
      ),
      lanIsolationEnabled: t.Optional(
        t.Boolean({
          description:
            "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
        }),
      ),
      minBitrate: t.Optional(
        t.Number({
          format: 'float',
          description:
            "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the SSID' })),
      perClientBandwidthLimitDown: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The download bandwidth limit in Kbps. (0 represents no limit.)',
        }),
      ),
      perClientBandwidthLimitUp: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The upload bandwidth limit in Kbps. (0 represents no limit.)',
        }),
      ),
      psk: t.Optional(
        t.String({
          description:
            "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
        }),
      ),
      radiusAccountingEnabled: t.Optional(
        t.Boolean({
          description:
            "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
        }),
      ),
      radiusAccountingServers: t.Optional(
        t.Array(
          t.Object({
            host: t.String({
              description: 'IP address to which the APs will send RADIUS accounting messages',
            }),
            port: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Port on the RADIUS server that is listening for accounting messages',
              }),
            ),
            secret: t.Optional(
              t.String({
                description:
                  'Shared key used to authenticate messages between the APs and RADIUS server',
              }),
            ),
          }),
          {
            description:
              "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
          },
        ),
      ),
      radiusAttributeForGroupPolicies: t.Optional(
        t.String({
          description:
            "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
        }),
      ),
      radiusCoaEnabled: t.Optional(
        t.Boolean({
          description:
            'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
        }),
      ),
      radiusFailoverPolicy: t.Optional(
        t.UnionEnum(['Allow access', 'Deny access'], {
          description:
            "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
          default: undefined,
        }),
      ),
      radiusLoadBalancingPolicy: t.Optional(
        t.UnionEnum(['Round robin', 'Strict priority order'], {
          description:
            "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
          default: undefined,
        }),
      ),
      radiusOverride: t.Optional(
        t.Boolean({
          description:
            "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
        }),
      ),
      radiusServers: t.Optional(
        t.Array(
          t.Object({
            host: t.String({ description: 'IP address of your RADIUS server' }),
            port: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'UDP port the RADIUS server listens on for Access-requests',
              }),
            ),
            secret: t.Optional(t.String({ description: 'RADIUS client shared secret' })),
          }),
          {
            description:
              "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          },
        ),
      ),
      secondaryConcentratorNetworkId: t.Optional(
        t.String({
          description:
            "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
        }),
      ),
      splashPage: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
            default: undefined,
          },
        ),
      ),
      useVlanTagging: t.Optional(
        t.Boolean({
          description:
            "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        }),
      ),
      visible: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
        }),
      ),
      vlanId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
        }),
      ),
      walledGardenEnabled: t.Optional(
        t.Boolean({
          description:
            'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
        }),
      ),
      walledGardenRanges: t.Optional(
        t.String({
          description:
            "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
        }),
      ),
      wpaEncryptionMode: t.Optional(
        t.UnionEnum(
          ['WPA1 and WPA2', 'WPA1 only', 'WPA2 only', 'WPA3 Transition Mode', 'WPA3 only'],
          {
            description:
              "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
            default: undefined,
          },
        ),
      ),
    },
    { example: { enabled: true, name: 'My SSID' } },
  ),
  updateNetworkSsidResponse200: t.Object({}),
  getNetworkSsidL3FirewallRulesParams: t.Object({ network_id: t.String(), number: t.String() }),
  getNetworkSsidL3FirewallRulesResponse200: t.Array(t.Object({})),
  updateNetworkSsidL3FirewallRulesParams: t.Object({ network_id: t.String(), number: t.String() }),
  updateNetworkSsidL3FirewallRulesBody: t.Object(
    {
      allowLanAccess: t.Optional(
        t.Boolean({
          description:
            'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
        }),
      ),
      rules: t.Optional(
        t.Array(
          t.Object({
            comment: t.Optional(t.String({ description: 'Description of the rule (optional)' })),
            destCidr: t.String({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: t.UnionEnum(['allow', 'deny'], {
              description: "'allow' or 'deny' traffic specified by this rule",
              default: undefined,
            }),
            protocol: t.UnionEnum(['any', 'icmp', 'icmp6', 'tcp', 'udp'], {
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              default: undefined,
            }),
          }),
          {
            description:
              'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
          },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkSsidL3FirewallRulesResponse200: t.Array(t.Object({})),
  getNetworkSsidSplashSettingsParams: t.Object({ network_id: t.String(), number: t.String() }),
  getNetworkSsidSplashSettingsResponse200: t.Object({}),
  updateNetworkSsidSplashSettingsParams: t.Object({ network_id: t.String(), number: t.String() }),
  updateNetworkSsidSplashSettingsBody: t.Object(
    {
      splashUrl: t.Optional(
        t.String({
          description:
            "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
        }),
      ),
      useSplashUrl: t.Optional(
        t.Boolean({
          description:
            "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
        }),
      ),
    },
    { example: { splashUrl: 'https://www.custom_splash_url.com', useSplashUrl: true } },
  ),
  updateNetworkSsidSplashSettingsResponse200: t.Object({}),
  getNetworkStaticRoutesParams: t.Object({ network_id: t.String() }),
  getNetworkStaticRoutesResponse200: t.Array(t.Object({})),
  createNetworkStaticRouteParams: t.Object({ network_id: t.String() }),
  createNetworkStaticRouteBody: t.Object(
    {
      gatewayIp: t.String({ description: 'The gateway IP (next hop) of the static route' }),
      name: t.String({ description: 'The name of the new static route' }),
      subnet: t.String({ description: 'The subnet of the static route' }),
    },
    { example: { gatewayIp: '1.2.3.5', name: 'My route', subnet: '192.168.1.0/24' } },
  ),
  createNetworkStaticRouteResponse201: t.Object({}),
  getNetworkStaticRouteParams: t.Object({ network_id: t.String(), staticRouteId: t.String() }),
  getNetworkStaticRouteResponse200: t.Object({}),
  updateNetworkStaticRouteParams: t.Object({ network_id: t.String(), staticRouteId: t.String() }),
  updateNetworkStaticRouteBody: t.Object(
    {
      enabled: t.Optional(t.Boolean({ description: 'The enabled state of the static route' })),
      fixedIpAssignments: t.Optional(
        t.Object(
          {},
          {
            description:
              'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
          },
        ),
      ),
      gatewayIp: t.Optional(
        t.String({ description: 'The gateway IP (next hop) of the static route' }),
      ),
      name: t.Optional(t.String({ description: 'The name of the static route' })),
      reservedIpRanges: t.Optional(
        t.Array(
          t.Object({
            comment: t.String({ description: 'A text comment for the reserved range' }),
            end: t.String({ description: 'The last IP in the reserved range' }),
            start: t.String({ description: 'The first IP in the reserved range' }),
          }),
          { description: 'The DHCP reserved IP ranges on the static route' },
        ),
      ),
      subnet: t.Optional(t.String({ description: 'The subnet of the static route' })),
    },
    {
      example: {
        fixedIpAssignments: { '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' } },
        name: 'My route',
        reservedIpRanges: [
          { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
        ],
        subnet: '192.168.1.0/24',
      },
    },
  ),
  updateNetworkStaticRouteResponse200: t.Object({}),
  deleteNetworkStaticRouteParams: t.Object({ network_id: t.String(), staticRouteId: t.String() }),
  swapNetworkWarmSpareParams: t.Object({ network_id: t.String() }),
  swapNetworkWarmSpareResponse200: t.Object({}),
  getNetworkSwitchLinkAggregationsParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchLinkAggregationsResponse200: t.Array(t.Object({})),
  createNetworkSwitchLinkAggregationParams: t.Object({ network_id: t.String() }),
  createNetworkSwitchLinkAggregationBody: t.Object(
    {
      switchPorts: t.Optional(
        t.Array(
          t.Object({
            portId: t.String({
              description:
                'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            }),
            serial: t.String({ description: 'Serial number of the switch.' }),
          }),
          {
            description:
              'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          },
        ),
      ),
      switchProfilePorts: t.Optional(
        t.Array(
          t.Object({
            portId: t.String({
              description:
                'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            }),
            profile: t.String({ description: 'Profile identifier.' }),
          }),
          {
            description:
              'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  createNetworkSwitchLinkAggregationResponse201: t.Object({}),
  updateNetworkSwitchLinkAggregationParams: t.Object({
    network_id: t.String(),
    linkAggregationId: t.String(),
  }),
  updateNetworkSwitchLinkAggregationBody: t.Object(
    {
      switchPorts: t.Optional(
        t.Array(
          t.Object({
            portId: t.String({
              description:
                'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            }),
            serial: t.String({ description: 'Serial number of the switch.' }),
          }),
          {
            description:
              'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          },
        ),
      ),
      switchProfilePorts: t.Optional(
        t.Array(
          t.Object({
            portId: t.String({
              description:
                'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            }),
            profile: t.String({ description: 'Profile identifier.' }),
          }),
          {
            description:
              'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkSwitchLinkAggregationResponse200: t.Object({}),
  deleteNetworkSwitchLinkAggregationParams: t.Object({
    network_id: t.String(),
    linkAggregationId: t.String(),
  }),
  getNetworkSwitchPortSchedulesParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchPortSchedulesResponse200: t.Array(t.Object({})),
  createNetworkSwitchPortScheduleParams: t.Object({ network_id: t.String() }),
  createNetworkSwitchPortScheduleBody: t.Object(
    {
      name: t.String({ description: 'The name for your port schedule. Required' }),
      portSchedule: t.Optional(
        t.Object(
          {
            friday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Friday.' },
              ),
            ),
            monday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Monday.' },
              ),
            ),
            saturday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Saturday.' },
              ),
            ),
            sunday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Sunday.' },
              ),
            ),
            thursday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Thursday.' },
              ),
            ),
            tuesday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Tuesday.' },
              ),
            ),
            wednesday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Wednesday.' },
              ),
            ),
          },
          {
            description:
              "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
          },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  createNetworkSwitchPortScheduleResponse201: t.Object({}),
  updateNetworkSwitchPortScheduleParams: t.Object({
    network_id: t.String(),
    portScheduleId: t.String(),
  }),
  updateNetworkSwitchPortScheduleBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'The name for your port schedule.' })),
      portSchedule: t.Optional(
        t.Object(
          {
            friday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Friday.' },
              ),
            ),
            monday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Monday.' },
              ),
            ),
            saturday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Saturday.' },
              ),
            ),
            sunday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Sunday.' },
              ),
            ),
            thursday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Thursday.' },
              ),
            ),
            tuesday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Tuesday.' },
              ),
            ),
            wednesday: t.Optional(
              t.Object(
                {
                  active: t.Optional(
                    t.Boolean({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: t.Optional(
                    t.String({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                },
                { description: 'The schedule object for Wednesday.' },
              ),
            ),
          },
          {
            description:
              "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
          },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkSwitchPortScheduleResponse200: t.Object({}),
  deleteNetworkSwitchPortScheduleParams: t.Object({
    network_id: t.String(),
    portScheduleId: t.String(),
  }),
  getNetworkSwitchSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchSettingsResponse200: t.Object({}),
  updateNetworkSwitchSettingsParams: t.Object({ network_id: t.String() }),
  updateNetworkSwitchSettingsBody: t.Object(
    {
      powerExceptions: t.Optional(
        t.Array(
          t.Object({
            powerType: t.UnionEnum(['combined', 'redundant', 'useNetworkSetting'], {
              description: 'Per switch exception (combined, redundant, useNetworkSetting)',
              default: undefined,
            }),
            serial: t.String({ description: 'Serial number of the switch' }),
          }),
          { description: 'Exceptions on a per switch basis to "useCombinedPower"' },
        ),
      ),
      useCombinedPower: t.Optional(
        t.Boolean({
          description:
            'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
        }),
      ),
      vlan: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Management VLAN' })),
    },
    {
      example: {
        powerExceptions: [
          { powerType: 'redundant', serial: 'Q234-ABCD-0001' },
          { powerType: 'combined', serial: 'Q234-ABCD-0002' },
          { powerType: 'redundant', serial: 'Q234-ABCD-0003' },
          { powerType: 'useNetworkSetting', serial: 'Q234-ABCD-0004' },
        ],
        useCombinedPower: false,
        vlan: 100,
      },
    },
  ),
  updateNetworkSwitchSettingsResponse200: t.Object({}),
  getNetworkSwitchSettingsMtuParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchSettingsMtuResponse200: t.Object({}),
  updateNetworkSwitchSettingsMtuParams: t.Object({ network_id: t.String() }),
  updateNetworkSwitchSettingsMtuBody: t.Object(
    {
      defaultMtuSize: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'MTU size for the entire network. Default value is 9578.',
        }),
      ),
      overrides: t.Optional(
        t.Array(
          t.Object({
            mtuSize: t.Integer({
              maximum: 9007199254740991,
              description: 'MTU size for the switches or switch profiles.',
            }),
            switchProfiles: t.Optional(
              t.Array(t.String(), {
                description: 'List of switch profile IDs. Applicable only for template network.',
              }),
            ),
            switches: t.Optional(
              t.Array(t.String(), {
                description: 'List of switch serials. Applicable only for switch network.',
              }),
            ),
          }),
          {
            description:
              'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
          },
        ),
      ),
    },
    {
      example: {
        defaultMtuSize: 9578,
        overrides: [
          { mtuSize: 1500, switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] },
          { mtuSize: 1600, switchProfiles: ['1284392014819', '2983092129865'] },
        ],
      },
    },
  ),
  updateNetworkSwitchSettingsMtuResponse200: t.Object({}),
  getNetworkSwitchSettingsMulticastParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchSettingsMulticastResponse200: t.Object({}),
  updateNetworkSwitchSettingsMulticastParams: t.Object({ network_id: t.String() }),
  updateNetworkSwitchSettingsMulticastBody: t.Object(
    {
      defaultSettings: t.Optional(
        t.Object(
          {
            floodUnknownMulticastTrafficEnabled: t.Optional(
              t.Boolean({
                description: 'Flood unknown multicast traffic setting for entire network',
              }),
            ),
            igmpSnoopingEnabled: t.Optional(
              t.Boolean({ description: 'IGMP snooping setting for entire network' }),
            ),
          },
          {
            description:
              'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
          },
        ),
      ),
      overrides: t.Optional(
        t.Array(
          t.Object({
            floodUnknownMulticastTrafficEnabled: t.Boolean({
              description:
                'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
            }),
            igmpSnoopingEnabled: t.Boolean({
              description: 'IGMP snooping setting for switches, switch stacks or switch profiles',
            }),
            stacks: t.Optional(
              t.Array(t.String(), {
                description: 'List of switch stack ids for non-template network',
              }),
            ),
            switchProfiles: t.Optional(
              t.Array(t.String(), {
                description: 'List of switch profiles ids for template network',
              }),
            ),
            switches: t.Optional(
              t.Array(t.String(), {
                description: 'List of switch serials for non-template network',
              }),
            ),
          }),
          {
            description:
              'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
          },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkSwitchSettingsMulticastResponse200: t.Object({}),
  getNetworkSwitchSettingsQosRulesParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchSettingsQosRulesResponse200: t.Array(t.Object({})),
  createNetworkSwitchSettingsQosRuleParams: t.Object({ network_id: t.String() }),
  createNetworkSwitchSettingsQosRuleBody: t.Object(
    {
      dscp: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0',
        }),
      ),
      dstPort: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        }),
      ),
      dstPortRange: t.Optional(
        t.String({
          description:
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        }),
      ),
      protocol: t.Optional(
        t.UnionEnum(['ANY', 'TCP', 'UDP'], {
          description:
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
          default: undefined,
        }),
      ),
      srcPort: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        }),
      ),
      srcPortRange: t.Optional(
        t.String({
          description:
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        }),
      ),
      vlan: t.Integer({
        maximum: 9007199254740991,
        description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
      }),
    },
    {
      example: {
        dscp: 0,
        dstPort: 3000,
        dstPortRange: '3000-3100',
        protocol: 'TCP',
        srcPort: 2000,
        srcPortRange: '70-80',
        vlan: 100,
      },
    },
  ),
  createNetworkSwitchSettingsQosRuleResponse201: t.Object({}),
  getNetworkSwitchSettingsQosRulesOrderParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchSettingsQosRulesOrderResponse200: t.Object({}),
  updateNetworkSwitchSettingsQosRulesOrderParams: t.Object({ network_id: t.String() }),
  updateNetworkSwitchSettingsQosRulesOrderBody: t.Object(
    {
      ruleIds: t.Array(t.String(), {
        description:
          'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
      }),
    },
    { example: { ruleIds: ['1284392014819', '2983092129865'] } },
  ),
  updateNetworkSwitchSettingsQosRulesOrderResponse200: t.Object({}),
  getNetworkSwitchSettingsQosRuleParams: t.Object({
    network_id: t.String(),
    qosRuleId: t.String(),
  }),
  getNetworkSwitchSettingsQosRuleResponse200: t.Object({}),
  updateNetworkSwitchSettingsQosRuleParams: t.Object({
    network_id: t.String(),
    qosRuleId: t.String(),
  }),
  updateNetworkSwitchSettingsQosRuleBody: t.Object(
    {
      dscp: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
        }),
      ),
      dstPort: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        }),
      ),
      dstPortRange: t.Optional(
        t.String({
          description:
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        }),
      ),
      protocol: t.Optional(
        t.UnionEnum(['ANY', 'TCP', 'UDP'], {
          description:
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
          default: undefined,
        }),
      ),
      srcPort: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        }),
      ),
      srcPortRange: t.Optional(
        t.String({
          description:
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        }),
      ),
      vlan: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
        }),
      ),
    },
    {
      example: {
        dscp: 0,
        dstPort: 3000,
        dstPortRange: '3000-3100',
        protocol: 'TCP',
        srcPort: 2000,
        srcPortRange: '70-80',
        vlan: 100,
      },
    },
  ),
  updateNetworkSwitchSettingsQosRuleResponse200: t.Object({}),
  deleteNetworkSwitchSettingsQosRuleParams: t.Object({
    network_id: t.String(),
    qosRuleId: t.String(),
  }),
  getNetworkSwitchSettingsStormControlParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchSettingsStormControlResponse200: t.Object({}),
  updateNetworkSwitchSettingsStormControlParams: t.Object({ network_id: t.String() }),
  updateNetworkSwitchSettingsStormControlBody: t.Object(
    {
      broadcastThreshold: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
        }),
      ),
      multicastThreshold: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
        }),
      ),
      unknownUnicastThreshold: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
        }),
      ),
    },
    { example: { broadcastThreshold: 30, multicastThreshold: 30, unknownUnicastThreshold: 30 } },
  ),
  updateNetworkSwitchSettingsStormControlResponse200: t.Object({}),
  getNetworkSwitchStacksParams: t.Object({ network_id: t.String() }),
  getNetworkSwitchStacksResponse200: t.Array(t.Object({})),
  createNetworkSwitchStackParams: t.Object({ network_id: t.String() }),
  createNetworkSwitchStackBody: t.Object(
    {
      name: t.String({ description: 'The name of the new stack' }),
      serials: t.Array(t.String(), {
        description: 'An array of switch serials to be added into the new stack',
      }),
    },
    { example: { name: 'A cool stack', serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'] } },
  ),
  createNetworkSwitchStackResponse201: t.Object({}),
  getNetworkSwitchStackParams: t.Object({ network_id: t.String(), switchStackId: t.String() }),
  getNetworkSwitchStackResponse200: t.Object({}),
  deleteNetworkSwitchStackParams: t.Object({ network_id: t.String(), switchStackId: t.String() }),
  addNetworkSwitchStackParams: t.Object({ network_id: t.String(), switchStackId: t.String() }),
  addNetworkSwitchStackBody: t.Object(
    { serial: t.String({ description: 'The serial of the switch to be added' }) },
    { example: { serial: 'QBZY-XWVU-TSRQ' } },
  ),
  addNetworkSwitchStackResponse200: t.Object({}),
  removeNetworkSwitchStackParams: t.Object({ network_id: t.String(), switchStackId: t.String() }),
  removeNetworkSwitchStackBody: t.Object(
    { serial: t.String({ description: 'The serial of the switch to be removed' }) },
    { example: { serial: 'QBZY-XWVU-TSRQ' } },
  ),
  removeNetworkSwitchStackResponse200: t.Object({}),
  getNetworkSyslogServersParams: t.Object({ network_id: t.String() }),
  getNetworkSyslogServersResponse200: t.Array(t.Object({})),
  updateNetworkSyslogServersParams: t.Object({ network_id: t.String() }),
  updateNetworkSyslogServersBody: t.Object(
    {
      servers: t.Array(
        t.Object({
          host: t.String({ description: 'The IP address of the syslog server' }),
          port: t.Integer({
            maximum: 9007199254740991,
            description: 'The port of the syslog server',
          }),
          roles: t.Array(t.String(), {
            description:
              "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
          }),
        }),
        { description: 'A list of the syslog servers for this network' },
      ),
    },
    {
      example: { servers: [{ host: '1.2.3.4', port: 443, roles: ['Wireless event log', 'URLs'] }] },
    },
  ),
  updateNetworkSyslogServersResponse200: t.Array(t.Object({})),
  getNetworkTrafficParams: t.Object({ network_id: t.String() }),
  getNetworkTrafficQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    deviceType: t.Optional(
      t.UnionEnum(['appliance', 'combined', 'switch', 'wireless'], { default: undefined }),
    ),
  }),
  getNetworkTrafficResponse200: t.Array(t.Object({})),
  unbindNetworkParams: t.Object({ network_id: t.String() }),
  getNetworkUplinkSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkUplinkSettingsResponse200: t.Object({}),
  updateNetworkUplinkSettingsParams: t.Object({ network_id: t.String() }),
  updateNetworkUplinkSettingsBody: t.Object(
    {
      bandwidthLimits: t.Optional(
        t.Object(
          {
            cellular: t.Optional(
              t.Object(
                {
                  limitDown: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                  limitUp: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                },
                { description: "The bandwidth settings for the 'cellular' uplink" },
              ),
            ),
            wan1: t.Optional(
              t.Object(
                {
                  limitDown: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                  limitUp: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                },
                { description: "The bandwidth settings for the 'wan1' uplink" },
              ),
            ),
            wan2: t.Optional(
              t.Object(
                {
                  limitDown: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                  limitUp: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                },
                { description: "The bandwidth settings for the 'wan2' uplink" },
              ),
            ),
          },
          {
            description:
              'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
          },
        ),
      ),
    },
    {
      example: {
        bandwidthLimits: {
          cellular: { limitDown: 51200, limitUp: 51200 },
          wan1: { limitDown: 1000000, limitUp: 1000000 },
          wan2: { limitDown: 1000000, limitUp: 1000000 },
        },
      },
    },
  ),
  updateNetworkUplinkSettingsResponse200: t.Object({}),
  getNetworkVlansParams: t.Object({ network_id: t.String() }),
  getNetworkVlansResponse200: t.Array(t.Object({})),
  createNetworkVlanParams: t.Object({ network_id: t.String() }),
  createNetworkVlanBody: t.Object(
    {
      applianceIp: t.String({ description: 'The local IP of the appliance on the VLAN' }),
      groupPolicyId: t.Optional(
        t.String({ description: 'The id of the desired group policy to apply to the VLAN' }),
      ),
      id: t.String({ description: 'The VLAN ID of the new VLAN (must be between 1 and 4094)' }),
      name: t.String({ description: 'The name of the new VLAN' }),
      subnet: t.String({ description: 'The subnet of the VLAN' }),
    },
    {
      example: {
        applianceIp: '192.168.1.2',
        groupPolicyId: '101',
        id: '1234',
        name: 'My VLAN',
        subnet: '192.168.1.0/24',
      },
    },
  ),
  createNetworkVlanResponse201: t.Object({}),
  getNetworkVlanParams: t.Object({ network_id: t.String(), vlanId: t.String() }),
  getNetworkVlanResponse200: t.Object({}),
  updateNetworkVlanParams: t.Object({ network_id: t.String(), vlanId: t.String() }),
  updateNetworkVlanBody: t.Object(
    {
      applianceIp: t.Optional(
        t.String({ description: 'The local IP of the appliance on the VLAN' }),
      ),
      dhcpBootFilename: t.Optional(t.String({ description: 'DHCP boot option for boot filename' })),
      dhcpBootNextServer: t.Optional(
        t.String({
          description:
            'DHCP boot option to direct boot clients to the server to load the boot file from',
        }),
      ),
      dhcpBootOptionsEnabled: t.Optional(
        t.Boolean({ description: 'Use DHCP boot options specified in other properties' }),
      ),
      dhcpHandling: t.Optional(
        t.UnionEnum(
          ['Do not respond to DHCP requests', 'Relay DHCP to another server', 'Run a DHCP server'],
          {
            description:
              "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
            default: undefined,
          },
        ),
      ),
      dhcpLeaseTime: t.Optional(
        t.UnionEnum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'], {
          description:
            "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
          default: undefined,
        }),
      ),
      dhcpOptions: t.Optional(
        t.Array(
          t.Object({
            code: t.String({
              description:
                'The code for the DHCP option. This should be an integer between 2 and 254.',
            }),
            type: t.UnionEnum(['hex', 'integer', 'ip', 'text'], {
              description: "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
              default: undefined,
            }),
            value: t.String({ description: 'The value for the DHCP option' }),
          }),
          {
            description:
              'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
          },
        ),
      ),
      dhcpRelayServerIps: t.Optional(
        t.Array(t.String(), {
          description: 'The IPs of the DHCP servers that DHCP requests should be relayed to',
        }),
      ),
      dnsNameservers: t.Optional(
        t.String({
          description:
            'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
        }),
      ),
      fixedIpAssignments: t.Optional(
        t.Object(
          {},
          {
            description:
              'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
          },
        ),
      ),
      groupPolicyId: t.Optional(
        t.String({ description: 'The id of the desired group policy to apply to the VLAN' }),
      ),
      name: t.Optional(t.String({ description: 'The name of the VLAN' })),
      reservedIpRanges: t.Optional(
        t.Array(
          t.Object({
            comment: t.String({ description: 'A text comment for the reserved range' }),
            end: t.String({ description: 'The last IP in the reserved range' }),
            start: t.String({ description: 'The first IP in the reserved range' }),
          }),
          { description: 'The DHCP reserved IP ranges on the VLAN' },
        ),
      ),
      subnet: t.Optional(t.String({ description: 'The subnet of the VLAN' })),
      vpnNatSubnet: t.Optional(
        t.String({
          description:
            'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  updateNetworkVlanResponse200: t.Object({}),
  deleteNetworkVlanParams: t.Object({ network_id: t.String(), vlanId: t.String() }),
  getNetworkVlansEnabledStateParams: t.Object({ network_id: t.String() }),
  getNetworkVlansEnabledStateResponse200: t.Object({}),
  updateNetworkVlansEnabledStateParams: t.Object({ network_id: t.String() }),
  updateNetworkVlansEnabledStateBody: t.Object(
    {
      enabled: t.Boolean({
        description:
          'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
      }),
    },
    { example: { enabled: true } },
  ),
  updateNetworkVlansEnabledStateResponse200: t.Object({}),
  getNetworkWarmSpareSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkWarmSpareSettingsResponse200: t.Object({}),
  updateNetworkWarmSpareSettingsParams: t.Object({ network_id: t.String() }),
  updateNetworkWarmSpareSettingsBody: t.Object(
    {
      enabled: t.Boolean({ description: 'Enable warm spare' }),
      spareSerial: t.Optional(
        t.String({ description: 'Serial number of the warm spare appliance' }),
      ),
      uplinkMode: t.Optional(t.String({ description: 'Uplink mode, either virtual or public' })),
      virtualIp1: t.Optional(t.String({ description: 'The WAN 1 shared IP' })),
      virtualIp2: t.Optional(t.String({ description: 'The WAN 2 shared IP' })),
    },
    {
      example: {
        enabled: true,
        spareSerial: 'Q234-ABCD-5678',
        uplinkMode: 'virtual',
        virtualIp1: '1.2.3.4',
        virtualIp2: '1.2.3.4',
      },
    },
  ),
  updateNetworkWarmSpareSettingsResponse200: t.Object({}),
  getNetworkWirelessRfProfilesParams: t.Object({ network_id: t.String() }),
  getNetworkWirelessRfProfilesQuery: t.Object({ includeTemplateProfiles: t.Optional(t.Boolean()) }),
  getNetworkWirelessRfProfilesResponse200: t.Array(t.Object({})),
  createNetworkWirelessRfProfileParams: t.Object({ network_id: t.String() }),
  createNetworkWirelessRfProfileBody: t.Object(
    {
      apBandSettings: t.Optional(
        t.Object(
          {
            bandOperationMode: t.Optional(
              t.UnionEnum(['2.4ghz', '5ghz', 'dual'], {
                description: "Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual.",
                default: undefined,
              }),
            ),
            bandSteeringEnabled: t.Optional(
              t.Boolean({
                description:
                  'Steers client to most open band. Can be either true or false. Defaults to true.',
              }),
            ),
          },
          { description: "Settings that will be enabled if selectionType is set to 'ap'." },
        ),
      ),
      bandSelectionType: t.UnionEnum(['ap', 'ssid'], {
        description:
          "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
        default: undefined,
      }),
      clientBalancingEnabled: t.Optional(
        t.Boolean({
          description:
            'Steers client to best available access point. Can be either true or false. Defaults to true.',
        }),
      ),
      fiveGhzSettings: t.Optional(
        t.Object(
          {
            channelWidth: t.Optional(
              t.String({
                description:
                  "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
              }),
            ),
            maxPower: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
              }),
            ),
            minBitrate: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
              }),
            ),
            minPower: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
              }),
            ),
            rxsop: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
              }),
            ),
            validAutoChannels: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
              }),
            ),
          },
          { description: 'Settings related to 5Ghz band' },
        ),
      ),
      minBitrateType: t.Optional(
        t.UnionEnum(['band', 'ssid'], {
          description: "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
          default: undefined,
        }),
      ),
      name: t.String({
        description:
          'The name of the new profile. Must be unique. This param is required on creation.',
      }),
      twoFourGhzSettings: t.Optional(
        t.Object(
          {
            axEnabled: t.Optional(
              t.Boolean({
                description:
                  'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
              }),
            ),
            maxPower: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
              }),
            ),
            minBitrate: t.Optional(
              t.Number({
                format: 'float',
                description:
                  "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
              }),
            ),
            minPower: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
              }),
            ),
            rxsop: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
              }),
            ),
            validAutoChannels: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
              }),
            ),
          },
          { description: 'Settings related to 2.4Ghz band' },
        ),
      ),
    },
    { example: {} },
  ),
  createNetworkWirelessRfProfileResponse201: t.Object({}),
  getNetworkWirelessRfProfileParams: t.Object({ network_id: t.String(), rfProfileId: t.String() }),
  getNetworkWirelessRfProfileResponse200: t.Object({}),
  updateNetworkWirelessRfProfileParams: t.Object({
    network_id: t.String(),
    rfProfileId: t.String(),
  }),
  updateNetworkWirelessRfProfileBody: t.Object(
    {
      apBandSettings: t.Optional(
        t.Object(
          {
            bandOperationMode: t.Optional(
              t.UnionEnum(['2.4ghz', '5ghz', 'dual'], {
                description: "Choice between 'dual', '2.4ghz' or '5ghz'.",
                default: undefined,
              }),
            ),
            bandSteeringEnabled: t.Optional(
              t.Boolean({
                description: 'Steers client to most open band. Can be either true or false.',
              }),
            ),
          },
          { description: "Settings that will be enabled if selectionType is set to 'ap'." },
        ),
      ),
      bandSelectionType: t.Optional(
        t.UnionEnum(['ap', 'ssid'], {
          description: "Band selection can be set to either 'ssid' or 'ap'.",
          default: undefined,
        }),
      ),
      clientBalancingEnabled: t.Optional(
        t.Boolean({
          description: 'Steers client to best available access point. Can be either true or false.',
        }),
      ),
      fiveGhzSettings: t.Optional(
        t.Object(
          {
            channelWidth: t.Optional(
              t.String({
                description:
                  "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
              }),
            ),
            maxPower: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
              }),
            ),
            minBitrate: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
              }),
            ),
            minPower: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
              }),
            ),
            rxsop: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
              }),
            ),
            validAutoChannels: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
              }),
            ),
          },
          { description: 'Settings related to 5Ghz band' },
        ),
      ),
      minBitrateType: t.Optional(
        t.UnionEnum(['band', 'ssid'], {
          description: "Minimum bitrate can be set to either 'band' or 'ssid'.",
          default: undefined,
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the new profile. Must be unique.' })),
      twoFourGhzSettings: t.Optional(
        t.Object(
          {
            axEnabled: t.Optional(
              t.Boolean({
                description:
                  'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
              }),
            ),
            maxPower: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
              }),
            ),
            minBitrate: t.Optional(
              t.Number({
                format: 'float',
                description:
                  "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              }),
            ),
            minPower: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
              }),
            ),
            rxsop: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
              }),
            ),
            validAutoChannels: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
              }),
            ),
          },
          { description: 'Settings related to 2.4Ghz band' },
        ),
      ),
    },
    { example: {} },
  ),
  updateNetworkWirelessRfProfileResponse200: t.Object({}),
  deleteNetworkWirelessRfProfileParams: t.Object({
    network_id: t.String(),
    rfProfileId: t.String(),
  }),
  getNetworkWirelessSettingsParams: t.Object({ network_id: t.String() }),
  getNetworkWirelessSettingsResponse200: t.Object({}),
  updateNetworkWirelessSettingsParams: t.Object({ network_id: t.String() }),
  updateNetworkWirelessSettingsBody: t.Object(
    {
      ipv6BridgeEnabled: t.Optional(
        t.Boolean({
          description:
            'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
        }),
      ),
      ledLightsOn: t.Optional(
        t.Boolean({
          description:
            'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
        }),
      ),
      locationAnalyticsEnabled: t.Optional(
        t.Boolean({
          description: 'Toggle for enabling or disabling location analytics for your network',
        }),
      ),
      meshingEnabled: t.Optional(
        t.Boolean({ description: 'Toggle for enabling or disabling meshing in a network' }),
      ),
      upgradeStrategy: t.Optional(
        t.UnionEnum(['minimizeClientDowntime', 'minimizeUpgradeTime'], {
          description:
            "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
          default: undefined,
        }),
      ),
    },
    {
      example: {
        ipv6BridgeEnabled: false,
        ledLightsOn: false,
        locationAnalyticsEnabled: false,
        meshingEnabled: true,
        upgradeStrategy: 'minimizeUpgradeTime',
      },
    },
  ),
  updateNetworkWirelessSettingsResponse200: t.Object({}),
  lockNetworkSmDevicesParams: t.Object({ network_id: t.String() }),
  lockNetworkSmDevicesBody: t.Object(
    {
      ids: t.Optional(t.String({ description: 'The ids of the devices to be locked.' })),
      pin: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
        }),
      ),
      scope: t.Optional(
        t.String({
          description:
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
        }),
      ),
      serials: t.Optional(t.String({ description: 'The serials of the devices to be locked.' })),
      wifiMacs: t.Optional(t.String({ description: 'The wifiMacs of the devices to be locked.' })),
    },
    { example: { ids: '"1284392014819"' } },
  ),
  lockNetworkSmDevicesResponse200: t.Object({}),
  getNetworkSmConnectivityParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmConnectivityQuery: t.Object({
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getNetworkSmConnectivityResponse200: t.Array(t.Object({})),
  getNetworkSmDesktopLogsParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmDesktopLogsQuery: t.Object({
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getNetworkSmDesktopLogsResponse200: t.Array(t.Object({})),
  getNetworkSmDeviceCommandLogsParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmDeviceCommandLogsQuery: t.Object({
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getNetworkSmDeviceCommandLogsResponse200: t.Array(t.Object({})),
  getNetworkSmPerformanceHistoryParams: t.Object({ network_id: t.String(), deviceId: t.String() }),
  getNetworkSmPerformanceHistoryQuery: t.Object({
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getNetworkSmPerformanceHistoryResponse200: t.Array(t.Object({})),
} as const

export type NetworksModel = {
  [k in keyof typeof NetworksModel]: UnwrapSchema<(typeof NetworksModel)[k]>
}
