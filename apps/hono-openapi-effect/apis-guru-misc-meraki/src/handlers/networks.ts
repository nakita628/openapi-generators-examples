import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const networksHandler = new Hono()
  .get(
    '/networks/:networkId',
    describeRoute({
      description: 'Return a network',
      operationId: 'getNetwork',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    disableMyMerakiCom: false,
                    enrollmentString: 'my-enrollment-string',
                    id: 'N_24329156',
                    name: 'Main Office',
                    organizationId: '2930418',
                    productTypes: ['appliance', 'switch', 'wireless'],
                    tags: ' tag1 tag2 ',
                    timeZone: 'America/Los_Angeles',
                    type: 'combined',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a network',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId',
    describeRoute({
      description: 'Update a network',
      operationId: 'updateNetwork',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    disableMyMerakiCom: false,
                    enrollmentString: 'my-enrollment-string',
                    id: 'N_24329156',
                    name: 'Main Office',
                    organizationId: '2930418',
                    productTypes: ['appliance', 'switch', 'wireless'],
                    tags: ' tag1 tag2 ',
                    timeZone: 'America/Los_Angeles',
                    type: 'combined',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a network',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the network' }),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId',
    describeRoute({
      description: 'Delete a network',
      operationId: 'deleteNetwork',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a network',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/accessPolicies',
    describeRoute({
      description: 'List the access policies for this network. Only valid for MS networks.',
      operationId: 'getNetworkAccessPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      accessType: '8021.x',
                      guestVlan: 3700,
                      name: 'My access policy',
                      number: 1,
                      radiusServers: [
                        { ip: '1.2.3.4', port: 1337 },
                        { ip: '2.3.4.5', port: 1337 },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the access policies for this network',
      tags: ['Switch access policies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/airMarshal',
    describeRoute({
      description: 'List Air Marshal scan results from a network',
      operationId: 'getNetworkAirMarshal',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      bssids: [
                        {
                          bssid: '00:11:22:33:44:55',
                          contained: false,
                          detectedBy: [{ device: 'Q234-ABCD-5678', rssi: 17 }],
                        },
                      ],
                      channels: [36, 40],
                      firstSeen: 1518365681,
                      lastSeen: 1526087474,
                      ssid: 'linksys',
                      wiredLastSeen: 1526087474,
                      wiredMacs: ['00:11:22:33:44:55'],
                      wiredVlans: [0, 108],
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List Air Marshal scan results from a network',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/alertSettings',
    describeRoute({
      description: 'Return the alert configuration for this network',
      operationId: 'getNetworkAlertSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the alert configuration for this network',
      tags: ['Alert settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/alertSettings',
    describeRoute({
      description: 'Update the alert configuration for this network',
      operationId: 'updateNetworkAlertSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the alert configuration for this network',
      tags: ['Alert settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                        description:
                          'A list of emails that will receive information about the alert',
                      }),
                    ),
                    httpServerIds: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'A list of HTTP server IDs to send a Webhook to for this alert',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    describeRoute({
      description: 'Return the inbound firewall rules for an MX network',
      operationId: 'getNetworkApplianceFirewallInboundFirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
                    syslogDefaultRule: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the inbound firewall rules for an MX network',
      tags: ['MX L3 inbound firewall'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    describeRoute({
      description: 'Update the inbound firewall rules of an MX network',
      operationId: 'updateNetworkApplianceFirewallInboundFirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
                    syslogDefaultRule: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the inbound firewall rules of an MX network',
      tags: ['MX L3 inbound firewall'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliancePorts',
    describeRoute({
      description: 'List per-port VLAN settings for all ports of a MX.',
      operationId: 'getNetworkAppliancePorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      accessPolicy: 'open',
                      dropUntaggedTraffic: false,
                      enabled: true,
                      number: 1,
                      type: 'access',
                      vlan: 3,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List per-port VLAN settings for all ports of a MX.',
      tags: ['MX VLAN ports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliancePorts/:appliancePortId',
    describeRoute({
      description: 'Return per-port VLAN settings for a single MX port.',
      operationId: 'getNetworkAppliancePort',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    accessPolicy: 'open',
                    dropUntaggedTraffic: false,
                    enabled: true,
                    number: 1,
                    type: 'access',
                    vlan: 3,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return per-port VLAN settings for a single MX port.',
      tags: ['MX VLAN ports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, appliancePortId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliancePorts/:appliancePortId',
    describeRoute({
      description: 'Update the per-port VLAN settings for a single MX port.',
      operationId: 'updateNetworkAppliancePort',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    accessPolicy: 'open',
                    dropUntaggedTraffic: false,
                    enabled: true,
                    number: 1,
                    type: 'access',
                    vlan: 3,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the per-port VLAN settings for a single MX port.',
      tags: ['MX VLAN ports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, appliancePortId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/bind',
    describeRoute({
      description: 'Bind a network to a template.',
      operationId: 'bindNetwork',
      responses: { '200': { description: 'Successful operation' } },
      summary: 'Bind a network to a template.',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients',
    describeRoute({
      description: 'List the Bluetooth clients seen by APs in this network',
      operationId: 'getNetworkBluetoothClients',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      deviceName: 'Bose QuietComfort 35',
                      id: '1284392014819',
                      inSightAlert: false,
                      lastSeen: 1526087474,
                      mac: '22:33:44:55:66:77',
                      manufacturer: 'Bose',
                      name: "Miles's phone",
                      networkId: 'N_24329156',
                      outOfSightAlert: false,
                      seenByDeviceMac: '00:11:22:33:44:55',
                      tags: ['tag1', 'tag2'],
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List the Bluetooth clients seen by APs in this network',
      tags: ['Bluetooth clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients/:bluetoothClientId',
    describeRoute({
      description:
        'Return a Bluetooth client. Bluetooth clients can be identified by their ID or their MAC.',
      operationId: 'getNetworkBluetoothClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    deviceName: 'Bose QuietComfort 35',
                    id: '1284392014819',
                    inSightAlert: false,
                    lastSeen: 1526087474,
                    mac: '22:33:44:55:66:77',
                    manufacturer: 'Bose',
                    name: "Miles's phone",
                    networkId: 'N_24329156',
                    outOfSightAlert: false,
                    seenByDeviceMac: '00:11:22:33:44:55',
                    tags: ['tag1', 'tag2'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a Bluetooth client',
      tags: ['Bluetooth clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, bluetoothClientId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothSettings',
    describeRoute({
      description:
        'Return the Bluetooth settings for a network. <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a> must be enabled on the network.',
      operationId: 'getNetworkBluetoothSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    advertisingEnabled: true,
                    major: 1,
                    majorMinorAssignmentMode: 'Non-unique',
                    minor: 1,
                    scanningEnabled: true,
                    uuid: '00000000-0000-0000-000-000000000000',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    advertisingEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether APs will advertise beacons.',
                      }),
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
                      Schema.String.annotate({
                        description: 'The UUID to be used in the beacon identifier.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Return the Bluetooth settings for a network. <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a> must be enabled on the network.',
      tags: ['Bluetooth settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/bluetoothSettings',
    describeRoute({
      description:
        'Update the Bluetooth settings for a network. See the docs page for <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a>.',
      operationId: 'updateNetworkBluetoothSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    advertisingEnabled: true,
                    major: 1,
                    majorMinorAssignmentMode: 'Non-unique',
                    minor: 1,
                    scanningEnabled: true,
                    uuid: '00000000-0000-0000-000-000000000000',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    advertisingEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether APs will advertise beacons.',
                      }),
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
                      Schema.String.annotate({
                        description: 'The UUID to be used in the beacon identifier.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the Bluetooth settings for a network',
      tags: ['Bluetooth settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
            Schema.String.annotate({
              description: 'The UUID to be used in the beacon identifier.',
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    describeRoute({
      description: 'List the quality retention profiles for this network',
      operationId: 'getNetworkCameraQualityRetentionProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      audioRecordingEnabled: false,
                      cloudArchiveEnabled: false,
                      id: '1234',
                      maxRetentionDays: 7,
                      motionBasedRetentionEnabled: false,
                      motionDetectorVersion: 2,
                      name: 'Sample quality retention profile',
                      networkId: 'N_24329156',
                      restrictedBandwidthModeEnabled: true,
                      scheduleId: null,
                      videoSettings: {
                        'MV12/MV22/MV72': { quality: 'High', resolution: '1920x1080' },
                        MV12WE: { quality: 'High', resolution: '1920x1080' },
                        'MV21/MV71': { quality: 'High', resolution: '1280x720' },
                        MV32: { quality: 'Enhanced', resolution: '1080x1080' },
                      },
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the quality retention profiles for this network',
      tags: ['Camera quality retention profiles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    describeRoute({
      description: 'Creates new quality retention profile for this network.',
      operationId: 'createNetworkCameraQualityRetentionProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    audioRecordingEnabled: false,
                    cloudArchiveEnabled: false,
                    id: '1234',
                    maxRetentionDays: 7,
                    motionBasedRetentionEnabled: false,
                    motionDetectorVersion: 2,
                    name: 'Sample quality retention profile',
                    networkId: 'N_24329156',
                    restrictedBandwidthModeEnabled: true,
                    scheduleId: null,
                    videoSettings: {
                      'MV12/MV22/MV72': { quality: 'High', resolution: '1920x1080' },
                      MV12WE: { quality: 'High', resolution: '1920x1080' },
                      'MV21/MV71': { quality: 'High', resolution: '1280x720' },
                      MV32: { quality: 'Enhanced', resolution: '1080x1080' },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Creates new quality retention profile for this network.',
      tags: ['Camera quality retention profiles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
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
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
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
                }).annotate({
                  description: 'Quality and resolution for MV22X/MV72X camera models.',
                }),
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
        }).annotate({ jsonSchemaExamples: [{ name: 'Sample quality retention profile' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    describeRoute({
      description: 'Retrieve a single quality retention profile',
      operationId: 'getNetworkCameraQualityRetentionProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    audioRecordingEnabled: false,
                    cloudArchiveEnabled: false,
                    id: '1234',
                    maxRetentionDays: 7,
                    motionBasedRetentionEnabled: false,
                    motionDetectorVersion: 2,
                    name: 'Sample quality retention profile',
                    networkId: 'N_24329156',
                    restrictedBandwidthModeEnabled: true,
                    scheduleId: null,
                    videoSettings: {
                      'MV12/MV22/MV72': { quality: 'High', resolution: '1920x1080' },
                      MV12WE: { quality: 'High', resolution: '1920x1080' },
                      'MV21/MV71': { quality: 'High', resolution: '1280x720' },
                      MV32: { quality: 'Enhanced', resolution: '1080x1080' },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Retrieve a single quality retention profile',
      tags: ['Camera quality retention profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qualityRetentionProfileId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    describeRoute({
      description: 'Update an existing quality retention profile for this network.',
      operationId: 'updateNetworkCameraQualityRetentionProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    audioRecordingEnabled: false,
                    cloudArchiveEnabled: false,
                    id: '1234',
                    maxRetentionDays: 7,
                    motionBasedRetentionEnabled: false,
                    motionDetectorVersion: 2,
                    name: 'Sample quality retention profile',
                    networkId: 'N_24329156',
                    restrictedBandwidthModeEnabled: true,
                    scheduleId: null,
                    videoSettings: {
                      'MV12/MV22/MV72': { quality: 'High', resolution: '1920x1080' },
                      MV12WE: { quality: 'High', resolution: '1920x1080' },
                      'MV21/MV71': { quality: 'High', resolution: '1280x720' },
                      MV32: { quality: 'Enhanced', resolution: '1080x1080' },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update an existing quality retention profile for this network.',
      tags: ['Camera quality retention profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qualityRetentionProfileId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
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
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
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
                }).annotate({
                  description: 'Quality and resolution for MV22X/MV72X camera models.',
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    describeRoute({
      description: 'Delete an existing quality retention profile for this network.',
      operationId: 'deleteNetworkCameraQualityRetentionProfile',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete an existing quality retention profile for this network.',
      tags: ['Camera quality retention profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qualityRetentionProfileId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/schedules',
    describeRoute({
      description: 'Returns a list of all camera recording schedules.',
      operationId: 'getNetworkCameraSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { id: '123', name: 'Weekday schedule' },
                    { id: '124', name: 'Office hours' },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns a list of all camera recording schedules.',
      tags: ['Cameras'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/cameras/:serial/snapshot',
    describeRoute({
      description:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      operationId: 'generateNetworkCameraSnapshot',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    expiry: 'Access to the image will expire at 2018-12-11T03:12:39Z.',
                    url: 'https://spn4.meraki.com/stream/jpeg/snapshot/b2d123asdf423qd22d2',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      tags: ['Cameras'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
        }).annotate({
          jsonSchemaExamples: [{ fullframe: false, timestamp: '2021-04-30T15:18:08Z' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cameras/:serial/videoLink',
    describeRoute({
      description:
        'Returns video link to the specified camera. If a timestamp is supplied, it links to that timestamp.',
      operationId: 'getNetworkCameraVideoLink',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    url: 'https://nxx.meraki.com/office-cameras/n/bs0a1k/manage/nodes/new_list/29048243992402?timestamp=1535732570077',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns video link to the specified camera',
      tags: ['Cameras'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularFirewallRules',
    describeRoute({
      description: 'Return the cellular firewall rules for an MX network',
      operationId: 'getNetworkCellularFirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the cellular firewall rules for an MX network',
      tags: ['MX cellular firewall'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularFirewallRules',
    describeRoute({
      description: 'Update the cellular firewall rules of an MX network',
      operationId: 'updateNetworkCellularFirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the cellular firewall rules of an MX network',
      tags: ['MX cellular firewall'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients',
    describeRoute({
      description: 'List the clients that have used this network in the timespan',
      operationId: 'getNetworkClients',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    description: "Miles's phone",
                    firstSeen: 1518365681,
                    groupPolicy8021x: 'Student_Access',
                    id: 'k74272e',
                    ip: '1.2.3.4',
                    ip6: '2001:db8:3c4d:15::1',
                    ip6Local: 'fe80:0:0:0:1430:aac1:6826:75ab',
                    lastSeen: 1526087474,
                    mac: '22:33:44:55:66:77',
                    manufacturer: 'Apple',
                    notes: "My AP's note",
                    os: 'iOS',
                    recentDeviceMac: '22:33:44:55:66:77',
                    recentDeviceName: 'Q234-ABCD-5678',
                    recentDeviceSerial: '00:11:22:33:44:55',
                    smInstalled: true,
                    ssid: 'My SSID',
                    status: 'Online',
                    switchport: 'My switch port',
                    usage: { recv: 61, sent: 138 },
                    user: 'milesmeraki',
                    vlan: '100',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The ID of the client' }),
                    ),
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
                    notes: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Notes on the client' }),
                    ),
                    os: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The operating system of the client' }),
                    ),
                    recentDeviceMac: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The MAC address of the node that the device was last connected to',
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
                      Schema.String.annotate({
                        description: 'The switch port that the client is connected to',
                      }),
                    ),
                    usage: Schema.optionalKey(
                      Schema.Struct({
                        recv: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'Usage received by the client' }),
                        ),
                        sent: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'Usage sent by the client' }),
                        ),
                      }).annotate({ description: 'Usage, sent and received' }),
                    ),
                    user: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The username of the user of the client',
                      }),
                    ),
                    vlan: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the VLAN that the client is connected to',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List the clients that have used this network in the timespan',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/connectionStats',
    describeRoute({
      description: 'Aggregated connectivity info for this network, grouped by clients',
      operationId: 'getNetworkClientsConnectionStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      connectionStats: { assoc: 0, auth: 4, dhcp: 0, dns: 0, success: 10 },
                      mac: '00:61:71:c8:51:27',
                    },
                    {
                      connectionStats: { assoc: 0, auth: 1, dhcp: 0, dns: 0, success: 24 },
                      mac: '1c:4d:70:7f:5e:5e',
                    },
                    {
                      connectionStats: { assoc: 1, auth: 0, dhcp: 0, dns: 0, success: 16 },
                      mac: '1c:4d:70:81:8d:0a',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated connectivity info for this network, grouped by clients',
      tags: ['Wireless health'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/latencyStats',
    describeRoute({
      description: 'Aggregated latency info for this network, grouped by clients',
      operationId: 'getNetworkClientsLatencyStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      latencyStats: {
                        backgroundTraffic: {
                          avg: 606.52,
                          rawDistribution: {
                            '0': 1234,
                            '1': 2345,
                            '2': 3456,
                            '4': 4567,
                            '8': 5678,
                            '16': 6789,
                            '32': 7890,
                            '64': 8901,
                            '128': 9012,
                            '256': 83,
                            '512': 1234,
                            '1024': 2345,
                            '2048': 9999,
                          },
                        },
                        bestEffortTraffic: 'same shape as backgroundTraffic',
                        videoTraffic: 'same shape as backgroundTraffic',
                        voiceTraffic: 'same shape as backgroundTraffic',
                      },
                      mac: '00:61:71:c8:51:27',
                    },
                    {
                      latencyStats: {
                        backgroundTraffic: {
                          avg: 606.52,
                          rawDistribution: {
                            '0': 1234,
                            '1': 2345,
                            '2': 3456,
                            '4': 4567,
                            '8': 5678,
                            '16': 6789,
                            '32': 7890,
                            '64': 8901,
                            '128': 9012,
                            '256': 83,
                            '512': 1234,
                            '1024': 2345,
                            '2048': 9999,
                          },
                        },
                        bestEffortTraffic: 'same shape as backgroundTraffic',
                        videoTraffic: 'same shape as backgroundTraffic',
                        voiceTraffic: 'same shape as backgroundTraffic',
                      },
                      mac: '1c:4d:70:7f:5e:5e',
                    },
                    {
                      latencyStats: {
                        backgroundTraffic: {
                          avg: 606.52,
                          rawDistribution: {
                            '0': 1234,
                            '1': 2345,
                            '2': 3456,
                            '4': 4567,
                            '8': 5678,
                            '16': 6789,
                            '32': 7890,
                            '64': 8901,
                            '128': 9012,
                            '256': 83,
                            '512': 1234,
                            '1024': 2345,
                            '2048': 9999,
                          },
                        },
                        bestEffortTraffic: 'same shape as backgroundTraffic',
                        videoTraffic: 'same shape as backgroundTraffic',
                        voiceTraffic: 'same shape as backgroundTraffic',
                      },
                      mac: '1c:4d:70:81:8d:0a',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated latency info for this network, grouped by clients',
      tags: ['Wireless health'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/clients/provision',
    describeRoute({
      description:
        'Provisions a client with a name and policy. Clients can be provisioned before they associate to the network.',
      operationId: 'provisionNetworkClients',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    clientId: 'k74272e',
                    devicePolicy: 'Group policy',
                    groupPolicyId: '101',
                    mac: '00:11:22:33:44:55',
                    name: "Miles's phone",
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Provisions a client with a name and policy',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId',
    describeRoute({
      description:
        'Return the client associated with the given identifier. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cdp: null,
                    clientVpnConnections: [
                      { connectedAt: 1522613355, disconnectedAt: 1522613360, remoteIp: '1.2.3.4' },
                    ],
                    description: "Miles's phone",
                    firstSeen: 1518365681,
                    id: 'k74272e',
                    ip: '1.2.3.4',
                    ip6: '',
                    lastSeen: 1526087474,
                    lldp: [
                      ['System name', 'Some system name'],
                      ['System description', 'Some system description'],
                      ['Port ID', '1'],
                      ['Chassis ID', '00:18:0a:00:00:00'],
                      ['Port description', 'eth0'],
                      ['System capabilities', 'Two-port MAC Relay'],
                    ],
                    mac: '22:33:44:55:66:77',
                    manufacturer: 'Apple',
                    os: 'iOS',
                    recentDeviceMac: '00:11:22:33:44:55',
                    smInstalled: true,
                    ssid: 'My SSID',
                    status: 'Online',
                    switchport: null,
                    user: 'null',
                    vlan: '255',
                    wirelessCapabilities: '802.11ac - 2.4 and 5 GHz',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the client associated with the given identifier',
      tags: ['Clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/connectionStats',
    describeRoute({
      description:
        'Aggregated connectivity info for a given client on this network. Clients are identified by their MAC.',
      operationId: 'getNetworkClientConnectionStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    connectionStats: { assoc: 0, auth: 4, dhcp: 0, dns: 0, success: 10 },
                    mac: '00:61:71:c8:51:27',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated connectivity info for a given client on this network',
      tags: ['Wireless health'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/events',
    describeRoute({
      description:
        'Return the events associated with this client. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClientEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      details: { on_packet: 'true', vap: '1' },
                      deviceSerial: 'Q234-ABCD-5678',
                      occurredAt: 1518365681,
                      type: 'l3roaming_assoc_start',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Return the events associated with this client',
      tags: ['Clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/latencyHistory',
    describeRoute({
      description:
        'Return the latency history for a client. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP. The latency data is from a sample of 2% of packets and is grouped into 4 traffic categories: background, best effort, video, voice. Within these categories the sampled packet counters are bucketed by latency in milliseconds.',
      operationId: 'getNetworkClientLatencyHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      latencyBinsByCategory: {
                        backgroundTraffic: {
                          '0.5': 41750,
                          '1.0': 21552,
                          '1024.0': 0,
                          '128.0': 0,
                          '16.0': 0,
                          '2.0': 59940,
                          '2048.0': 0,
                          '256.0': 1896,
                          '32.0': 9954,
                          '4.0': 146622,
                          '512.0': 0,
                          '64.0': 0,
                          '8.0': 57354,
                        },
                        bestEffortTraffic: {
                          '0.5': 1840899,
                          '1.0': 1644506,
                          '1024.0': 4943,
                          '128.0': 191977,
                          '16.0': 1329568,
                          '2.0': 629958,
                          '2048.0': 12072,
                          '256.0': 30560,
                          '32.0': 282168,
                          '4.0': 449564,
                          '512.0': 26032,
                          '64.0': 97573,
                          '8.0': 2009658,
                        },
                        videoTraffic: {
                          '0.5': 0,
                          '1.0': 0,
                          '1024.0': 0,
                          '128.0': 0,
                          '16.0': 0,
                          '2.0': 0,
                          '2048.0': 0,
                          '256.0': 0,
                          '32.0': 0,
                          '4.0': 0,
                          '512.0': 0,
                          '64.0': 0,
                          '8.0': 0,
                        },
                        voiceTraffic: {
                          '0.5': 716,
                          '1.0': 948,
                          '1024.0': 0,
                          '128.0': 0,
                          '16.0': 0,
                          '2.0': 474,
                          '2048.0': 0,
                          '256.0': 0,
                          '32.0': 0,
                          '4.0': 78,
                          '512.0': 0,
                          '64.0': 0,
                          '8.0': 0,
                        },
                      },
                      t0: 1550534400,
                      t1: 1550620800,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the latency history for a client',
      tags: ['Clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/latencyStats',
    describeRoute({
      description:
        'Aggregated latency info for a given client on this network. Clients are identified by their MAC.',
      operationId: 'getNetworkClientLatencyStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    latencyStats: {
                      backgroundTraffic: {
                        avg: 606.52,
                        rawDistribution: {
                          '0': 1234,
                          '1': 2345,
                          '2': 3456,
                          '4': 4567,
                          '8': 5678,
                          '16': 6789,
                          '32': 7890,
                          '64': 8901,
                          '128': 9012,
                          '256': 83,
                          '512': 1234,
                          '1024': 2345,
                          '2048': 9999,
                        },
                      },
                      bestEffortTraffic: 'same shape as backgroundTraffic',
                      videoTraffic: 'same shape as backgroundTraffic',
                      voiceTraffic: 'same shape as backgroundTraffic',
                    },
                    mac: '00:61:71:c8:51:27',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated latency info for a given client on this network',
      tags: ['Wireless health'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/policy',
    describeRoute({
      description:
        'Return the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClientPolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { groupPolicyId: '101', mac: '00:11:22:33:44:55', type: 'Group policy' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the policy assigned to a client on the network',
      tags: ['Clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/policy',
    describeRoute({
      description:
        'Update the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'updateNetworkClientPolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { groupPolicyId: '101', mac: '00:11:22:33:44:55', type: 'Group policy' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the policy assigned to a client on the network',
      tags: ['Clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    describeRoute({
      description:
        "Return the splash authorization for a client, for each SSID they've associated with through splash. Only enabled SSIDs with Click-through splash enabled will be included. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      operationId: 'getNetworkClientSplashAuthorizationStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ssids: {
                      '0': {
                        authorizedAt: '2017-07-19 16:24:13 UTC',
                        expiresAt: '2017-07-20 16:24:13 UTC',
                        isAuthorized: true,
                      },
                      '2': { isAuthorized: false },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        "Return the splash authorization for a client, for each SSID they've associated with through splash",
      tags: ['Clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    describeRoute({
      description:
        "Update a client's splash authorization. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      operationId: 'updateNetworkClientSplashAuthorizationStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ssids: {
                      '0': {
                        authorizedAt: '2017-07-19 16:24:13 UTC',
                        expiresAt: '2017-07-20 16:24:13 UTC',
                        isAuthorized: true,
                      },
                      '2': { isAuthorized: false },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Update a client's splash authorization",
      tags: ['Clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/usageHistory',
    describeRoute({
      description:
        "Return the client's daily usage history. Usage data is in kilobytes. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      operationId: 'getNetworkClientUsageHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: [{ received: 680, sent: 500, ts: 1518365681 }] } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Return the client's daily usage history",
      tags: ['Clients'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/connectionStats',
    describeRoute({
      description: 'Aggregated connectivity info for this network',
      operationId: 'getNetworkConnectionStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { assoc: 1, auth: 5, dhcp: 0, dns: 0, success: 51 } },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated connectivity info for this network',
      tags: ['Wireless health'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/contentFiltering',
    describeRoute({
      description: 'Return the content filtering settings for an MX network',
      operationId: 'getNetworkContentFiltering',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allowedUrlPatterns: ['http://www.example.org', 'http://help.com.au'],
                    blockedUrlCategories: [
                      { id: 'meraki:contentFiltering/category/1', name: 'Real Estate' },
                      { id: 'meraki:contentFiltering/category/7', name: 'Shopping' },
                    ],
                    blockedUrlPatterns: ['http://www.example.com', 'http://www.betting.com'],
                    urlCategoryListSize: 'topSites',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the content filtering settings for an MX network',
      tags: ['Content filtering rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/contentFiltering',
    describeRoute({
      description: 'Update the content filtering settings for an MX network',
      operationId: 'updateNetworkContentFiltering',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allowedUrlPatterns: ['http://www.example.org', 'http://help.com.au'],
                    blockedUrlCategories: [
                      { id: 'meraki:contentFiltering/category/1', name: 'Real Estate' },
                      { id: 'meraki:contentFiltering/category/7', name: 'Shopping' },
                    ],
                    blockedUrlPatterns: ['http://www.example.com', 'http://www.betting.com'],
                    urlCategoryListSize: 'topSites',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the content filtering settings for an MX network',
      tags: ['Content filtering rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowedUrlPatterns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of URL patterns that are allowed',
            }),
          ),
          blockedUrlCategories: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of URL categories to block',
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/contentFiltering/categories',
    describeRoute({
      description: 'List all available content filtering categories for an MX network',
      operationId: 'getNetworkContentFilteringCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    categories: [
                      { id: 'meraki:contentFiltering/category/1', name: 'Real Estate' },
                      { id: 'meraki:contentFiltering/category/3', name: 'Financial Services' },
                      '...',
                      { id: 'meraki:contentFiltering/category/11', name: 'Adult and Pornography' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List all available content filtering categories for an MX network',
      tags: ['Content filtering categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices',
    describeRoute({
      description: 'List the devices in a network',
      operationId: 'getNetworkDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      address: '1600 Pennsylvania Ave',
                      beaconIdParams: {
                        major: 5,
                        minor: 3,
                        uuid: '00000000-0000-0000-0000-000000000000',
                      },
                      firmware: 'wireless-25-14',
                      floorPlanId: 'g_1234567',
                      lanIp: '1.2.3.4',
                      lat: 37.4180951010362,
                      lng: -122.098531723022,
                      mac: '00:11:22:33:44:55',
                      model: 'MR34',
                      name: 'My AP',
                      networkId: 'N_24329156',
                      notes: "My AP's note",
                      serial: 'Q234-ABCD-5678',
                      tags: ' recently-added ',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the devices in a network',
      tags: ['Devices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/claim',
    describeRoute({
      description:
        'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed)',
      operationId: 'claimNetworkDevices',
      responses: { '200': { description: 'Successful operation' } },
      summary:
        'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed)',
      tags: ['Devices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/connectionStats',
    describeRoute({
      description: 'Aggregated connectivity info for this network, grouped by node',
      operationId: 'getNetworkDevicesConnectionStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      connectionStats: { assoc: 0, auth: 1, dhcp: 0, dns: 0, success: 43 },
                      serial: 'Q2JC-2MJM-FHRD',
                    },
                    {
                      connectionStats: { assoc: 1, auth: 4, dhcp: 0, dns: 0, success: 8 },
                      serial: 'Q2FJ-3SHB-Y2K2',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated connectivity info for this network, grouped by node',
      tags: ['Wireless health'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/latencyStats',
    describeRoute({
      description: 'Aggregated latency info for this network, grouped by node',
      operationId: 'getNetworkDevicesLatencyStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      latencyStats: {
                        backgroundTraffic: {
                          avg: 606.52,
                          rawDistribution: {
                            '0': 1234,
                            '1': 2345,
                            '2': 3456,
                            '4': 4567,
                            '8': 5678,
                            '16': 6789,
                            '32': 7890,
                            '64': 8901,
                            '128': 9012,
                            '256': 83,
                            '512': 1234,
                            '1024': 2345,
                            '2048': 9999,
                          },
                        },
                        bestEffortTraffic: 'same shape as backgroundTraffic',
                        videoTraffic: 'same shape as backgroundTraffic',
                        voiceTraffic: 'same shape as backgroundTraffic',
                      },
                      serial: 'Q2JC-2MJM-FHRD',
                    },
                    {
                      latencyStats: {
                        backgroundTraffic: {
                          avg: 606.52,
                          rawDistribution: {
                            '0': 1234,
                            '1': 2345,
                            '2': 3456,
                            '4': 4567,
                            '8': 5678,
                            '16': 6789,
                            '32': 7890,
                            '64': 8901,
                            '128': 9012,
                            '256': 83,
                            '512': 1234,
                            '1024': 2345,
                            '2048': 9999,
                          },
                        },
                        bestEffortTraffic: 'same shape as backgroundTraffic',
                        videoTraffic: 'same shape as backgroundTraffic',
                        voiceTraffic: 'same shape as backgroundTraffic',
                      },
                      serial: 'Q2FJ-3SHB-Y2K2',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated latency info for this network, grouped by node',
      tags: ['Wireless health'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial',
    describeRoute({
      description: 'Return a single device',
      operationId: 'getNetworkDevice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '1600 Pennsylvania Ave',
                    beaconIdParams: {
                      major: 5,
                      minor: 3,
                      uuid: '00000000-0000-0000-0000-000000000000',
                    },
                    firmware: 'wireless-25-14',
                    floorPlanId: 'g_1234567',
                    lanIp: '1.2.3.4',
                    lat: 37.4180951010362,
                    lng: -122.098531723022,
                    mac: '00:11:22:33:44:55',
                    model: 'MR34',
                    name: 'My AP',
                    networkId: 'N_24329156',
                    notes: "My AP's note",
                    serial: 'Q234-ABCD-5678',
                    tags: ' recently-added ',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a single device',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/devices/:serial',
    describeRoute({
      description: 'Update the attributes of a device',
      operationId: 'updateNetworkDevice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '1600 Pennsylvania Ave',
                    beaconIdParams: {
                      major: 5,
                      minor: 3,
                      uuid: '00000000-0000-0000-0000-000000000000',
                    },
                    firmware: 'wireless-25-14',
                    floorPlanId: 'g_1234567',
                    lanIp: '1.2.3.4',
                    lat: 37.4180951010362,
                    lng: -122.098531723022,
                    mac: '00:11:22:33:44:55',
                    model: 'MR34',
                    name: 'My AP',
                    networkId: 'N_24329156',
                    notes: "My AP's note",
                    serial: 'Q234-ABCD-5678',
                    tags: ' recently-added ',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the attributes of a device',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/connectionStats',
    describeRoute({
      description: 'Aggregated connectivity info for a given AP on this network',
      operationId: 'getNetworkDeviceConnectionStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    connectionStats: { assoc: 0, auth: 1, dhcp: 0, dns: 0, success: 43 },
                    serial: 'Q2JC-2MJM-FHRD',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated connectivity info for a given AP on this network',
      tags: ['Wireless health'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/latencyStats',
    describeRoute({
      description: 'Aggregated latency info for a given AP on this network',
      operationId: 'getNetworkDeviceLatencyStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    latencyStats: {
                      backgroundTraffic: {
                        avg: 606.52,
                        rawDistribution: {
                          '0': 1234,
                          '1': 2345,
                          '2': 3456,
                          '4': 4567,
                          '8': 5678,
                          '16': 6789,
                          '32': 7890,
                          '64': 8901,
                          '128': 9012,
                          '256': 83,
                          '512': 1234,
                          '1024': 2345,
                          '2048': 9999,
                        },
                      },
                      bestEffortTraffic: 'same shape as backgroundTraffic',
                      videoTraffic: 'same shape as backgroundTraffic',
                      voiceTraffic: 'same shape as backgroundTraffic',
                    },
                    serial: 'Q2JC-2MJM-FHRD',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated latency info for a given AP on this network',
      tags: ['Wireless health'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/lossAndLatencyHistory',
    describeRoute({
      description:
        'Get the uplink loss percentage and latency in milliseconds for a wired network device.',
      operationId: 'getNetworkDeviceLossAndLatencyHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      endTime: '2018-10-09T22:19:27Z',
                      latencyMs: 324.12,
                      lossPercent: 5.23,
                      startTime: '2018-10-09T22:18:27Z',
                    },
                    {
                      endTime: '2018-10-09T22:20:27Z',
                      latencyMs: 43,
                      lossPercent: 1,
                      startTime: '2018-10-09T22:19:27Z',
                    },
                    {
                      endTime: '2018-10-09T22:21:27Z',
                      latencyMs: 44.02,
                      lossPercent: 0.01,
                      startTime: '2018-10-09T22:20:27Z',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Get the uplink loss percentage and latency in milliseconds for a wired network device.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/performance',
    describeRoute({
      description:
        'Return the performance score for a single MX. Only primary MX devices supported. If no data is available, a 204 error code is returned.',
      operationId: 'getNetworkDevicePerformance',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { perfScore: 10 } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the performance score for a single MX',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/:serial/reboot',
    describeRoute({
      description: 'Reboot a device',
      operationId: 'rebootNetworkDevice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { success: true } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Reboot a device',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/:serial/remove',
    describeRoute({
      description: 'Remove a single device',
      operationId: 'removeNetworkDevice',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Remove a single device',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/uplink',
    describeRoute({
      description: 'Return the uplink information for a device.',
      operationId: 'getNetworkDeviceUplink',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      dns: '8.8.8.8, 8.8.4.4',
                      gateway: '1.2.3.5',
                      interface: 'WAN 1',
                      ip: '1.2.3.4',
                      publicIp: '123.123.123.1',
                      status: 'Active',
                      usingStaticIp: false,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the uplink information for a device.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices/:serial/wireless/status',
    describeRoute({
      description: 'Return the SSID statuses of an access point',
      operationId: 'getNetworkDeviceWirelessStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    basicServiceSets: [
                      {
                        band: '2.4 GHz',
                        broadcasting: true,
                        bssid: '8A:15:04:00:00:00',
                        channel: 11,
                        channelWidth: '20 MHz',
                        enabled: true,
                        power: '18 dBm',
                        ssidName: 'My SSID',
                        ssidNumber: 0,
                        visible: true,
                      },
                      {
                        band: '5 GHz',
                        broadcasting: true,
                        bssid: '8A:15:14:00:00:00',
                        channel: 64,
                        channelWidth: '40 MHz',
                        enabled: true,
                        power: '18 dBm',
                        ssidName: 'My SSID',
                        ssidNumber: 0,
                        visible: true,
                      },
                      {
                        band: '6 GHz',
                        broadcasting: true,
                        bssid: '8A:15:24:00:00:00',
                        channel: 145,
                        channelWidth: '80 MHz',
                        enabled: true,
                        power: '18 dBm',
                        ssidName: 'My SSID',
                        ssidNumber: 0,
                        visible: true,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the SSID statuses of an access point',
      tags: ['SSIDs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events',
    describeRoute({
      description: 'List the events for the network',
      operationId: 'getNetworkEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    events: [
                      {
                        clientDescription: "Miles's phone",
                        clientId: 'k74272e',
                        clientMac: '22:33:44:55:66:77',
                        description: '802.11 association',
                        deviceName: 'My AP',
                        deviceSerial: 'Q234-ABCD-5678',
                        eventData: {
                          aid: '2104009183',
                          channel: '36',
                          client_ip: '1.2.3.4',
                          client_mac: '22:33:44:55:66:77',
                          radio: '1',
                          rssi: '12',
                          vap: '1',
                        },
                        networkId: 'N_24329156',
                        occurredAt: '2018-02-11T00:00:00.090210Z',
                        ssidName: 'My SSID',
                        ssidNumber: 1,
                        type: 'association',
                      },
                    ],
                    message: 'Some error',
                    pageEndAt: '2018-02-11T00:00:00.090210Z',
                    pageStartAt: '2018-02-11T00:00:00.090210Z',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List the events for the network',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productType: Schema.optionalKey(Schema.String),
          includedEventTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events/eventTypes',
    describeRoute({
      description: 'List the event type to human-readable description',
      operationId: 'getNetworkEventsEventTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { category: '802.11', description: '802.11 association', type: 'association' },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the event type to human-readable description',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/failedConnections',
    describeRoute({
      description:
        'List of all failed client connection events on this network in a given time range',
      operationId: 'getNetworkFailedConnections',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      clientMac: '00:61:71:c8:51:27',
                      failureStep: 'auth',
                      serial: 'Q2JC-2MJM-FHRD',
                      ssidNumber: 0,
                      ts: 1532032592,
                      type: '802.1X auth fail',
                      vlan: -1,
                    },
                    {
                      clientMac: '00:61:71:c8:51:27',
                      failureStep: 'auth',
                      nodeId: 'Q2FJ-3SHB-Y2K2',
                      ssidNumber: 0,
                      ts: 1532032593,
                      type: '802.1X auth fail',
                      vlan: -1,
                    },
                    {
                      clientMac: '00:61:71:c8:51:27',
                      failureStep: 'auth',
                      nodeId: 'Q2FJ-3SHB-Y2K2',
                      ssidNumber: 0,
                      ts: 1532032594,
                      type: '802.1X auth fail',
                      vlan: -1,
                    },
                    {
                      clientMac: '00:61:71:c8:51:27',
                      failureStep: 'auth',
                      nodeId: 'Q2FJ-3SHB-Y2K2',
                      ssidNumber: 0,
                      ts: 1532032595,
                      type: '802.1X auth fail',
                      vlan: -1,
                    },
                    {
                      clientMac: '1c:4d:70:7f:5e:5e',
                      failureStep: 'assoc',
                      nodeId: 'Q2FJ-3SHB-Y2K2',
                      ssidNumber: 0,
                      ts: 1532032592,
                      type: '802.1X auth fail',
                      vlan: -1,
                    },
                    {
                      clientMac: '1c:4d:70:81:8d:0a',
                      failureStep: 'auth',
                      nodeId: 'Q2FJ-3SHB-Y2K2',
                      ssidNumber: 0,
                      ts: 1532032595,
                      type: '802.1X auth fail',
                      vlan: -1,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List of all failed client connection events on this network in a given time range',
      tags: ['Wireless health'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firewalledServices',
    describeRoute({
      description: 'List the appliance services and their accessibility rules',
      operationId: 'getNetworkFirewalledServices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [{ access: 'restricted', allowedIps: ['123.123.123.1'], service: 'web' }],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the appliance services and their accessibility rules',
      tags: ['Firewalled services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firewalledServices/:service',
    describeRoute({
      description:
        "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
      operationId: 'getNetworkFirewalledService',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { access: 'restricted', allowedIps: ['123.123.123.1'], service: 'web' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
      tags: ['Firewalled services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, service: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firewalledServices/:service',
    describeRoute({
      description:
        "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
      operationId: 'updateNetworkFirewalledService',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { access: 'restricted', allowedIps: ['123.123.123.1'], service: 'web' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
      tags: ['Firewalled services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, service: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
        }).annotate({
          jsonSchemaExamples: [{ access: 'restricted', allowedIps: ['123.123.123.1'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans',
    describeRoute({
      description: 'List the floor plans that belong to your network',
      operationId: 'getNetworkFloorPlans',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      bottomLeftCorner: { lat: 37.7696461495, lng: -122.3880815506 },
                      bottomRightCorner: { lat: 37.771524649766654, lng: -122.38795275055205 },
                      center: { lat: 37.770040510499996, lng: -122.38714009525 },
                      devices: [
                        {
                          address: '1600 Pennsylvania Ave',
                          beaconIdParams: {
                            major: 5,
                            minor: 3,
                            uuid: '00000000-0000-0000-0000-000000000000',
                          },
                          firmware: 'wireless-25-14',
                          floorPlanId: 'g_1234567',
                          lanIp: '1.2.3.4',
                          lat: 37.4180951010362,
                          lng: -122.098531723022,
                          mac: '00:11:22:33:44:55',
                          model: 'MR34',
                          name: 'My AP',
                          networkId: 'N_24329156',
                          notes: "My AP's note",
                          serial: 'Q234-ABCD-5678',
                          tags: ' recently-added ',
                        },
                      ],
                      floorPlanId: 'g_1234567',
                      height: 150.1,
                      imageExtension: 'png',
                      imageMd5: '2a9edd3f4ffd80130c647d13eacb59f3',
                      imageUrl: 'https://meraki-na.s3.amazonaws.com/assets/...',
                      imageUrlExpiresAt: '2019-06-11 16:04:54 +00:00',
                      name: 'HQ Floor Plan',
                      topLeftCorner: { lat: 37.769700101836364, lng: -122.3888684251381 },
                      topRightCorner: { lat: 37.77157860210302, lng: -122.38873962509012 },
                      width: 100,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the floor plans that belong to your network',
      tags: ['Floor plans'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans',
    describeRoute({
      description: 'Upload a floor plan',
      operationId: 'createNetworkFloorPlan',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    bottomLeftCorner: { lat: 37.7696461495, lng: -122.3880815506 },
                    bottomRightCorner: { lat: 37.771524649766654, lng: -122.38795275055205 },
                    center: { lat: 37.770040510499996, lng: -122.38714009525 },
                    devices: [
                      {
                        address: '1600 Pennsylvania Ave',
                        beaconIdParams: {
                          major: 5,
                          minor: 3,
                          uuid: '00000000-0000-0000-0000-000000000000',
                        },
                        firmware: 'wireless-25-14',
                        floorPlanId: 'g_1234567',
                        lanIp: '1.2.3.4',
                        lat: 37.4180951010362,
                        lng: -122.098531723022,
                        mac: '00:11:22:33:44:55',
                        model: 'MR34',
                        name: 'My AP',
                        networkId: 'N_24329156',
                        notes: "My AP's note",
                        serial: 'Q234-ABCD-5678',
                        tags: ' recently-added ',
                      },
                    ],
                    floorPlanId: 'g_1234567',
                    height: 150.1,
                    imageExtension: 'png',
                    imageMd5: '2a9edd3f4ffd80130c647d13eacb59f3',
                    imageUrl: 'https://meraki-na.s3.amazonaws.com/assets/...',
                    imageUrlExpiresAt: '2019-06-11 16:04:54 +00:00',
                    name: 'HQ Floor Plan',
                    topLeftCorner: { lat: 37.769700101836364, lng: -122.3888684251381 },
                    topRightCorner: { lat: 37.77157860210302, lng: -122.38873962509012 },
                    width: 100,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Upload a floor plan',
      tags: ['Floor plans'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bottomLeftCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                'The longitude and latitude of the bottom left corner of your floor plan.',
            }),
          ),
          bottomRightCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                'The longitude and latitude of the bottom right corner of your floor plan.',
            }),
          ),
          center: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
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
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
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
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description: 'The longitude and latitude of the top right corner of your floor plan.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans/:floorPlanId',
    describeRoute({
      description: 'Find a floor plan by ID',
      operationId: 'getNetworkFloorPlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    bottomLeftCorner: { lat: 37.7696461495, lng: -122.3880815506 },
                    bottomRightCorner: { lat: 37.771524649766654, lng: -122.38795275055205 },
                    center: { lat: 37.770040510499996, lng: -122.38714009525 },
                    devices: [
                      {
                        address: '1600 Pennsylvania Ave',
                        beaconIdParams: {
                          major: 5,
                          minor: 3,
                          uuid: '00000000-0000-0000-0000-000000000000',
                        },
                        firmware: 'wireless-25-14',
                        floorPlanId: 'g_1234567',
                        lanIp: '1.2.3.4',
                        lat: 37.4180951010362,
                        lng: -122.098531723022,
                        mac: '00:11:22:33:44:55',
                        model: 'MR34',
                        name: 'My AP',
                        networkId: 'N_24329156',
                        notes: "My AP's note",
                        serial: 'Q234-ABCD-5678',
                        tags: ' recently-added ',
                      },
                    ],
                    floorPlanId: 'g_1234567',
                    height: 150.1,
                    imageExtension: 'png',
                    imageMd5: '2a9edd3f4ffd80130c647d13eacb59f3',
                    imageUrl: 'https://meraki-na.s3.amazonaws.com/assets/...',
                    imageUrlExpiresAt: '2019-06-11 16:04:54 +00:00',
                    name: 'HQ Floor Plan',
                    topLeftCorner: { lat: 37.769700101836364, lng: -122.3888684251381 },
                    topRightCorner: { lat: 37.77157860210302, lng: -122.38873962509012 },
                    width: 100,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Find a floor plan by ID',
      tags: ['Floor plans'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, floorPlanId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/floorPlans/:floorPlanId',
    describeRoute({
      description: "Update a floor plan's geolocation and other meta data",
      operationId: 'updateNetworkFloorPlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    bottomLeftCorner: { lat: 37.7696461495, lng: -122.3880815506 },
                    bottomRightCorner: { lat: 37.771524649766654, lng: -122.38795275055205 },
                    center: { lat: 37.770040510499996, lng: -122.38714009525 },
                    devices: [
                      {
                        address: '1600 Pennsylvania Ave',
                        beaconIdParams: {
                          major: 5,
                          minor: 3,
                          uuid: '00000000-0000-0000-0000-000000000000',
                        },
                        firmware: 'wireless-25-14',
                        floorPlanId: 'g_1234567',
                        lanIp: '1.2.3.4',
                        lat: 37.4180951010362,
                        lng: -122.098531723022,
                        mac: '00:11:22:33:44:55',
                        model: 'MR34',
                        name: 'My AP',
                        networkId: 'N_24329156',
                        notes: "My AP's note",
                        serial: 'Q234-ABCD-5678',
                        tags: ' recently-added ',
                      },
                    ],
                    floorPlanId: 'g_1234567',
                    height: 150.1,
                    imageExtension: 'png',
                    imageMd5: '2a9edd3f4ffd80130c647d13eacb59f3',
                    imageUrl: 'https://meraki-na.s3.amazonaws.com/assets/...',
                    imageUrlExpiresAt: '2019-06-11 16:04:54 +00:00',
                    name: 'HQ Floor Plan',
                    topLeftCorner: { lat: 37.769700101836364, lng: -122.3888684251381 },
                    topRightCorner: { lat: 37.77157860210302, lng: -122.38873962509012 },
                    width: 100,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Update a floor plan's geolocation and other meta data",
      tags: ['Floor plans'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, floorPlanId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bottomLeftCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                'The longitude and latitude of the bottom left corner of your floor plan.',
            }),
          ),
          bottomRightCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                'The longitude and latitude of the bottom right corner of your floor plan.',
            }),
          ),
          center: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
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
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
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
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description: 'The longitude and latitude of the top right corner of your floor plan.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/floorPlans/:floorPlanId',
    describeRoute({
      description: 'Destroy a floor plan',
      operationId: 'deleteNetworkFloorPlan',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Destroy a floor plan',
      tags: ['Floor plans'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, floorPlanId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l3FirewallRules',
    describeRoute({
      description: 'Return the L3 firewall rules for an MX network',
      operationId: 'getNetworkL3FirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the L3 firewall rules for an MX network',
      tags: ['MX L3 outbound firewall'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/l3FirewallRules',
    describeRoute({
      description: 'Update the L3 firewall rules of an MX network',
      operationId: 'updateNetworkL3FirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the L3 firewall rules of an MX network',
      tags: ['MX L3 outbound firewall'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l7FirewallRules',
    describeRoute({
      description: 'List the MX L7 firewall rules for an MX network',
      operationId: 'getNetworkL7FirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    rules: [
                      { policy: 'deny', type: 'host', value: 'google.com' },
                      { policy: 'deny', type: 'port', value: '23' },
                      { policy: 'deny', type: 'ipRange', value: '10.11.12.00/24' },
                      { policy: 'deny', type: 'ipRange', value: '10.11.12.00/24:5555' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the MX L7 firewall rules for an MX network',
      tags: ['MX L7 firewall'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/l7FirewallRules',
    describeRoute({
      description: 'Update the MX L7 firewall rules for an MX network',
      operationId: 'updateNetworkL7FirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    rules: [
                      { policy: 'deny', type: 'host', value: 'google.com' },
                      { policy: 'deny', type: 'port', value: '23' },
                      { policy: 'deny', type: 'ipRange', value: '10.11.12.00/24' },
                      { policy: 'deny', type: 'ipRange', value: '10.11.12.00/24:5555' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the MX L7 firewall rules for an MX network',
      tags: ['MX L7 firewall'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/l7FirewallRules/applicationCategories',
    describeRoute({
      description:
        'Return the L7 firewall application categories and their associated applications for an MX network',
      operationId: 'getNetworkL7FirewallRulesApplicationCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    applicationCategories: [
                      {
                        applications: [
                          { id: 'meraki:layer7/application/5', name: 'Advertising.com' },
                          { id: 'meraki:layer7/application/0', name: 'AppNexus' },
                          { id: 'meraki:layer7/application/1', name: 'Brightroll' },
                        ],
                        id: 'meraki:layer7/category/24',
                        name: 'Advertising',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Return the L7 firewall application categories and their associated applications for an MX network',
      tags: ['MX L7 application categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/latencyStats',
    describeRoute({
      description: 'Aggregated latency info for this network',
      operationId: 'getNetworkLatencyStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    backgroundTraffic: {
                      avg: 606.52,
                      rawDistribution: {
                        '0': 1234,
                        '1': 2345,
                        '2': 3456,
                        '4': 4567,
                        '8': 5678,
                        '16': 6789,
                        '32': 7890,
                        '64': 8901,
                        '128': 9012,
                        '256': 83,
                        '512': 1234,
                        '1024': 2345,
                        '2048': 9999,
                      },
                    },
                    bestEffortTraffic: 'same shape as backgroundTraffic',
                    videoTraffic: 'same shape as backgroundTraffic',
                    voiceTraffic: 'same shape as backgroundTraffic',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Aggregated latency info for this network',
      tags: ['Wireless health'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers',
    describeRoute({
      description:
        'List the splash or RADIUS users configured under Meraki Authentication for a network',
      operationId: 'getNetworkMerakiAuthUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      accountType: 'Guest',
                      authorizations: [
                        {
                          authorizedByEmail: 'miles@meraki.com',
                          authorizedByName: 'Miles Meraki',
                          authorizedZone: 'Store WiFi',
                          expiresAt: 1526087474,
                        },
                      ],
                      createdAt: 1518365681,
                      email: 'miles@meraki.com',
                      id: 'aGlAaGkuY29t',
                      name: 'Miles Meraki',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'List the splash or RADIUS users configured under Meraki Authentication for a network',
      tags: ['Meraki auth users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    describeRoute({
      description: 'Return the Meraki Auth splash or RADIUS user',
      operationId: 'getNetworkMerakiAuthUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    accountType: 'Guest',
                    authorizations: [
                      {
                        authorizedByEmail: 'miles@meraki.com',
                        authorizedByName: 'Miles Meraki',
                        authorizedZone: 'Store WiFi',
                        expiresAt: 1526087474,
                      },
                    ],
                    createdAt: 1518365681,
                    email: 'miles@meraki.com',
                    id: 'aGlAaGkuY29t',
                    name: 'Miles Meraki',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the Meraki Auth splash or RADIUS user',
      tags: ['Meraki auth users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, merakiAuthUserId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/oneToManyNatRules',
    describeRoute({
      description: 'Return the 1:Many NAT mapping rules for an MX network',
      operationId: 'getNetworkOneToManyNatRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the 1:Many NAT mapping rules for an MX network',
      tags: ['MX 1:Many NAT rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/oneToManyNatRules',
    describeRoute({
      description: 'Set the 1:Many NAT mapping rules for an MX network',
      operationId: 'updateNetworkOneToManyNatRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Set the 1:Many NAT mapping rules for an MX network',
      tags: ['MX 1:Many NAT rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/oneToOneNatRules',
    describeRoute({
      description: 'Return the 1:1 NAT mapping rules for an MX network',
      operationId: 'getNetworkOneToOneNatRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the 1:1 NAT mapping rules for an MX network',
      tags: ['MX 1:1 NAT rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/oneToOneNatRules',
    describeRoute({
      description: 'Set the 1:1 NAT mapping rules for an MX network',
      operationId: 'updateNetworkOneToOneNatRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Set the 1:1 NAT mapping rules for an MX network',
      tags: ['MX 1:1 NAT rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/piiKeys',
    describeRoute({
      description:
        'List the keys required to access Personally Identifiable Information (PII) for a given identifier. Exactly one identifier will be accepted. If the organization contains org-wide Systems Manager users matching the key provided then there will be an entry with the key "0" containing the applicable keys.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/piiKeys\n```',
      operationId: 'getNetworkPiiPiiKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    N_1234: {
                      bluetoothMacs: ['00:77:00:77:00:77'],
                      emails: ['fake@example.com'],
                      imeis: ['990000862471854'],
                      macs: ['00:77:00:77:00:77'],
                      serials: ['abcd1234'],
                      usernames: ['fakename'],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'List the keys required to access Personally Identifiable Information (PII) for a given identifier',
      tags: ['PII'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          imei: Schema.optionalKey(Schema.String),
          bluetoothMac: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests',
    describeRoute({
      description:
        'List the PII requests for this network or organization\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
      operationId: 'getNetworkPiiRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      completedAt: 1524702227,
                      createdAt: 1524692227,
                      datasets: "['usage', 'events']",
                      id: '1234',
                      mac: '00:77:00:77:00:77',
                      networkId: 'N_1234',
                      organizationWide: false,
                      status: 'Completed',
                      type: 'delete',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the PII requests for this network or organization',
      tags: ['PII'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/pii/requests',
    describeRoute({
      description:
        'Submit a new delete or restrict processing PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
      operationId: 'createNetworkPiiRequest',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    completedAt: null,
                    createdAt: 1524692227,
                    datasets: "['usage', 'events']",
                    id: '1234',
                    mac: '00:77:00:77:00:77',
                    networkId: 'N_1234',
                    organizationWide: false,
                    status: 'Not visible in Dashboard; database deletion in process',
                    type: 'delete',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Submit a new delete or restrict processing PII request',
      tags: ['PII'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email of a network user account. Only applies to "delete" requests.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests/:requestId',
    describeRoute({
      description:
        'Return a PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
      operationId: 'getNetworkPiiRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    completedAt: 1524702227,
                    createdAt: 1524692227,
                    datasets: "['usage', 'events']",
                    id: '1234',
                    mac: '00:77:00:77:00:77',
                    networkId: 'N_1234',
                    organizationWide: false,
                    status: 'Completed',
                    type: 'delete',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a PII request',
      tags: ['PII'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, requestId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/pii/requests/:requestId',
    describeRoute({
      description:
        'Delete a restrict processing PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
      operationId: 'deleteNetworkPiiRequest',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a restrict processing PII request',
      tags: ['PII'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, requestId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smDevicesForKey',
    describeRoute({
      description:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager device ID(s) associated with that identifier. These device IDs can be used with the Systems Manager API endpoints to retrieve device details. Exactly one identifier will be accepted.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/smDevicesForKey\n```',
      operationId: 'getNetworkPiiSmDevicesForKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { N_1234: ['1099541095293', '8348382288234'] } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager device ID(s) associated with that identifier',
      tags: ['PII'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          imei: Schema.optionalKey(Schema.String),
          bluetoothMac: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smOwnersForKey',
    describeRoute({
      description:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager owner ID(s) associated with that identifier. These owner IDs can be used with the Systems Manager API endpoints to retrieve owner details. Exactly one identifier will be accepted.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/smOwnersForKey\n```',
      operationId: 'getNetworkPiiSmOwnersForKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { N_1234: ['1099541095293'] } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager owner ID(s) associated with that identifier',
      tags: ['PII'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          imei: Schema.optionalKey(Schema.String),
          bluetoothMac: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/portForwardingRules',
    describeRoute({
      description: 'Return the port forwarding rules for an MX network',
      operationId: 'getNetworkPortForwardingRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the port forwarding rules for an MX network',
      tags: ['MX port forwarding rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/portForwardingRules',
    describeRoute({
      description: 'Update the port forwarding rules for an MX network',
      operationId: 'updateNetworkPortForwardingRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the port forwarding rules for an MX network',
      tags: ['MX port forwarding rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/security/intrusionSettings',
    describeRoute({
      description: 'Returns all supported intrusion settings for an MX network',
      operationId: 'getNetworkSecurityIntrusionSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    idsRulesets: 'balanced',
                    mode: 'prevention',
                    protectedNetworks: {
                      excludedCidr: ['10.0.0.0/8', '127.0.0.0/8'],
                      includedCidr: [
                        '10.0.0.0/8',
                        '127.0.0.0/8',
                        '169.254.0.0/16',
                        '172.16.0.0/12',
                      ],
                      useDefault: false,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns all supported intrusion settings for an MX network',
      tags: ['Intrusion settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/security/intrusionSettings',
    describeRoute({
      description: 'Set the supported intrusion settings for an MX network',
      operationId: 'updateNetworkSecurityIntrusionSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    idsRulesets: 'balanced',
                    mode: 'prevention',
                    protectedNetworks: {
                      excludedCidr: ['10.0.0.0/8', '127.0.0.0/8'],
                      includedCidr: [
                        '10.0.0.0/8',
                        '127.0.0.0/8',
                        '169.254.0.0/16',
                        '172.16.0.0/12',
                      ],
                      useDefault: false,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Set the supported intrusion settings for an MX network',
      tags: ['Intrusion settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/security/malwareSettings',
    describeRoute({
      description: 'Returns all supported malware settings for an MX network',
      operationId: 'getNetworkSecurityMalwareSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns all supported malware settings for an MX network',
      tags: ['Malware settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/security/malwareSettings',
    describeRoute({
      description: 'Set the supported malware settings for an MX network',
      operationId: 'updateNetworkSecurityMalwareSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Set the supported malware settings for an MX network',
      tags: ['Malware settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowedFiles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.String.annotate({
                  description: 'Comment about the allowed entity',
                }),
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
                comment: Schema.String.annotate({
                  description: 'Comment about the allowed entity',
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/securityEvents',
    describeRoute({
      description: 'List the security events (intrusion detection only) for a network',
      operationId: 'getNetworkSecurityEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      blocked: true,
                      classification: '4',
                      clientMac: 'A1:B2:C3:D4:E5:F6',
                      destIp: '10.20.30.40:80',
                      deviceMac: '00:18:0a:01:02:03',
                      message: 'SERVER-WEBAPP JBoss JMX console access attempt',
                      priority: '2',
                      protocol: 'tcp/ip',
                      ruleId: 'meraki:intrusion/snort/GID/1/SID/26267',
                      sigSource: '',
                      signature: '1:21516:9',
                      srcIp: '1.2.3.4:34195',
                      ts: 1547683314.270398,
                    },
                    {
                      blocked: true,
                      classification: '33',
                      clientMac: 'A1:B2:C3:D4:E5:F6',
                      destIp: '10.20.30.40:80',
                      deviceMac: '00:18:0a:01:02:03',
                      message: 'POLICY-OTHER Adobe ColdFusion admin interface access attempt',
                      priority: '1',
                      protocol: 'tcp/ip',
                      ruleId: 'meraki:intrusion/snort/GID/1/SID/26267',
                      sigSource: '',
                      signature: '1:25975:2',
                      srcIp: '1.2.3.4:56023',
                      ts: 1547683827.723265,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List the security events (intrusion detection only) for a network',
      tags: ['Security events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/siteToSiteVpn',
    describeRoute({
      description: 'Return the site-to-site VPN settings of a network. Only valid for MX networks.',
      operationId: 'getNetworkSiteToSiteVpn',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the site-to-site VPN settings of a network',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/siteToSiteVpn',
    describeRoute({
      description:
        'Update the site-to-site VPN settings of a network. Only valid for MX networks in NAT mode.',
      operationId: 'updateNetworkSiteToSiteVpn',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the site-to-site VPN settings of a network',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/bypassActivationLockAttempts',
    describeRoute({
      description: 'Bypass activation lock attempt',
      operationId: 'createNetworkSmBypassActivationLockAttempt',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { data: {}, id: '1234', status: 'pending' } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Bypass activation lock attempt',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String).annotate({
            description: 'The ids of the devices to attempt activation lock bypass.',
          }),
        }).annotate({ jsonSchemaExamples: [{ ids: ['1284392014819', '2983092129865'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/bypassActivationLockAttempts/:attemptId',
    describeRoute({
      description: 'Bypass activation lock attempt status',
      operationId: 'getNetworkSmBypassActivationLockAttempt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      '2090938209': {
                        errors: ['Activation lock bypass code not known for this device'],
                        success: false,
                      },
                      '38290139892': { success: true },
                    },
                    id: '1234',
                    status: 'complete',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Bypass activation lock attempt status',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, attemptId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/device/fields',
    describeRoute({
      description: 'Modify the fields of a device',
      operationId: 'updateNetworkSmDeviceFields',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    success: [
                      {
                        id: '1284392014819',
                        name: "Miles's phone",
                        notes: "Here's some info about my device",
                        serial: 'F5XKHEBX',
                        wifiMac: '00:11:22:33:44:55',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Modify the fields of a device',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/device/wipe',
    describeRoute({
      description: 'Wipe a device',
      operationId: 'wipeNetworkSmDevice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { success: true } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Wipe a device',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/device/:deviceId/refreshDetails',
    describeRoute({
      description: 'Refresh the details of a device',
      operationId: 'refreshNetworkSmDeviceDetails',
      responses: { '200': { description: 'Successful operation' } },
      summary: 'Refresh the details of a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices',
    describeRoute({
      description:
        'List the devices enrolled in an SM network with various specified fields and filters',
      operationId: 'getNetworkSmDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    batchToken: 'MMbCbpHZtG3TKUCr9B9uc5',
                    devices: [
                      {
                        id: '1284392014819',
                        ip: '1.2.3.4',
                        name: "Miles's phone",
                        osName: 'iOS 9.3.5',
                        serialNumber: 'F5XKHEBX',
                        ssid: 'My SSID',
                        systemModel: 'iPhone',
                        tags: ['tag1', 'tag2'],
                        uuid: '3d990628ede4c628d52',
                        wifiMac: '00:11:22:33:44:55',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'List the devices enrolled in an SM network with various specified fields and filters',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/devices/checkin',
    describeRoute({
      description: 'Force check-in a set of devices',
      operationId: 'checkinNetworkSmDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { success: true } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Force check-in a set of devices',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
            Schema.String.annotate({
              description: 'The wifiMacs of the devices to be checked-in.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ ids: '"1284392014819"' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/devices/tags',
    describeRoute({
      description: 'Add, delete, or update the tags of a set of devices',
      operationId: 'updateNetworkSmDevicesTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    success: [
                      {
                        id: '1284392014819',
                        serial: 'F5XKHEBX',
                        tags: ['tag1', 'tag2'],
                        wifiMac: '00:11:22:33:44:55',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add, delete, or update the tags of a set of devices',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
          tags: Schema.String.annotate({
            description: 'The tags to be added, deleted, or updated.',
          }),
          updateAction: Schema.String.annotate({
            description:
              'One of add, delete, or update. Only devices that have been modified will be returned.',
          }),
          wifiMacs: Schema.optionalKey(
            Schema.String.annotate({ description: 'The wifiMacs of the devices to be modified.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { scope: 'withAny, old_tag', tags: 'tag1,tag2', updateAction: 'add' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/unenroll',
    describeRoute({
      description: 'Unenroll a device',
      operationId: 'unenrollNetworkSmDevice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { success: true } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Unenroll a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/profiles',
    describeRoute({
      description: 'List all the profiles in the network',
      operationId: 'getNetworkSmProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    profiles: [
                      {
                        id: '1234',
                        payload_description: 'API docs test',
                        payload_display_name: 'API Profile',
                        payload_identifier: 'com.meraki.sm.1',
                        payload_types: ['Privacy', 'Document'],
                        scope: 'some',
                        tags: ['tag1', 'tag2'],
                        wifis: [],
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List all the profiles in the network',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups',
    describeRoute({
      description: 'List the target groups in this network',
      operationId: 'getNetworkSmTargetGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the target groups in this network',
      tags: ['Named tag scope'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/targetGroups',
    describeRoute({
      description: 'Add a target group',
      operationId: 'createNetworkSmTargetGroup',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add a target group',
      tags: ['Named tag scope'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
          jsonSchemaExamples: [
            { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    describeRoute({
      description: 'Return a target group',
      operationId: 'getNetworkSmTargetGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a target group',
      tags: ['Named tag scope'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, targetGroupId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    describeRoute({
      description: 'Update a target group',
      operationId: 'updateNetworkSmTargetGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a target group',
      tags: ['Named tag scope'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, targetGroupId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
          jsonSchemaExamples: [
            { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    describeRoute({
      description: 'Delete a target group from a network',
      operationId: 'deleteNetworkSmTargetGroup',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a target group from a network',
      tags: ['Named tag scope'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, targetGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/user/:userId/deviceProfiles',
    describeRoute({
      description: 'Get the profiles associated with a user',
      operationId: 'getNetworkSmUserDeviceProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      deviceId: '1234',
                      id: '1284392014819',
                      isEncrypted: true,
                      isManaged: true,
                      name: 'My profile',
                      profileData: '{}',
                      profileIdentifier: 'com.test.app',
                      version: '0.0.1',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get the profiles associated with a user',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/user/:userId/softwares',
    describeRoute({
      description: 'Get a list of softwares associated with a user',
      operationId: 'getNetworkSmUserSoftwares',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      appId: '1234',
                      bundleSize: null,
                      createdAt: '2018-02-11T00:00:00Z',
                      deviceId: '1234',
                      dynamicSize: null,
                      id: '1284392014819',
                      identifier: 'com.test.app',
                      installedAt: '2018-05-12T00:00:00Z',
                      iosRedemptionCode: null,
                      isManaged: true,
                      itunesId: null,
                      licenseKey: null,
                      name: 'My app',
                      path: '/Path/to/app.app',
                      redemptionCode: null,
                      shortVersion: null,
                      status: null,
                      toInstall: null,
                      toUninstall: false,
                      uninstalledAt: null,
                      updatedAt: '2018-05-12T00:00:00Z',
                      vendor: 'Apple',
                      version: '0.1',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get a list of softwares associated with a user',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users',
    describeRoute({
      description: 'List the owners in an SM network with various specified fields and filters',
      operationId: 'getNetworkSmUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      adGroups: [],
                      asmGroups: [],
                      azureAdGroups: [],
                      displayName: 'Miles Meraki <miles@meraki.com>',
                      email: 'miles@meraki.com',
                      fullName: 'Miles Meraki',
                      hasIdentityCertificate: false,
                      hasPassword: false,
                      id: '1234',
                      isExternal: false,
                      samlGroups: [],
                      tags: ['tag1', 'tag2'],
                      userThumbnail: 'https://s3.amazonaws.com/image.extension',
                      username: '',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the owners in an SM network with various specified fields and filters',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/cellularUsageHistory',
    describeRoute({
      description:
        "Return the client's daily cellular data usage history. Usage data is in kilobytes.",
      operationId: 'getNetworkSmCellularUsageHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: [{ received: 61, sent: 138, ts: 1526087474 }] } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Return the client's daily cellular data usage history",
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/certs',
    describeRoute({
      description: 'List the certs on a device',
      operationId: 'getNetworkSmCerts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      certPem: '-----BEGIN CERTIFICATE-----\n-----END CERTIFICATE-----\n',
                      deviceId: '1234',
                      id: '15',
                      issuer: '',
                      name: 'My Cert',
                      notValidAfter: 'May 12, 2018',
                      notValidBefore: 'Feb 11, 2018',
                      subject: '',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the certs on a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/deviceProfiles',
    describeRoute({
      description: 'Get the profiles associated with a device',
      operationId: 'getNetworkSmDeviceProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      deviceId: '1234',
                      id: '1284392014819',
                      isEncrypted: true,
                      isManaged: true,
                      name: 'My profile',
                      profileData: '{}',
                      profileIdentifier: 'com.test.app',
                      version: '0.0.1',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get the profiles associated with a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/networkAdapters',
    describeRoute({
      description: 'List the network adapters of a device',
      operationId: 'getNetworkSmNetworkAdapters',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      dhcpServer: '123.123.123.1',
                      dnsServer: '8.8.8.8, 8.8.4.4',
                      gateway: '1.2.3.5',
                      id: '1284392014819',
                      ip: '1.2.3.4',
                      mac: '00:11:22:33:44:55',
                      name: 'en0',
                      subnet: '255.255.255.0',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the network adapters of a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/restrictions',
    describeRoute({
      description: 'List the restrictions on a device',
      operationId: 'getNetworkSmRestrictions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      profile: 'com.meraki.sm.1',
                      restrictions: { myRestriction: { value: true } },
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the restrictions on a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/securityCenters',
    describeRoute({
      description: 'List the security centers on a device',
      operationId: 'getNetworkSmSecurityCenters',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      antiVirusName: 'meraki_av',
                      fireWallName: 'meraki_fw',
                      hasAntiVirus: true,
                      hasFireWallInstalled: true,
                      id: '1284392014819',
                      isAutoLoginDisabled: true,
                      isDiskEncrypted: true,
                      isFireWallEnabled: true,
                      isRooted: true,
                      runningProcs: '/software,/software_2',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the security centers on a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/softwares',
    describeRoute({
      description: 'Get a list of softwares associated with a device',
      operationId: 'getNetworkSmSoftwares',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      appId: '1234',
                      bundleSize: null,
                      createdAt: '2018-02-11T00:00:00Z',
                      deviceId: '1234',
                      dynamicSize: null,
                      id: '1284392014819',
                      identifier: 'com.test.app',
                      installedAt: '2018-05-12T00:00:00Z',
                      iosRedemptionCode: null,
                      isManaged: true,
                      itunesId: null,
                      licenseKey: null,
                      name: 'My app',
                      path: '/Path/to/app.app',
                      redemptionCode: null,
                      shortVersion: null,
                      status: null,
                      toInstall: null,
                      toUninstall: false,
                      uninstalledAt: null,
                      updatedAt: '2018-05-12T00:00:00Z',
                      vendor: 'Apple',
                      version: '0.1',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get a list of softwares associated with a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/:deviceId/wlanLists',
    describeRoute({
      description: 'List the saved SSID names on a device',
      operationId: 'getNetworkSmWlanLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      createdAt: '2018-02-11T00:00:00Z',
                      id: '1284392014819',
                      xml: 'Preferred networks on en0:',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the saved SSID names on a device',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/snmpSettings',
    describeRoute({
      description: 'Return the SNMP settings for a network',
      operationId: 'getNetworkSnmpSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    access: 'users',
                    users: [{ passphrase: 'hunter2', username: 'AzureDiamond' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the SNMP settings for a network',
      tags: ['SNMP settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/splashLoginAttempts',
    describeRoute({
      description: 'List the splash login attempts for a network',
      operationId: 'getNetworkSplashLoginAttempts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      authorization: 'success',
                      clientId: 'k74272e',
                      clientMac: '22:33:44:55:66:77',
                      gatewayDeviceMac: '00:11:22:33:44:55',
                      login: 'miles@meraki.com',
                      loginAt: 1518365681,
                      name: 'Miles Meraki',
                      ssid: 'My SSID',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the splash login attempts for a network',
      tags: ['Splash login attempts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.decodeTo(
                  Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/split',
    describeRoute({
      description: 'Split a combined network into individual networks for each type of device',
      operationId: 'splitNetwork',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    resultingNetworks: [
                      {
                        disableMyMerakiCom: false,
                        enrollmentString: 'my-enrollment-string',
                        id: 'N_1234',
                        name: 'Main Office - switch',
                        organizationId: '2930418',
                        productTypes: ['switch'],
                        tags: ' tag1 tag2 ',
                        timeZone: 'America/Los_Angeles',
                        type: 'switch',
                      },
                      {
                        disableMyMerakiCom: false,
                        enrollmentString: 'my-enrollment-string',
                        id: 'N_5678',
                        name: 'Main Office - wireless',
                        organizationId: '2930418',
                        productTypes: ['wireless'],
                        tags: ' tag1 tag2 ',
                        timeZone: 'America/Los_Angeles',
                        type: 'wireless',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Split a combined network into individual networks for each type of device',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids',
    describeRoute({
      description:
        'List the SSIDs in a network. Supports networks with access points or wireless-enabled security appliances and teleworker gateways.',
      operationId: 'getNetworkSsids',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      adminSplashUrl: 'http://example.com',
                      authMode: '8021x-radius',
                      availabilityTags: ['test-tag'],
                      availableOnAllAps: false,
                      bandSelection: '5 GHz band only',
                      enabled: true,
                      encryptionMode: 'wpa-eap',
                      ipAssignmentMode: 'NAT mode',
                      minBitrate: 11,
                      name: 'My SSID',
                      number: 0,
                      perClientBandwidthLimitDown: 0,
                      perClientBandwidthLimitUp: 0,
                      radiusAccountingEnabled: false,
                      radiusAttributeForGroupPolicies: 'Filter-Id',
                      radiusEnabled: true,
                      radiusFailoverPolicy: 'null',
                      radiusLoadBalancingPolicy: 'null',
                      radiusServers: [{ host: '0.0.0.0', port: 3000 }],
                      splashPage: 'Click-through splash page',
                      splashTimeout: '30 minutes',
                      ssidAdminAccessible: false,
                      visible: true,
                      walledGardenEnabled: true,
                      walledGardenRanges: 'example.com',
                      wpaEncryptionMode: 'WPA2 only',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the SSIDs in a network',
      tags: ['SSIDs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number',
    describeRoute({
      description: 'Return a single SSID',
      operationId: 'getNetworkSsid',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    adminSplashUrl: 'http://example.com',
                    authMode: '8021x-radius',
                    availabilityTags: ['test-tag'],
                    availableOnAllAps: false,
                    bandSelection: '5 GHz band only',
                    enabled: true,
                    encryptionMode: 'wpa-eap',
                    ipAssignmentMode: 'NAT mode',
                    minBitrate: 11,
                    name: 'My SSID',
                    number: 0,
                    perClientBandwidthLimitDown: 0,
                    perClientBandwidthLimitUp: 0,
                    radiusAccountingEnabled: false,
                    radiusAttributeForGroupPolicies: 'Filter-Id',
                    radiusEnabled: true,
                    radiusFailoverPolicy: 'null',
                    radiusLoadBalancingPolicy: 'null',
                    radiusServers: [{ host: '0.0.0.0', port: 3000 }],
                    splashPage: 'Click-through splash page',
                    splashTimeout: '30 minutes',
                    ssidAdminAccessible: false,
                    visible: true,
                    walledGardenEnabled: true,
                    walledGardenRanges: 'example.com',
                    wpaEncryptionMode: 'WPA2 only',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a single SSID',
      tags: ['SSIDs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number',
    describeRoute({
      description: 'Update the attributes of an SSID',
      operationId: 'updateNetworkSsid',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    adminSplashUrl: 'http://example.com',
                    authMode: '8021x-radius',
                    availabilityTags: ['test-tag'],
                    availableOnAllAps: false,
                    bandSelection: '5 GHz band only',
                    enabled: true,
                    encryptionMode: 'wpa-eap',
                    ipAssignmentMode: 'NAT mode',
                    minBitrate: 11,
                    name: 'My SSID',
                    number: 0,
                    perClientBandwidthLimitDown: 0,
                    perClientBandwidthLimitUp: 0,
                    radiusAccountingEnabled: false,
                    radiusAttributeForGroupPolicies: 'Filter-Id',
                    radiusEnabled: true,
                    radiusFailoverPolicy: 'null',
                    radiusLoadBalancingPolicy: 'null',
                    radiusServers: [{ host: '0.0.0.0', port: 3000 }],
                    splashPage: 'Click-through splash page',
                    splashTimeout: '30 minutes',
                    ssidAdminAccessible: false,
                    visible: true,
                    walledGardenEnabled: true,
                    walledGardenRanges: 'example.com',
                    wpaEncryptionMode: 'WPA2 only',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the attributes of an SSID',
      tags: ['SSIDs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                    description:
                      'Port on the RADIUS server that is listening for accounting messages',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number/l3FirewallRules',
    describeRoute({
      description: 'Return the L3 firewall rules for an SSID on an MR network',
      operationId: 'getNetworkSsidL3FirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the L3 firewall rules for an SSID on an MR network',
      tags: ['MR L3 firewall'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number/l3FirewallRules',
    describeRoute({
      description: 'Update the L3 firewall rules of an SSID on an MR network',
      operationId: 'updateNetworkSsidL3FirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the L3 firewall rules of an SSID on an MR network',
      tags: ['MR L3 firewall'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/ssids/:number/splashSettings',
    describeRoute({
      description: 'Display the splash page settings for the given SSID',
      operationId: 'getNetworkSsidSplashSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    splashPage: 'Click-through splash page',
                    splashUrl: 'https://www.custom_splash_url.com',
                    ssidNumber: 0,
                    useSplashUrl: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Display the splash page settings for the given SSID',
      tags: ['Splash settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/ssids/:number/splashSettings',
    describeRoute({
      description: 'Modify the splash page settings for the given SSID',
      operationId: 'updateNetworkSsidSplashSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    splashPage: 'Click-through splash page',
                    splashUrl: 'https://www.custom_splash_url.com',
                    ssidNumber: 0,
                    useSplashUrl: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Modify the splash page settings for the given SSID',
      tags: ['Splash settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
          jsonSchemaExamples: [
            { splashUrl: 'https://www.custom_splash_url.com', useSplashUrl: true },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/staticRoutes',
    describeRoute({
      description: 'List the static routes for an MX or teleworker network',
      operationId: 'getNetworkStaticRoutes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      enabled: true,
                      fixedIpAssignments: {
                        '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' },
                      },
                      gatewayIp: '1.2.3.5',
                      id: 'd7fa4948-7921-4dfa-af6b-ae8b16c20c39',
                      ipVersion: 4,
                      name: 'My route',
                      networkId: 'N_24329156',
                      reservedIpRanges: [
                        {
                          comment: 'A reserved IP range',
                          end: '192.168.1.1',
                          start: '192.168.1.0',
                        },
                      ],
                      subnet: '192.168.1.0/24',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the static routes for an MX or teleworker network',
      tags: ['MX static routes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/staticRoutes',
    describeRoute({
      description: 'Add a static route for an MX or teleworker network',
      operationId: 'createNetworkStaticRoute',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    fixedIpAssignments: {},
                    gatewayIp: '1.2.3.5',
                    id: 'd7fa4948-7921-4dfa-af6b-ae8b16c20c39',
                    ipVersion: 4,
                    name: 'My route',
                    networkId: 'N_24329156',
                    reservedIpRanges: [],
                    subnet: '192.168.1.0/24',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add a static route for an MX or teleworker network',
      tags: ['MX static routes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gatewayIp: Schema.String.annotate({
            description: 'The gateway IP (next hop) of the static route',
          }),
          name: Schema.String.annotate({ description: 'The name of the new static route' }),
          subnet: Schema.String.annotate({ description: 'The subnet of the static route' }),
        }).annotate({
          jsonSchemaExamples: [
            { gatewayIp: '1.2.3.5', name: 'My route', subnet: '192.168.1.0/24' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    describeRoute({
      description: 'Return a static route for an MX or teleworker network',
      operationId: 'getNetworkStaticRoute',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    fixedIpAssignments: {
                      '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' },
                    },
                    gatewayIp: '1.2.3.5',
                    id: 'd7fa4948-7921-4dfa-af6b-ae8b16c20c39',
                    ipVersion: 4,
                    name: 'My route',
                    networkId: 'N_24329156',
                    reservedIpRanges: [
                      { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
                    ],
                    subnet: '192.168.1.0/24',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a static route for an MX or teleworker network',
      tags: ['MX static routes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, staticRouteId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    describeRoute({
      description: 'Update a static route for an MX or teleworker network',
      operationId: 'updateNetworkStaticRoute',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    fixedIpAssignments: {
                      '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' },
                    },
                    gatewayIp: '1.2.3.5',
                    id: 'd7fa4948-7921-4dfa-af6b-ae8b16c20c39',
                    ipVersion: 4,
                    name: 'My route',
                    networkId: 'N_24329156',
                    reservedIpRanges: [
                      { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
                    ],
                    subnet: '192.168.1.0/24',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a static route for an MX or teleworker network',
      tags: ['MX static routes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, staticRouteId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
            Schema.String.annotate({
              description: 'The gateway IP (next hop) of the static route',
            }),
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
                start: Schema.String.annotate({
                  description: 'The first IP in the reserved range',
                }),
              }),
            ).annotate({ description: 'The DHCP reserved IP ranges on the static route' }),
          ),
          subnet: Schema.optionalKey(
            Schema.String.annotate({ description: 'The subnet of the static route' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    describeRoute({
      description: 'Delete a static route from an MX or teleworker network',
      operationId: 'deleteNetworkStaticRoute',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a static route from an MX or teleworker network',
      tags: ['MX static routes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, staticRouteId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/swapWarmSpare',
    describeRoute({
      description: 'Swap MX primary and warm spare appliances',
      operationId: 'swapNetworkWarmSpare',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { success: true } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Swap MX primary and warm spare appliances',
      tags: ['MX warm spare settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/linkAggregations',
    describeRoute({
      description: 'List link aggregation groups',
      operationId: 'getNetworkSwitchLinkAggregations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List link aggregation groups',
      tags: ['Link aggregations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/linkAggregations',
    describeRoute({
      description: 'Create a link aggregation group',
      operationId: 'createNetworkSwitchLinkAggregation',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a link aggregation group',
      tags: ['Link aggregations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    describeRoute({
      description: 'Update a link aggregation group',
      operationId: 'updateNetworkSwitchLinkAggregation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a link aggregation group',
      tags: ['Link aggregations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, linkAggregationId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    describeRoute({
      description: 'Split a link aggregation group into separate ports',
      operationId: 'deleteNetworkSwitchLinkAggregation',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Split a link aggregation group into separate ports',
      tags: ['Link aggregations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, linkAggregationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/portSchedules',
    describeRoute({
      description: 'List switch port schedules',
      operationId: 'getNetworkSwitchPortSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: '1234',
                      name: 'Weekdays schedule',
                      networkId: 'N_24329156',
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List switch port schedules',
      tags: ['Switch port schedules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/portSchedules',
    describeRoute({
      description: 'Add a switch port schedule',
      operationId: 'createNetworkSwitchPortSchedule',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '1234',
                    name: 'Weekdays schedule',
                    networkId: 'N_24329156',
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add a switch port schedule',
      tags: ['Switch port schedules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name for your port schedule. Required',
          }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    describeRoute({
      description: 'Update a switch port schedule',
      operationId: 'updateNetworkSwitchPortSchedule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '1234',
                    name: 'Weekdays schedule',
                    networkId: 'N_24329156',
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a switch port schedule',
      tags: ['Switch port schedules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, portScheduleId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    describeRoute({
      description: 'Delete a switch port schedule',
      operationId: 'deleteNetworkSwitchPortSchedule',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a switch port schedule',
      tags: ['Switch port schedules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, portScheduleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings',
    describeRoute({
      description: 'Returns the switch network settings',
      operationId: 'getNetworkSwitchSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns the switch network settings',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings',
    describeRoute({
      description: 'Update switch network settings',
      operationId: 'updateNetworkSwitchSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update switch network settings',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          powerExceptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                powerType: Schema.Literals(['combined', 'redundant', 'useNetworkSetting']).annotate(
                  { description: 'Per switch exception (combined, redundant, useNetworkSetting)' },
                ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/mtu',
    describeRoute({
      description: 'Return the MTU configuration',
      operationId: 'getNetworkSwitchSettingsMtu',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    defaultMtuSize: 9578,
                    overrides: [
                      {
                        mtuSize: 1500,
                        switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
                      },
                      { mtuSize: 1600, switchProfiles: ['1284392014819', '2983092129865'] },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the MTU configuration',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/mtu',
    describeRoute({
      description: 'Update the MTU configuration',
      operationId: 'updateNetworkSwitchSettingsMtu',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    defaultMtuSize: 9578,
                    overrides: [
                      {
                        mtuSize: 1500,
                        switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
                      },
                      { mtuSize: 1600, switchProfiles: ['1284392014819', '2983092129865'] },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the MTU configuration',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                    description:
                      'List of switch profile IDs. Applicable only for template network.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/multicast',
    describeRoute({
      description: 'Return multicast settings for a network',
      operationId: 'getNetworkSwitchSettingsMulticast',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return multicast settings for a network',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/multicast',
    describeRoute({
      description: 'Update multicast settings for a network',
      operationId: 'updateNetworkSwitchSettingsMulticast',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update multicast settings for a network',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defaultSettings: Schema.optionalKey(
            Schema.Struct({
              floodUnknownMulticastTrafficEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Flood unknown multicast traffic setting for entire network',
                }),
              ),
              igmpSnoopingEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'IGMP snooping setting for entire network',
                }),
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
                  description:
                    'IGMP snooping setting for switches, switch stacks or switch profiles',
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
    describeRoute({
      description: 'List quality of service rules',
      operationId: 'getNetworkSwitchSettingsQosRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      dscp: 0,
                      dstPort: 3000,
                      dstPortRange: '3000-3100',
                      id: '1284392014819',
                      protocol: 'TCP',
                      srcPort: 2000,
                      srcPortRange: '70-80',
                      vlan: 100,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List quality of service rules',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/settings/qosRules',
    describeRoute({
      description: 'Add a quality of service rule',
      operationId: 'createNetworkSwitchSettingsQosRule',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    dscp: 0,
                    dstPort: 3000,
                    dstPortRange: '3000-3100',
                    id: '1284392014819',
                    protocol: 'TCP',
                    srcPort: 2000,
                    srcPortRange: '70-80',
                    vlan: 100,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add a quality of service rule',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules/order',
    describeRoute({
      description:
        'Return the quality of service rule IDs by order in which they will be processed by the switch',
      operationId: 'getNetworkSwitchSettingsQosRulesOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { ruleIds: ['1284392014819', '2983092129865'] } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Return the quality of service rule IDs by order in which they will be processed by the switch',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/qosRules/order',
    describeRoute({
      description: 'Update the order in which the rules should be processed by the switch',
      operationId: 'updateNetworkSwitchSettingsQosRulesOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { ruleIds: ['1284392014819', '2983092129865'] } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the order in which the rules should be processed by the switch',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleIds: Schema.Array(Schema.String).annotate({
            description:
              'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
          }),
        }).annotate({ jsonSchemaExamples: [{ ruleIds: ['1284392014819', '2983092129865'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    describeRoute({
      description: 'Return a quality of service rule',
      operationId: 'getNetworkSwitchSettingsQosRule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    dscp: 0,
                    dstPort: 3000,
                    dstPortRange: '3000-3100',
                    id: '1284392014819',
                    protocol: 'TCP',
                    srcPort: 2000,
                    srcPortRange: '70-80',
                    vlan: 100,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a quality of service rule',
      tags: ['Switch settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qosRuleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    describeRoute({
      description: 'Update a quality of service rule',
      operationId: 'updateNetworkSwitchSettingsQosRule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    dscp: 0,
                    dstPort: 3000,
                    dstPortRange: '3000-3100',
                    id: '1284392014819',
                    protocol: 'TCP',
                    srcPort: 2000,
                    srcPortRange: '70-80',
                    vlan: 100,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a quality of service rule',
      tags: ['Switch settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qosRuleId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    describeRoute({
      description: 'Delete a quality of service rule',
      operationId: 'deleteNetworkSwitchSettingsQosRule',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a quality of service rule',
      tags: ['Switch settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qosRuleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings/stormControl',
    describeRoute({
      description: 'Return the storm control configuration for a switch network',
      operationId: 'getNetworkSwitchSettingsStormControl',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    broadcastThreshold: 30,
                    multicastThreshold: 30,
                    unknownUnicastThreshold: 30,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the storm control configuration for a switch network',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings/stormControl',
    describeRoute({
      description: 'Update the storm control configuration for a switch network',
      operationId: 'updateNetworkSwitchSettingsStormControl',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    broadcastThreshold: 30,
                    multicastThreshold: 30,
                    unknownUnicastThreshold: 30,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the storm control configuration for a switch network',
      tags: ['Switch settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switchStacks',
    describeRoute({
      description: 'List the switch stacks in a network',
      operationId: 'getNetworkSwitchStacks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: '8473',
                      name: 'A cool stack',
                      serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'],
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the switch stacks in a network',
      tags: ['Switch stacks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks',
    describeRoute({
      description: 'Create a stack',
      operationId: 'createNetworkSwitchStack',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '8473',
                    name: 'A cool stack',
                    serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a stack',
      tags: ['Switch stacks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the new stack' }),
          serials: Schema.Array(Schema.String).annotate({
            description: 'An array of switch serials to be added into the new stack',
          }),
        }).annotate({
          jsonSchemaExamples: [
            { name: 'A cool stack', serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switchStacks/:switchStackId',
    describeRoute({
      description: 'Show a switch stack',
      operationId: 'getNetworkSwitchStack',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '8473',
                    name: 'A cool stack',
                    serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Show a switch stack',
      tags: ['Switch stacks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switchStacks/:switchStackId',
    describeRoute({
      description: 'Delete a stack',
      operationId: 'deleteNetworkSwitchStack',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a stack',
      tags: ['Switch stacks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks/:switchStackId/add',
    describeRoute({
      description: 'Add a switch to a stack',
      operationId: 'addNetworkSwitchStack',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '8473',
                    name: 'A cool stack',
                    serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add a switch to a stack',
      tags: ['Switch stacks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.annotate({ description: 'The serial of the switch to be added' }),
        }).annotate({ jsonSchemaExamples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switchStacks/:switchStackId/remove',
    describeRoute({
      description: 'Remove a switch from a stack',
      operationId: 'removeNetworkSwitchStack',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { id: '8473', name: 'A cool stack', serials: ['QBAB-CDEF-GHIJ'] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Remove a switch from a stack',
      tags: ['Switch stacks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.annotate({ description: 'The serial of the switch to be removed' }),
        }).annotate({ jsonSchemaExamples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/syslogServers',
    describeRoute({
      description: 'List the syslog servers for a network',
      operationId: 'getNetworkSyslogServers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [{ host: '1.2.3.4', port: 443, roles: ['Wireless event log', 'URLs'] }],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the syslog servers for a network',
      tags: ['Syslog servers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/syslogServers',
    describeRoute({
      description: 'Update the syslog servers for a network',
      operationId: 'updateNetworkSyslogServers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [{ host: '1.2.3.4', port: 443, roles: ['Wireless event log', 'URLs'] }],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the syslog servers for a network',
      tags: ['Syslog servers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/traffic',
    describeRoute({
      description:
        'Return the traffic analysis data for this network. Traffic analysis with hostname visibility must be enabled on the network.',
      operationId: 'getNetworkTraffic',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      activeTime: 77000,
                      application: 'Gmail',
                      destination: null,
                      flows: 300,
                      numClients: 7,
                      port: 443,
                      protocol: 'TCP',
                      recv: 61,
                      sent: 138,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the traffic analysis data for this network',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          deviceType: Schema.optionalKey(
            Schema.Literals(['appliance', 'combined', 'switch', 'wireless']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/unbind',
    describeRoute({
      description: 'Unbind a network from a template.',
      operationId: 'unbindNetwork',
      responses: { '200': { description: 'Successful operation' } },
      summary: 'Unbind a network from a template.',
      tags: ['Networks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/uplinkSettings',
    describeRoute({
      description: 'Returns the uplink settings for your MX network.',
      operationId: 'getNetworkUplinkSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    bandwidthLimits: {
                      cellular: { limitDown: 51200, limitUp: 51200 },
                      wan1: { limitDown: 1000000, limitUp: 1000000 },
                      wan2: { limitDown: 1000000, limitUp: 1000000 },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns the uplink settings for your MX network.',
      tags: ['Traffic shaping uplink settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/uplinkSettings',
    describeRoute({
      description: 'Updates the uplink settings for your MX network.',
      operationId: 'updateNetworkUplinkSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    bandwidthLimits: {
                      cellular: { limitDown: 51200, limitUp: 51200 },
                      wan1: { limitDown: 1000000, limitUp: 1000000 },
                      wan2: { limitDown: 1000000, limitUp: 1000000 },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Updates the uplink settings for your MX network.',
      tags: ['Traffic shaping uplink settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlans',
    describeRoute({
      description: 'List the VLANs for an MX network',
      operationId: 'getNetworkVlans',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
                      id: '1234',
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
                      networkId: 'N_24329156',
                      reservedIpRanges: [
                        {
                          comment: 'A reserved IP range',
                          end: '192.168.1.1',
                          start: '192.168.1.0',
                        },
                      ],
                      subnet: '192.168.1.0/24',
                      templateVlanType: 'same',
                      vpnNatSubnet: '192.168.1.0/24',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the VLANs for an MX network',
      tags: ['VLANs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/vlans',
    describeRoute({
      description: 'Add a VLAN',
      operationId: 'createNetworkVlan',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    applianceIp: '192.168.1.2',
                    cidr: '192.168.1.0/24',
                    dhcpBootFilename: 'sample.file',
                    dhcpBootNextServer: '1.2.3.4',
                    dhcpBootOptionsEnabled: false,
                    dhcpHandling: 'Run a DHCP server',
                    dhcpLeaseTime: '1 day',
                    dhcpOptions: [],
                    dnsNameservers: 'google_dns',
                    fixedIpAssignments: {},
                    groupPolicyId: '101',
                    id: '1234',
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
                    networkId: 'N_24329156',
                    reservedIpRanges: [],
                    subnet: '192.168.1.0/24',
                    templateVlanType: 'same',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add a VLAN',
      tags: ['VLANs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlans/:vlanId',
    describeRoute({
      description: 'Return a VLAN',
      operationId: 'getNetworkVlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
                    id: '1234',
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
                    networkId: 'N_24329156',
                    reservedIpRanges: [
                      { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
                    ],
                    subnet: '192.168.1.0/24',
                    templateVlanType: 'same',
                    vpnNatSubnet: '192.168.1.0/24',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a VLAN',
      tags: ['VLANs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, vlanId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/vlans/:vlanId',
    describeRoute({
      description: 'Update a VLAN',
      operationId: 'updateNetworkVlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
                    id: '1234',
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
                    networkId: 'N_24329156',
                    reservedIpRanges: [
                      { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
                    ],
                    subnet: '192.168.1.0/24',
                    templateVlanType: 'same',
                    vpnNatSubnet: '192.168.1.0/24',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a VLAN',
      tags: ['VLANs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, vlanId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                  description:
                    "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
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
                start: Schema.String.annotate({
                  description: 'The first IP in the reserved range',
                }),
              }),
            ).annotate({ description: 'The DHCP reserved IP ranges on the VLAN' }),
          ),
          subnet: Schema.optionalKey(
            Schema.String.annotate({ description: 'The subnet of the VLAN' }),
          ),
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
    describeRoute({
      description: 'Delete a VLAN from a network',
      operationId: 'deleteNetworkVlan',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a VLAN from a network',
      tags: ['VLANs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, vlanId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlansEnabledState',
    describeRoute({
      description: 'Returns the enabled status of VLANs for the network',
      operationId: 'getNetworkVlansEnabledState',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { enabled: true, networkId: 'N_24329156' } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns the enabled status of VLANs for the network',
      tags: ['VLANs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/vlansEnabledState',
    describeRoute({
      description: 'Enable/Disable VLANs for the given network',
      operationId: 'updateNetworkVlansEnabledState',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { enabled: true, networkId: 'N_24329156' } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Enable/Disable VLANs for the given network',
      tags: ['VLANs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description:
              'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
          }),
        }).annotate({ jsonSchemaExamples: [{ enabled: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/warmSpareSettings',
    describeRoute({
      description: 'Return MX warm spare settings',
      operationId: 'getNetworkWarmSpareSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    primarySerial: 'Q234-ABCD-5678',
                    spareSerial: 'Q234-ABCD-5678',
                    uplinkMode: 'virtual',
                    wan1: { ip: '1.2.3.4', subnet: '192.168.1.0/24' },
                    wan2: { ip: '1.2.3.4', subnet: '192.168.128.0/24' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return MX warm spare settings',
      tags: ['MX warm spare settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/warmSpareSettings',
    describeRoute({
      description: 'Update MX warm spare settings',
      operationId: 'updateNetworkWarmSpareSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    primarySerial: 'Q234-ABCD-5678',
                    spareSerial: 'Q234-ABCD-5678',
                    uplinkMode: 'virtual',
                    wan1: { ip: '1.2.3.4', subnet: '192.168.1.0/24' },
                    wan2: { ip: '1.2.3.4', subnet: '192.168.128.0/24' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update MX warm spare settings',
      tags: ['MX warm spare settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles',
    describeRoute({
      description: 'List the non-basic RF profiles for this network',
      operationId: 'getNetworkWirelessRfProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      afcEnabled: true,
                      apBandSettings: { bandOperationMode: 'dual', bandSteeringEnabled: true },
                      bandSelectionType: 'ap',
                      clientBalancingEnabled: true,
                      fiveGhzSettings: {
                        channelWidth: 'auto',
                        maxPower: 30,
                        minBitrate: 12,
                        minPower: 8,
                        rxsop: null,
                        validAutoChannels: [
                          36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128,
                          132, 136, 140, 144, 149, 153, 157, 161, 165,
                        ],
                      },
                      id: '1234',
                      minBitrateType: 'band',
                      name: 'Some Custom RF Profile',
                      networkId: 'N_24329156',
                      perSsidSettings: {
                        '0': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 0',
                        },
                        '1': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 1',
                        },
                        '2': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 2',
                        },
                        '3': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 3',
                        },
                        '4': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 4',
                        },
                        '5': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 5',
                        },
                        '6': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 6',
                        },
                        '7': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 7',
                        },
                        '8': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 8',
                        },
                        '9': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 9',
                        },
                        '10': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 10',
                        },
                        '11': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 11',
                        },
                        '12': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 12',
                        },
                        '13': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 13',
                        },
                        '14': {
                          bandOperationMode: 'dual',
                          bandSteeringEnabled: true,
                          minBitrate: 11,
                          name: 'SSID 14',
                        },
                      },
                      transmission: { enabled: true },
                      twoFourGhzSettings: {
                        axEnabled: true,
                        maxPower: 30,
                        minBitrate: 11,
                        minPower: 5,
                        rxsop: null,
                        validAutoChannels: [1, 6, 11],
                      },
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the non-basic RF profiles for this network',
      tags: ['Radio settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/rfProfiles',
    describeRoute({
      description: 'Creates new RF profile for this network',
      operationId: 'createNetworkWirelessRfProfile',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    afcEnabled: true,
                    apBandSettings: { bandOperationMode: 'dual', bandSteeringEnabled: true },
                    bandSelectionType: 'ap',
                    clientBalancingEnabled: true,
                    fiveGhzSettings: {
                      channelWidth: 'auto',
                      maxPower: 30,
                      minBitrate: 12,
                      minPower: 8,
                      rxsop: null,
                      validAutoChannels: [
                        36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                        136, 140, 144, 149, 153, 157, 161, 165,
                      ],
                    },
                    id: '1234',
                    minBitrateType: 'band',
                    name: 'Some Custom RF Profile',
                    networkId: 'N_24329156',
                    perSsidSettings: {
                      '0': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 0',
                      },
                      '1': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 1',
                      },
                      '2': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 2',
                      },
                      '3': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 3',
                      },
                      '4': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 4',
                      },
                      '5': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 5',
                      },
                      '6': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 6',
                      },
                      '7': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 7',
                      },
                      '8': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 8',
                      },
                      '9': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 9',
                      },
                      '10': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 10',
                      },
                      '11': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 11',
                      },
                      '12': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 12',
                      },
                      '13': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 13',
                      },
                      '14': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 14',
                      },
                    },
                    transmission: { enabled: true },
                    twoFourGhzSettings: {
                      axEnabled: true,
                      maxPower: 30,
                      minBitrate: 11,
                      minPower: 5,
                      rxsop: null,
                      validAutoChannels: [1, 6, 11],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Creates new RF profile for this network',
      tags: ['Radio settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
              description:
                "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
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
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    describeRoute({
      description: 'Return a RF profile',
      operationId: 'getNetworkWirelessRfProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    afcEnabled: true,
                    apBandSettings: { bandOperationMode: 'dual', bandSteeringEnabled: true },
                    bandSelectionType: 'ap',
                    clientBalancingEnabled: true,
                    fiveGhzSettings: {
                      channelWidth: 'auto',
                      maxPower: 30,
                      minBitrate: 12,
                      minPower: 8,
                      rxsop: null,
                      validAutoChannels: [
                        36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                        136, 140, 144, 149, 153, 157, 161, 165,
                      ],
                    },
                    id: '1234',
                    minBitrateType: 'band',
                    name: 'Some Custom RF Profile',
                    networkId: 'N_24329156',
                    perSsidSettings: {
                      '0': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 0',
                      },
                      '1': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 1',
                      },
                      '2': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 2',
                      },
                      '3': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 3',
                      },
                      '4': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 4',
                      },
                      '5': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 5',
                      },
                      '6': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 6',
                      },
                      '7': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 7',
                      },
                      '8': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 8',
                      },
                      '9': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 9',
                      },
                      '10': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 10',
                      },
                      '11': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 11',
                      },
                      '12': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 12',
                      },
                      '13': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 13',
                      },
                      '14': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 14',
                      },
                    },
                    transmission: { enabled: true },
                    twoFourGhzSettings: {
                      axEnabled: true,
                      maxPower: 30,
                      minBitrate: 11,
                      minPower: 5,
                      rxsop: null,
                      validAutoChannels: [1, 6, 11],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a RF profile',
      tags: ['Radio settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, rfProfileId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    describeRoute({
      description: 'Updates specified RF profile for this network',
      operationId: 'updateNetworkWirelessRfProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    afcEnabled: true,
                    apBandSettings: { bandOperationMode: 'dual', bandSteeringEnabled: true },
                    bandSelectionType: 'ap',
                    clientBalancingEnabled: true,
                    fiveGhzSettings: {
                      channelWidth: 'auto',
                      maxPower: 30,
                      minBitrate: 12,
                      minPower: 8,
                      rxsop: null,
                      validAutoChannels: [
                        36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                        136, 140, 144, 149, 153, 157, 161, 165,
                      ],
                    },
                    id: '1234',
                    minBitrateType: 'band',
                    name: 'Some Custom RF Profile',
                    networkId: 'N_24329156',
                    perSsidSettings: {
                      '0': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 0',
                      },
                      '1': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 1',
                      },
                      '2': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 2',
                      },
                      '3': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 3',
                      },
                      '4': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 4',
                      },
                      '5': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 5',
                      },
                      '6': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 6',
                      },
                      '7': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 7',
                      },
                      '8': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 8',
                      },
                      '9': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 9',
                      },
                      '10': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 10',
                      },
                      '11': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 11',
                      },
                      '12': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 12',
                      },
                      '13': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 13',
                      },
                      '14': {
                        bandOperationMode: 'dual',
                        bandSteeringEnabled: true,
                        minBitrate: 11,
                        name: 'SSID 14',
                      },
                    },
                    transmission: { enabled: true },
                    twoFourGhzSettings: {
                      axEnabled: true,
                      maxPower: 30,
                      minBitrate: 11,
                      minPower: 5,
                      rxsop: null,
                      validAutoChannels: [1, 6, 11],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Updates specified RF profile for this network',
      tags: ['Radio settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, rfProfileId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
              description:
                'Steers client to best available access point. Can be either true or false.',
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
                  description:
                    'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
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
                  description:
                    'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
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
                  description:
                    'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                }),
              ),
              minBitrate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                }),
              ),
              minPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    describeRoute({
      description: 'Delete a RF Profile',
      operationId: 'deleteNetworkWirelessRfProfile',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a RF Profile',
      tags: ['Radio settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, rfProfileId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/settings',
    describeRoute({
      description: 'Return the wireless settings for a network',
      operationId: 'getNetworkWirelessSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ipv6BridgeEnabled: false,
                    ledLightsOn: false,
                    locationAnalyticsEnabled: false,
                    meshingEnabled: true,
                    upgradeStrategy: 'minimizeUpgradeTime',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the wireless settings for a network',
      tags: ['Wireless settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/settings',
    describeRoute({
      description: 'Update the wireless settings for a network',
      operationId: 'updateNetworkWirelessSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ipv6BridgeEnabled: false,
                    ledLightsOn: false,
                    locationAnalyticsEnabled: false,
                    meshingEnabled: true,
                    upgradeStrategy: 'minimizeUpgradeTime',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the wireless settings for a network',
      tags: ['Wireless settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:network_id/sm/devices/lock',
    describeRoute({
      description: 'Lock a set of devices',
      operationId: 'lockNetworkSmDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { success: true } } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Lock a set of devices',
      tags: ['SM'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/connectivity',
    describeRoute({
      description:
        'Returns historical connectivity data (whether a device is regularly checking in to Dashboard).',
      operationId: 'getNetworkSmConnectivity',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: [{ firstSeenAt: 1518365681, lastSeenAt: 1526087474 }] },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary:
        'Returns historical connectivity data (whether a device is regularly checking in to Dashboard).',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/desktopLogs',
    describeRoute({
      description:
        'Return historical records of various Systems Manager network connection details for desktop devices.',
      operationId: 'getNetworkSmDesktopLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      dhcpServer: '1.2.3.4',
                      dnsServer: '8',
                      gateway: '1.2.3.5',
                      ip: '1.2.3.4',
                      measuredAt: 1526087474,
                      networkDevice: 'NIC',
                      networkDriver: 'Driver',
                      networkMTU: '1500',
                      publicIP: '123.123.123.1',
                      subnet: '192.168.1.0/24',
                      ts: 1526087474,
                      user: 'milesmeraki',
                      wifiAuth: 'wpa-psk',
                      wifiBssid: '00:11:22:33:44:55',
                      wifiChannel: '11',
                      wifiNoise: '-99',
                      wifiRssi: '-11',
                      wifiSsid: 'ssid',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary:
        'Return historical records of various Systems Manager network connection details for desktop devices.',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/deviceCommandLogs',
    describeRoute({
      description:
        'Return historical records of commands sent to Systems Manager devices. Note that this will include the name of the Dashboard user who initiated the command if it was generated by a Dashboard admin rather than the automatic behavior of the system; you may wish to filter this out of any reports.',
      operationId: 'getNetworkSmDeviceCommandLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      action: 'UpdateProfile',
                      dashboardUser: 'Miles Meraki',
                      details: '{}',
                      name: 'My profile',
                      ts: 1526087474,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Return historical records of commands sent to Systems Manager devices',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:network_id/sm/:id/performanceHistory',
    describeRoute({
      description:
        'Return historical records of various Systems Manager client metrics for desktop devices.',
      operationId: 'getNetworkSmPerformanceHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      cpuPercentUsed: 0.95,
                      diskUsage: { c: { space: 9096, used: 2048 } },
                      memActive: 1024,
                      memFree: 1024,
                      memInactive: 2048,
                      memWired: 4096,
                      networkReceived: 512,
                      networkSent: 512,
                      swapUsed: 768,
                      ts: 1526087474,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary:
        'Return historical records of various Systems Manager client metrics for desktop devices.',
      tags: ['SM'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
