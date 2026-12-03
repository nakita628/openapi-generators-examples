import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const networksHandler = new Hono()
  .get('/networks/:networkId', sValidator('param', v.object({ networkId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/networks/:networkId',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/accessPolicies',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/airMarshal',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/alertSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/alertSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliancePorts',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliancePorts/:appliancePortId',
    sValidator('param', v.object({ networkId: v.string(), appliancePortId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliancePorts/:appliancePortId',
    sValidator('param', v.object({ networkId: v.string(), appliancePortId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/bind',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients/:bluetoothClientId',
    sValidator('param', v.object({ networkId: v.string(), bluetoothClientId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/bluetoothSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
            uuid: v.pipe(
              v.string(),
              v.description('The UUID to be used in the beacon identifier.'),
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
            v.description(
              'The name of the new profile. Must be unique. This parameter is required.',
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', v.object({ networkId: v.string(), qualityRetentionProfileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', v.object({ networkId: v.string(), qualityRetentionProfileId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', v.object({ networkId: v.string(), qualityRetentionProfileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/schedules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/cameras/:serial/snapshot',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cameras/:serial/videoLink',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    sValidator('query', v.partial(v.object({ timestamp: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularFirewallRules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularFirewallRules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/connectionStats',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/latencyStats',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/clients/provision',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/connectionStats',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/events',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/latencyHistory',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/latencyStats',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/policy',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/policy',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/usageHistory',
    sValidator('param', v.object({ networkId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/connectionStats',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/contentFiltering',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/contentFiltering',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/contentFiltering/categories',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/claim',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            serial: v.pipe(
              v.string(),
              v.description('[DEPRECATED] The serial of a device to claim'),
            ),
            serials: v.pipe(
              v.array(v.string()),
              v.description('A list of serials of devices to claim'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/connectionStats',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/latencyStats',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/devices/:serial',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The latitude of a device'),
            ),
            lng: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/connectionStats',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/latencyStats',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/lossAndLatencyHistory',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/performance',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/:serial/reboot',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/:serial/remove',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/uplink',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/wireless/status',
    sValidator('param', v.object({ networkId: v.string(), serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events/eventTypes',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/failedConnections',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firewalledServices',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firewalledServices/:service',
    sValidator('param', v.object({ networkId: v.string(), service: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firewalledServices/:service',
    sValidator('param', v.object({ networkId: v.string(), service: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
              v.description(
                'The longitude and latitude of the bottom left corner of your floor plan.',
              ),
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
              v.description(
                'The longitude and latitude of the top left corner of your floor plan.',
              ),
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
              v.description(
                'The longitude and latitude of the top right corner of your floor plan.',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', v.object({ networkId: v.string(), floorPlanId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', v.object({ networkId: v.string(), floorPlanId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
              v.description(
                'The longitude and latitude of the bottom left corner of your floor plan.',
              ),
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
              v.description(
                'The longitude and latitude of the top left corner of your floor plan.',
              ),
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
              v.description(
                'The longitude and latitude of the top right corner of your floor plan.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', v.object({ networkId: v.string(), floorPlanId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l3FirewallRules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/l3FirewallRules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l7FirewallRules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/l7FirewallRules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l7FirewallRules/applicationCategories',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/latencyStats',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    sValidator('param', v.object({ networkId: v.string(), merakiAuthUserId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/oneToManyNatRules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/oneToManyNatRules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
                        protocol: v.pipe(
                          v.picklist(['tcp', 'udp']),
                          v.description("'tcp' or 'udp'"),
                        ),
                        publicPort: v.pipe(
                          v.string(),
                          v.description(
                            'Destination port of the traffic that is arriving on the WAN',
                          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/oneToOneNatRules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/oneToOneNatRules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
                name: v.optional(
                  v.pipe(v.string(), v.description('A descriptive name for the rule')),
                ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/piiKeys',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          email: v.string(),
          mac: v.string(),
          serial: v.string(),
          imei: v.string(),
          bluetoothMac: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/pii/requests',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
              v.description(
                'The email of a network user account. Only applies to "delete" requests.',
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests/:requestId',
    sValidator('param', v.object({ networkId: v.string(), requestId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/pii/requests/:requestId',
    sValidator('param', v.object({ networkId: v.string(), requestId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smDevicesForKey',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          email: v.string(),
          mac: v.string(),
          serial: v.string(),
          imei: v.string(),
          bluetoothMac: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smOwnersForKey',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          email: v.string(),
          mac: v.string(),
          serial: v.string(),
          imei: v.string(),
          bluetoothMac: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/portForwardingRules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/portForwardingRules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
                name: v.optional(
                  v.pipe(v.string(), v.description('A descriptive name for the rule')),
                ),
                protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description('TCP or UDP')),
                publicPort: v.pipe(
                  v.string(),
                  v.description(
                    'A port or port ranges that will be forwarded to the host on the LAN',
                  ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/security/intrusionSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/security/intrusionSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/security/malwareSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/security/malwareSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
            v.description(
              "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/securityEvents',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/siteToSiteVpn',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/siteToSiteVpn',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/bypassActivationLockAttempts',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ids: v.pipe(
            v.array(v.string()),
            v.description('The ids of the devices to attempt activation lock bypass.'),
          ),
        }),
        v.metadata({ examples: [{ ids: ['1284392014819', '2983092129865'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/bypassActivationLockAttempts/:attemptId',
    sValidator('param', v.object({ networkId: v.string(), attemptId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/device/fields',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/device/wipe',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/device/:deviceId/refreshDetails',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/devices/checkin',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            ids: v.pipe(v.string(), v.description('The ids of the devices to be checked-in.')),
            scope: v.pipe(
              v.string(),
              v.description(
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
              ),
            ),
            serials: v.pipe(
              v.string(),
              v.description('The serials of the devices to be checked-in.'),
            ),
            wifiMacs: v.pipe(
              v.string(),
              v.description('The wifiMacs of the devices to be checked-in.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ ids: '"1284392014819"' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/devices/tags',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ids: v.optional(
            v.pipe(v.string(), v.description('The ids of the devices to be modified.')),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/unenroll',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/profiles',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          withDetails: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/targetGroups',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', v.object({ networkId: v.string(), targetGroupId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          withDetails: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', v.object({ networkId: v.string(), targetGroupId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', v.object({ networkId: v.string(), targetGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/user/:userId/deviceProfiles',
    sValidator('param', v.object({ networkId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/user/:userId/softwares',
    sValidator('param', v.object({ networkId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ ids: v.string(), usernames: v.string(), emails: v.string(), scope: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/cellularUsageHistory',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/certs',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/deviceProfiles',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/networkAdapters',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/restrictions',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/securityCenters',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/softwares',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/wlanLists',
    sValidator('param', v.object({ networkId: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/snmpSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/splashLoginAttempts',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ssidNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/split',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number',
    sValidator('param', v.object({ networkId: v.string(), number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number',
    sValidator('param', v.object({ networkId: v.string(), number: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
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
                    v.description(
                      'IP address to which the APs will send RADIUS accounting messages',
                    ),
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
                  secret: v.optional(
                    v.pipe(v.string(), v.description('RADIUS client shared secret')),
                  ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number/l3FirewallRules',
    sValidator('param', v.object({ networkId: v.string(), number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number/l3FirewallRules',
    sValidator('param', v.object({ networkId: v.string(), number: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number/splashSettings',
    sValidator('param', v.object({ networkId: v.string(), number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number/splashSettings',
    sValidator('param', v.object({ networkId: v.string(), number: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/staticRoutes',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/staticRoutes',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          gatewayIp: v.pipe(
            v.string(),
            v.description('The gateway IP (next hop) of the static route'),
          ),
          name: v.pipe(v.string(), v.description('The name of the new static route')),
          subnet: v.pipe(v.string(), v.description('The subnet of the static route')),
        }),
        v.metadata({
          examples: [{ gatewayIp: '1.2.3.5', name: 'My route', subnet: '192.168.1.0/24' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    sValidator('param', v.object({ networkId: v.string(), staticRouteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    sValidator('param', v.object({ networkId: v.string(), staticRouteId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
                  comment: v.pipe(
                    v.string(),
                    v.description('A text comment for the reserved range'),
                  ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    sValidator('param', v.object({ networkId: v.string(), staticRouteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/swapWarmSpare',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/linkAggregations',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/linkAggregations',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    sValidator('param', v.object({ networkId: v.string(), linkAggregationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    sValidator('param', v.object({ networkId: v.string(), linkAggregationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/portSchedules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/portSchedules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    sValidator('param', v.object({ networkId: v.string(), portScheduleId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    sValidator('param', v.object({ networkId: v.string(), portScheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/mtu',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/mtu',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/multicast',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/multicast',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/settings/qosRules',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules/order',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/qosRules/order',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    sValidator('param', v.object({ networkId: v.string(), qosRuleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    sValidator('param', v.object({ networkId: v.string(), qosRuleId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    sValidator('param', v.object({ networkId: v.string(), qosRuleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/stormControl',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/stormControl',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
          examples: [
            { broadcastThreshold: 30, multicastThreshold: 30, unknownUnicastThreshold: 30 },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switchStacks',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switchStacks/:switchStackId',
    sValidator('param', v.object({ networkId: v.string(), switchStackId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switchStacks/:switchStackId',
    sValidator('param', v.object({ networkId: v.string(), switchStackId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks/:switchStackId/add',
    sValidator('param', v.object({ networkId: v.string(), switchStackId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          serial: v.pipe(v.string(), v.description('The serial of the switch to be added')),
        }),
        v.metadata({ examples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks/:switchStackId/remove',
    sValidator('param', v.object({ networkId: v.string(), switchStackId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          serial: v.pipe(v.string(), v.description('The serial of the switch to be removed')),
        }),
        v.metadata({ examples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/syslogServers',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/syslogServers',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/traffic',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/unbind',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/uplinkSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/uplinkSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlans',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/vlans',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          applianceIp: v.pipe(
            v.string(),
            v.description('The local IP of the appliance on the VLAN'),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlans/:vlanId',
    sValidator('param', v.object({ networkId: v.string(), vlanId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/vlans/:vlanId',
    sValidator('param', v.object({ networkId: v.string(), vlanId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            applianceIp: v.pipe(
              v.string(),
              v.description('The local IP of the appliance on the VLAN'),
            ),
            dhcpBootFilename: v.pipe(
              v.string(),
              v.description('DHCP boot option for boot filename'),
            ),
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
                  comment: v.pipe(
                    v.string(),
                    v.description('A text comment for the reserved range'),
                  ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/vlans/:vlanId',
    sValidator('param', v.object({ networkId: v.string(), vlanId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlansEnabledState',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/vlansEnabledState',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/warmSpareSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/warmSpareSettings',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          includeTemplateProfiles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/rfProfiles',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
              v.description(
                "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', v.object({ networkId: v.string(), rfProfileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', v.object({ networkId: v.string(), rfProfileId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', v.object({ networkId: v.string(), rfProfileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/settings',
    sValidator('param', v.object({ networkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/settings',
    sValidator('param', v.object({ networkId: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:network_id/sm/devices/lock',
    sValidator('param', v.object({ network_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
            wifiMacs: v.pipe(
              v.string(),
              v.description('The wifiMacs of the devices to be locked.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ ids: '"1284392014819"' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/connectivity',
    sValidator('param', v.object({ network_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/desktopLogs',
    sValidator('param', v.object({ network_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/deviceCommandLogs',
    sValidator('param', v.object({ network_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/performanceHistory',
    sValidator('param', v.object({ network_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
