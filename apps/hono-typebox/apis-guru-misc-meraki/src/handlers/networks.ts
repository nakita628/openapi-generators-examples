import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const networksHandler = new Hono()
  .get(
    '/networks/:networkId',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          disableMyMerakiCom: Type.Optional(
            Type.Boolean({
              description:
                "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
            }),
          ),
          disableRemoteStatusPage: Type.Optional(
            Type.Boolean({
              description:
                "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
            }),
          ),
          enrollmentString: Type.Optional(
            Type.String({
              description:
                'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the network' })),
          tags: Type.Optional(
            Type.String({
              description: 'A space-separated list of tags to be applied to the network',
            }),
          ),
          timeZone: Type.Optional(
            Type.String({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
        },
        {
          examples: [
            {
              disableMyMerakiCom: false,
              name: 'Main Office',
              tags: ' tag1 tag2 ',
              timeZone: 'America/Los_Angeles',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/accessPolicies',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/airMarshal',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/alertSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/alertSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          alerts: Type.Optional(
            Type.Array(
              Type.Object({
                alertDestinations: Type.Optional(
                  Type.Object(
                    {
                      allAdmins: Type.Optional(
                        Type.Boolean({
                          description:
                            'If true, then all network admins will receive emails for this alert',
                        }),
                      ),
                      emails: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'A list of emails that will receive information about the alert',
                        }),
                      ),
                      httpServerIds: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'A list of HTTP server IDs to send a Webhook to for this alert',
                        }),
                      ),
                      snmp: Type.Optional(
                        Type.Boolean({
                          description:
                            'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                        }),
                      ),
                    },
                    { description: 'A hash of destinations for this specific alert' },
                  ),
                ),
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'A boolean depicting if the alert is turned on or off',
                  }),
                ),
                filters: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
                    },
                  ),
                ),
                type: Type.String({ description: 'The type of alert' }),
              }),
              {
                description:
                  'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
              },
            ),
          ),
          defaultDestinations: Type.Optional(
            Type.Object(
              {
                allAdmins: Type.Optional(
                  Type.Boolean({
                    description: 'If true, then all network admins will receive emails.',
                  }),
                ),
                emails: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'A list of emails that will recieve the alert(s).',
                  }),
                ),
                httpServerIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'A list of HTTP server IDs to send a Webhook to',
                  }),
                ),
                snmp: Type.Optional(
                  Type.Boolean({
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.Optional(
                  Type.String({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Type.String({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Type.Union(
                  [
                    Type.Literal('any'),
                    Type.Literal('icmp'),
                    Type.Literal('icmp6'),
                    Type.Literal('tcp'),
                    Type.Literal('udp'),
                  ],
                  {
                    description:
                      "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  },
                ),
                srcCidr: Type.String({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
                srcPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
              {
                description:
                  'An ordered array of the firewall rules (not including the default rule)',
              },
            ),
          ),
          syslogDefaultRule: Type.Optional(
            Type.Boolean({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliancePorts',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliancePorts/:appliancePortId',
    tbValidator('param', Type.Object({ networkId: Type.String(), appliancePortId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliancePorts/:appliancePortId',
    tbValidator('param', Type.Object({ networkId: Type.String(), appliancePortId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          accessPolicy: Type.Optional(
            Type.String({
              description:
                "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
            }),
          ),
          allowedVlans: Type.Optional(
            Type.String({
              description:
                "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
            }),
          ),
          dropUntaggedTraffic: Type.Optional(
            Type.Boolean({
              description:
                'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
            }),
          ),
          enabled: Type.Optional(Type.Boolean({ description: 'The status of the port' })),
          type: Type.Optional(
            Type.String({ description: "The type of the port: 'access' or 'trunk'." }),
          ),
          vlan: Type.Optional(
            Type.Integer({
              description:
                'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
            }),
          ),
        },
        {
          examples: [
            {
              accessPolicy: 'open',
              dropUntaggedTraffic: false,
              enabled: true,
              type: 'access',
              vlan: 3,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/bind',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          autoBind: Type.Optional(
            Type.Boolean({
              description:
                "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
            }),
          ),
          configTemplateId: Type.String({
            description: 'The ID of the template to which the network should be bound.',
          }),
        },
        { examples: [{ autoBind: false, configTemplateId: 'N_23952905' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        includeConnectivityHistory: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients/:bluetoothClientId',
    tbValidator(
      'param',
      Type.Object({ networkId: Type.String(), bluetoothClientId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        includeConnectivityHistory: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        connectivityHistoryTimespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/bluetoothSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          advertisingEnabled: Type.Optional(
            Type.Boolean({ description: 'Whether APs will advertise beacons.' }),
          ),
          major: Type.Optional(
            Type.Integer({
              description:
                "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            }),
          ),
          majorMinorAssignmentMode: Type.Optional(
            Type.Union([Type.Literal('Non-unique'), Type.Literal('Unique')], {
              description:
                "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
            }),
          ),
          minor: Type.Optional(
            Type.Integer({
              description:
                "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            }),
          ),
          scanningEnabled: Type.Optional(
            Type.Boolean({ description: 'Whether APs will scan for Bluetooth enabled clients.' }),
          ),
          uuid: Type.Optional(
            Type.String({ description: 'The UUID to be used in the beacon identifier.' }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          audioRecordingEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not to record audio. Can be either true or false. Defaults to false.',
            }),
          ),
          cloudArchiveEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
            }),
          ),
          maxRetentionDays: Type.Optional(
            Type.Integer({
              description:
                "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
            }),
          ),
          motionBasedRetentionEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            }),
          ),
          motionDetectorVersion: Type.Optional(
            Type.Integer({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
          name: Type.String({
            description: 'The name of the new profile. Must be unique. This parameter is required.',
          }),
          restrictedBandwidthModeEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            }),
          ),
          scheduleId: Type.Optional(
            Type.String({
              description:
                "Schedule for which this camera will record video, or 'null' to always record.",
            }),
          ),
          videoSettings: Type.Optional(
            Type.Object(
              {
                'MV12/MV22/MV72': Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1280x720'), Type.Literal('1920x1080')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV12/MV22/MV72 camera models.' },
                  ),
                ),
                MV12WE: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1280x720'), Type.Literal('1920x1080')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV12WE camera models.' },
                  ),
                ),
                MV13: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1080x1080'), Type.Literal('2688x1512')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV13 camera models.' },
                  ),
                ),
                'MV21/MV71': Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Literal('1280x720', {
                        description: "Resolution of the camera. Can be one of '1280x720'.",
                      }),
                    },
                    { description: 'Quality and resolution for MV21/MV71 camera models.' },
                  ),
                ),
                'MV22X/MV72X': Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [
                          Type.Literal('1280x720'),
                          Type.Literal('1920x1080'),
                          Type.Literal('2688x1512'),
                        ],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV22X/MV72X camera models.' },
                  ),
                ),
                MV32: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1080x1080'), Type.Literal('2058x2058')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV32 camera models.' },
                  ),
                ),
                MV33: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1080x1080'), Type.Literal('2112x2112')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV33 camera models.' },
                  ),
                ),
                MV52: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [
                          Type.Literal('1280x720'),
                          Type.Literal('1920x1080'),
                          Type.Literal('2688x1512'),
                          Type.Literal('3840x2160'),
                        ],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV52 camera models.' },
                  ),
                ),
                MV63: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1920x1080'), Type.Literal('2688x1512')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV63 camera models.' },
                  ),
                ),
                MV63X: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [
                          Type.Literal('1920x1080'),
                          Type.Literal('2688x1512'),
                          Type.Literal('3840x2160'),
                        ],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV63X camera models.' },
                  ),
                ),
                MV93: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1080x1080'), Type.Literal('2112x2112')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV93 camera models.' },
                  ),
                ),
                MV93X: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [
                          Type.Literal('1080x1080'),
                          Type.Literal('2112x2112'),
                          Type.Literal('2880x2880'),
                        ],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV93X camera models.' },
                  ),
                ),
              },
              { description: 'Video quality and resolution settings for all the camera models.' },
            ),
          ),
        },
        { examples: [{ name: 'Sample quality retention profile' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    tbValidator(
      'param',
      Type.Object({ networkId: Type.String(), qualityRetentionProfileId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    tbValidator(
      'param',
      Type.Object({ networkId: Type.String(), qualityRetentionProfileId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          audioRecordingEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not to record audio. Can be either true or false. Defaults to false.',
            }),
          ),
          cloudArchiveEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
            }),
          ),
          maxRetentionDays: Type.Optional(
            Type.Integer({
              description:
                "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
            }),
          ),
          motionBasedRetentionEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            }),
          ),
          motionDetectorVersion: Type.Optional(
            Type.Integer({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name of the new profile. Must be unique.' }),
          ),
          restrictedBandwidthModeEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            }),
          ),
          scheduleId: Type.Optional(
            Type.String({
              description:
                "Schedule for which this camera will record video, or 'null' to always record.",
            }),
          ),
          videoSettings: Type.Optional(
            Type.Object(
              {
                'MV12/MV22/MV72': Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1280x720'), Type.Literal('1920x1080')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV12/MV22/MV72 camera models.' },
                  ),
                ),
                MV12WE: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1280x720'), Type.Literal('1920x1080')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV12WE camera models.' },
                  ),
                ),
                MV13: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1080x1080'), Type.Literal('2688x1512')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV13 camera models.' },
                  ),
                ),
                'MV21/MV71': Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Literal('1280x720', {
                        description: "Resolution of the camera. Can be one of '1280x720'.",
                      }),
                    },
                    { description: 'Quality and resolution for MV21/MV71 camera models.' },
                  ),
                ),
                'MV22X/MV72X': Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [
                          Type.Literal('1280x720'),
                          Type.Literal('1920x1080'),
                          Type.Literal('2688x1512'),
                        ],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV22X/MV72X camera models.' },
                  ),
                ),
                MV32: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1080x1080'), Type.Literal('2058x2058')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV32 camera models.' },
                  ),
                ),
                MV33: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1080x1080'), Type.Literal('2112x2112')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV33 camera models.' },
                  ),
                ),
                MV52: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [
                          Type.Literal('1280x720'),
                          Type.Literal('1920x1080'),
                          Type.Literal('2688x1512'),
                          Type.Literal('3840x2160'),
                        ],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV52 camera models.' },
                  ),
                ),
                MV63: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1920x1080'), Type.Literal('2688x1512')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV63 camera models.' },
                  ),
                ),
                MV63X: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [
                          Type.Literal('1920x1080'),
                          Type.Literal('2688x1512'),
                          Type.Literal('3840x2160'),
                        ],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV63X camera models.' },
                  ),
                ),
                MV93: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [Type.Literal('1080x1080'), Type.Literal('2112x2112')],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV93 camera models.' },
                  ),
                ),
                MV93X: Type.Optional(
                  Type.Object(
                    {
                      quality: Type.Union(
                        [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                        {
                          description:
                            "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                        },
                      ),
                      resolution: Type.Union(
                        [
                          Type.Literal('1080x1080'),
                          Type.Literal('2112x2112'),
                          Type.Literal('2880x2880'),
                        ],
                        {
                          description:
                            "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                        },
                      ),
                    },
                    { description: 'Quality and resolution for MV93X camera models.' },
                  ),
                ),
              },
              { description: 'Video quality and resolution settings for all the camera models.' },
            ),
          ),
        },
        { examples: [{}] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    tbValidator(
      'param',
      Type.Object({ networkId: Type.String(), qualityRetentionProfileId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/schedules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/cameras/:serial/snapshot',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          fullframe: Type.Optional(
            Type.Boolean({
              description:
                '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
            }),
          ),
          timestamp: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
            }),
          ),
        },
        { examples: [{ fullframe: false, timestamp: '2021-04-30T15:18:08Z' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cameras/:serial/videoLink',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    tbValidator('query', Type.Object({ timestamp: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularFirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularFirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.Optional(
                  Type.String({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Type.String({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Type.Union(
                  [
                    Type.Literal('any'),
                    Type.Literal('icmp'),
                    Type.Literal('icmp6'),
                    Type.Literal('tcp'),
                    Type.Literal('udp'),
                  ],
                  {
                    description:
                      "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  },
                ),
                srcCidr: Type.String({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
                srcPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
              {
                description:
                  'An ordered array of the firewall rules (not including the default rule)',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/connectionStats',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/latencyStats',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/clients/provision',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          devicePolicy: Type.Union(
            [
              Type.Literal('Allowed'),
              Type.Literal('Blocked'),
              Type.Literal('Group policy'),
              Type.Literal('Normal'),
              Type.Literal('Per connection'),
              Type.Literal('Whitelisted'),
            ],
            {
              description:
                "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
            },
          ),
          groupPolicyId: Type.Optional(
            Type.String({
              description:
                'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            }),
          ),
          mac: Type.String({ description: 'The MAC address of the client. Required.' }),
          name: Type.Optional(
            Type.String({
              description: 'The display name for the client. Optional. Limited to 255 bytes.',
            }),
          ),
          policiesBySecurityAppliance: Type.Optional(
            Type.Object(
              {
                devicePolicy: Type.Optional(
                  Type.Union(
                    [Type.Literal('Blocked'), Type.Literal('Normal'), Type.Literal('Whitelisted')],
                    {
                      description:
                        "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
                    },
                  ),
                ),
              },
              {
                description:
                  'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
              },
            ),
          ),
          policiesBySsid: Type.Optional(
            Type.Object(
              {
                '0': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '1': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '2': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '3': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '4': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '5': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '6': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '7': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '8': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '9': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '10': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '11': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '12': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '13': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                        }),
                      ),
                    },
                    { description: 'The number for the SSID' },
                  ),
                ),
                '14': Type.Optional(
                  Type.Object(
                    {
                      devicePolicy: Type.Union(
                        [
                          Type.Literal('Blocked'),
                          Type.Literal('Group policy'),
                          Type.Literal('Normal'),
                          Type.Literal('Whitelisted'),
                        ],
                        {
                          description:
                            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                        },
                      ),
                      groupPolicyId: Type.Optional(
                        Type.String({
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
          examples: [
            {
              devicePolicy: 'Group policy',
              groupPolicyId: '101',
              mac: '00:11:22:33:44:55',
              name: "Miles's phone",
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/connectionStats',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/events',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/latencyHistory',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resolution: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/latencyStats',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/policy',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/policy',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          devicePolicy: Type.String({
            description:
              "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          }),
          groupPolicyId: Type.Optional(
            Type.String({
              description:
                "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
            }),
          ),
        },
        { examples: [{ groupPolicyId: '101', mac: '00:11:22:33:44:55', type: 'Group policy' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ssids: Type.Object(
            {
              '0': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 0' },
                ),
              ),
              '1': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 1' },
                ),
              ),
              '2': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 2' },
                ),
              ),
              '3': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 3' },
                ),
              ),
              '4': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 4' },
                ),
              ),
              '5': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 5' },
                ),
              ),
              '6': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 6' },
                ),
              ),
              '7': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 7' },
                ),
              ),
              '8': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 8' },
                ),
              ),
              '9': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 9' },
                ),
              ),
              '10': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 10' },
                ),
              ),
              '11': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 11' },
                ),
              ),
              '12': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 12' },
                ),
              ),
              '13': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
                        description: 'New authorization status for the SSID (true, false).',
                      }),
                    ),
                  },
                  { description: 'Splash authorization for SSID 13' },
                ),
              ),
              '14': Type.Optional(
                Type.Object(
                  {
                    isAuthorized: Type.Optional(
                      Type.Boolean({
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
        { examples: [{ ssids: { '0': { isAuthorized: true }, '2': { isAuthorized: false } } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/usageHistory',
    tbValidator('param', Type.Object({ networkId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/connectionStats',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/contentFiltering',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/contentFiltering',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          allowedUrlPatterns: Type.Optional(
            Type.Array(Type.String(), { description: 'A list of URL patterns that are allowed' }),
          ),
          blockedUrlCategories: Type.Optional(
            Type.Array(Type.String(), { description: 'A list of URL categories to block' }),
          ),
          blockedUrlPatterns: Type.Optional(
            Type.Array(Type.String(), { description: 'A list of URL patterns that are blocked' }),
          ),
          urlCategoryListSize: Type.Optional(
            Type.Union([Type.Literal('fullList'), Type.Literal('topSites')], {
              description: "URL category list size which is either 'topSites' or 'fullList'",
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/contentFiltering/categories',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/claim',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          serial: Type.Optional(
            Type.String({ description: '[DEPRECATED] The serial of a device to claim' }),
          ),
          serials: Type.Optional(
            Type.Array(Type.String(), { description: 'A list of serials of devices to claim' }),
          ),
        },
        { examples: [{ serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/connectionStats',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/latencyStats',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/devices/:serial',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          address: Type.Optional(Type.String({ description: 'The address of a device' })),
          floorPlanId: Type.Optional(
            Type.String({
              description:
                'The floor plan to associate to this device. null disassociates the device from the floorplan.',
            }),
          ),
          lat: Type.Optional(Type.Number({ description: 'The latitude of a device' })),
          lng: Type.Optional(Type.Number({ description: 'The longitude of a device' })),
          moveMapMarker: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of a device' })),
          notes: Type.Optional(
            Type.String({
              description: 'The notes for the device. String. Limited to 255 characters.',
            }),
          ),
          switchProfileId: Type.Optional(
            Type.String({
              description:
                "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
            }),
          ),
          tags: Type.Optional(Type.String({ description: 'The tags of a device' })),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/connectionStats',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/latencyStats',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/lossAndLatencyHistory',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resolution: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        uplink: Type.Optional(
          Type.Union([Type.Literal('cellular'), Type.Literal('wan1'), Type.Literal('wan2')]),
        ),
        ip: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/performance',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/:serial/reboot',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/:serial/remove',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/uplink',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/wireless/status',
    tbValidator('param', Type.Object({ networkId: Type.String(), serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        productType: Type.Optional(Type.String()),
        includedEventTypes: Type.Optional(Type.Array(Type.String())),
        excludedEventTypes: Type.Optional(Type.Array(Type.String())),
        deviceMac: Type.Optional(Type.String()),
        deviceSerial: Type.Optional(Type.String()),
        deviceName: Type.Optional(Type.String()),
        clientIp: Type.Optional(Type.String()),
        clientMac: Type.Optional(Type.String()),
        clientName: Type.Optional(Type.String()),
        smDeviceMac: Type.Optional(Type.String()),
        smDeviceName: Type.Optional(Type.String()),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events/eventTypes',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/failedConnections',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        clientId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firewalledServices',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firewalledServices/:service',
    tbValidator('param', Type.Object({ networkId: Type.String(), service: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firewalledServices/:service',
    tbValidator('param', Type.Object({ networkId: Type.String(), service: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          access: Type.Union(
            [Type.Literal('blocked'), Type.Literal('restricted'), Type.Literal('unrestricted')],
            {
              description:
                'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
            },
          ),
          allowedIps: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
            }),
          ),
        },
        { examples: [{ access: 'restricted', allowedIps: ['123.123.123.1'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          bottomLeftCorner: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  'The longitude and latitude of the bottom left corner of your floor plan.',
              },
            ),
          ),
          bottomRightCorner: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  'The longitude and latitude of the bottom right corner of your floor plan.',
              },
            ),
          ),
          center: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
              },
            ),
          ),
          imageContents: Type.String({
            description:
              'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
          }),
          name: Type.String({ description: 'The name of your floor plan.' }),
          topLeftCorner: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  'The longitude and latitude of the top left corner of your floor plan.',
              },
            ),
          ),
          topRightCorner: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  'The longitude and latitude of the top right corner of your floor plan.',
              },
            ),
          ),
        },
        { examples: [{}] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans/:floorPlanId',
    tbValidator('param', Type.Object({ networkId: Type.String(), floorPlanId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/floorPlans/:floorPlanId',
    tbValidator('param', Type.Object({ networkId: Type.String(), floorPlanId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          bottomLeftCorner: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  'The longitude and latitude of the bottom left corner of your floor plan.',
              },
            ),
          ),
          bottomRightCorner: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  'The longitude and latitude of the bottom right corner of your floor plan.',
              },
            ),
          ),
          center: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
              },
            ),
          ),
          imageContents: Type.Optional(
            Type.String({
              description:
                "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of your floor plan.' })),
          topLeftCorner: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  'The longitude and latitude of the top left corner of your floor plan.',
              },
            ),
          ),
          topRightCorner: Type.Optional(
            Type.Object(
              {
                lat: Type.Optional(Type.Number({ description: 'Latitude' })),
                lng: Type.Optional(Type.Number({ description: 'Longitude' })),
              },
              {
                description:
                  'The longitude and latitude of the top right corner of your floor plan.',
              },
            ),
          ),
        },
        { examples: [{}] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/floorPlans/:floorPlanId',
    tbValidator('param', Type.Object({ networkId: Type.String(), floorPlanId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l3FirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/l3FirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.Optional(
                  Type.String({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Type.String({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Type.Union(
                  [
                    Type.Literal('any'),
                    Type.Literal('icmp'),
                    Type.Literal('icmp6'),
                    Type.Literal('tcp'),
                    Type.Literal('udp'),
                  ],
                  {
                    description:
                      "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  },
                ),
                srcCidr: Type.String({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
                srcPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
              {
                description:
                  'An ordered array of the firewall rules (not including the default rule)',
              },
            ),
          ),
          syslogDefaultRule: Type.Optional(
            Type.Boolean({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l7FirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/l7FirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                policy: Type.Optional(
                  Type.Literal('deny', { description: "'Deny' traffic specified by this rule" }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('application'),
                      Type.Literal('applicationCategory'),
                      Type.Literal('host'),
                      Type.Literal('ipRange'),
                      Type.Literal('port'),
                    ],
                    {
                      description:
                        "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
                    },
                  ),
                ),
                value: Type.Optional(
                  Type.String({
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l7FirewallRules/applicationCategories',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/latencyStats',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(Type.Union([Type.Literal('2.4'), Type.Literal('5')])),
        ssid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apTag: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    tbValidator(
      'param',
      Type.Object({ networkId: Type.String(), merakiAuthUserId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/oneToManyNatRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/oneToManyNatRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Array(
            Type.Object({
              portRules: Type.Array(
                Type.Object({
                  allowedIps: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                    }),
                  ),
                  localIp: Type.Optional(
                    Type.String({
                      description: 'Local IP address to which traffic will be forwarded',
                    }),
                  ),
                  localPort: Type.Optional(
                    Type.String({
                      description:
                        'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                    }),
                  ),
                  name: Type.Optional(Type.String({ description: 'A description of the rule' })),
                  protocol: Type.Optional(
                    Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
                      description: "'tcp' or 'udp'",
                    }),
                  ),
                  publicPort: Type.Optional(
                    Type.String({
                      description: 'Destination port of the traffic that is arriving on the WAN',
                    }),
                  ),
                }),
                { description: 'An array of associated forwarding rules' },
              ),
              publicIp: Type.String({
                description:
                  'The IP address that will be used to access the internal resource from the WAN',
              }),
              uplink: Type.Union([Type.Literal('internet1'), Type.Literal('internet2')], {
                description:
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
              }),
            }),
            { description: 'An array of 1:Many nat rules' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/oneToOneNatRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/oneToOneNatRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Array(
            Type.Object({
              allowedInbound: Type.Optional(
                Type.Array(
                  Type.Object({
                    allowedIps: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                      }),
                    ),
                    destinationPorts: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'An array of ports or port ranges that will be forwarded to the host on the LAN',
                      }),
                    ),
                    protocol: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('any'),
                          Type.Literal('icmp-ping'),
                          Type.Literal('tcp'),
                          Type.Literal('udp'),
                        ],
                        {
                          description:
                            "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                        },
                      ),
                    ),
                  }),
                  {
                    description:
                      'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
                  },
                ),
              ),
              lanIp: Type.String({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              }),
              name: Type.Optional(Type.String({ description: 'A descriptive name for the rule' })),
              publicIp: Type.Optional(
                Type.String({
                  description:
                    'The IP address that will be used to access the internal resource from the WAN',
                }),
              ),
              uplink: Type.Optional(
                Type.Union([Type.Literal('internet1'), Type.Literal('internet2')], {
                  description:
                    "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
                }),
              ),
            }),
            { description: 'An array of 1:1 nat rules' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/piiKeys',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        username: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        imei: Type.Optional(Type.String()),
        bluetoothMac: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/pii/requests',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          datasets: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
            }),
          ),
          email: Type.Optional(
            Type.String({
              description:
                'The email of a network user account. Only applies to "delete" requests.',
            }),
          ),
          mac: Type.Optional(
            Type.String({
              description:
                'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
            }),
          ),
          smDeviceId: Type.Optional(
            Type.String({
              description:
                'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
            }),
          ),
          smUserId: Type.Optional(
            Type.String({
              description:
                'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('delete'), Type.Literal('restrict processing')], {
              description: 'One of "delete" or "restrict processing"',
            }),
          ),
          username: Type.Optional(
            Type.String({
              description: 'The username of a network log in. Only applies to "delete" requests.',
            }),
          ),
        },
        { examples: [{ datasets: ['usage', 'events'], mac: '00:77:00:77:00:77', type: 'delete' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests/:requestId',
    tbValidator('param', Type.Object({ networkId: Type.String(), requestId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/pii/requests/:requestId',
    tbValidator('param', Type.Object({ networkId: Type.String(), requestId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smDevicesForKey',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        username: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        imei: Type.Optional(Type.String()),
        bluetoothMac: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smOwnersForKey',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        username: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        imei: Type.Optional(Type.String()),
        bluetoothMac: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/portForwardingRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/portForwardingRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Array(
            Type.Object({
              allowedIps: Type.Array(Type.String(), {
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
              }),
              lanIp: Type.String({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              }),
              localPort: Type.String({
                description:
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
              }),
              name: Type.Optional(Type.String({ description: 'A descriptive name for the rule' })),
              protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
                description: 'TCP or UDP',
              }),
              publicPort: Type.String({
                description: 'A port or port ranges that will be forwarded to the host on the LAN',
              }),
              uplink: Type.Optional(
                Type.Union(
                  [Type.Literal('both'), Type.Literal('internet1'), Type.Literal('internet2')],
                  {
                    description:
                      "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
                  },
                ),
              ),
            }),
            { description: 'An array of port forwarding params' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/security/intrusionSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/security/intrusionSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          idsRulesets: Type.Optional(
            Type.Union(
              [Type.Literal('balanced'), Type.Literal('connectivity'), Type.Literal('security')],
              {
                description:
                  "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
              },
            ),
          ),
          mode: Type.Optional(
            Type.Union(
              [Type.Literal('detection'), Type.Literal('disabled'), Type.Literal('prevention')],
              {
                description:
                  "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
              },
            ),
          ),
          protectedNetworks: Type.Optional(
            Type.Object(
              {
                excludedCidr: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
                  }),
                ),
                includedCidr: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
                  }),
                ),
                useDefault: Type.Optional(
                  Type.Boolean({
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/security/malwareSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/security/malwareSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          allowedFiles: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.String({ description: 'Comment about the allowed entity' }),
                sha256: Type.String({ description: 'The file sha256 hash to allow' }),
              }),
              {
                description:
                  'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
              },
            ),
          ),
          allowedUrls: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.String({ description: 'Comment about the allowed entity' }),
                url: Type.String({ description: 'The url to allow' }),
              }),
              {
                description:
                  'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
              },
            ),
          ),
          mode: Type.Union([Type.Literal('disabled'), Type.Literal('enabled')], {
            description: "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/securityEvents',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/siteToSiteVpn',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/siteToSiteVpn',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          hubs: Type.Optional(
            Type.Array(
              Type.Object({
                hubId: Type.String({ description: 'The network ID of the hub.' }),
                useDefaultRoute: Type.Optional(
                  Type.Boolean({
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
          mode: Type.Union([Type.Literal('hub'), Type.Literal('none'), Type.Literal('spoke')], {
            description: "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
          }),
          subnets: Type.Optional(
            Type.Array(
              Type.Object({
                localSubnet: Type.String({
                  description: 'The CIDR notation subnet used within the VPN',
                }),
                useVpn: Type.Optional(
                  Type.Boolean({ description: 'Indicates the presence of the subnet in the VPN' }),
                ),
              }),
              { description: 'The list of subnets and their VPN presence.' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/bypassActivationLockAttempts',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ids: Type.Array(Type.String(), {
            description: 'The ids of the devices to attempt activation lock bypass.',
          }),
        },
        { examples: [{ ids: ['1284392014819', '2983092129865'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/bypassActivationLockAttempts/:attemptId',
    tbValidator('param', Type.Object({ networkId: Type.String(), attemptId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/device/fields',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          deviceFields: Type.Object(
            {
              name: Type.Optional(Type.String({ description: 'New name for the device' })),
              notes: Type.Optional(Type.String({ description: 'New notes for the device' })),
            },
            { description: 'The new fields of the device. Each field of this object is optional.' },
          ),
          id: Type.Optional(Type.String({ description: 'The id of the device to be modified.' })),
          serial: Type.Optional(
            Type.String({ description: 'The serial of the device to be modified.' }),
          ),
          wifiMac: Type.Optional(
            Type.String({ description: 'The wifiMac of the device to be modified.' }),
          ),
        },
        {
          examples: [
            {
              deviceFields: { name: "Miles's phone", notes: "Here's some info about my device" },
              id: '1284392014819',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/device/wipe',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          id: Type.Optional(Type.String({ description: 'The id of the device to be wiped.' })),
          pin: Type.Optional(
            Type.Integer({
              description:
                'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
            }),
          ),
          serial: Type.Optional(
            Type.String({ description: 'The serial of the device to be wiped.' }),
          ),
          wifiMac: Type.Optional(
            Type.String({ description: 'The wifiMac of the device to be wiped.' }),
          ),
        },
        { examples: [{ id: '1284392014819' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/device/:deviceId/refreshDetails',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        wifiMacs: Type.Optional(Type.String()),
        serials: Type.Optional(Type.String()),
        ids: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String()),
        batchSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        batchToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/devices/checkin',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ids: Type.Optional(
            Type.String({ description: 'The ids of the devices to be checked-in.' }),
          ),
          scope: Type.Optional(
            Type.String({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
            }),
          ),
          serials: Type.Optional(
            Type.String({ description: 'The serials of the devices to be checked-in.' }),
          ),
          wifiMacs: Type.Optional(
            Type.String({ description: 'The wifiMacs of the devices to be checked-in.' }),
          ),
        },
        { examples: [{ ids: '"1284392014819"' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/devices/tags',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ids: Type.Optional(
            Type.String({ description: 'The ids of the devices to be modified.' }),
          ),
          scope: Type.Optional(
            Type.String({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
            }),
          ),
          serials: Type.Optional(
            Type.String({ description: 'The serials of the devices to be modified.' }),
          ),
          tags: Type.String({ description: 'The tags to be added, deleted, or updated.' }),
          updateAction: Type.String({
            description:
              'One of add, delete, or update. Only devices that have been modified will be returned.',
          }),
          wifiMacs: Type.Optional(
            Type.String({ description: 'The wifiMacs of the devices to be modified.' }),
          ),
        },
        { examples: [{ scope: 'withAny, old_tag', tags: 'tag1,tag2', updateAction: 'add' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/unenroll',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/profiles',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        withDetails: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/targetGroups',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of this target group' })),
          scope: Type.Optional(
            Type.String({
              description:
                'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
            }),
          ),
        },
        { examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    tbValidator('param', Type.Object({ networkId: Type.String(), targetGroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        withDetails: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    tbValidator('param', Type.Object({ networkId: Type.String(), targetGroupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of this target group' })),
          scope: Type.Optional(
            Type.String({
              description:
                'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
            }),
          ),
        },
        { examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    tbValidator('param', Type.Object({ networkId: Type.String(), targetGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/user/:userId/deviceProfiles',
    tbValidator('param', Type.Object({ networkId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/user/:userId/softwares',
    tbValidator('param', Type.Object({ networkId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.String()),
        usernames: Type.Optional(Type.String()),
        emails: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/cellularUsageHistory',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/certs',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/deviceProfiles',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/networkAdapters',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/restrictions',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/securityCenters',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/softwares',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/wlanLists',
    tbValidator('param', Type.Object({ networkId: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/snmpSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/splashLoginAttempts',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ssidNumber: Type.Optional(
          Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
            Type.Literal(5),
            Type.Literal(6),
            Type.Literal(7),
            Type.Literal(8),
            Type.Literal(9),
            Type.Literal(10),
            Type.Literal(11),
            Type.Literal(12),
            Type.Literal(13),
            Type.Literal(14),
          ]),
        ),
        loginIdentifier: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/split',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number',
    tbValidator('param', Type.Object({ networkId: Type.String(), number: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number',
    tbValidator('param', Type.Object({ networkId: Type.String(), number: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          apTagsAndVlanIds: Type.Optional(
            Type.Array(
              Type.Object({
                tags: Type.Optional(
                  Type.String({ description: 'Comma-separated list of AP tags' }),
                ),
                vlanId: Type.Optional(
                  Type.Integer({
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
          authMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('8021x-google'),
                Type.Literal('8021x-localradius'),
                Type.Literal('8021x-meraki'),
                Type.Literal('8021x-nac'),
                Type.Literal('8021x-radius'),
                Type.Literal('ipsk-with-radius'),
                Type.Literal('ipsk-without-radius'),
                Type.Literal('open'),
                Type.Literal('open-enhanced'),
                Type.Literal('open-with-nac'),
                Type.Literal('open-with-radius'),
                Type.Literal('psk'),
              ],
              {
                description:
                  "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
              },
            ),
          ),
          availabilityTags: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
            }),
          ),
          availableOnAllAps: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
            }),
          ),
          bandSelection: Type.Optional(
            Type.String({
              description:
                "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
            }),
          ),
          concentratorNetworkId: Type.Optional(
            Type.String({
              description:
                "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
            }),
          ),
          defaultVlanId: Type.Optional(
            Type.Integer({
              description:
                "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
            }),
          ),
          disassociateClientsOnVpnFailover: Type.Optional(
            Type.Boolean({
              description:
                "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
            }),
          ),
          enabled: Type.Optional(
            Type.Boolean({ description: 'Whether or not the SSID is enabled' }),
          ),
          encryptionMode: Type.Optional(
            Type.Union([Type.Literal('wep'), Type.Literal('wpa')], {
              description:
                "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
            }),
          ),
          enterpriseAdminAccess: Type.Optional(
            Type.Union([Type.Literal('access disabled'), Type.Literal('access enabled')], {
              description:
                "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
            }),
          ),
          ipAssignmentMode: Type.Optional(
            Type.String({
              description:
                "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
            }),
          ),
          lanIsolationEnabled: Type.Optional(
            Type.Boolean({
              description:
                "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
            }),
          ),
          minBitrate: Type.Optional(
            Type.Number({
              description:
                "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the SSID' })),
          perClientBandwidthLimitDown: Type.Optional(
            Type.Integer({
              description: 'The download bandwidth limit in Kbps. (0 represents no limit.)',
            }),
          ),
          perClientBandwidthLimitUp: Type.Optional(
            Type.Integer({
              description: 'The upload bandwidth limit in Kbps. (0 represents no limit.)',
            }),
          ),
          psk: Type.Optional(
            Type.String({
              description:
                "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
            }),
          ),
          radiusAccountingEnabled: Type.Optional(
            Type.Boolean({
              description:
                "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
            }),
          ),
          radiusAccountingServers: Type.Optional(
            Type.Array(
              Type.Object({
                host: Type.String({
                  description: 'IP address to which the APs will send RADIUS accounting messages',
                }),
                port: Type.Optional(
                  Type.Integer({
                    description:
                      'Port on the RADIUS server that is listening for accounting messages',
                  }),
                ),
                secret: Type.Optional(
                  Type.String({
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
          radiusAttributeForGroupPolicies: Type.Optional(
            Type.String({
              description:
                "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
            }),
          ),
          radiusCoaEnabled: Type.Optional(
            Type.Boolean({
              description:
                'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
            }),
          ),
          radiusFailoverPolicy: Type.Optional(
            Type.Union([Type.Literal('Allow access'), Type.Literal('Deny access')], {
              description:
                "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
            }),
          ),
          radiusLoadBalancingPolicy: Type.Optional(
            Type.Union([Type.Literal('Round robin'), Type.Literal('Strict priority order')], {
              description:
                "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
            }),
          ),
          radiusOverride: Type.Optional(
            Type.Boolean({
              description:
                "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
            }),
          ),
          radiusServers: Type.Optional(
            Type.Array(
              Type.Object({
                host: Type.String({ description: 'IP address of your RADIUS server' }),
                port: Type.Optional(
                  Type.Integer({
                    description: 'UDP port the RADIUS server listens on for Access-requests',
                  }),
                ),
                secret: Type.Optional(Type.String({ description: 'RADIUS client shared secret' })),
              }),
              {
                description:
                  "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
              },
            ),
          ),
          secondaryConcentratorNetworkId: Type.Optional(
            Type.String({
              description:
                "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
            }),
          ),
          splashPage: Type.Optional(
            Type.Union(
              [
                Type.Literal('Billing'),
                Type.Literal('Cisco ISE'),
                Type.Literal('Click-through splash page'),
                Type.Literal('Facebook Wi-Fi'),
                Type.Literal('Google Apps domain'),
                Type.Literal('Google OAuth'),
                Type.Literal('None'),
                Type.Literal('Password-protected with Active Directory'),
                Type.Literal('Password-protected with LDAP'),
                Type.Literal('Password-protected with Meraki RADIUS'),
                Type.Literal('Password-protected with custom RADIUS'),
                Type.Literal('SMS authentication'),
                Type.Literal('Sponsored guest'),
                Type.Literal('Systems Manager Sentry'),
              ],
              {
                description:
                  "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
              },
            ),
          ),
          useVlanTagging: Type.Optional(
            Type.Boolean({
              description:
                "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
            }),
          ),
          visible: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
            }),
          ),
          vlanId: Type.Optional(
            Type.Integer({
              description:
                "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
            }),
          ),
          walledGardenEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
            }),
          ),
          walledGardenRanges: Type.Optional(
            Type.String({
              description:
                "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
            }),
          ),
          wpaEncryptionMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('WPA1 and WPA2'),
                Type.Literal('WPA1 only'),
                Type.Literal('WPA2 only'),
                Type.Literal('WPA3 Transition Mode'),
                Type.Literal('WPA3 only'),
              ],
              {
                description:
                  "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
              },
            ),
          ),
        },
        { examples: [{ enabled: true, name: 'My SSID' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number/l3FirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String(), number: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number/l3FirewallRules',
    tbValidator('param', Type.Object({ networkId: Type.String(), number: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          allowLanAccess: Type.Optional(
            Type.Boolean({
              description:
                'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
            }),
          ),
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.Optional(
                  Type.String({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Type.String({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Type.Union(
                  [
                    Type.Literal('any'),
                    Type.Literal('icmp'),
                    Type.Literal('icmp6'),
                    Type.Literal('tcp'),
                    Type.Literal('udp'),
                  ],
                  {
                    description:
                      "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  },
                ),
              }),
              {
                description:
                  'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number/splashSettings',
    tbValidator('param', Type.Object({ networkId: Type.String(), number: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number/splashSettings',
    tbValidator('param', Type.Object({ networkId: Type.String(), number: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          splashUrl: Type.Optional(
            Type.String({
              description:
                "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
            }),
          ),
          useSplashUrl: Type.Optional(
            Type.Boolean({
              description:
                "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
            }),
          ),
        },
        { examples: [{ splashUrl: 'https://www.custom_splash_url.com', useSplashUrl: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/staticRoutes',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/staticRoutes',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          gatewayIp: Type.String({ description: 'The gateway IP (next hop) of the static route' }),
          name: Type.String({ description: 'The name of the new static route' }),
          subnet: Type.String({ description: 'The subnet of the static route' }),
        },
        { examples: [{ gatewayIp: '1.2.3.5', name: 'My route', subnet: '192.168.1.0/24' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    tbValidator('param', Type.Object({ networkId: Type.String(), staticRouteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    tbValidator('param', Type.Object({ networkId: Type.String(), staticRouteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'The enabled state of the static route' }),
          ),
          fixedIpAssignments: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
              },
            ),
          ),
          gatewayIp: Type.Optional(
            Type.String({ description: 'The gateway IP (next hop) of the static route' }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the static route' })),
          reservedIpRanges: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.String({ description: 'A text comment for the reserved range' }),
                end: Type.String({ description: 'The last IP in the reserved range' }),
                start: Type.String({ description: 'The first IP in the reserved range' }),
              }),
              { description: 'The DHCP reserved IP ranges on the static route' },
            ),
          ),
          subnet: Type.Optional(Type.String({ description: 'The subnet of the static route' })),
        },
        {
          examples: [
            {
              fixedIpAssignments: {
                '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' },
              },
              name: 'My route',
              reservedIpRanges: [
                { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
              ],
              subnet: '192.168.1.0/24',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    tbValidator('param', Type.Object({ networkId: Type.String(), staticRouteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/swapWarmSpare',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/linkAggregations',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/linkAggregations',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          switchPorts: Type.Optional(
            Type.Array(
              Type.Object({
                portId: Type.String({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
                serial: Type.String({ description: 'Serial number of the switch.' }),
              }),
              {
                description:
                  'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
              },
            ),
          ),
          switchProfilePorts: Type.Optional(
            Type.Array(
              Type.Object({
                portId: Type.String({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
                profile: Type.String({ description: 'Profile identifier.' }),
              }),
              {
                description:
                  'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    tbValidator(
      'param',
      Type.Object({ networkId: Type.String(), linkAggregationId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          switchPorts: Type.Optional(
            Type.Array(
              Type.Object({
                portId: Type.String({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
                serial: Type.String({ description: 'Serial number of the switch.' }),
              }),
              {
                description:
                  'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
              },
            ),
          ),
          switchProfilePorts: Type.Optional(
            Type.Array(
              Type.Object({
                portId: Type.String({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
                profile: Type.String({ description: 'Profile identifier.' }),
              }),
              {
                description:
                  'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    tbValidator(
      'param',
      Type.Object({ networkId: Type.String(), linkAggregationId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/portSchedules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/portSchedules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name for your port schedule. Required' }),
          portSchedule: Type.Optional(
            Type.Object(
              {
                friday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Friday.' },
                  ),
                ),
                monday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Monday.' },
                  ),
                ),
                saturday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Saturday.' },
                  ),
                ),
                sunday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Sunday.' },
                  ),
                ),
                thursday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Thursday.' },
                  ),
                ),
                tuesday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Tuesday.' },
                  ),
                ),
                wednesday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    tbValidator('param', Type.Object({ networkId: Type.String(), portScheduleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name for your port schedule.' })),
          portSchedule: Type.Optional(
            Type.Object(
              {
                friday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Friday.' },
                  ),
                ),
                monday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Monday.' },
                  ),
                ),
                saturday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Saturday.' },
                  ),
                ),
                sunday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Sunday.' },
                  ),
                ),
                thursday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Thursday.' },
                  ),
                ),
                tuesday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                    },
                    { description: 'The schedule object for Tuesday.' },
                  ),
                ),
                wednesday: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                        }),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description:
                            "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    tbValidator('param', Type.Object({ networkId: Type.String(), portScheduleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          powerExceptions: Type.Optional(
            Type.Array(
              Type.Object({
                powerType: Type.Union(
                  [
                    Type.Literal('combined'),
                    Type.Literal('redundant'),
                    Type.Literal('useNetworkSetting'),
                  ],
                  { description: 'Per switch exception (combined, redundant, useNetworkSetting)' },
                ),
                serial: Type.String({ description: 'Serial number of the switch' }),
              }),
              { description: 'Exceptions on a per switch basis to "useCombinedPower"' },
            ),
          ),
          useCombinedPower: Type.Optional(
            Type.Boolean({
              description:
                'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
            }),
          ),
          vlan: Type.Optional(Type.Integer({ description: 'Management VLAN' })),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/mtu',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/mtu',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          defaultMtuSize: Type.Optional(
            Type.Integer({
              description: 'MTU size for the entire network. Default value is 9578.',
            }),
          ),
          overrides: Type.Optional(
            Type.Array(
              Type.Object({
                mtuSize: Type.Integer({
                  description: 'MTU size for the switches or switch profiles.',
                }),
                switchProfiles: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of switch profile IDs. Applicable only for template network.',
                  }),
                ),
                switches: Type.Optional(
                  Type.Array(Type.String(), {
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
          examples: [
            {
              defaultMtuSize: 9578,
              overrides: [
                { mtuSize: 1500, switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] },
                { mtuSize: 1600, switchProfiles: ['1284392014819', '2983092129865'] },
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/multicast',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/multicast',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          defaultSettings: Type.Optional(
            Type.Object(
              {
                floodUnknownMulticastTrafficEnabled: Type.Optional(
                  Type.Boolean({
                    description: 'Flood unknown multicast traffic setting for entire network',
                  }),
                ),
                igmpSnoopingEnabled: Type.Optional(
                  Type.Boolean({ description: 'IGMP snooping setting for entire network' }),
                ),
              },
              {
                description:
                  'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
              },
            ),
          ),
          overrides: Type.Optional(
            Type.Array(
              Type.Object({
                floodUnknownMulticastTrafficEnabled: Type.Boolean({
                  description:
                    'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
                }),
                igmpSnoopingEnabled: Type.Boolean({
                  description:
                    'IGMP snooping setting for switches, switch stacks or switch profiles',
                }),
                stacks: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'List of switch stack ids for non-template network',
                  }),
                ),
                switchProfiles: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'List of switch profiles ids for template network',
                  }),
                ),
                switches: Type.Optional(
                  Type.Array(Type.String(), {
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
          examples: [
            {
              defaultSettings: {
                floodUnknownMulticastTrafficEnabled: true,
                igmpSnoopingEnabled: true,
              },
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/settings/qosRules',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          dscp: Type.Optional(
            Type.Integer({
              description: 'DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0',
            }),
          ),
          dstPort: Type.Optional(
            Type.Integer({
              description:
                'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            }),
          ),
          dstPortRange: Type.Optional(
            Type.String({
              description:
                'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
            }),
          ),
          protocol: Type.Optional(
            Type.Union([Type.Literal('ANY'), Type.Literal('TCP'), Type.Literal('UDP')], {
              description:
                'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
            }),
          ),
          srcPort: Type.Optional(
            Type.Integer({
              description:
                'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            }),
          ),
          srcPortRange: Type.Optional(
            Type.String({
              description:
                'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
            }),
          ),
          vlan: Type.Integer({
            description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules/order',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/qosRules/order',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ruleIds: Type.Array(Type.String(), {
            description:
              'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
          }),
        },
        { examples: [{ ruleIds: ['1284392014819', '2983092129865'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    tbValidator('param', Type.Object({ networkId: Type.String(), qosRuleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    tbValidator('param', Type.Object({ networkId: Type.String(), qosRuleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          dscp: Type.Optional(
            Type.Integer({
              description:
                'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
            }),
          ),
          dstPort: Type.Optional(
            Type.Integer({
              description:
                'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            }),
          ),
          dstPortRange: Type.Optional(
            Type.String({
              description:
                'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
            }),
          ),
          protocol: Type.Optional(
            Type.Union([Type.Literal('ANY'), Type.Literal('TCP'), Type.Literal('UDP')], {
              description:
                'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
            }),
          ),
          srcPort: Type.Optional(
            Type.Integer({
              description:
                'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            }),
          ),
          srcPortRange: Type.Optional(
            Type.String({
              description:
                'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
            }),
          ),
          vlan: Type.Optional(
            Type.Integer({
              description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    tbValidator('param', Type.Object({ networkId: Type.String(), qosRuleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/stormControl',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/stormControl',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          broadcastThreshold: Type.Optional(
            Type.Integer({
              description:
                'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
            }),
          ),
          multicastThreshold: Type.Optional(
            Type.Integer({
              description:
                'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
            }),
          ),
          unknownUnicastThreshold: Type.Optional(
            Type.Integer({
              description:
                'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
            }),
          ),
        },
        {
          examples: [
            { broadcastThreshold: 30, multicastThreshold: 30, unknownUnicastThreshold: 30 },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switchStacks',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the new stack' }),
          serials: Type.Array(Type.String(), {
            description: 'An array of switch serials to be added into the new stack',
          }),
        },
        { examples: [{ name: 'A cool stack', serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switchStacks/:switchStackId',
    tbValidator('param', Type.Object({ networkId: Type.String(), switchStackId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switchStacks/:switchStackId',
    tbValidator('param', Type.Object({ networkId: Type.String(), switchStackId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks/:switchStackId/add',
    tbValidator('param', Type.Object({ networkId: Type.String(), switchStackId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { serial: Type.String({ description: 'The serial of the switch to be added' }) },
        { examples: [{ serial: 'QBZY-XWVU-TSRQ' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks/:switchStackId/remove',
    tbValidator('param', Type.Object({ networkId: Type.String(), switchStackId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { serial: Type.String({ description: 'The serial of the switch to be removed' }) },
        { examples: [{ serial: 'QBZY-XWVU-TSRQ' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/syslogServers',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/syslogServers',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          servers: Type.Array(
            Type.Object({
              host: Type.String({ description: 'The IP address of the syslog server' }),
              port: Type.Integer({ description: 'The port of the syslog server' }),
              roles: Type.Array(Type.String(), {
                description:
                  "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
              }),
            }),
            { description: 'A list of the syslog servers for this network' },
          ),
        },
        {
          examples: [
            { servers: [{ host: '1.2.3.4', port: 443, roles: ['Wireless event log', 'URLs'] }] },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/traffic',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        deviceType: Type.Optional(
          Type.Union([
            Type.Literal('appliance'),
            Type.Literal('combined'),
            Type.Literal('switch'),
            Type.Literal('wireless'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/unbind',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/uplinkSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/uplinkSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          bandwidthLimits: Type.Optional(
            Type.Object(
              {
                cellular: Type.Optional(
                  Type.Object(
                    {
                      limitDown: Type.Optional(
                        Type.Integer({
                          description:
                            'The maximum download limit (integer, in Kbps). null indicates no limit',
                        }),
                      ),
                      limitUp: Type.Optional(
                        Type.Integer({
                          description:
                            'The maximum upload limit (integer, in Kbps). null indicates no limit',
                        }),
                      ),
                    },
                    { description: "The bandwidth settings for the 'cellular' uplink" },
                  ),
                ),
                wan1: Type.Optional(
                  Type.Object(
                    {
                      limitDown: Type.Optional(
                        Type.Integer({
                          description:
                            'The maximum download limit (integer, in Kbps). null indicates no limit',
                        }),
                      ),
                      limitUp: Type.Optional(
                        Type.Integer({
                          description:
                            'The maximum upload limit (integer, in Kbps). null indicates no limit',
                        }),
                      ),
                    },
                    { description: "The bandwidth settings for the 'wan1' uplink" },
                  ),
                ),
                wan2: Type.Optional(
                  Type.Object(
                    {
                      limitDown: Type.Optional(
                        Type.Integer({
                          description:
                            'The maximum download limit (integer, in Kbps). null indicates no limit',
                        }),
                      ),
                      limitUp: Type.Optional(
                        Type.Integer({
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
          examples: [
            {
              bandwidthLimits: {
                cellular: { limitDown: 51200, limitUp: 51200 },
                wan1: { limitDown: 1000000, limitUp: 1000000 },
                wan2: { limitDown: 1000000, limitUp: 1000000 },
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlans',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/vlans',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          applianceIp: Type.String({ description: 'The local IP of the appliance on the VLAN' }),
          groupPolicyId: Type.Optional(
            Type.String({ description: 'The id of the desired group policy to apply to the VLAN' }),
          ),
          id: Type.String({
            description: 'The VLAN ID of the new VLAN (must be between 1 and 4094)',
          }),
          name: Type.String({ description: 'The name of the new VLAN' }),
          subnet: Type.String({ description: 'The subnet of the VLAN' }),
        },
        {
          examples: [
            {
              applianceIp: '192.168.1.2',
              groupPolicyId: '101',
              id: '1234',
              name: 'My VLAN',
              subnet: '192.168.1.0/24',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlans/:vlanId',
    tbValidator('param', Type.Object({ networkId: Type.String(), vlanId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/vlans/:vlanId',
    tbValidator('param', Type.Object({ networkId: Type.String(), vlanId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          applianceIp: Type.Optional(
            Type.String({ description: 'The local IP of the appliance on the VLAN' }),
          ),
          dhcpBootFilename: Type.Optional(
            Type.String({ description: 'DHCP boot option for boot filename' }),
          ),
          dhcpBootNextServer: Type.Optional(
            Type.String({
              description:
                'DHCP boot option to direct boot clients to the server to load the boot file from',
            }),
          ),
          dhcpBootOptionsEnabled: Type.Optional(
            Type.Boolean({ description: 'Use DHCP boot options specified in other properties' }),
          ),
          dhcpHandling: Type.Optional(
            Type.Union(
              [
                Type.Literal('Do not respond to DHCP requests'),
                Type.Literal('Relay DHCP to another server'),
                Type.Literal('Run a DHCP server'),
              ],
              {
                description:
                  "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
              },
            ),
          ),
          dhcpLeaseTime: Type.Optional(
            Type.Union(
              [
                Type.Literal('1 day'),
                Type.Literal('1 hour'),
                Type.Literal('1 week'),
                Type.Literal('12 hours'),
                Type.Literal('30 minutes'),
                Type.Literal('4 hours'),
              ],
              {
                description:
                  "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
              },
            ),
          ),
          dhcpOptions: Type.Optional(
            Type.Array(
              Type.Object({
                code: Type.String({
                  description:
                    'The code for the DHCP option. This should be an integer between 2 and 254.',
                }),
                type: Type.Union(
                  [
                    Type.Literal('hex'),
                    Type.Literal('integer'),
                    Type.Literal('ip'),
                    Type.Literal('text'),
                  ],
                  {
                    description:
                      "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
                  },
                ),
                value: Type.String({ description: 'The value for the DHCP option' }),
              }),
              {
                description:
                  'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
              },
            ),
          ),
          dhcpRelayServerIps: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The IPs of the DHCP servers that DHCP requests should be relayed to',
            }),
          ),
          dnsNameservers: Type.Optional(
            Type.String({
              description:
                'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
            }),
          ),
          fixedIpAssignments: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
              },
            ),
          ),
          groupPolicyId: Type.Optional(
            Type.String({ description: 'The id of the desired group policy to apply to the VLAN' }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the VLAN' })),
          reservedIpRanges: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.String({ description: 'A text comment for the reserved range' }),
                end: Type.String({ description: 'The last IP in the reserved range' }),
                start: Type.String({ description: 'The first IP in the reserved range' }),
              }),
              { description: 'The DHCP reserved IP ranges on the VLAN' },
            ),
          ),
          subnet: Type.Optional(Type.String({ description: 'The subnet of the VLAN' })),
          vpnNatSubnet: Type.Optional(
            Type.String({
              description:
                'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
            }),
          ),
        },
        {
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
              fixedIpAssignments: {
                '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' },
              },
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/vlans/:vlanId',
    tbValidator('param', Type.Object({ networkId: Type.String(), vlanId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlansEnabledState',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/vlansEnabledState',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Boolean({
            description:
              'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
          }),
        },
        { examples: [{ enabled: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/warmSpareSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/warmSpareSettings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Boolean({ description: 'Enable warm spare' }),
          spareSerial: Type.Optional(
            Type.String({ description: 'Serial number of the warm spare appliance' }),
          ),
          uplinkMode: Type.Optional(
            Type.String({ description: 'Uplink mode, either virtual or public' }),
          ),
          virtualIp1: Type.Optional(Type.String({ description: 'The WAN 1 shared IP' })),
          virtualIp2: Type.Optional(Type.String({ description: 'The WAN 2 shared IP' })),
        },
        {
          examples: [
            {
              enabled: true,
              spareSerial: 'Q234-ABCD-5678',
              uplinkMode: 'virtual',
              virtualIp1: '1.2.3.4',
              virtualIp2: '1.2.3.4',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeTemplateProfiles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/rfProfiles',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          apBandSettings: Type.Optional(
            Type.Object(
              {
                bandOperationMode: Type.Optional(
                  Type.Union([Type.Literal('2.4ghz'), Type.Literal('5ghz'), Type.Literal('dual')], {
                    description: "Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual.",
                  }),
                ),
                bandSteeringEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Steers client to most open band. Can be either true or false. Defaults to true.',
                  }),
                ),
              },
              { description: "Settings that will be enabled if selectionType is set to 'ap'." },
            ),
          ),
          bandSelectionType: Type.Union([Type.Literal('ap'), Type.Literal('ssid')], {
            description:
              "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
          }),
          clientBalancingEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Steers client to best available access point. Can be either true or false. Defaults to true.',
            }),
          ),
          fiveGhzSettings: Type.Optional(
            Type.Object(
              {
                channelWidth: Type.Optional(
                  Type.String({
                    description:
                      "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
                  }),
                ),
                maxPower: Type.Optional(
                  Type.Integer({
                    description:
                      'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                  }),
                ),
                minBitrate: Type.Optional(
                  Type.Integer({
                    description:
                      "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
                  }),
                ),
                minPower: Type.Optional(
                  Type.Integer({
                    description:
                      'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
                  }),
                ),
                rxsop: Type.Optional(
                  Type.Integer({
                    description:
                      'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                  }),
                ),
                validAutoChannels: Type.Optional(
                  Type.Array(Type.Integer(), {
                    description:
                      "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
                  }),
                ),
              },
              { description: 'Settings related to 5Ghz band' },
            ),
          ),
          minBitrateType: Type.Optional(
            Type.Union([Type.Literal('band'), Type.Literal('ssid')], {
              description:
                "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
            }),
          ),
          name: Type.String({
            description:
              'The name of the new profile. Must be unique. This param is required on creation.',
          }),
          twoFourGhzSettings: Type.Optional(
            Type.Object(
              {
                axEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
                  }),
                ),
                maxPower: Type.Optional(
                  Type.Integer({
                    description:
                      'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                  }),
                ),
                minBitrate: Type.Optional(
                  Type.Number({
                    description:
                      "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
                  }),
                ),
                minPower: Type.Optional(
                  Type.Integer({
                    description:
                      'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
                  }),
                ),
                rxsop: Type.Optional(
                  Type.Integer({
                    description:
                      'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                  }),
                ),
                validAutoChannels: Type.Optional(
                  Type.Array(Type.Integer(), {
                    description:
                      "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
                  }),
                ),
              },
              { description: 'Settings related to 2.4Ghz band' },
            ),
          ),
        },
        { examples: [{}] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    tbValidator('param', Type.Object({ networkId: Type.String(), rfProfileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    tbValidator('param', Type.Object({ networkId: Type.String(), rfProfileId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          apBandSettings: Type.Optional(
            Type.Object(
              {
                bandOperationMode: Type.Optional(
                  Type.Union([Type.Literal('2.4ghz'), Type.Literal('5ghz'), Type.Literal('dual')], {
                    description: "Choice between 'dual', '2.4ghz' or '5ghz'.",
                  }),
                ),
                bandSteeringEnabled: Type.Optional(
                  Type.Boolean({
                    description: 'Steers client to most open band. Can be either true or false.',
                  }),
                ),
              },
              { description: "Settings that will be enabled if selectionType is set to 'ap'." },
            ),
          ),
          bandSelectionType: Type.Optional(
            Type.Union([Type.Literal('ap'), Type.Literal('ssid')], {
              description: "Band selection can be set to either 'ssid' or 'ap'.",
            }),
          ),
          clientBalancingEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Steers client to best available access point. Can be either true or false.',
            }),
          ),
          fiveGhzSettings: Type.Optional(
            Type.Object(
              {
                channelWidth: Type.Optional(
                  Type.String({
                    description:
                      "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
                  }),
                ),
                maxPower: Type.Optional(
                  Type.Integer({
                    description:
                      'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                  }),
                ),
                minBitrate: Type.Optional(
                  Type.Integer({
                    description:
                      "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
                  }),
                ),
                minPower: Type.Optional(
                  Type.Integer({
                    description:
                      'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                  }),
                ),
                rxsop: Type.Optional(
                  Type.Integer({
                    description:
                      'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                  }),
                ),
                validAutoChannels: Type.Optional(
                  Type.Array(Type.Integer(), {
                    description:
                      "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
                  }),
                ),
              },
              { description: 'Settings related to 5Ghz band' },
            ),
          ),
          minBitrateType: Type.Optional(
            Type.Union([Type.Literal('band'), Type.Literal('ssid')], {
              description: "Minimum bitrate can be set to either 'band' or 'ssid'.",
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name of the new profile. Must be unique.' }),
          ),
          twoFourGhzSettings: Type.Optional(
            Type.Object(
              {
                axEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
                  }),
                ),
                maxPower: Type.Optional(
                  Type.Integer({
                    description:
                      'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                  }),
                ),
                minBitrate: Type.Optional(
                  Type.Number({
                    description:
                      "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                  }),
                ),
                minPower: Type.Optional(
                  Type.Integer({
                    description:
                      'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                  }),
                ),
                rxsop: Type.Optional(
                  Type.Integer({
                    description:
                      'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                  }),
                ),
                validAutoChannels: Type.Optional(
                  Type.Array(Type.Integer(), {
                    description:
                      "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
                  }),
                ),
              },
              { description: 'Settings related to 2.4Ghz band' },
            ),
          ),
        },
        { examples: [{}] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    tbValidator('param', Type.Object({ networkId: Type.String(), rfProfileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/settings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/settings',
    tbValidator('param', Type.Object({ networkId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ipv6BridgeEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
            }),
          ),
          ledLightsOn: Type.Optional(
            Type.Boolean({
              description:
                'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
            }),
          ),
          locationAnalyticsEnabled: Type.Optional(
            Type.Boolean({
              description: 'Toggle for enabling or disabling location analytics for your network',
            }),
          ),
          meshingEnabled: Type.Optional(
            Type.Boolean({ description: 'Toggle for enabling or disabling meshing in a network' }),
          ),
          upgradeStrategy: Type.Optional(
            Type.Union(
              [Type.Literal('minimizeClientDowntime'), Type.Literal('minimizeUpgradeTime')],
              {
                description:
                  "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
              },
            ),
          ),
        },
        {
          examples: [
            {
              ipv6BridgeEnabled: false,
              ledLightsOn: false,
              locationAnalyticsEnabled: false,
              meshingEnabled: true,
              upgradeStrategy: 'minimizeUpgradeTime',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:network_id/sm/devices/lock',
    tbValidator('param', Type.Object({ network_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ids: Type.Optional(Type.String({ description: 'The ids of the devices to be locked.' })),
          pin: Type.Optional(
            Type.Integer({
              description:
                'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
            }),
          ),
          scope: Type.Optional(
            Type.String({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
            }),
          ),
          serials: Type.Optional(
            Type.String({ description: 'The serials of the devices to be locked.' }),
          ),
          wifiMacs: Type.Optional(
            Type.String({ description: 'The wifiMacs of the devices to be locked.' }),
          ),
        },
        { examples: [{ ids: '"1284392014819"' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/connectivity',
    tbValidator('param', Type.Object({ network_id: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/desktopLogs',
    tbValidator('param', Type.Object({ network_id: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/deviceCommandLogs',
    tbValidator('param', Type.Object({ network_id: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/performanceHistory',
    tbValidator('param', Type.Object({ network_id: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
