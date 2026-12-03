import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const networksHandler = new Hono()
  .get('/networks/:networkId', sValidator('param', z.object({ networkId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/networks/:networkId',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the network' }).exactOptional(),
          timeZone: z
            .string()
            .meta({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({ description: 'A list of tags to be applied to the network' })
            .exactOptional(),
          enrollmentString: z
            .string()
            .meta({
              description:
                'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
            })
            .exactOptional(),
          notes: z
            .string()
            .nullable()
            .meta({
              description: 'Add any notes or additional information about this network here.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Main Office',
              timeZone: 'America/Los_Angeles',
              tags: ['tag1', 'tag2'],
              enrollmentString: 'my-enrollment-string',
              notes: 'Additional description of the network',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/alerts/history',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/alerts/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/alerts/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          defaultDestinations: z
            .object({
              emails: z
                .array(z.string())
                .meta({ description: 'A list of emails that will receive the alert(s).' })
                .exactOptional(),
              allAdmins: z
                .boolean()
                .meta({ description: 'If true, then all network admins will receive emails.' })
                .exactOptional(),
              snmp: z
                .boolean()
                .meta({
                  description:
                    'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
                })
                .exactOptional(),
              httpServerIds: z
                .array(z.string())
                .meta({ description: 'A list of HTTP server IDs to send a Webhook to' })
                .exactOptional(),
            })
            .meta({ description: 'The network-wide destinations for all alerts on the network.' })
            .exactOptional(),
          alerts: z
            .array(
              z.object({
                type: z.string().meta({ description: 'The type of alert' }),
                enabled: z
                  .boolean()
                  .meta({ description: 'A boolean depicting if the alert is turned on or off' })
                  .exactOptional(),
                alertDestinations: z
                  .object({
                    emails: z
                      .array(z.string())
                      .meta({
                        description:
                          'A list of emails that will receive information about the alert',
                      })
                      .exactOptional(),
                    smsNumbers: z
                      .array(z.string())
                      .meta({
                        description:
                          'A list of phone numbers that will receive text messages about the alert. Only available for sensors status alerts.',
                      })
                      .exactOptional(),
                    allAdmins: z
                      .boolean()
                      .meta({
                        description:
                          'If true, then all network admins will receive emails for this alert',
                      })
                      .exactOptional(),
                    snmp: z
                      .boolean()
                      .meta({
                        description:
                          'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                      })
                      .exactOptional(),
                    httpServerIds: z
                      .array(z.string())
                      .meta({
                        description:
                          'A list of HTTP server IDs to send a Webhook to for this alert',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A hash of destinations for this specific alert' })
                  .exactOptional(),
                filters: z
                  .object({
                    conditions: z
                      .array(
                        z.object({
                          type: z
                            .string()
                            .meta({ description: 'Type of condition' })
                            .exactOptional(),
                          unit: z.string().nullable().meta({ description: 'Unit' }).exactOptional(),
                          duration: z.int().meta({ description: 'Duration' }).exactOptional(),
                          direction: z
                            .enum(['+', '-'])
                            .meta({ description: 'Direction' })
                            .exactOptional(),
                          threshold: z.float32().meta({ description: 'Threshold' }).exactOptional(),
                        }),
                      )
                      .meta({ description: 'Conditions' })
                      .exactOptional(),
                    failureType: z.string().meta({ description: 'Failure Type' }).exactOptional(),
                    lookbackWindow: z
                      .int()
                      .meta({ description: 'Loopback Window (in sec)' })
                      .exactOptional(),
                    minDuration: z.int().meta({ description: 'Min Duration' }).exactOptional(),
                    name: z.string().meta({ description: 'Name' }).exactOptional(),
                    period: z.int().meta({ description: 'Period' }).exactOptional(),
                    priority: z.string().meta({ description: 'Priority' }).exactOptional(),
                    regex: z.string().meta({ description: 'Regex' }).exactOptional(),
                    selector: z.string().meta({ description: 'Selector' }).exactOptional(),
                    serials: z.array(z.string()).meta({ description: 'Serials' }).exactOptional(),
                    ssidNum: z.int().meta({ description: 'SSID Number' }).exactOptional(),
                    tag: z.string().meta({ description: 'Tag' }).exactOptional(),
                    threshold: z.int().meta({ description: 'Threshold' }).exactOptional(),
                    timeout: z.int().meta({ description: 'Timeout' }).exactOptional(),
                  })
                  .meta({
                    description:
                      'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
            })
            .exactOptional(),
          muting: z
            .object({
              byPortSchedules: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'If true, then wireless unreachable alerts will be muted when caused by a port schedule',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Mute wireless unreachable alerts based on switch port schedules',
                })
                .exactOptional(),
            })
            .meta({ description: 'Mute alerts under certain conditions' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              defaultDestinations: {
                emails: ['miles@meraki.com'],
                allAdmins: true,
                snmp: true,
                httpServerIds: ['aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M='],
              },
              alerts: [
                {
                  type: 'gatewayDown',
                  enabled: true,
                  alertDestinations: {
                    emails: ['miles@meraki.com'],
                    smsNumbers: ['+15555555555'],
                    allAdmins: false,
                    snmp: false,
                    httpServerIds: ['aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M='],
                  },
                  filters: {
                    conditions: [
                      {
                        type: 'temperature',
                        unit: 'celsius',
                        duration: 0,
                        direction: '+',
                        threshold: 72.5,
                      },
                    ],
                    failureType: '802.1X auth fail',
                    lookbackWindow: 360,
                    minDuration: 60,
                    name: 'Filter',
                    period: 1800,
                    priority: '',
                    regex: '[a-z]',
                    selector:
                      '{"smartSensitivity":"medium","smartEnabled":false,"eventReminderPeriodSecs":10800}',
                    serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
                    ssidNum: 1,
                    tag: 'tag1',
                    threshold: 30,
                    timeout: 60,
                  },
                },
              ],
              muting: { byPortSchedules: { enabled: true } },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/clients/:clientId/security/events',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(68342400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/connectivityMonitoringDestinations',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/connectivityMonitoringDestinations',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          destinations: z
            .array(
              z.object({
                ip: z.string().meta({ description: 'The IP address to test connectivity with' }),
                description: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Description of the testing destination. Optional, defaults to null',
                  })
                  .exactOptional(),
                default: z
                  .boolean()
                  .meta({
                    description:
                      'Boolean indicating whether this is the default testing destination (true) or not (false). Defaults to false. Only one default is allowed',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The list of connectivity monitoring destinations' })
            .exactOptional(),
        })
        .meta({
          examples: [{ destinations: [{ ip: '1.2.3.4', description: 'Google', default: false }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/contentFiltering',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/contentFiltering',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          allowedUrlPatterns: z
            .array(z.string())
            .meta({ description: 'A list of URL patterns that are allowed' })
            .exactOptional(),
          blockedUrlPatterns: z
            .array(z.string())
            .meta({ description: 'A list of URL patterns that are blocked' })
            .exactOptional(),
          blockedUrlCategories: z
            .array(z.string())
            .meta({ description: 'A list of URL categories to block' })
            .exactOptional(),
          urlCategoryListSize: z
            .enum(['fullList', 'topSites'])
            .meta({
              description: "URL category list size which is either 'topSites' or 'fullList'",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              allowedUrlPatterns: ['http://www.example.org', 'http://help.com.au'],
              blockedUrlPatterns: ['http://www.example.com', 'http://www.betting.com'],
              blockedUrlCategories: [
                'meraki:contentFiltering/category/1',
                'meraki:contentFiltering/category/7',
              ],
              urlCategoryListSize: 'topSites',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/contentFiltering/categories',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/devices/redundancy',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z.boolean().meta({ description: 'Enable warm spare' }),
          mode: z
            .enum(['active-active', 'active-passive', 'disabled'])
            .meta({ description: 'HA mode (disabled|active-passive|active-active)' })
            .exactOptional(),
          designations: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Appliance serial' }).exactOptional(),
                priority: z
                  .int()
                  .meta({ description: 'Role priority (1=primary, 2=spare)' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Ordered warm spare roles' })
            .exactOptional(),
          uplink: z
            .object({
              mode: z
                .enum(['public', 'virtual'])
                .meta({ description: 'Uplink mode (public|virtual)' })
                .exactOptional(),
              interfaces: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: 'Interface name (wan1, wan2, ...)' })
                      .exactOptional(),
                    addresses: z
                      .array(
                        z.object({
                          address: z.string().meta({ description: 'Virtual IP' }).exactOptional(),
                          subnet: z
                            .string()
                            .meta({ description: 'Subnet for the VIP (optional)' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Interface VIP addresses' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Interfaces to configure' })
                .exactOptional(),
              sharing: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Enable uplink sharing' })
                    .exactOptional(),
                  vlanId: z
                    .string()
                    .nullable()
                    .meta({ description: 'Uplink sharing VLAN ID' })
                    .exactOptional(),
                  byInterface: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ description: 'Interface name (wan1, wan2, ...)' })
                          .exactOptional(),
                        parent: z
                          .string()
                          .meta({ description: 'Parent appliance role (primary|secondary)' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Per-interface sharing configuration' })
                    .exactOptional(),
                })
                .meta({ description: 'HA uplink sharing properties' })
                .exactOptional(),
            })
            .meta({ description: 'Uplink configuration' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              mode: 'active-active',
              designations: [{ serial: 'Q234-ABCD-5678', priority: 1 }],
              uplink: {
                mode: 'virtual',
                interfaces: [
                  { name: 'wan1', addresses: [{ address: '1.2.3.4', subnet: '192.168.1.0/24' }] },
                ],
                sharing: {
                  enabled: true,
                  vlanId: '100',
                  byInterface: [{ name: 'wan1', parent: 'primary' }],
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/devices/redundancy/swap',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/cellularFirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/cellularFirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional)' })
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
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                srcCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                  }),
                destPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                destCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                  }),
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
        })
        .meta({
          examples: [
            {
              rules: [
                {
                  comment: 'Allow TCP traffic to subnet with HTTP servers.',
                  policy: 'allow',
                  protocol: 'tcp',
                  srcPort: 'Any',
                  srcCidr: 'Any',
                  destPort: '443',
                  destCidr: '192.168.1.0/24',
                  syslogEnabled: false,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/firewalledServices',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/firewalledServices/:service',
    sValidator('param', z.object({ networkId: z.string(), service: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/firewalledServices/:service',
    sValidator('param', z.object({ networkId: z.string(), service: z.string() })),
    sValidator(
      'json',
      z
        .object({
          access: z
            .enum(['blocked', 'restricted', 'unrestricted'])
            .meta({
              description:
                'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only allowed IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
            }),
          allowedIps: z
            .array(z.string())
            .meta({
              description:
                'An array of allowed CIDRs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ access: 'restricted', allowedIps: ['123.123.123.1'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundCellularFirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundCellularFirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional)' })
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
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                srcCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                  }),
                destPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                destCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                  }),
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
        })
        .meta({
          examples: [
            {
              rules: [
                {
                  comment: 'Allow TCP traffic to subnet with HTTP servers.',
                  policy: 'allow',
                  protocol: 'tcp',
                  srcPort: 'Any',
                  srcCidr: 'Any',
                  destPort: '443',
                  destCidr: '192.168.1.0/24',
                  syslogEnabled: false,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional)' })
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
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                srcCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                  }),
                destPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                destCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                  }),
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
                  policy: 'allow',
                  protocol: 'tcp',
                  srcPort: 'Any',
                  srcCidr: 'Any',
                  destPort: '443',
                  destCidr: '192.168.1.0/24',
                  syslogEnabled: false,
                },
              ],
              syslogDefaultRule: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/l3FirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/l3FirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional)' })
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
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                srcCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                  }),
                destPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                destCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                  }),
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
                  policy: 'allow',
                  protocol: 'tcp',
                  srcPort: 'Any',
                  srcCidr: 'Any',
                  destPort: '443',
                  destCidr: '192.168.1.0/24',
                  syslogEnabled: false,
                },
              ],
              syslogDefaultRule: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/l7FirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/l7FirewallRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                policy: z
                  .literal('deny')
                  .meta({ description: "'Deny' traffic specified by this rule" })
                  .exactOptional(),
                type: z
                  .enum([
                    'allowedCountries',
                    'application',
                    'applicationCategory',
                    'blacklistedCountries',
                    'blockedCountries',
                    'host',
                    'ipRange',
                    'port',
                    'whitelistedCountries',
                  ])
                  .meta({
                    description:
                      "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange' Country variants accepted: 'allowedCountries'/'blockedCountries' (and backward-compatible 'whitelistedCountries'/'blacklistedCountries').",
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
            .meta({
              description:
                "An ordered array of the MX L7 firewall rules. Each rule is an object with 'policy', 'type', and 'value'. The 'value' shape depends on 'type': object for application/applicationCategory, string for host/port/ipRange, and an array of 2-letter ISO 3166-1 alpha-2 country codes for allowedCountries/blockedCountries. For backward compatibility, request types also accept whitelistedCountries/blacklistedCountries.",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ rules: [{ policy: 'deny', type: 'host', value: 'google.com' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/l7FirewallRules/applicationCategories',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/multicastForwarding',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                description: z.string().meta({ description: 'Forwarding rule description.' }),
                address: z.string().meta({ description: 'IP address' }),
                vlanIds: z.array(z.string()).meta({ description: 'List of VLAN IDs' }),
              }),
            )
            .meta({
              description:
                'Static multicast forwarding rules. Pass an empty array to clear all rules.',
            }),
        })
        .meta({
          examples: [{ rules: [{ description: 'test', address: '224.0.0.1', vlanIds: ['1'] }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/oneToManyNatRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/oneToManyNatRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                publicIp: z
                  .string()
                  .meta({
                    description:
                      'The IP address that will be used to access the internal resource from the WAN',
                  }),
                uplink: z
                  .string()
                  .meta({
                    description:
                      "The physical WAN interface on which the traffic will arrive, formatted as 'internetN' where N is an integer representing a valid uplink for the network's appliance",
                  }),
                portRules: z
                  .array(
                    z.object({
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
                          description:
                            'Destination port of the traffic that is arriving on the WAN',
                        })
                        .exactOptional(),
                      localIp: z
                        .string()
                        .meta({
                          description: 'Local IP address to which traffic will be forwarded',
                        })
                        .exactOptional(),
                      localPort: z
                        .string()
                        .meta({
                          description:
                            'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                        })
                        .exactOptional(),
                      allowedIps: z
                        .array(z.string())
                        .meta({
                          description:
                            "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'An array of associated forwarding rules' }),
              }),
            )
            .meta({ description: 'An array of 1:Many nat rules' }),
        })
        .meta({
          examples: [
            {
              rules: [
                {
                  publicIp: '146.11.11.13',
                  uplink: 'internet1',
                  portRules: [
                    {
                      name: 'Rule 1',
                      protocol: 'tcp',
                      publicPort: '9443',
                      localIp: '192.168.128.1',
                      localPort: '443',
                      allowedIps: ['any'],
                    },
                  ],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/oneToOneNatRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/oneToOneNatRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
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
                lanIp: z
                  .string()
                  .meta({
                    description:
                      'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                  }),
                uplink: z
                  .string()
                  .meta({
                    description:
                      "The physical WAN interface on which the traffic will arrive, formatted as 'internetN' where N is an integer representing a valid uplink for the network's appliance",
                  })
                  .exactOptional(),
                allowedInbound: z
                  .array(
                    z.object({
                      protocol: z
                        .enum(['any', 'icmp-ping', 'tcp', 'udp'])
                        .meta({
                          description:
                            "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                        })
                        .exactOptional(),
                      destinationPorts: z
                        .array(z.string())
                        .meta({
                          description:
                            'An array of ports or port ranges that will be forwarded to the host on the LAN',
                        })
                        .exactOptional(),
                      allowedIps: z
                        .array(z.string())
                        .meta({
                          description:
                            "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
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
                  name: 'Service behind NAT',
                  publicIp: '146.12.3.33',
                  lanIp: '192.168.128.22',
                  uplink: 'internet1',
                  allowedInbound: [
                    {
                      protocol: 'tcp',
                      destinationPorts: ['80'],
                      allowedIps: ['10.82.112.0/24', '10.82.0.0/16'],
                    },
                  ],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/portForwardingRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/portForwardingRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'A descriptive name for the rule' })
                  .exactOptional(),
                lanIp: z
                  .string()
                  .meta({
                    description:
                      'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                  }),
                uplink: z
                  .enum(['all', 'both', 'internet1', 'internet2', 'internet3', 'internet4'])
                  .meta({
                    description:
                      "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
                  })
                  .exactOptional(),
                publicPort: z
                  .string()
                  .meta({
                    description:
                      'A port or port ranges that will be forwarded to the host on the LAN',
                  }),
                localPort: z
                  .string()
                  .meta({
                    description:
                      'A port or port ranges that will receive the forwarded traffic from the WAN',
                  }),
                allowedIps: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
                  }),
                protocol: z.enum(['tcp', 'udp']).meta({ description: 'TCP or UDP' }),
              }),
            )
            .meta({ description: 'An array of port forwarding params' }),
        })
        .meta({
          examples: [
            {
              rules: [
                {
                  name: 'Description of Port Forwarding Rule',
                  lanIp: '192.168.128.1',
                  uplink: 'both',
                  publicPort: '8100-8101',
                  localPort: '442-443',
                  allowedIps: ['any'],
                  protocol: 'tcp',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          spoofingProtection: z
            .object({
              ipSourceGuard: z
                .object({
                  mode: z
                    .enum(['block', 'log'])
                    .meta({ description: 'Mode of protection' })
                    .exactOptional(),
                })
                .meta({ description: 'IP source address spoofing settings' })
                .exactOptional(),
            })
            .meta({ description: 'Spoofing protection settings' })
            .exactOptional(),
        })
        .meta({ examples: [{ spoofingProtection: { ipSourceGuard: { mode: 'block' } } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/interfaces/l3',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          port: z
            .object({
              interface: z
                .object({
                  name: z
                    .string()
                    .meta({ description: 'Read-only full interface name for the port' })
                    .exactOptional(),
                  slot: z.int().meta({ description: 'Slot number for the port' }),
                  subslot: z.int().meta({ description: 'Subslot number for the port' }),
                  number: z.int().meta({ description: 'Leaf port number for the port' }),
                })
                .meta({
                  description: 'Structured interface identifier for the port being modified',
                })
                .exactOptional(),
            })
            .meta({ description: 'Port configuration' })
            .exactOptional(),
          ipv4: z
            .object({
              address: z.string().meta({ description: 'IPv4 address' }),
              subnet: z.string().meta({ description: 'IPv4 subnet in CIDR notation' }),
            })
            .meta({ description: 'IPv4 configuration' }),
        })
        .meta({
          examples: [
            {
              port: { interface: { name: 'GigabitEthernet0/0/1', slot: 0, subslot: 0, number: 1 } },
              ipv4: { address: '192.0.2.1', subnet: '192.0.2.0/24' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/interfaces/l3/:interfaceId',
    sValidator('param', z.object({ networkId: z.string(), interfaceId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          port: z
            .object({
              interface: z
                .object({
                  name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Read-only full interface name for the port' })
                    .exactOptional(),
                  slot: z.int().nullable().meta({ description: 'Slot number for the port' }),
                  subslot: z.int().nullable().meta({ description: 'Subslot number for the port' }),
                  number: z.int().nullable().meta({ description: 'Leaf port number for the port' }),
                })
                .meta({
                  description: 'Structured interface identifier for the port being modified',
                })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description: 'Port configuration. Set to null to remove the port association.',
            })
            .exactOptional(),
          ipv4: z
            .object({
              address: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
              subnet: z
                .string()
                .meta({ description: 'IPv4 subnet in CIDR notation' })
                .exactOptional(),
            })
            .meta({ description: 'IPv4 configuration' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              port: { interface: { name: 'GigabitEthernet0/0/1', slot: 0, subslot: 0, number: 1 } },
              ipv4: { address: '192.0.2.1', subnet: '192.0.2.0/24' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/interfaces/l3/:interfaceId',
    sValidator('param', z.object({ networkId: z.string(), interfaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/ports',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/ports/:portId',
    sValidator('param', z.object({ networkId: z.string(), portId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/ports/:portId',
    sValidator('param', z.object({ networkId: z.string(), portId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z.boolean().meta({ description: 'The status of the port' }).exactOptional(),
          dropUntaggedTraffic: z
            .boolean()
            .meta({
              description:
                'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
            })
            .exactOptional(),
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
          allowedVlans: z
            .string()
            .meta({
              description:
                "Comma-delimited list of VLAN IDs (e.g. '2,15') for all devices. Secure Routers also support VLAN ranges (e.g. '2-10,15'). Use 'all' to permit all VLANs on the port.",
            })
            .exactOptional(),
          accessPolicy: z
            .string()
            .meta({
              description:
                "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybrid-radius', 'access-manager' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
            })
            .exactOptional(),
          sgt: z
            .object({
              id: z
                .int()
                .nullable()
                .meta({ description: 'Adaptive policy group ID this port is assigned to.' })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({
                  description: 'Whether or not Peer SGT is enabled for traffic through this port.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Security Group Tag settings for the port.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              dropUntaggedTraffic: false,
              type: 'access',
              vlan: 3,
              allowedVlans: 'all',
              accessPolicy: 'open',
              sgt: { id: 1234, enabled: true },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/prefixes/delegated/statics',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/prefixes/delegated/statics',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          prefix: z.string().meta({ description: 'A static IPv6 prefix' }),
          origin: z
            .object({
              type: z.enum(['independent', 'internet']).meta({ description: 'Type of the origin' }),
              interfaces: z
                .array(z.string())
                .meta({
                  description:
                    'Interfaces associated with the prefix. Required when origin type is internet.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The origin of the prefix' }),
          description: z
            .string()
            .meta({ description: 'A name or description for the prefix' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              prefix: '2001:db8:3c4d:15::/64',
              origin: { type: 'internet', interfaces: ['wan1'] },
              description: 'Prefix on WAN 1 of Long Island Office network',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    sValidator('param', z.object({ networkId: z.string(), staticDelegatedPrefixId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    sValidator('param', z.object({ networkId: z.string(), staticDelegatedPrefixId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          prefix: z.string().meta({ description: 'A static IPv6 prefix' }).exactOptional(),
          origin: z
            .object({
              type: z.enum(['independent', 'internet']).meta({ description: 'Type of the origin' }),
              interfaces: z
                .array(z.string())
                .meta({
                  description:
                    'Interfaces associated with the prefix. Required when origin type is internet.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The origin of the prefix' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'A name or description for the prefix' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              prefix: '2001:db8:3c4d:15::/64',
              origin: { type: 'internet', interfaces: ['wan1'] },
              description: 'Prefix on WAN 1 of Long Island Office network',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    sValidator('param', z.object({ networkId: z.string(), staticDelegatedPrefixId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/rfProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/rfProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'The name of the new profile. Must be unique. This param is required on creation.',
            }),
          twoFourGhzSettings: z
            .object({
              minBitrate: z
                .float32()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
                })
                .exactOptional(),
              axEnabled: z
                .boolean()
                .meta({
                  description:
                    'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to 2.4Ghz band' })
            .exactOptional(),
          fiveGhzSettings: z
            .object({
              minBitrate: z
                .int()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
                })
                .exactOptional(),
              axEnabled: z
                .boolean()
                .meta({
                  description:
                    'Determines whether ax radio on 5GHz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to 5Ghz band' })
            .exactOptional(),
          perSsidSettings: z
            .object({
              '1': z
                .object({
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 1' })
                .exactOptional(),
              '2': z
                .object({
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 2' })
                .exactOptional(),
              '3': z
                .object({
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 3' })
                .exactOptional(),
              '4': z
                .object({
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 4' })
                .exactOptional(),
            })
            .meta({ description: 'Per-SSID radio settings by number.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'MX RF Profile',
              twoFourGhzSettings: { minBitrate: 12, axEnabled: true },
              fiveGhzSettings: { minBitrate: 48, axEnabled: true },
              perSsidSettings: {
                '1': { bandOperationMode: 'dual', bandSteeringEnabled: true },
                '2': { bandOperationMode: 'dual', bandSteeringEnabled: true },
                '3': { bandOperationMode: 'dual', bandSteeringEnabled: true },
                '4': { bandOperationMode: 'dual', bandSteeringEnabled: true },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    sValidator('param', z.object({ networkId: z.string(), rfProfileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    sValidator('param', z.object({ networkId: z.string(), rfProfileId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the new profile. Must be unique.' })
            .exactOptional(),
          twoFourGhzSettings: z
            .object({
              minBitrate: z
                .float32()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                })
                .exactOptional(),
              axEnabled: z
                .boolean()
                .meta({
                  description:
                    'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to 2.4Ghz band' })
            .exactOptional(),
          fiveGhzSettings: z
            .object({
              minBitrate: z
                .int()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
                })
                .exactOptional(),
              axEnabled: z
                .boolean()
                .meta({
                  description:
                    'Determines whether ax radio on 5GHz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to 5Ghz band' })
            .exactOptional(),
          perSsidSettings: z
            .object({
              '1': z
                .object({
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 1' })
                .exactOptional(),
              '2': z
                .object({
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 2' })
                .exactOptional(),
              '3': z
                .object({
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 3' })
                .exactOptional(),
              '4': z
                .object({
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 4' })
                .exactOptional(),
            })
            .meta({ description: 'Per-SSID radio settings by number.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'MX RF Profile',
              twoFourGhzSettings: { minBitrate: 12, axEnabled: true },
              fiveGhzSettings: { minBitrate: 48, axEnabled: true },
              perSsidSettings: {
                '1': { bandOperationMode: 'dual', bandSteeringEnabled: true },
                '2': { bandOperationMode: 'dual', bandSteeringEnabled: true },
                '3': { bandOperationMode: 'dual', bandSteeringEnabled: true },
                '4': { bandOperationMode: 'dual', bandSteeringEnabled: true },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    sValidator('param', z.object({ networkId: z.string(), rfProfileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/sdwan/internetPolicies',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wanTrafficUplinkPreferences: z
            .array(
              z.object({
                preferredUplink: z
                  .string()
                  .meta({
                    description:
                      "Preferred uplink for uplink preference rule. Must be one of: 'wan1', 'wan2', 'bestForVoIP', 'loadBalancing', 'defaultUplink' or 'cellular'",
                  }),
                failOverCriterion: z
                  .enum(['poorPerformance', 'uplinkDown'])
                  .meta({ description: 'WAN failover and failback behavior' })
                  .exactOptional(),
                performanceClass: z
                  .object({
                    type: z
                      .enum(['builtin', 'custom'])
                      .nullable()
                      .meta({
                        description:
                          "Type of this performance class. Must be one of: 'builtin' or 'custom'",
                      })
                      .exactOptional(),
                    builtinPerformanceClassName: z
                      .literal('VoIP')
                      .nullable()
                      .meta({
                        description:
                          "Name of builtin performance class. Must be present when performanceClass type is 'builtin' and value must be one of: 'VoIP'",
                      })
                      .exactOptional(),
                    customPerformanceClassId: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'ID of created custom performance class, must be present when performanceClass type is "custom"',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Performance class setting for uplink preference rule' })
                  .exactOptional(),
                trafficFilters: z
                  .array(
                    z.object({
                      type: z
                        .enum(['application', 'custom', 'majorApplication'])
                        .meta({
                          description:
                            "Traffic filter type. Must be 'custom', 'major_application', 'application (NBAR)', if type is 'application', you can pass either an NBAR App Category or Application",
                        }),
                      value: z
                        .object({
                          protocol: z
                            .enum(['any', 'icmp6', 'tcp', 'udp'])
                            .meta({
                              description:
                                "Protocol of the traffic filter. Must be one of: 'tcp', 'udp', 'icmp6' or 'any'",
                            })
                            .exactOptional(),
                          source: z
                            .object({
                              port: z
                                .string()
                                .meta({
                                  description:
                                    'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                                })
                                .exactOptional(),
                              cidr: z
                                .string()
                                .meta({
                                  description:
                                    'CIDR format address (e.g."192.168.10.1", which is the same as "192.168.10.1/32"), or "any". Cannot be used in combination with the "vlan" property',
                                })
                                .exactOptional(),
                              vlan: z
                                .int()
                                .meta({
                                  description:
                                    'VLAN ID of the configured VLAN in the Meraki network. Cannot be used in combination with the "cidr" property and is currently only available under a template network.',
                                })
                                .exactOptional(),
                              host: z
                                .int()
                                .meta({
                                  description:
                                    'Host ID in the VLAN. Should not exceed the VLAN subnet capacity. Must be used along with the "vlan" property and is currently only available under a template network.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Source of traffic filter' }),
                          destination: z
                            .object({
                              port: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                                })
                                .exactOptional(),
                              cidr: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    'CIDR format address (e.g."192.168.10.1", which is the same as "192.168.10.1/32"), or "any"',
                                })
                                .exactOptional(),
                              applications: z
                                .array(
                                  z.object({
                                    id: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'Id of the major application, or a list of NBAR Application Category or Application selections',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'Name of the major application or application category selected',
                                      })
                                      .exactOptional(),
                                    type: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'app type (major or nbar)' })
                                      .exactOptional(),
                                  }),
                                )
                                .nullable()
                                .meta({
                                  description:
                                    'list of application objects (either majorApplication or nbar)',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: "Destination of 'custom' type traffic filter" }),
                        })
                        .meta({ description: 'Value of traffic filter' }),
                    }),
                  )
                  .meta({ description: 'Traffic filters' }),
                vrf: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'VRF ID for the policy. Use 0 for the default VRF.' }),
                  })
                  .meta({
                    description:
                      'VRF settings for the policy. Omit this field to use the default VRF for the policy.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'policies with respective traffic filters for an MX network' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              wanTrafficUplinkPreferences: [
                {
                  preferredUplink: 'wan1',
                  failOverCriterion: 'poorPerformance',
                  performanceClass: {
                    type: 'custom',
                    builtinPerformanceClassName: 'VoIP',
                    customPerformanceClassId: '123456',
                  },
                  trafficFilters: [
                    {
                      type: 'custom',
                      value: {
                        protocol: 'tcp',
                        source: { port: '1-1024', cidr: '192.168.1.0/24', vlan: 10, host: 254 },
                        destination: {
                          port: 'any',
                          cidr: 'any',
                          applications: [
                            { id: 'meraki:layer7/application/3', name: 'DNS', type: 'major' },
                          ],
                        },
                      },
                    },
                  ],
                  vrf: { id: '12345' },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/security/events',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(31536000),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/security/httpsInspection',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z.boolean().meta({ description: 'Whether HTTPS inspection is enabled.' }),
          allowLists: z
            .object({
              l3: z
                .array(z.string())
                .max(600)
                .meta({
                  description:
                    'Layer 3 allow list of source IP addresses excluded from inspection. Maximum 600 entries.',
                })
                .exactOptional(),
              l7: z
                .array(z.string())
                .max(600)
                .meta({
                  description:
                    'Layer 7 allow list of domains excluded from inspection. Maximum 600 entries.',
                })
                .exactOptional(),
              applications: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Application ID.' }),
                    name: z.string().meta({ description: 'Application name.' }).exactOptional(),
                  }),
                )
                .max(600)
                .meta({
                  description:
                    'Specific applications to be excluded from inspection. Maximum 600 entries.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Allow lists for HTTPS inspection exclusions.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              allowLists: {
                l3: ['192.0.2.10'],
                l7: ['*.example.com'],
                applications: [{ id: 'meraki:layer7/application/5', name: 'Advertising.com' }],
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/security/intrusion',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/security/intrusion',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mode: z
            .enum(['detection', 'disabled', 'prevention'])
            .meta({
              description:
                "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
            })
            .exactOptional(),
          idsRulesets: z
            .enum(['balanced', 'connectivity', 'security'])
            .meta({
              description:
                "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
            })
            .exactOptional(),
          policy: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The identifier of an existing custom intrusion policy in this organization',
                }),
            })
            .meta({
              description:
                'Set a custom intrusion policy by id (optional - omitting will leave current config unchanged)',
            })
            .exactOptional(),
          protectedNetworks: z
            .object({
              useDefault: z
                .boolean()
                .meta({
                  description:
                    'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
                }),
              includedCidr: z
                .array(z.string())
                .meta({
                  description:
                    "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
                })
                .exactOptional(),
              excludedCidr: z
                .array(z.string())
                .meta({
                  description:
                    "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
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
              mode: 'prevention',
              idsRulesets: 'balanced',
              policy: { id: '123' },
              protectedNetworks: {
                useDefault: false,
                includedCidr: ['10.0.0.0/8', '127.0.0.0/8', '169.254.0.0/16', '172.16.0.0/12'],
                excludedCidr: ['10.0.0.0/8', '127.0.0.0/8'],
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/security/malware',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/security/malware',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mode: z
            .enum(['disabled', 'enabled'])
            .meta({
              description:
                "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
            }),
          allowedUrls: z
            .array(
              z.object({
                url: z.string().meta({ description: 'The url to allow' }),
                comment: z.string().meta({ description: 'Comment about the allowed entity' }),
              }),
            )
            .meta({
              description:
                'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
            })
            .exactOptional(),
          allowedFiles: z
            .array(
              z.object({
                sha256: z.string().meta({ description: 'The file sha256 hash to allow' }),
                comment: z.string().meta({ description: 'Comment about the allowed entity' }),
              }),
            )
            .meta({
              description:
                'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              mode: 'enabled',
              allowedUrls: [{ url: 'help.com.au', comment: 'allow help.com.au' }],
              allowedFiles: [
                {
                  sha256: 'e82c5f7d75004727e1f3b94426b9a11c8bc4c312a9170ac9a73abace40aef503',
                  comment: 'allow ZIP file',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          clientTrackingMethod: z
            .enum(['IP address', 'MAC address', 'Unique client identifier'])
            .meta({ description: 'Client tracking method of a network' })
            .exactOptional(),
          deploymentMode: z
            .enum(['passthrough', 'routed'])
            .meta({ description: 'Deployment mode of a network' })
            .exactOptional(),
          dynamicDns: z
            .object({
              prefix: z
                .string()
                .meta({ description: 'Dynamic DNS url prefix. DDNS must be enabled to update' })
                .exactOptional(),
              enabled: z.boolean().meta({ description: 'Dynamic DNS enabled' }).exactOptional(),
            })
            .meta({ description: 'Dynamic DNS settings for a network' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              clientTrackingMethod: 'MAC address',
              deploymentMode: 'routed',
              dynamicDns: { prefix: 'test', enabled: true },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/singleLan',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/singleLan',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          subnet: z
            .string()
            .meta({ description: 'The subnet of the single LAN configuration' })
            .exactOptional(),
          applianceIp: z
            .string()
            .meta({ description: 'The appliance IP address of the single LAN' })
            .exactOptional(),
          ipv6: z
            .object({
              enabled: z.boolean().meta({ description: 'Enable IPv6 on VLAN.' }).exactOptional(),
              prefixAssignments: z
                .array(
                  z.object({
                    autonomous: z
                      .boolean()
                      .meta({ description: 'Auto assign a /64 prefix from the origin to the VLAN' })
                      .exactOptional(),
                    disabled: z.boolean().meta({ description: 'Disable the prefix assignment' }),
                    staticPrefix: z
                      .string()
                      .nullable()
                      .meta({ description: 'Manual configuration of a /64 prefix on the VLAN' })
                      .exactOptional(),
                    staticApplianceIp6: z
                      .string()
                      .nullable()
                      .meta({ description: 'Manual configuration of the IPv6 Appliance IP' })
                      .exactOptional(),
                    origin: z
                      .object({
                        type: z
                          .enum(['independent', 'internet'])
                          .meta({ description: 'Type of the origin' }),
                        interfaces: z
                          .array(z.string())
                          .meta({ description: 'Interfaces associated with the prefix' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The origin of the prefix' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Prefix assignments on the VLAN' })
                .exactOptional(),
            })
            .meta({ description: 'IPv6 configuration on the VLAN' })
            .exactOptional(),
          mandatoryDhcp: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable Mandatory DHCP on LAN.' })
                .exactOptional(),
            })
            .meta({
              description:
                "Mandatory DHCP will enforce that clients connecting to this LAN must use the IP address assigned by the DHCP server. Clients who use a static IP address won't be able to associate. Only available on firmware versions 17.0 and above",
            })
            .exactOptional(),
          vrf: z
            .object({ id: z.string().meta({ description: 'VRF ID. Use 0 for the default VRF.' }) })
            .meta({
              description:
                'VRF configuration on the Single LAN. Omit this field to preserve the current VRF.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              subnet: '192.168.1.0/24',
              applianceIp: '192.168.1.2',
              ipv6: {
                enabled: true,
                prefixAssignments: [
                  {
                    autonomous: true,
                    disabled: true,
                    staticPrefix: '2001:db8:3c4d:15::/64',
                    staticApplianceIp6: '2001:db8:3c4d:15::1',
                    origin: { type: 'internet', interfaces: ['wan0'] },
                  },
                ],
              },
              mandatoryDhcp: { enabled: true },
              vrf: { id: '1000' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/ssids',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/ssids/:number',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/ssids/:number',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the SSID.' }).exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Whether or not the SSID is enabled.' })
            .exactOptional(),
          defaultVlanId: z
            .int()
            .meta({
              description:
                'The VLAN ID of the VLAN associated to this SSID. This parameter is only valid if the network is in routed mode.',
            })
            .exactOptional(),
          authMode: z
            .enum(['8021x-meraki', '8021x-nac', '8021x-radius', 'open', 'psk'])
            .meta({
              description:
                "The association control method for the SSID ('open', 'psk', '8021x-meraki', '8021x-radius' or '8021x-nac').",
            })
            .exactOptional(),
          psk: z
            .string()
            .meta({
              description:
                "The passkey for the SSID. This param is only valid if the authMode is 'psk'.",
            })
            .exactOptional(),
          radiusServers: z
            .array(
              z.object({
                host: z
                  .string()
                  .meta({ description: 'The IP address of your RADIUS server.' })
                  .exactOptional(),
                port: z
                  .int()
                  .meta({
                    description: 'The UDP port your RADIUS servers listens on for Access-requests.',
                  })
                  .exactOptional(),
                secret: z
                  .string()
                  .meta({ description: 'The RADIUS client shared secret.' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "The RADIUS 802.1x servers to be used for authentication. This param is only valid if the authMode is '8021x-radius'.",
            })
            .exactOptional(),
          encryptionMode: z
            .enum(['wep', 'wpa'])
            .meta({
              description:
                "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'.",
            })
            .exactOptional(),
          wpaEncryptionMode: z
            .enum(['WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode', 'WPA3 only'])
            .meta({
              description:
                "The types of WPA encryption. ('WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only'). This param is only valid if (1) the authMode is 'psk' & the encryptionMode is 'wpa' OR (2) the authMode is '8021x-meraki' OR (3) the authMode is '8021x-radius' OR (4) the authMode is '8021x-nac'",
            })
            .exactOptional(),
          visible: z
            .boolean()
            .meta({
              description: 'Boolean indicating whether the MX should advertise or hide this SSID.',
            })
            .exactOptional(),
          dhcpEnforcedDeauthentication: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable DCHP Enforced Deauthentication on the SSID.' })
                .exactOptional(),
            })
            .meta({
              description:
                'DHCP Enforced Deauthentication enables the disassociation of wireless clients in addition to Mandatory DHCP. This param is only valid on firmware versions >= MX 17.0 where the associated LAN has Mandatory DHCP Enabled ',
            })
            .exactOptional(),
          dot11w: z
            .object({
              enabled: z.boolean().meta({ description: 'Whether 802.11w is enabled or not.' }),
              required: z
                .boolean()
                .meta({ description: '(Optional) Whether 802.11w is required or not.' })
                .exactOptional(),
            })
            .meta({ description: 'The current setting for Protected Management Frames (802.11w).' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My SSID',
              enabled: true,
              defaultVlanId: 1,
              authMode: '8021x-radius',
              psk: 'psk',
              radiusServers: [{ host: '0.0.0.0', port: 1000, secret: 'secret' }],
              encryptionMode: 'wpa',
              wpaEncryptionMode: 'WPA2 only',
              visible: true,
              dhcpEnforcedDeauthentication: { enabled: true },
              dot11w: { enabled: true, required: true },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/staticRoutes',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/staticRoutes',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the route' }),
          subnet: z.string().meta({ description: 'Subnet of the route' }),
          gatewayIp: z.string().meta({ description: 'Gateway IP address (next hop)' }),
          gatewayVlanId: z
            .int()
            .min(0)
            .max(4094)
            .meta({ description: 'Gateway VLAN ID' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Enable/disable the static route' })
            .exactOptional(),
          vrf: z
            .object({
              id: z
                .string()
                .meta({ description: 'VRF ID for the static route. Use "0" for the default VRF.' })
                .exactOptional(),
            })
            .meta({ description: 'VRF settings for the static route.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My route',
              subnet: '192.168.1.0/24',
              gatewayIp: '1.2.3.5',
              gatewayVlanId: 100,
              enabled: true,
              vrf: { id: '12345' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    sValidator('param', z.object({ networkId: z.string(), staticRouteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    sValidator('param', z.object({ networkId: z.string(), staticRouteId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the route' }).exactOptional(),
          subnet: z.string().meta({ description: 'Subnet of the route' }).exactOptional(),
          gatewayIp: z
            .string()
            .meta({ description: 'Gateway IP address (next hop)' })
            .exactOptional(),
          gatewayVlanId: z
            .int()
            .min(0)
            .max(4094)
            .nullable()
            .meta({ description: 'Gateway VLAN ID' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Whether the route should be enabled or not' })
            .exactOptional(),
          fixedIpAssignments: z
            .record(
              z.string(),
              z
                .object({
                  ip: z.string().meta({ description: 'Assigned IP address' }).exactOptional(),
                  name: z.string().meta({ description: 'Client name' }).exactOptional(),
                })
                .meta({
                  description:
                    'An object representing MAC address to IP address and client name mapping. This should be the MAC address',
                }),
            )
            .meta({ description: 'Fixed DHCP IP assignments on the route' })
            .exactOptional(),
          reservedIpRanges: z
            .array(
              z.object({
                start: z.string().meta({ description: 'First address in the reserved range' }),
                end: z.string().meta({ description: 'Last address in the reserved range' }),
                comment: z.string().meta({ description: 'Description of the range' }),
              }),
            )
            .meta({ description: 'DHCP reserved IP ranges' })
            .exactOptional(),
          vrf: z
            .object({
              id: z
                .string()
                .meta({ description: 'VRF ID for the static route. Use "0" for the default VRF.' })
                .exactOptional(),
            })
            .meta({ description: 'VRF settings for the static route.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My route',
              subnet: '192.168.1.0/24',
              gatewayIp: '1.2.3.5',
              gatewayVlanId: 100,
              enabled: true,
              fixedIpAssignments: {
                '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' },
              },
              reservedIpRanges: [
                { start: '192.168.1.0', end: '192.168.1.1', comment: 'A reserved IP range' },
              ],
              vrf: { id: '12345' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    sValidator('param', z.object({ networkId: z.string(), staticRouteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          globalBandwidthLimits: z
            .object({
              limitUp: z
                .int()
                .meta({
                  description: 'The upload bandwidth limit in Kbps. (0 represents no limit.)',
                }),
              limitDown: z
                .int()
                .meta({
                  description: 'The download bandwidth limit in Kbps. (0 represents no limit.)',
                }),
            })
            .meta({ description: 'Global per-client bandwidth limit' }),
        })
        .meta({ examples: [{ globalBandwidthLimits: { limitUp: 2048, limitDown: 5120 } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the custom performance class' }),
          maxLatency: z
            .int()
            .nullable()
            .meta({ description: 'Maximum latency in milliseconds' })
            .exactOptional(),
          maxJitter: z
            .int()
            .nullable()
            .meta({ description: 'Maximum jitter in milliseconds' })
            .exactOptional(),
          maxLossPercentage: z
            .int()
            .nullable()
            .meta({ description: 'Maximum percentage of packet loss' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'myCustomPerformanceClass',
              maxLatency: 100,
              maxJitter: 100,
              maxLossPercentage: 5,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    sValidator('param', z.object({ networkId: z.string(), customPerformanceClassId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    sValidator('param', z.object({ networkId: z.string(), customPerformanceClassId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'Name of the custom performance class' })
            .exactOptional(),
          maxLatency: z
            .int()
            .nullable()
            .meta({ description: 'Maximum latency in milliseconds' })
            .exactOptional(),
          maxJitter: z
            .int()
            .nullable()
            .meta({ description: 'Maximum jitter in milliseconds' })
            .exactOptional(),
          maxLossPercentage: z
            .int()
            .nullable()
            .meta({ description: 'Maximum percentage of packet loss' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'myCustomPerformanceClass',
              maxLatency: 100,
              maxJitter: 100,
              maxLossPercentage: 5,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    sValidator('param', z.object({ networkId: z.string(), customPerformanceClassId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/rules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/rules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          defaultRulesEnabled: z
            .boolean()
            .meta({
              description:
                "Whether default traffic shaping rules are enabled (true) or disabled (false). There are 4 default rules, which can be seen on your network's traffic shaping page. Note that default rules count against the rule limit of 8.",
            })
            .exactOptional(),
          rules: z
            .array(
              z.object({
                definitions: z
                  .array(
                    z.object({
                      type: z
                        .enum([
                          'application',
                          'applicationCategory',
                          'destination',
                          'destination_port',
                          'host',
                          'ipRange',
                          'localNet',
                          'port',
                          'source',
                          'source_port',
                        ])
                        .meta({
                          description:
                            "    The type of definition. Can be one of 'application', 'applicationCategory', 'host', 'port', 'ipRange', 'localNet', 'source', 'source_port', 'destination' or 'destination_port'.\n    Security Appliance networks support 'host', 'port', 'ipRange', 'localNet', 'application', and 'applicationCategory'.\n    Secure Router networks support 'source', 'source_port', 'destination', 'destination_port', 'application', and 'applicationCategory'.\n",
                        }),
                      value: z
                        .string()
                        .meta({
                          description:
                            '    If "type" is \'host\', \'port\', \'ipRange\' or \'localNet\', then "value" must be a string, matching either\n    a hostname (e.g. "somesite.com"), a port (e.g. 8080), or an IP range ("192.1.0.0",\n    "192.1.0.0/16", or "10.1.0.0/16:80"). \'localNet\' also supports CIDR notation, excluding\n    custom ports.\n    If "type" is \'source\', \'source_port\', \'destination\' or \'destination_port\', then "value" must be a string:\n    for \'source\' and \'destination\', the string must be an IPv4 address or CIDR with optional port\n    information (e.g. "192.1.0.0", "192.1.0.0/16", "10.1.0.0/16:80", "10.1.0.0/16:80-90");\n    for \'source_port\' and \'destination_port\', the string must be a single port or port range (e.g. 8080, 8000-9000).\n    If "type" is \'application\' or \'applicationCategory\', then "value" must be an object\n    with the structure { "id": "meraki:layer7/..." }, where "id" is the application category or\n    application ID (for a list of IDs for your network, use the trafficShaping/applicationCategories\n    endpoint).\n',
                        }),
                    }),
                  )
                  .meta({
                    description:
                      '    A list of objects describing the definitions of your traffic shaping rule. At least one definition is required.\n',
                  }),
                perClientBandwidthLimits: z
                  .object({
                    settings: z
                      .enum(['custom', 'ignore', 'network default'])
                      .meta({
                        description:
                          "    How bandwidth limits are applied by your rule. Can be one of 'network default', 'ignore' or 'custom'.\n    Secure Router networks support only the 'ignore' setting.\n",
                      })
                      .exactOptional(),
                    bandwidthLimits: z
                      .object({
                        limitUp: z
                          .int()
                          .meta({ description: 'The maximum upload limit (integer, in Kbps).' })
                          .exactOptional(),
                        limitDown: z
                          .int()
                          .meta({ description: 'The maximum download limit (integer, in Kbps).' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "The bandwidth limits object, specifying the upload ('limitUp') and download ('limitDown') speed in Kbps. These are only enforced if 'settings' is set to 'custom'.",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: '    An object describing the bandwidth settings for your rule.\n',
                  })
                  .exactOptional(),
                dscpTagValue: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      "    The DSCP tag applied by your rule. null means 'Do not change DSCP tag'.\n    For a list of possible tag values, use the trafficShaping/dscpTaggingOptions endpoint.\n",
                  })
                  .exactOptional(),
                priority: z
                  .string()
                  .meta({
                    description:
                      "    A string, indicating the priority level for packets bound to your rule.\n    Can be 'low', 'normal' or 'high'. This field is supported for Security Appliance networks.\n",
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                '    An array of traffic shaping rules. Rules are applied in the order that\n    they are specified in. An empty list (or null) means no rules. Note that\n    you are allowed a maximum of 8 rules.\n',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              defaultRulesEnabled: true,
              rules: [
                {
                  definitions: [{ type: 'host', value: 'google.com' }],
                  perClientBandwidthLimits: {
                    settings: 'custom',
                    bandwidthLimits: { limitUp: 1000000, limitDown: 1000000 },
                  },
                  dscpTagValue: 0,
                  priority: 'normal',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/uplinkBandwidth',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/uplinkBandwidth',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          bandwidthLimits: z
            .object({
              wan1: z
                .object({
                  limitUp: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                  limitDown: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                })
                .meta({ description: "The bandwidth settings for the 'wan1' uplink" })
                .exactOptional(),
              wan2: z
                .object({
                  limitUp: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                  limitDown: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                })
                .meta({ description: "The bandwidth settings for the 'wan2' uplink" })
                .exactOptional(),
              cellular: z
                .object({
                  limitUp: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                  limitDown: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                })
                .meta({ description: "The bandwidth settings for the 'cellular' uplink" })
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
                wan1: { limitUp: 1000000, limitDown: 1000000 },
                wan2: { limitUp: 1000000, limitDown: 1000000 },
                cellular: { limitUp: 1000000, limitDown: 1000000 },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/uplinkSelection',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/uplinkSelection',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          activeActiveAutoVpnEnabled: z
            .boolean()
            .meta({ description: 'Toggle for enabling or disabling active-active AutoVPN' })
            .exactOptional(),
          defaultUplink: z
            .string()
            .meta({ description: "The default uplink. Must be a WAN interface 'wanX'" })
            .exactOptional(),
          loadBalancingEnabled: z
            .boolean()
            .meta({ description: 'Toggle for enabling or disabling load balancing' })
            .exactOptional(),
          failoverAndFailback: z
            .object({
              immediate: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Toggle for enabling or disabling immediate WAN failover and failback',
                    }),
                })
                .meta({
                  description:
                    'Immediate WAN transition terminates all flows (new and existing) on current WAN when it is deemed unreliable.',
                }),
            })
            .meta({ description: 'WAN failover and failback behavior' })
            .exactOptional(),
          wanTrafficUplinkPreferences: z
            .array(
              z.object({
                trafficFilters: z
                  .array(
                    z.object({
                      type: z
                        .literal('custom')
                        .meta({
                          description: "Type of this traffic filter. Must be one of: 'custom'",
                        }),
                      value: z
                        .object({
                          protocol: z
                            .enum(['any', 'icmp6', 'tcp', 'udp'])
                            .meta({
                              description:
                                "Protocol of this custom type traffic filter. Must be one of: 'tcp', 'udp', 'icmp6' or 'any'",
                            })
                            .exactOptional(),
                          source: z
                            .object({
                              port: z
                                .string()
                                .meta({
                                  description:
                                    'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                                })
                                .exactOptional(),
                              cidr: z
                                .string()
                                .meta({
                                  description:
                                    'CIDR format address, or "any". E.g.: "192.168.10.0/24",  "192.168.10.1" (same as "192.168.10.1/32"), "0.0.0.0/0" (same as "any")',
                                })
                                .exactOptional(),
                              vlan: z
                                .int()
                                .meta({
                                  description:
                                    'VLAN ID of the configured VLAN in the Meraki network. Currently only available under a template network.',
                                })
                                .exactOptional(),
                              host: z
                                .int()
                                .meta({
                                  description:
                                    "Host ID in the VLAN, should be used along with 'vlan', and not exceed the vlan subnet capacity. Currently only available under a template network.",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Source of this custom type traffic filter' }),
                          destination: z
                            .object({
                              port: z
                                .string()
                                .meta({
                                  description:
                                    'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                                })
                                .exactOptional(),
                              cidr: z
                                .string()
                                .meta({
                                  description:
                                    'CIDR format address, or "any". E.g.: "192.168.10.0/24",  "192.168.10.1" (same as "192.168.10.1/32"), "0.0.0.0/0" (same as "any")',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'Destination of this custom type traffic filter',
                            }),
                        })
                        .meta({ description: 'Value object of this traffic filter' }),
                    }),
                  )
                  .meta({
                    description: 'Array of traffic filters for this uplink preference rule',
                  }),
                preferredUplink: z
                  .string()
                  .meta({
                    description:
                      "Preferred uplink for this uplink preference rule. Must be one of: 'wan1' or 'wan2', or any other valid uplink(wanX) if it applies to the network",
                  }),
                vrf: z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description:
                          'VRF ID for this uplink preference rule. Use 0 for the default VRF.',
                      }),
                  })
                  .meta({
                    description:
                      "VRF settings for this uplink preference rule. Omit this field to use the default VRF for the rule. Only 'vrf.id' may be set by the client.",
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of uplink preference rules for WAN traffic' })
            .exactOptional(),
          vpnTrafficUplinkPreferences: z
            .array(
              z.object({
                trafficFilters: z
                  .array(
                    z.object({
                      type: z
                        .enum(['application', 'applicationCategory', 'custom'])
                        .meta({
                          description:
                            "Type of this traffic filter. Must be one of: 'applicationCategory', 'application' or 'custom'",
                        }),
                      value: z
                        .object({
                          id: z
                            .string()
                            .meta({
                              description:
                                'ID of this applicationCategory or application type traffic filter. E.g.: "meraki:layer7/category/1", "meraki:layer7/application/4"',
                            })
                            .exactOptional(),
                          protocol: z
                            .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                            .meta({
                              description:
                                "Protocol of this custom type traffic filter. Must be one of: 'tcp', 'udp', 'icmp', 'icmp6' or 'any'",
                            })
                            .exactOptional(),
                          source: z
                            .object({
                              port: z
                                .string()
                                .meta({
                                  description:
                                    'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                                })
                                .exactOptional(),
                              cidr: z
                                .string()
                                .meta({
                                  description:
                                    'CIDR format address, or "any". E.g.: "192.168.10.0/24",  "192.168.10.1" (same as "192.168.10.1/32"), "0.0.0.0/0" (same as "any")',
                                })
                                .exactOptional(),
                              network: z
                                .string()
                                .meta({
                                  description:
                                    'Meraki network ID. Currently only available under a template network, and the value should be ID of either same template network, or another template network currently. E.g.: "L_12345678".',
                                })
                                .exactOptional(),
                              vlan: z
                                .int()
                                .meta({
                                  description:
                                    'VLAN ID of the configured VLAN in the Meraki network. Currently only available under a template network.',
                                })
                                .exactOptional(),
                              host: z
                                .int()
                                .meta({
                                  description:
                                    "Host ID in the VLAN, should be used along with 'vlan', and not exceed the vlan subnet capacity. Currently only available under a template network.",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Source of this custom type traffic filter' })
                            .exactOptional(),
                          destination: z
                            .object({
                              port: z
                                .string()
                                .meta({
                                  description:
                                    'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                                })
                                .exactOptional(),
                              cidr: z
                                .string()
                                .meta({
                                  description:
                                    'CIDR format address, or "any". E.g.: "192.168.10.0/24",  "192.168.10.1" (same as "192.168.10.1/32"), "0.0.0.0/0" (same as "any")',
                                })
                                .exactOptional(),
                              network: z
                                .string()
                                .meta({
                                  description:
                                    'Meraki network ID. Currently only available under a template network, and the value should be ID of either same template network, or another template network currently. E.g.: "L_12345678".',
                                })
                                .exactOptional(),
                              vlan: z
                                .int()
                                .meta({
                                  description:
                                    'VLAN ID of the configured VLAN in the Meraki network. Currently only available under a template network.',
                                })
                                .exactOptional(),
                              host: z
                                .int()
                                .meta({
                                  description:
                                    "Host ID in the VLAN, should be used along with 'vlan', and not exceed the vlan subnet capacity. Currently only available under a template network.",
                                })
                                .exactOptional(),
                              fqdn: z
                                .string()
                                .meta({
                                  description:
                                    "FQDN format address. Currently only availabe in 'destination' of 'vpnTrafficUplinkPreference' object. E.g.: 'www.google.com'",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Destination of this custom type traffic filter' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Value object of this traffic filter' }),
                    }),
                  )
                  .meta({
                    description: 'Array of traffic filters for this uplink preference rule',
                  }),
                preferredUplink: z
                  .string()
                  .meta({
                    description:
                      "Preferred uplink for this uplink preference rule. Must be one of: 'wan1', 'wan2', 'bestForVoIP', 'loadBalancing', 'defaultUplink' or 'cellular', or any other valid uplink(wanX) if it applies to the network",
                  }),
                vrf: z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description:
                          'VRF ID for this uplink preference rule. Use 0 for the default VRF.',
                      }),
                  })
                  .meta({
                    description:
                      "VRF settings for this uplink preference rule. Omit this field to use the default VRF for the rule. Only 'vrf.id' may be set by the client.",
                  })
                  .exactOptional(),
                failOverCriterion: z
                  .enum(['poorPerformance', 'uplinkDown'])
                  .meta({
                    description:
                      "Fail over criterion for this uplink preference rule. Must be one of: 'poorPerformance' or 'uplinkDown'",
                  })
                  .exactOptional(),
                performanceClass: z
                  .object({
                    type: z
                      .enum(['builtin', 'custom'])
                      .meta({
                        description:
                          "Type of this performance class. Must be one of: 'builtin' or 'custom'",
                      }),
                    builtinPerformanceClassName: z
                      .literal('VoIP')
                      .meta({
                        description:
                          "Name of builtin performance class, must be present when performanceClass type is 'builtin', and value must be one of: 'VoIP'",
                      })
                      .exactOptional(),
                    customPerformanceClassId: z
                      .string()
                      .meta({
                        description:
                          "ID of created custom performance class, must be present when performanceClass type is 'custom'",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Performance class setting for this uplink preference rule',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of uplink preference rules for VPN traffic' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              activeActiveAutoVpnEnabled: true,
              defaultUplink: 'wan1',
              loadBalancingEnabled: true,
              failoverAndFailback: { immediate: { enabled: true } },
              wanTrafficUplinkPreferences: [
                {
                  trafficFilters: [
                    {
                      type: 'custom',
                      value: {
                        protocol: 'tcp',
                        source: { port: '1-1024', cidr: '192.168.1.0/24', vlan: 10, host: 254 },
                        destination: { port: 'any', cidr: 'any' },
                      },
                    },
                  ],
                  preferredUplink: 'wan1',
                  vrf: { id: '12345' },
                },
              ],
              vpnTrafficUplinkPreferences: [
                {
                  trafficFilters: [
                    {
                      type: 'applicationCategory',
                      value: {
                        id: 'meraki:layer7/category/1',
                        protocol: 'tcp',
                        source: {
                          port: 'any',
                          cidr: '192.168.1.0/24',
                          network: 'L_23456789',
                          vlan: 20,
                          host: 200,
                        },
                        destination: {
                          port: '1-1024',
                          cidr: 'any',
                          network: 'L_12345678',
                          vlan: 10,
                          host: 254,
                          fqdn: 'www.google.com',
                        },
                      },
                    },
                  ],
                  preferredUplink: 'bestForVoIP',
                  vrf: { id: '12345' },
                  failOverCriterion: 'poorPerformance',
                  performanceClass: {
                    type: 'custom',
                    builtinPerformanceClassName: 'VoIP',
                    customPerformanceClassId: '123456',
                  },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/vpnExclusions',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          custom: z
            .array(
              z.object({
                protocol: z
                  .enum(['any', 'dns', 'icmp', 'tcp', 'udp'])
                  .meta({ description: 'Protocol.' }),
                destination: z
                  .string()
                  .meta({
                    description: 'Destination address; hostname required for DNS, IPv4 otherwise.',
                  })
                  .exactOptional(),
                port: z.string().meta({ description: 'Destination port.' }).exactOptional(),
              }),
            )
            .meta({
              description:
                'Custom VPN exclusion rules. Pass an empty array to clear existing rules.',
            })
            .exactOptional(),
          majorApplications: z
            .array(
              z.object({
                id: z.string().meta({ description: "Application's Meraki ID." }),
                name: z
                  .enum([
                    'AWS',
                    'Box',
                    'Office 365 Sharepoint',
                    'Office 365 Suite',
                    'Oracle',
                    'SAP',
                    'Salesforce',
                    'Skype & Teams',
                    'Slack',
                    'Webex',
                    'Webex Calling',
                    'Webex Meetings',
                    'Zoom',
                  ])
                  .meta({ description: "Application's name." })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Major Application based VPN exclusion rules. Pass an empty array to clear existing rules.',
            })
            .exactOptional(),
          applicationCategoryMapping: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'When true, map the configured majorApplications to application categories and add the results to applications. Keep majorApplications unchanged. Defaults to false.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Options for mapping configured majorApplications to application categories.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              custom: [{ protocol: 'tcp', destination: '192.168.3.0/24', port: '8000' }],
              majorApplications: [
                { id: 'meraki:vpnExclusion/application/2', name: 'Office 365 Sharepoint' },
              ],
              applicationCategoryMapping: { enabled: false },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/umbrella/account/connect',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          api: z
            .object({
              key: z.string().meta({ description: 'API key for the Umbrella account' }),
              secret: z.string().meta({ description: 'API secret for the Umbrella account' }),
            })
            .meta({ description: 'Umbrella API credentials' }),
        })
        .meta({ examples: [{ api: { key: 'str', secret: 'str' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/umbrella/account/disconnect',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/umbrella/domains/exclusions',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          domains: z
            .array(z.string())
            .meta({
              description:
                "Domain names to exclude from Umbrella DNS routing (e.g., 'example.com', 'corp.example.org'). Standard FQDNs only — wildcards are not supported. Values are lowercased before saving. Each call replaces the full exclusion list.",
            }),
        })
        .meta({ examples: [{ domains: ['example.com', 'example.org'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/umbrella/policies/add',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Umbrella policy ID' }) })
            .meta({ description: 'Umbrella policy to add' }),
        })
        .meta({ examples: [{ policy: { id: '13408726' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/umbrella/policies/remove',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Umbrella policy ID' }) })
            .meta({ description: 'Umbrella policy to remove' }),
        })
        .meta({ examples: [{ policy: { id: '13408726' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/umbrella/protection',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z.boolean().meta({ description: 'Enable or disable umbrella protection' }),
        })
        .meta({ examples: [{ enabled: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/uplinks/nat',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          uplinks: z
            .array(
              z.object({
                interface: z.string().meta({ description: 'Interface name of the uplink' }),
                nat: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({ description: 'Whether NAT is enabled on the uplink' }),
                  })
                  .meta({ description: 'NAT settings of the uplink' }),
              }),
            )
            .meta({ description: 'Per-uplink NAT exception configuration on the network.' }),
        })
        .meta({ examples: [{ uplinks: [{ interface: 'wan1', nat: { enabled: false } }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/uplinks/usageHistory',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vlans',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/vlans',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          id: z
            .string()
            .meta({ description: 'The VLAN ID of the new VLAN (must be between 1 and 4094)' }),
          name: z.string().meta({ description: 'The name of the new VLAN' }),
          subnet: z.string().meta({ description: 'The subnet of the VLAN' }).exactOptional(),
          applianceIp: z
            .string()
            .meta({ description: 'The local IP of the appliance on the VLAN' })
            .exactOptional(),
          groupPolicyId: z
            .string()
            .nullable()
            .meta({ description: 'The id of the desired group policy to apply to the VLAN' })
            .exactOptional(),
          templateVlanType: z
            .enum(['same', 'unique'])
            .default('same')
            .meta({
              description: 'Type of subnetting of the VLAN. Applicable only for template network.',
            })
            .exactOptional(),
          cidr: z
            .string()
            .meta({
              description:
                'CIDR of the pool of subnets. Applicable only for template network. Each network bound to the template will automatically pick a subnet from this pool to build its own VLAN.',
            })
            .exactOptional(),
          mask: z
            .int()
            .meta({
              description:
                'Mask used for the subnet of all bound to the template networks. Applicable only for template network.',
            })
            .exactOptional(),
          ipv6: z
            .object({
              enabled: z.boolean().meta({ description: 'Enable IPv6 on VLAN.' }).exactOptional(),
              prefixAssignments: z
                .array(
                  z.object({
                    autonomous: z
                      .boolean()
                      .meta({ description: 'Auto assign a /64 prefix from the origin to the VLAN' })
                      .exactOptional(),
                    disabled: z
                      .boolean()
                      .meta({
                        description:
                          'Disable the prefix assignment. Required when IPv6 is enabled on the VLAN.',
                      })
                      .exactOptional(),
                    staticPrefix: z
                      .string()
                      .nullable()
                      .meta({ description: 'Manual configuration of a /64 prefix on the VLAN' })
                      .exactOptional(),
                    staticApplianceIp6: z
                      .string()
                      .nullable()
                      .meta({ description: 'Manual configuration of the IPv6 Appliance IP' })
                      .exactOptional(),
                    origin: z
                      .object({
                        type: z
                          .enum(['independent', 'internet'])
                          .meta({ description: 'Type of the origin' }),
                        interfaces: z
                          .array(z.string())
                          .meta({ description: 'Interfaces associated with the prefix' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The origin of the prefix' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Prefix assignments on the VLAN' })
                .exactOptional(),
            })
            .meta({ description: 'IPv6 configuration on the VLAN' })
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
          dhcpRelayServerIps: z
            .array(z.string())
            .meta({
              description:
                'The IPs (IPv4) of the DHCP servers that DHCP requests should be relayed to. CIDR/subnet notation and hostnames are not supported.',
            })
            .exactOptional(),
          dhcpLeaseTime: z
            .enum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'])
            .meta({
              description:
                "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
            })
            .exactOptional(),
          mandatoryDhcp: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable Mandatory DHCP on VLAN.' })
                .exactOptional(),
            })
            .meta({
              description:
                "Mandatory DHCP will enforce that clients connecting to this VLAN must use the IP address assigned by the DHCP server. Clients who use a static IP address won't be able to associate. Only available on firmware versions 17.0 and above",
            })
            .exactOptional(),
          dhcpBootOptionsEnabled: z
            .boolean()
            .meta({ description: 'Use DHCP boot options specified in other properties' })
            .exactOptional(),
          dhcpBootNextServer: z
            .string()
            .meta({
              description:
                'DHCP boot option to direct boot clients to the server to load the boot file from',
            })
            .exactOptional(),
          dhcpBootFilename: z
            .string()
            .meta({ description: 'DHCP boot option for boot filename' })
            .exactOptional(),
          dhcpOptions: z
            .array(
              z.object({
                code: z
                  .string()
                  .meta({
                    description:
                      'The code for the DHCP option. This should be an integer between 2 and 254, excluding reserved DHCP protocol options such as option 53.',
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
          sgt: z
            .object({
              id: z
                .int()
                .nullable()
                .meta({ description: 'Adaptive policy group ID this VLAN is assigned to.' })
                .exactOptional(),
            })
            .meta({ description: 'Security Group Tag settings for the VLAN.' })
            .exactOptional(),
          vrf: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({ description: 'VRF ID. Use "0" for the default VRF.' })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'VRF configuration on the VLAN.' })
            .exactOptional(),
          uplinks: z
            .array(
              z.object({
                interface: z.string().meta({ description: 'Interface name of the uplink' }),
                nat: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({ description: 'Whether NAT is enabled on the uplink' }),
                  })
                  .meta({ description: 'NAT settings of the uplink' }),
              }),
            )
            .meta({
              description:
                'Per-uplink NAT exception override configuration on the VLAN. Applicable only for networks that support NAT exceptions.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              id: '1234',
              name: 'My VLAN',
              subnet: '192.168.1.0/24',
              applianceIp: '192.168.1.2',
              groupPolicyId: '101',
              templateVlanType: 'same',
              cidr: '192.168.1.0/24',
              mask: 28,
              ipv6: {
                enabled: true,
                prefixAssignments: [
                  {
                    autonomous: false,
                    disabled: false,
                    staticPrefix: '2001:db8:3c4d:15::/64',
                    staticApplianceIp6: '2001:db8:3c4d:15::1',
                    origin: { type: 'internet', interfaces: ['wan0'] },
                  },
                ],
              },
              dhcpHandling: 'Run a DHCP server',
              dhcpRelayServerIps: ['192.168.1.0', '192.168.128.0'],
              dhcpLeaseTime: '30 minutes',
              mandatoryDhcp: { enabled: true },
              dhcpBootOptionsEnabled: true,
              dhcpBootNextServer: '1.2.3.4',
              dhcpBootFilename: 'sample.file',
              dhcpOptions: [{ code: '3', type: 'text', value: 'five' }],
              sgt: { id: 1234 },
              vrf: { id: '1000' },
              uplinks: [{ interface: 'wan1', nat: { enabled: true } }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vlans/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/vlans/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          vlansEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ vlansEnabled: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vlans/:vlanId',
    sValidator('param', z.object({ networkId: z.string(), vlanId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/vlans/:vlanId',
    sValidator('param', z.object({ networkId: z.string(), vlanId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the VLAN' }).exactOptional(),
          subnet: z.string().meta({ description: 'The subnet of the VLAN' }).exactOptional(),
          applianceIp: z
            .string()
            .meta({ description: 'The local IP of the appliance on the VLAN' })
            .exactOptional(),
          groupPolicyId: z
            .string()
            .nullable()
            .meta({ description: 'The id of the desired group policy to apply to the VLAN' })
            .exactOptional(),
          vpnNatSubnet: z
            .string()
            .meta({
              description:
                'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
            })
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
          dhcpRelayServerIps: z
            .array(z.string())
            .meta({
              description:
                'The IPs (IPv4) of the DHCP servers that DHCP requests should be relayed to. CIDR/subnet notation and hostnames are not supported.',
            })
            .exactOptional(),
          dhcpLeaseTime: z
            .enum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'])
            .meta({
              description:
                "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
            })
            .exactOptional(),
          dhcpBootOptionsEnabled: z
            .boolean()
            .meta({ description: 'Use DHCP boot options specified in other properties' })
            .exactOptional(),
          dhcpBootNextServer: z
            .string()
            .meta({
              description:
                'DHCP boot option to direct boot clients to the server to load the boot file from',
            })
            .exactOptional(),
          dhcpBootFilename: z
            .string()
            .meta({ description: 'DHCP boot option for boot filename' })
            .exactOptional(),
          fixedIpAssignments: z
            .object({})
            .meta({
              description:
                'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
            })
            .exactOptional(),
          reservedIpRanges: z
            .array(
              z.object({
                start: z.string().meta({ description: 'The first IP in the reserved range' }),
                end: z.string().meta({ description: 'The last IP in the reserved range' }),
                comment: z.string().meta({ description: 'A text comment for the reserved range' }),
              }),
            )
            .meta({ description: 'The DHCP reserved IP ranges on the VLAN' })
            .exactOptional(),
          dnsNameservers: z
            .string()
            .meta({
              description:
                'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
            })
            .exactOptional(),
          dhcpOptions: z
            .array(
              z.object({
                code: z
                  .string()
                  .meta({
                    description:
                      'The code for the DHCP option. This should be an integer between 2 and 254, excluding reserved DHCP protocol options such as option 53.',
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
          templateVlanType: z
            .enum(['same', 'unique'])
            .meta({
              description: 'Type of subnetting of the VLAN. Applicable only for template network.',
            })
            .exactOptional(),
          cidr: z
            .string()
            .meta({
              description:
                'CIDR of the pool of subnets. Applicable only for template network. Each network bound to the template will automatically pick a subnet from this pool to build its own VLAN.',
            })
            .exactOptional(),
          mask: z
            .int()
            .meta({
              description:
                'Mask used for the subnet of all bound to the template networks. Applicable only for template network.',
            })
            .exactOptional(),
          ipv6: z
            .object({
              enabled: z.boolean().meta({ description: 'Enable IPv6 on VLAN.' }).exactOptional(),
              prefixAssignments: z
                .array(
                  z.object({
                    autonomous: z
                      .boolean()
                      .meta({ description: 'Auto assign a /64 prefix from the origin to the VLAN' })
                      .exactOptional(),
                    staticPrefix: z
                      .string()
                      .nullable()
                      .meta({ description: 'Manual configuration of a /64 prefix on the VLAN' })
                      .exactOptional(),
                    staticApplianceIp6: z
                      .string()
                      .nullable()
                      .meta({ description: 'Manual configuration of the IPv6 Appliance IP' })
                      .exactOptional(),
                    origin: z
                      .object({
                        type: z
                          .enum(['independent', 'internet'])
                          .meta({ description: 'Type of the origin' }),
                        interfaces: z
                          .array(z.string())
                          .meta({ description: 'Interfaces associated with the prefix' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The origin of the prefix' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Prefix assignments on the VLAN' })
                .exactOptional(),
            })
            .meta({ description: 'IPv6 configuration on the VLAN' })
            .exactOptional(),
          mandatoryDhcp: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable Mandatory DHCP on VLAN.' })
                .exactOptional(),
            })
            .meta({
              description:
                "Mandatory DHCP will enforce that clients connecting to this VLAN must use the IP address assigned by the DHCP server. Clients who use a static IP address won't be able to associate. Only available on firmware versions 17.0 and above",
            })
            .exactOptional(),
          sgt: z
            .object({
              id: z
                .int()
                .nullable()
                .meta({ description: 'Adaptive policy group ID this VLAN is assigned to.' })
                .exactOptional(),
            })
            .meta({ description: 'Security Group Tag settings for the VLAN.' })
            .exactOptional(),
          vrf: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({ description: 'VRF ID. Use "0" for the default VRF.' })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'VRF configuration on the VLAN.' })
            .exactOptional(),
          uplinks: z
            .array(
              z.object({
                interface: z.string().meta({ description: 'Interface name of the uplink' }),
                nat: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({ description: 'Whether NAT is enabled on the uplink' }),
                  })
                  .meta({ description: 'NAT settings of the uplink' }),
              }),
            )
            .meta({
              description:
                'Per-uplink NAT exception override configuration on the VLAN. Applicable only for networks that support NAT exceptions.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              network: { id: 'N_24329156', name: 'Main Office' },
              name: 'My VLAN',
              applianceIp: '192.168.1.2',
              subnet: '192.168.1.0/24',
              groupPolicyId: '101',
              templateVlanType: 'same',
              cidr: '192.168.1.0/24',
              mask: 28,
              fixedIpAssignments: {
                '22:33:44:55:66:77': { ip: '1.2.3.4', name: 'Some client name' },
              },
              reservedIpRanges: [
                { start: '192.168.1.0', end: '192.168.1.1', comment: 'A reserved IP range' },
              ],
              dnsNameservers: 'google_dns',
              dhcpHandling: 'Run a DHCP server',
              dhcpLeaseTime: '1 day',
              dhcpBootOptionsEnabled: false,
              dhcpBootNextServer: '1.2.3.4',
              dhcpBootFilename: 'sample.file',
              dhcpOptions: [{ code: '5', type: 'text', value: 'five' }],
              ipv6: {
                enabled: true,
                prefixAssignments: [
                  {
                    autonomous: false,
                    disabled: false,
                    staticPrefix: '2001:db8:3c4d:15::/64',
                    staticApplianceIp6: '2001:db8:3c4d:15::1',
                    origin: { type: 'internet', interfaces: ['wan0'] },
                  },
                ],
              },
              mandatoryDhcp: { enabled: true },
              vpn: { advertisement: { enabled: true } },
              adaptivePolicyGroupId: '1234',
              sgt: { id: 1234 },
              vrf: { id: '1000', name: 'VRF BLUE' },
              uplinks: [{ interface: 'wan1', nat: { enabled: true } }],
              dhcpRelayServerIps: ['192.168.1.0', '192.168.128.0'],
              vpnNatSubnet: '192.168.1.0/24',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/vlans/:vlanId',
    sValidator('param', z.object({ networkId: z.string(), vlanId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vpn/bgp',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/vpn/bgp',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Boolean value to enable or disable the BGP configuration. When BGP is enabled, the asNumber (ASN) will be autopopulated with the preconfigured ASN at other Hubs or a default value if there is no ASN configured.',
            }),
          asNumber: z
            .int()
            .meta({
              description:
                'An Autonomous System Number (ASN) is required if you are to run BGP and peer with another BGP Speaker outside of the Auto VPN domain. This ASN will be applied to the entire Auto VPN domain and is only configurable for Auto VPN BGP networks. The entire 4-byte ASN range is supported. So, the ASN must be an integer between 1 and 4294967295. When absent, this field is not updated. If no value exists then it defaults to 64512.',
            })
            .exactOptional(),
          ibgpHoldTimer: z
            .int()
            .meta({
              description:
                'The iBGP holdtimer in seconds. The iBGP holdtimer must be an integer between 12 and 240. When absent, this field is not updated. If no value exists then it defaults to 240.',
            })
            .exactOptional(),
          ipv6: z
            .object({
              singlePeering: z
                .object({
                  enabled: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether a single IPv6 BGP peer is enabled.' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for IPv6 single peering.' })
                .exactOptional(),
            })
            .meta({ description: 'Settings for IPv6 configurations on the organization.' })
            .exactOptional(),
          tunnelDownTermination: z
            .object({
              enabled: z
                .boolean()
                .nullable()
                .meta({ description: 'Whether tunnel down termination is enabled.' })
                .exactOptional(),
            })
            .meta({ description: 'Settings for tunnel down termination on the organization.' })
            .exactOptional(),
          localAsNumber: z
            .int()
            .nullable()
            .meta({
              description:
                'Network-specific local Autonomous System Number (ASN) to which the appliance belongs. This field is only configurable for Independent BGP networks.',
            })
            .exactOptional(),
          priorityRoute: z
            .enum(['Auto VPN', 'eBGP'])
            .meta({ description: 'Sets the priority route between eBGP and Auto VPN.' })
            .exactOptional(),
          routerId: z
            .string()
            .nullable()
            .meta({ description: 'The router ID of the appliance' })
            .exactOptional(),
          neighbors: z
            .array(
              z.object({
                ip: z
                  .string()
                  .meta({ description: 'The IPv4 address of the neighbor' })
                  .exactOptional(),
                ipv6: z
                  .object({
                    address: z.string().meta({ description: 'The IPv6 address of the neighbor.' }),
                  })
                  .meta({
                    description:
                      'Information regarding IPv6 address of the neighbor, Required if `ip` is not present.',
                  })
                  .exactOptional(),
                remoteAsNumber: z
                  .int()
                  .meta({
                    description:
                      'Remote ASN of the neighbor. The remote ASN must be an integer between 1 and 4294967295.',
                  }),
                receiveLimit: z
                  .int()
                  .meta({
                    description:
                      'The receive limit is the maximum number of routes that can be received from any BGP peer. The receive limit must be an integer between 0 and 2147483647. When absent, it defaults to 0.',
                  })
                  .exactOptional(),
                allowTransit: z
                  .boolean()
                  .meta({
                    description:
                      'When this feature is on, the Meraki device will advertise routes learned from other Autonomous Systems, thereby allowing traffic between Autonomous Systems to transit this AS. When absent, it defaults to false.',
                  })
                  .exactOptional(),
                ebgpHoldTimer: z
                  .int()
                  .meta({
                    description:
                      'The eBGP hold timer in seconds for each neighbor. The eBGP hold timer must be an integer between 12 and 240.',
                  }),
                ebgpMultihop: z
                  .int()
                  .meta({
                    description:
                      'Configure this if the neighbor is not adjacent. The eBGP multi-hop must be an integer between 1 and 255.',
                  }),
                sourceInterface: z
                  .string()
                  .meta({
                    description:
                      "The output interface for peering with the remote BGP peer. Valid values are: 'wan{NUMBER}' (e.g. 'wan3') or 'vlan{VLAN ID}' (e.g. 'vlan123') for MX; 'l3lan{ID}' (e.g. 'l3lan123') or an eligible 'wan{NUMBER}' for Secure/Catalyst Router. Secure/Catalyst Router WAN interfaces must be enabled, non-cellular uplinks on supported AutoVPN hub networks. NAT and no-NAT uplinks are supported.",
                  })
                  .exactOptional(),
                nextHopIp: z
                  .string()
                  .meta({
                    description:
                      'The IPv4 address of the remote BGP peer that will establish a TCP session with the local MX.',
                  })
                  .exactOptional(),
                ttlSecurity: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({ description: 'Boolean value to enable or disable BGP TTL security.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Settings for BGP TTL security to protect BGP peering sessions from forged IP attacks.',
                  })
                  .exactOptional(),
                authentication: z
                  .object({
                    password: z
                      .string()
                      .meta({
                        description: 'Password to configure MD5 authentication between BGP peers.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Authentication settings between BGP peers.' })
                  .exactOptional(),
                multiExitDiscriminator: z
                  .int()
                  .meta({
                    description:
                      'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                  })
                  .exactOptional(),
                pathPrepend: z
                  .array(z.int())
                  .meta({
                    description:
                      'Prepends the AS_PATH BGP Attribute associated with routes received from the remote peer. Configurable value of ASNs to prepend. Length of the array may not exceed 10, and each ASN in the array must be an integer between 1 and 4294967295. AS_PATH is 4th in the decision tree when identical routes from multiple peers exist.',
                  })
                  .exactOptional(),
                weight: z
                  .int()
                  .meta({
                    description:
                      'Sets the local weight for routes received from the remote peer. Routes from peers with higher weights will be preferred. Must be an integer between 0 and 49 for Secure Appliance or between 0 and 65535 for Secure Router.',
                  })
                  .exactOptional(),
                filterIn: z
                  .array(z.string())
                  .meta({
                    description:
                      "Filters routes received from an eBGP neighbor. Each entry must be an IPv4 CIDR string (e.g., '10.0.0.0/8' or '10.0.0.5/32').",
                  })
                  .exactOptional(),
                filter: z
                  .object({
                    out: z
                      .array(z.string())
                      .nullable()
                      .meta({
                        description:
                          "Filters routes advertised to an eBGP neighbor. Each entry must be an IPv4 CIDR string (e.g., '10.0.0.0/8' or '10.0.0.5/32').",
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Filters routes received from an eBGP neighbor.' })
                  .exactOptional(),
                communityOut: z
                  .array(z.string())
                  .meta({
                    description:
                      'List of BGP communities tagged to the routes advertised to an eBGP neighbor.',
                  })
                  .exactOptional(),
                explicitOutboundRouteAdvertisement: z
                  .object({
                    enabled: z
                      .boolean()
                      .nullable()
                      .meta({
                        description:
                          'Whether explicit outbound routes are advertised to the eBGP neighbor.',
                      })
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({
                    description:
                      'Settings for explicit outbound route advertisement to an eBGP neighbor.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'List of BGP neighbors. This list replaces the existing set of neighbors. When absent, this field is not updated.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              asNumber: 64515,
              ibgpHoldTimer: 120,
              ipv6: { singlePeering: { enabled: true } },
              tunnelDownTermination: { enabled: true },
              localAsNumber: 64514,
              priorityRoute: 'eBGP',
              routerId: '10.15.10.2',
              neighbors: [
                {
                  ip: '10.10.10.22',
                  ipv6: { address: '2002::1234:abcd:ffff:c0a8:101' },
                  remoteAsNumber: 64343,
                  receiveLimit: 120,
                  allowTransit: true,
                  ebgpHoldTimer: 180,
                  ebgpMultihop: 2,
                  sourceInterface: 'wan1',
                  nextHopIp: '1.2.3.4',
                  ttlSecurity: { enabled: false },
                  authentication: { password: 'abc123' },
                  multiExitDiscriminator: 2,
                  pathPrepend: [1, 2],
                  weight: 10,
                  filterIn: ['10.0.0.0/8', '172.16.0.0/12'],
                  filter: { out: ['10.0.0.0/8', '172.16.0.0/12'] },
                  communityOut: ['64515:100', 'NO_EXPORT'],
                  explicitOutboundRouteAdvertisement: { enabled: true },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vpn/siteToSiteVpn',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/vpn/siteToSiteVpn',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          confirmed: z
            .boolean()
            .meta({
              description:
                'Whether to accept the confirmation warnings for these changes. Defaults to true, which accepts confirmation warnings and preserves the existing update behavior. Set to false to opt in to confirmation warnings. Review the warnings returned in confirmations, then retry with confirmed: true to accept them. Fatal errors must be corrected before retrying.',
            })
            .exactOptional(),
          mode: z
            .enum(['hub', 'none', 'spoke'])
            .meta({
              description: "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
            }),
          natTraversal: z
            .object({
              mode: z
                .enum(['automatic', 'manual'])
                .meta({
                  description: 'Whether NAT traversal is automatic or manually configured.',
                }),
              publicIp: z
                .string()
                .meta({ description: 'The public IP address used for manual NAT traversal.' })
                .exactOptional(),
              publicPort: z
                .int()
                .meta({
                  description:
                    'The public port used for manual NAT traversal. Must be between 1024 and 65535.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'NAT traversal settings. Omit to leave the existing setting unchanged.',
            })
            .exactOptional(),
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
          subnets: z
            .array(
              z.object({
                localSubnet: z
                  .string()
                  .meta({
                    description:
                      'The CIDR notation subnet used within the VPN. Required for standalone networks.',
                  })
                  .exactOptional(),
                useVpn: z
                  .boolean()
                  .meta({ description: 'Indicates the presence of the subnet in the VPN' })
                  .exactOptional(),
                nat: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Whether or not VPN subnet translation is enabled for the subnet',
                      })
                      .exactOptional(),
                    remoteSubnet: z
                      .string()
                      .meta({ description: 'The translated subnet to be used in the VPN' })
                      .exactOptional(),
                    legacy: z
                      .object({})
                      .meta({
                        description:
                          'DEPRECATED: Legacy VPN NAT settings. For VLAN entries, when the corresponding NFO is enabled, the related field is returned for every VLAN, including false values.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Configuration of NAT for the subnet' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The list of local VPN subnets and their VPN presence. VLAN entries include vlanId and subnetting where applicable. When the corresponding NFO is enabled, NAT settings are returned for every VLAN; non-VLAN entries omit vlanId, subnetting, and nat.legacy.',
            })
            .exactOptional(),
          sgt: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description: 'Whether or not Peer SGT is enabled for traffic to this VPN peer.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Security Group Tag settings for the VPN peer.' })
            .exactOptional(),
          subnet: z
            .object({
              nat: z
                .object({
                  isAllowed: z
                    .boolean()
                    .meta({
                      description:
                        'If enabled, VPN subnet translation can be used to translate any local subnets that are allowed to use the VPN into a new subnet with the same number of addresses.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration of NAT for subnets' })
                .exactOptional(),
            })
            .meta({ description: 'Configuration of subnet features' })
            .exactOptional(),
          hostTranslations: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The name of the translated host.' })
                  .exactOptional(),
                local: z
                  .object({
                    address: z
                      .string()
                      .meta({ description: 'The local IP address of the translated host.' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Configuration of the local address of the translated host.',
                  })
                  .exactOptional(),
                remote: z
                  .object({
                    address: z
                      .string()
                      .meta({ description: 'The remote IP address of the translated host.' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Configuration of the remote address of the translated host.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The list of VPN host translations. Host translations are supported starting from MX firmware version 26.1.2',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              confirmed: false,
              mode: 'spoke',
              natTraversal: { mode: 'manual', publicIp: '203.0.113.8', publicPort: 4500 },
              hubs: [{ hubId: 'N_4901849', useDefaultRoute: true }],
              subnets: [
                {
                  localSubnet: '192.168.1.0/24',
                  useVpn: true,
                  nat: { enabled: true, remoteSubnet: '198.51.100.3/32' },
                },
              ],
              sgt: { enabled: true },
              subnet: { nat: { isAllowed: true } },
              hostTranslations: [
                {
                  name: 'Host 1',
                  local: { address: '192.168.1.10' },
                  remote: { address: '72.168.2.10' },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/warmSpare',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/warmSpare',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/warmSpare/swap',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/bind',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          configTemplateId: z
            .string()
            .meta({ description: 'The ID of the template to which the network should be bound.' }),
          autoBind: z
            .boolean()
            .meta({
              description:
                "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ configTemplateId: 'N_23952905', autoBind: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        includeConnectivityHistory: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients/:bluetoothClientId',
    sValidator('param', z.object({ networkId: z.string(), bluetoothClientId: z.string() })),
    sValidator(
      'query',
      z.object({
        includeConnectivityHistory: z.stringbool().exactOptional(),
        connectivityHistoryTimespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'The name of the new profile. Must be unique. This parameter is required.',
            }),
          motionBasedRetentionEnabled: z
            .boolean()
            .meta({
              description:
                'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            })
            .exactOptional(),
          restrictedBandwidthModeEnabled: z
            .boolean()
            .meta({
              description:
                'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            })
            .exactOptional(),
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
          motionDetectorVersion: z
            .int()
            .meta({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            })
            .exactOptional(),
          smartRetention: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Boolean indicating if Smart Retention is enabled(true) or disabled(false).',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Smart Retention records footage in two qualities and intelligently retains higher quality when motion, people or vehicles are detected.',
            })
            .exactOptional(),
          scheduleId: z
            .string()
            .nullable()
            .meta({
              description:
                "Schedule for which this camera will record video, or 'null' to always record.",
            })
            .exactOptional(),
          maxRetentionDays: z
            .int()
            .nullable()
            .meta({
              description:
                "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be in the range of one to ninety days.",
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
                    .enum(['1920x1080', '2688x1512', '3840x2160'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV13 camera models.' })
                .exactOptional(),
              MV13M: z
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
                .meta({ description: 'Quality and resolution for MV13M camera models.' })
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
              MV23: z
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
                .meta({ description: 'Quality and resolution for MV23 camera models.' })
                .exactOptional(),
              MV23M: z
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
                .meta({ description: 'Quality and resolution for MV23M camera models.' })
                .exactOptional(),
              MV23X: z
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
                .meta({ description: 'Quality and resolution for MV23X camera models.' })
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
                    .enum(['1080x1080', '2112x2112'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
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
                    .enum(['1080x1080', '2112x2112', '2880x2880'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV33 camera models.' })
                .exactOptional(),
              MV33M: z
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
                .meta({ description: 'Quality and resolution for MV33M camera models.' })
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
                    .enum(['1920x1080', '2688x1512', '3840x2160'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV63 camera models.' })
                .exactOptional(),
              MV63M: z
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
                .meta({ description: 'Quality and resolution for MV63M camera models.' })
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
              MV73: z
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
                .meta({ description: 'Quality and resolution for MV73 camera models.' })
                .exactOptional(),
              MV73M: z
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
                .meta({ description: 'Quality and resolution for MV73M camera models.' })
                .exactOptional(),
              MV73X: z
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
                .meta({ description: 'Quality and resolution for MV73X camera models.' })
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
                    .enum(['1080x1080', '2112x2112', '2880x2880'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV93 camera models.' })
                .exactOptional(),
              MV93M: z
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
                .meta({ description: 'Quality and resolution for MV93M camera models.' })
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
              MV53X: z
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
                .meta({ description: 'Quality and resolution for MV53X camera models.' })
                .exactOptional(),
              MV84X: z
                .object({
                  quality: z
                    .enum(['Enhanced', 'Standard'])
                    .meta({
                      description: "Quality of the camera. Can be one of 'Standard' or 'Enhanced'.",
                    }),
                  resolution: z
                    .enum(['1440x1080', '2560x1920'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1440x1080' or '2560x1920'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV84X camera models.' })
                .exactOptional(),
              MV44X: z
                .object({
                  quality: z
                    .enum(['Enhanced', 'Standard'])
                    .meta({
                      description: "Quality of the camera. Can be one of 'Standard' or 'Enhanced'.",
                    }),
                  resolution: z
                    .enum(['1440x1080', '2560x1920'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1440x1080' or '2560x1920'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV44X camera models.' })
                .exactOptional(),
            })
            .meta({
              description: 'Video quality and resolution settings for all the camera models.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'Sample quality retention profile' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the new profile. Must be unique.' })
            .exactOptional(),
          motionBasedRetentionEnabled: z
            .boolean()
            .meta({
              description:
                'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            })
            .exactOptional(),
          restrictedBandwidthModeEnabled: z
            .boolean()
            .meta({
              description:
                'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            })
            .exactOptional(),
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
          motionDetectorVersion: z
            .int()
            .meta({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            })
            .exactOptional(),
          smartRetention: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Boolean indicating if Smart Retention is enabled(true) or disabled(false).',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Smart Retention records footage in two qualities and intelligently retains higher quality when motion, people or vehicles are detected.',
            })
            .exactOptional(),
          scheduleId: z
            .string()
            .nullable()
            .meta({
              description:
                "Schedule for which this camera will record video, or 'null' to always record.",
            })
            .exactOptional(),
          maxRetentionDays: z
            .int()
            .nullable()
            .meta({
              description:
                "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be in the range of one to ninety days.",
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
                    .enum(['1920x1080', '2688x1512', '3840x2160'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV13 camera models.' })
                .exactOptional(),
              MV13M: z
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
                .meta({ description: 'Quality and resolution for MV13M camera models.' })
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
              MV23: z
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
                .meta({ description: 'Quality and resolution for MV23 camera models.' })
                .exactOptional(),
              MV23M: z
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
                .meta({ description: 'Quality and resolution for MV23M camera models.' })
                .exactOptional(),
              MV23X: z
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
                .meta({ description: 'Quality and resolution for MV23X camera models.' })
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
                    .enum(['1080x1080', '2112x2112'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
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
                    .enum(['1080x1080', '2112x2112', '2880x2880'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV33 camera models.' })
                .exactOptional(),
              MV33M: z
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
                .meta({ description: 'Quality and resolution for MV33M camera models.' })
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
                    .enum(['1920x1080', '2688x1512', '3840x2160'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV63 camera models.' })
                .exactOptional(),
              MV63M: z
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
                .meta({ description: 'Quality and resolution for MV63M camera models.' })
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
              MV73: z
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
                .meta({ description: 'Quality and resolution for MV73 camera models.' })
                .exactOptional(),
              MV73M: z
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
                .meta({ description: 'Quality and resolution for MV73M camera models.' })
                .exactOptional(),
              MV73X: z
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
                .meta({ description: 'Quality and resolution for MV73X camera models.' })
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
                    .enum(['1080x1080', '2112x2112', '2880x2880'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV93 camera models.' })
                .exactOptional(),
              MV93M: z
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
                .meta({ description: 'Quality and resolution for MV93M camera models.' })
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
              MV53X: z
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
                .meta({ description: 'Quality and resolution for MV53X camera models.' })
                .exactOptional(),
              MV84X: z
                .object({
                  quality: z
                    .enum(['Enhanced', 'Standard'])
                    .meta({
                      description: "Quality of the camera. Can be one of 'Standard' or 'Enhanced'.",
                    }),
                  resolution: z
                    .enum(['1440x1080', '2560x1920'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1440x1080' or '2560x1920'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV84X camera models.' })
                .exactOptional(),
              MV44X: z
                .object({
                  quality: z
                    .enum(['Enhanced', 'Standard'])
                    .meta({
                      description: "Quality of the camera. Can be one of 'Standard' or 'Enhanced'.",
                    }),
                  resolution: z
                    .enum(['1440x1080', '2560x1920'])
                    .meta({
                      description:
                        "Resolution of the camera. Can be one of '1440x1080' or '2560x1920'.",
                    }),
                })
                .meta({ description: 'Quality and resolution for MV44X camera models.' })
                .exactOptional(),
            })
            .meta({
              description: 'Video quality and resolution settings for all the camera models.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/schedules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/wirelessProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/camera/wirelessProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description: 'The name of the camera wireless profile. This parameter is required.',
            }),
          ssid: z
            .object({
              name: z.string().meta({ description: 'The name of the SSID.' }),
              authMode: z
                .enum(['8021x-radius', 'psk'])
                .meta({
                  description:
                    "The auth mode of the SSID. It can be set to ('psk', '8021x-radius').",
                }),
              encryptionMode: z
                .string()
                .meta({
                  description:
                    "The encryption mode of the SSID. It can be set to ('wpa', 'wpa-eap'). With 'wpa' mode, the authMode should be 'psk' and with 'wpa-eap' the authMode should be '8021x-radius'",
                })
                .exactOptional(),
              psk: z
                .string()
                .meta({ description: 'The pre-shared key of the SSID.' })
                .exactOptional(),
            })
            .meta({ description: 'The details of the SSID config.' }),
          identity: z
            .object({
              username: z
                .string()
                .meta({ description: 'The username of the identity.' })
                .exactOptional(),
              password: z
                .string()
                .meta({ description: 'The password of the identity.' })
                .exactOptional(),
            })
            .meta({
              description:
                'The identity of the wireless profile. Required for creating wireless profiles in 8021x-radius auth mode.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'wireless profile A',
              ssid: {
                name: 'ssid test',
                authMode: '8021x-radius',
                encryptionMode: 'wpa-eap',
                psk: 'sampleKey',
              },
              identity: { username: 'identityname', password: 'password123' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    sValidator('param', z.object({ networkId: z.string(), wirelessProfileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    sValidator('param', z.object({ networkId: z.string(), wirelessProfileId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the camera wireless profile.' })
            .exactOptional(),
          ssid: z
            .object({
              name: z.string().meta({ description: 'The name of the SSID.' }).exactOptional(),
              authMode: z
                .enum(['8021x-radius', 'psk'])
                .meta({
                  description:
                    "The auth mode of the SSID. It can be set to ('psk', '8021x-radius').",
                })
                .exactOptional(),
              encryptionMode: z
                .string()
                .meta({
                  description:
                    "The encryption mode of the SSID. It can be set to ('wpa', 'wpa-eap'). With 'wpa' mode, the authMode should be 'psk' and with 'wpa-eap' the authMode should be '8021x-radius'",
                })
                .exactOptional(),
              psk: z
                .string()
                .meta({ description: 'The pre-shared key of the SSID.' })
                .exactOptional(),
            })
            .meta({ description: 'The details of the SSID config.' })
            .exactOptional(),
          identity: z
            .object({
              username: z
                .string()
                .meta({ description: 'The username of the identity.' })
                .exactOptional(),
              password: z
                .string()
                .meta({ description: 'The password of the identity.' })
                .exactOptional(),
            })
            .meta({
              description:
                'The identity of the wireless profile. Required for creating wireless profiles in 8021x-radius auth mode.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'wireless profile A',
              ssid: {
                name: 'ssid test',
                authMode: '8021x-radius',
                encryptionMode: 'wpa-eap',
                psk: 'sampleKey',
              },
              identity: { username: 'identityname', password: 'password123' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    sValidator('param', z.object({ networkId: z.string(), wirelessProfileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/campusGateway/clusters',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the new cluster' }),
          uplinks: z
            .array(
              z.object({
                interface: z
                  .string()
                  .meta({ description: 'Interface identifier, should be set to man1' }),
                vlan: z.int().meta({ description: 'VLAN ID of the interface' }),
                addresses: z
                  .array(
                    z.object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({ description: 'Assignment mode of the interface' }),
                      protocol: z
                        .literal('ipv4')
                        .meta({
                          description: 'Protocol of the interface when assignment mode is static',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description: 'Gateway of the interface when assignment mode is static',
                        })
                        .exactOptional(),
                      subnetMask: z
                        .string()
                        .meta({
                          description:
                            'Subnet mask of the interface when assignment mode is static',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Addresses of the interface' }),
              }),
            )
            .meta({ description: 'Uplink interface settings of the cluster' }),
          tunnels: z
            .array(
              z.object({
                uplink: z
                  .object({
                    interface: z.string().meta({ description: 'Uplink interface identifier' }),
                  })
                  .meta({ description: 'Uplink interface details if uplink is reused as tunnel' })
                  .exactOptional(),
                interface: z
                  .string()
                  .meta({
                    description:
                      "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
                  })
                  .exactOptional(),
                vlan: z.int().meta({ description: 'VLAN ID of the interface' }).exactOptional(),
                addresses: z
                  .array(
                    z.object({
                      protocol: z
                        .literal('ipv4')
                        .meta({ description: 'Protocol of the interface' }),
                      gateway: z.string().meta({ description: 'Gateway of the interface' }),
                      subnetMask: z.string().meta({ description: 'Subnet mask of the interface' }),
                    }),
                  )
                  .meta({ description: 'Addresses of the interface' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
            }),
          nameservers: z
            .object({
              addresses: z.array(z.string()).meta({ description: 'Addresses of the nameservers' }),
            })
            .meta({ description: 'Nameservers of the cluster' }),
          portChannels: z
            .array(
              z.object({
                name: z.string().meta({ description: 'Name of the port channel' }),
                vlan: z.int().meta({ description: 'VLAN ID of the port channel' }),
                allowedVlans: z.string().meta({ description: 'Allowed VLANs of the port channel' }),
              }),
            )
            .meta({ description: 'Port channel settings of the cluster' }),
          devices: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Serial of the device' }),
                uplinks: z
                  .array(
                    z.object({
                      interface: z.string().meta({ description: 'Uplink interface name' }),
                      addresses: z
                        .array(
                          z.object({
                            protocol: z
                              .literal('ipv4')
                              .meta({ description: 'Protocol of the interface' }),
                            address: z
                              .string()
                              .meta({ description: 'IP address of the interface' }),
                          }),
                        )
                        .meta({ description: 'Uplink IP addresses of the device' }),
                    }),
                  )
                  .meta({
                    description:
                      'Uplink settings of the device when uplink assignment mode of cluster is static',
                  })
                  .exactOptional(),
                tunnels: z
                  .array(
                    z.object({
                      interface: z.string().meta({ description: 'Tunnel interface name' }),
                      addresses: z
                        .array(
                          z.object({
                            protocol: z
                              .literal('ipv4')
                              .meta({ description: 'Protocol of the interface' }),
                            address: z
                              .string()
                              .meta({ description: 'IP address of the interface' }),
                          }),
                        )
                        .meta({ description: 'Tunnel IP addresses of the device' }),
                    }),
                  )
                  .meta({
                    description:
                      'Tunnel settings of the device when tunnel interface of cluster is specified',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Devices to be added to the cluster' })
            .exactOptional(),
          notes: z
            .string()
            .meta({ description: 'Notes about cluster with max size of 511 characters allowed' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'North Campus',
              uplinks: [
                {
                  interface: 'man1',
                  vlan: 5,
                  addresses: [
                    {
                      assignmentMode: 'static',
                      protocol: 'ipv4',
                      gateway: '1.2.3.5',
                      subnetMask: '255.255.255.0',
                    },
                  ],
                },
              ],
              tunnels: [
                {
                  uplink: { interface: 'man1' },
                  interface: 'tun1',
                  vlan: 6,
                  addresses: [
                    { protocol: 'ipv4', gateway: '2.3.5.6', subnetMask: '255.255.255.0' },
                  ],
                },
              ],
              nameservers: { addresses: ['8.8.8.8', '8.8.4.4'] },
              portChannels: [{ name: 'Port-channel1', vlan: 25, allowedVlans: '10-20' }],
              devices: [
                {
                  serial: 'Q234-ABCD-0001',
                  uplinks: [
                    { interface: 'man1', addresses: [{ protocol: 'ipv4', address: '5.1.2.3' }] },
                  ],
                  tunnels: [
                    { interface: 'tun1', addresses: [{ protocol: 'ipv4', address: '6.2.6.7' }] },
                  ],
                },
              ],
              notes: 'This cluster is for New York Office',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/campusGateway/clusters/:clusterId',
    sValidator('param', z.object({ networkId: z.string(), clusterId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the cluster' }).exactOptional(),
          uplinks: z
            .array(
              z.object({
                interface: z
                  .string()
                  .meta({ description: 'Interface identifier, should be set to man1' }),
                vlan: z.int().meta({ description: 'VLAN ID of the interface' }).exactOptional(),
                addresses: z
                  .array(
                    z.object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({ description: 'Assignment mode of the interface' })
                        .exactOptional(),
                      protocol: z
                        .literal('ipv4')
                        .meta({
                          description: 'Protocol of the interface when assignmentMode is static',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description: 'Gateway of the interface when assignmentMode is static',
                        })
                        .exactOptional(),
                      subnetMask: z
                        .string()
                        .meta({
                          description: 'Subnet mask of the interface when assignmentMode is static',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Addresses of the interface' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Uplink interface settings of the cluster' })
            .exactOptional(),
          tunnels: z
            .array(
              z.object({
                uplink: z
                  .object({
                    interface: z.string().meta({ description: 'Uplink interface identifier' }),
                  })
                  .meta({ description: 'Uplink interface details if uplink is reused as tunnel' })
                  .exactOptional(),
                interface: z
                  .string()
                  .meta({
                    description:
                      "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
                  })
                  .exactOptional(),
                vlan: z.int().meta({ description: 'VLAN ID of the interface' }).exactOptional(),
                addresses: z
                  .array(
                    z.object({
                      protocol: z
                        .literal('ipv4')
                        .meta({ description: 'Protocol of the interface' })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({ description: 'Gateway of the interface' })
                        .exactOptional(),
                      subnetMask: z
                        .string()
                        .meta({ description: 'Subnet mask of the interface' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Addresses of the interface' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
            })
            .exactOptional(),
          nameservers: z
            .object({
              addresses: z
                .array(z.string())
                .meta({ description: 'Addresses of the nameservers' })
                .exactOptional(),
            })
            .meta({ description: 'Nameservers of the cluster' })
            .exactOptional(),
          portChannels: z
            .array(
              z.object({
                name: z.string().meta({ description: 'Name of the port channel' }),
                vlan: z.int().meta({ description: 'VLAN ID of the port channel' }).exactOptional(),
                allowedVlans: z
                  .string()
                  .meta({ description: 'Allowed VLANs of the port channel' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Port channel settings of the cluster' })
            .exactOptional(),
          devices: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Serial of the device' }),
                uplinks: z
                  .array(
                    z.object({
                      interface: z.string().meta({ description: 'Uplink interface name' }),
                      addresses: z
                        .array(
                          z.object({
                            protocol: z
                              .literal('ipv4')
                              .meta({ description: 'Protocol of the interface' })
                              .exactOptional(),
                            address: z
                              .string()
                              .meta({ description: 'IP address of the interface' }),
                          }),
                        )
                        .meta({ description: 'Uplink IP addresses of the device' }),
                    }),
                  )
                  .meta({
                    description:
                      'Uplink settings of the device when uplink assignment mode of cluster is static',
                  })
                  .exactOptional(),
                tunnels: z
                  .array(
                    z.object({
                      interface: z.string().meta({ description: 'Tunnel interface name' }),
                      addresses: z
                        .array(
                          z.object({
                            protocol: z
                              .literal('ipv4')
                              .meta({ description: 'Protocol of the interface' })
                              .exactOptional(),
                            address: z
                              .string()
                              .meta({ description: 'IP address of the interface' }),
                          }),
                        )
                        .meta({ description: 'Tunnel IP addresses of the device' }),
                    }),
                  )
                  .meta({
                    description:
                      'Tunnel settings of the device when tunnel interface of cluster is specified',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Devices in the cluster' })
            .exactOptional(),
          notes: z
            .string()
            .meta({ description: 'Notes about cluster with max size of 511 characters allowed' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'North Campus',
              uplinks: [
                {
                  interface: 'man1',
                  vlan: 5,
                  addresses: [
                    {
                      assignmentMode: 'static',
                      protocol: 'ipv4',
                      gateway: '1.2.3.5',
                      subnetMask: '255.255.255.0',
                    },
                  ],
                },
              ],
              tunnels: [
                {
                  uplink: { interface: 'man1' },
                  interface: 'tun1',
                  vlan: 6,
                  addresses: [
                    { protocol: 'ipv4', gateway: '2.3.5.6', subnetMask: '255.255.255.0' },
                  ],
                },
              ],
              nameservers: { addresses: ['8.8.8.8', '8.8.4.4'] },
              portChannels: [{ name: 'Port-channel1', vlan: 25, allowedVlans: '10-20' }],
              devices: [
                {
                  serial: 'Q234-ABCD-0001',
                  uplinks: [
                    { interface: 'man1', addresses: [{ protocol: 'ipv4', address: '5.1.2.3' }] },
                  ],
                  tunnels: [
                    { interface: 'tun1', addresses: [{ protocol: 'ipv4', address: '6.2.6.7' }] },
                  ],
                },
              ],
              notes: 'This cluster is for New York Office',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/campusGateway/clusters/:clusterId',
    sValidator('param', z.object({ networkId: z.string(), clusterId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/campusGateway/ssids/:number/mdns',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'If true, mDNS gateway is enabled for this SSID and cluster.' })
            .exactOptional(),
          rules: z
            .array(
              z.object({
                services: z
                  .array(z.string())
                  .meta({
                    description:
                      'Keys of predefined or custom mDNS services available to this network',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of mDNS forwarding rules.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true, rules: [{ services: ['airplay'] }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularGateway/connectivityMonitoringDestinations',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularGateway/connectivityMonitoringDestinations',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          destinations: z
            .array(
              z.object({
                ip: z.string().meta({ description: 'The IP address to test connectivity with' }),
                description: z
                  .string()
                  .nullable()
                  .default('')
                  .meta({
                    description:
                      'Description of the testing destination. Optional, defaults to an empty string',
                  })
                  .exactOptional(),
                default: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'Boolean indicating whether this is the default testing destination (true) or not (false). Defaults to false. Only one default is allowed',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The list of connectivity monitoring destinations' })
            .exactOptional(),
        })
        .meta({
          examples: [{ destinations: [{ ip: '1.2.3.4', description: 'Google', default: false }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularGateway/dhcp',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularGateway/dhcp',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          dhcpLeaseTime: z
            .string()
            .meta({
              description:
                "DHCP Lease time for all MG of the network. Possible values are '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'.",
            })
            .exactOptional(),
          dnsNameservers: z
            .string()
            .meta({
              description:
                "DNS name servers mode for all MG of the network. Possible values are: 'upstream_dns', 'google_dns', 'opendns', 'custom'.",
            })
            .exactOptional(),
          dnsCustomNameservers: z
            .array(z.string())
            .meta({
              description:
                "list of fixed IPs representing the the DNS Name servers when the mode is 'custom'",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              dhcpLeaseTime: '1 hour',
              dnsNameservers: 'custom',
              dnsCustomNameservers: ['172.16.2.111', '172.16.2.30'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularGateway/subnetPool',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularGateway/subnetPool',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mask: z
            .int()
            .meta({ description: 'Mask used for the subnet of all MGs in  this network.' })
            .exactOptional(),
          cidr: z
            .string()
            .meta({
              description:
                'CIDR of the pool of subnets. Each MG in this network will automatically pick a subnet from this pool.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ mask: 24, cidr: '192.168.0.0/16' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularGateway/uplink',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularGateway/uplink',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          bandwidthLimits: z
            .object({
              limitUp: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The maximum upload limit (integer, in Kbps). null indicates no limit',
                })
                .exactOptional(),
              limitDown: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The maximum download limit (integer, in Kbps). null indicates no limit',
                })
                .exactOptional(),
            })
            .meta({ description: "The bandwidth settings for the 'cellular' uplink" })
            .exactOptional(),
        })
        .meta({ examples: [{ bandwidthLimits: { limitUp: 1000000, limitDown: 1000000 } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Offline', 'Online'])),
          )
          .exactOptional(),
        ip: z.string().exactOptional(),
        ip6: z.string().exactOptional(),
        ip6Local: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        os: z.string().exactOptional(),
        pskGroup: z.string().exactOptional(),
        description: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        namedVlan: z.string().exactOptional(),
        recentDeviceConnections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Wired', 'Wireless'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/applicationUsage',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        clients: z.string(),
        ssidNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/bandwidthUsageHistory',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/overview',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/clients/provision',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          clients: z
            .array(
              z.object({
                mac: z.string().meta({ description: 'The MAC address of the client. Required.' }),
                name: z
                  .string()
                  .meta({
                    description: 'The display name for the client. Optional. Limited to 255 bytes.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The array of clients to provision' }),
          devicePolicy: z
            .enum(['Allowed', 'Blocked', 'Group policy', 'Normal', 'Per connection'])
            .meta({
              description:
                "The policy to apply to the specified client. Can be 'Group policy', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
            }),
          groupPolicyId: z
            .string()
            .meta({
              description:
                'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            })
            .exactOptional(),
          policiesBySecurityAppliance: z
            .object({
              devicePolicy: z
                .enum(['Allowed', 'Blocked', 'Normal'])
                .meta({
                  description:
                    "The policy to apply to the specified client. Can be 'Allowed', 'Blocked' or 'Normal'. Required.",
                }),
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
                    .enum(['Allowed', 'Blocked', 'Group policy', 'Normal'])
                    .meta({
                      description:
                        "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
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
              clients: [{ mac: '00:11:22:33:44:55', name: "Miles's phone" }],
              devicePolicy: 'Group policy',
              groupPolicyId: '101',
              policiesBySecurityAppliance: { devicePolicy: 'Normal' },
              policiesBySsid: {
                '0': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '1': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '2': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '3': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '4': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '5': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '6': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '7': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '8': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '9': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '10': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '11': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '12': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '13': { devicePolicy: 'Group policy', groupPolicyId: '101' },
                '14': { devicePolicy: 'Group policy', groupPolicyId: '101' },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/usageHistories',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        clients: z.string(),
        ssidNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/policy',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/policy',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    sValidator(
      'json',
      z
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
                "[Optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ devicePolicy: 'Different policies by SSID', groupPolicyId: '101' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    sValidator(
      'json',
      z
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
        .meta({
          examples: [
            {
              ssids: {
                '0': { isAuthorized: true },
                '1': { isAuthorized: true },
                '2': { isAuthorized: true },
                '3': { isAuthorized: true },
                '4': { isAuthorized: true },
                '5': { isAuthorized: true },
                '6': { isAuthorized: true },
                '7': { isAuthorized: true },
                '8': { isAuthorized: true },
                '9': { isAuthorized: true },
                '10': { isAuthorized: true },
                '11': { isAuthorized: true },
                '12': { isAuthorized: true },
                '13': { isAuthorized: true },
                '14': { isAuthorized: true },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/trafficHistory',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/usageHistory',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/claim',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator('query', z.object({ addAtomically: z.stringbool().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          serials: z
            .array(z.string())
            .meta({ description: 'A list of serials of devices to claim' }),
          detailsByDevice: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({ description: 'The serial of the device these details relate to' }),
                details: z
                  .array(
                    z.object({
                      name: z.string().meta({ description: 'Name of device detail' }),
                      value: z
                        .string()
                        .meta({ description: 'Value of device detail' })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'An array of details. Supported list\n        of details includes: "device mode", "username", "password", "enable password", "ap mapping type" and\n        "ap network id". For onboarding into hybrid mode, the value of the device mode detail must be "monitored"',
                  }),
              }),
            )
            .meta({
              description:
                'Optional details for claimed devices (currently only used for Catalyst devices)',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
              detailsByDevice: [
                { serial: 'Q234-ABCD-5678', details: [{ name: 'username', value: 'milesmeraki' }] },
              ],
              addAtomically: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/claim/vmx',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          size: z
            .enum(['100', 'large', 'medium', 'small', 'xlarge'])
            .meta({
              description:
                'The size of the vMX you claim. It can be one of: small, medium, large, xlarge, 100',
            }),
        })
        .meta({ examples: [{ size: 'small' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/remove',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({ serial: z.string().meta({ description: 'The serial of a device' }) })
        .meta({ examples: [{ serial: 'Q234-ABCD-5678' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/devices/syslog/servers',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          servers: z
            .array(
              z.object({
                host: z
                  .string()
                  .meta({ description: 'The IP address or FQDN of the syslog server' }),
                port: z.int().meta({ description: 'The port of the syslog server' }),
                roles: z
                  .array(z.string())
                  .meta({
                    description:
                      'A list of roles for the syslog server, specific to Product Type. Options can be found by querying GET api/v1/organizations/:id/devices/syslog/servers/roles/byNetwork and using the value property. Maximum array size is limited by the number of unique roles, which is about 10',
                  }),
                transportProtocol: z
                  .enum(['TCP', 'UDP'])
                  .meta({
                    description: 'The transport protocol for the syslog server, defaults to UDP',
                  })
                  .exactOptional(),
                encryption: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({
                        description:
                          'When true, traffic will be encrypted to the syslog server. Defaults to false',
                      })
                      .exactOptional(),
                    certificate: z
                      .object({
                        id: z
                          .string()
                          .meta({
                            description:
                              'The ID of the certificate for encryption with the syslog server',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The certificate for encryption with the syslog server',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Encryption settings for the syslog server' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'A list of the syslog servers for this network; suggested maximum array size is 10',
            }),
        })
        .meta({
          examples: [
            {
              servers: [
                {
                  host: '1.2.3.4',
                  port: 443,
                  roles: ['wirelessEventLog', 'applianceUrlLog'],
                  transportProtocol: 'UDP',
                  encryption: { enabled: true, certificate: { id: '1637' } },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        productType: z
          .enum([
            'appliance',
            'camera',
            'campusGateway',
            'cellularGateway',
            'secureConnect',
            'switch',
            'systemsManager',
            'wireless',
            'wirelessController',
          ])
          .exactOptional(),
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
        eventDetails: z.string().exactOptional(),
        eventSeverity: z.string().exactOptional(),
        isCatalyst: z.stringbool().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events/eventTypes',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firmwareUpgrades',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          upgradeWindow: z
            .object({
              dayOfWeek: z
                .enum([
                  'fri',
                  'friday',
                  'mon',
                  'monday',
                  'sat',
                  'saturday',
                  'sun',
                  'sunday',
                  'thu',
                  'thursday',
                  'tue',
                  'tuesday',
                  'wed',
                  'wednesday',
                ])
                .meta({ description: 'Day of the week' }),
              hourOfDay: z
                .enum([
                  '0:00',
                  '10:00',
                  '11:00',
                  '12:00',
                  '13:00',
                  '14:00',
                  '15:00',
                  '16:00',
                  '17:00',
                  '18:00',
                  '19:00',
                  '1:00',
                  '20:00',
                  '21:00',
                  '22:00',
                  '23:00',
                  '2:00',
                  '3:00',
                  '4:00',
                  '5:00',
                  '6:00',
                  '7:00',
                  '8:00',
                  '9:00',
                ])
                .meta({ description: 'Hour of the day' }),
            })
            .meta({ description: 'Upgrade window for devices in network' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: 'The timezone for the network' })
            .exactOptional(),
          products: z
            .object({
              wireless: z
                .object({
                  nextUpgrade: z
                    .object({
                      strategy: z
                        .enum(['minimizeClientDowntime', 'minimizeUpgradeTime'])
                        .meta({
                          description:
                            'The strategy that network devices will use to perform the upgrade. If unspecified, the scheduled upgrade will use the default strategy for the network.',
                        })
                        .exactOptional(),
                      predownload: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the network devices will predownload the firmware image in advance of the actual upgrade',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Predownload settings for the firmware upgrade' })
                        .exactOptional(),
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              appliance: z
                .object({
                  nextUpgrade: z
                    .object({
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              switch: z
                .object({
                  nextUpgrade: z
                    .object({
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              camera: z
                .object({
                  nextUpgrade: z
                    .object({
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              cellularGateway: z
                .object({
                  nextUpgrade: z
                    .object({
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              sensor: z
                .object({
                  nextUpgrade: z
                    .object({
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              wirelessController: z
                .object({
                  nextUpgrade: z
                    .object({
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              campusGateway: z
                .object({
                  nextUpgrade: z
                    .object({
                      strategy: z
                        .enum(['minimizeClientDowntime', 'minimizeUpgradeTime'])
                        .meta({
                          description:
                            'The strategy that network devices will use to perform the upgrade. If unspecified, the scheduled upgrade will use the default strategy for the network.',
                        })
                        .exactOptional(),
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              secureConnect: z
                .object({
                  nextUpgrade: z
                    .object({
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
              switchCatalyst: z
                .object({
                  nextUpgrade: z
                    .object({
                      time: z
                        .string()
                        .meta({ description: 'The time of the last successful upgrade' })
                        .exactOptional(),
                      toVersion: z
                        .object({
                          id: z.string().meta({ description: 'The version ID' }).exactOptional(),
                        })
                        .meta({ description: 'The version to be updated to' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pending firmware upgrade if it exists' })
                    .exactOptional(),
                  participateInNextBetaRelease: z
                    .boolean()
                    .meta({ description: 'Whether or not the network wants beta firmware' })
                    .exactOptional(),
                })
                .meta({ description: 'The network device to be updated' })
                .exactOptional(),
            })
            .meta({ description: 'Contains information about the network to update' })
            .exactOptional(),
          featureLossAcknowledgements: z
            .array(
              z.object({
                networkId: z
                  .string()
                  .meta({
                    description:
                      'The network ID to acknowledge the failing check for. Must refer to a node group.',
                  }),
                productType: z
                  .enum([
                    'appliance',
                    'camera',
                    'campusGateway',
                    'cellularGateway',
                    'secureConnect',
                    'sensor',
                    'switch',
                    'systemsManager',
                    'wireless',
                    'wirelessController',
                  ])
                  .meta({
                    description:
                      'The product type within the given network to acknowledge feature loss for (if the network is a combined network). Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, sensor, wirelessController, campusGateway, and secureConnect.',
                  })
                  .exactOptional(),
                removedFeatureCheckNames: z
                  .array(z.literal('snmp-auth-and-privacy-check'))
                  .meta({ description: 'The names of the removed feature checks to acknowledge.' }),
              }),
            )
            .meta({
              description:
                'Acknowledges the target version has removed certain features that the network is currently using.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              upgradeWindow: { dayOfWeek: 'sun', hourOfDay: '4:00' },
              timezone: 'America/Los_Angeles',
              products: {
                wireless: {
                  nextUpgrade: {
                    strategy: 'minimizeUpgradeTime',
                    predownload: { enabled: false },
                    time: '2019-03-17T17:22:52Z',
                    toVersion: { id: '1000' },
                  },
                  participateInNextBetaRelease: false,
                },
                appliance: {
                  nextUpgrade: { time: '2019-03-17T17:22:52Z', toVersion: { id: '1001' } },
                  participateInNextBetaRelease: false,
                },
                switch: {
                  nextUpgrade: { time: '2019-03-17T17:22:52Z', toVersion: { id: '1002' } },
                  participateInNextBetaRelease: false,
                },
                camera: {
                  nextUpgrade: { time: '2019-03-17T17:22:52Z', toVersion: { id: '1003' } },
                  participateInNextBetaRelease: false,
                },
                cellularGateway: {
                  nextUpgrade: { time: '2019-03-17T17:22:52Z', toVersion: { id: '1004' } },
                  participateInNextBetaRelease: false,
                },
                sensor: {
                  nextUpgrade: { time: '2019-03-17T17:22:52Z', toVersion: { id: '1005' } },
                  participateInNextBetaRelease: false,
                },
                wirelessController: {
                  nextUpgrade: { time: '2019-03-17T17:22:52Z', toVersion: { id: '1006' } },
                  participateInNextBetaRelease: false,
                },
                campusGateway: {
                  nextUpgrade: {
                    strategy: 'minimizeUpgradeTime',
                    time: '2019-03-17T17:22:52Z',
                    toVersion: { id: '1007' },
                  },
                  participateInNextBetaRelease: false,
                },
                secureConnect: {
                  nextUpgrade: { time: '2019-03-17T17:22:52Z', toVersion: { id: '1008' } },
                  participateInNextBetaRelease: false,
                },
                switchCatalyst: {
                  nextUpgrade: { time: '2019-03-17T17:22:52Z', toVersion: { id: '1234' } },
                  participateInNextBetaRelease: false,
                },
              },
              featureLossAcknowledgements: [
                {
                  networkId: 'N_1234',
                  productType: 'wireless',
                  removedFeatureCheckNames: ['snmp-auth-and-privacy-check'],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/rollbacks',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          product: z
            .enum([
              'appliance',
              'camera',
              'campusGateway',
              'cellularGateway',
              'secureConnect',
              'switch',
              'switchCatalyst',
              'wireless',
              'wirelessController',
            ])
            .meta({
              description: 'Product type to rollback (if the network is a combined network)',
            })
            .exactOptional(),
          time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Scheduled time for the rollback' })
            .exactOptional(),
          reasons: z
            .array(
              z.object({
                category: z
                  .enum([
                    'broke old features',
                    'other',
                    'performance',
                    'stability',
                    'testing',
                    'unifying networks versions',
                  ])
                  .meta({ description: 'Reason for the rollback' }),
                comment: z.string().meta({ description: 'Additional comment about the rollback' }),
              }),
            )
            .meta({ description: 'Reasons for the rollback' }),
          toVersion: z
            .object({ id: z.string().meta({ description: 'The version ID' }).exactOptional() })
            .meta({
              description: 'Version to downgrade to (if the network has firmware flexibility)',
            })
            .exactOptional(),
          predownload: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the network devices will predownload the firmware image in advance of the actual upgrade. Only applies to wireless devices running MR 32 or higher.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Predownload settings for the firmware upgrade' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              product: 'switch',
              time: '2020-10-21T02:00:00Z',
              reasons: [
                { category: 'performance', comment: 'Network was slower with the upgrade' },
              ],
              toVersion: { id: '7857' },
              predownload: { enabled: false },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          products: z
            .object({
              switchCatalyst: z
                .object({
                  nextUpgrade: z
                    .object({})
                    .meta({ description: 'Settings for the next switch Catalyst upgrade' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for the switch Catalyst network being upgraded' })
                .exactOptional(),
            })
            .meta({ description: 'Contains firmware upgrade settings' })
            .exactOptional(),
          stages: z
            .array(
              z.object({
                group: z
                  .object({
                    id: z.string().meta({ description: 'ID of the Staged Upgrade Group' }),
                  })
                  .meta({ description: 'The Staged Upgrade Group containing the name and ID' })
                  .exactOptional(),
                milestones: z
                  .object({
                    scheduledFor: z
                      .string()
                      .meta({
                        description:
                          'The start time of the staged upgrade stage. (In ISO-8601 format, in the time zone of the network.)',
                      }),
                  })
                  .meta({ description: 'The Staged Upgrade Milestones for the specific stage' })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'All firmware upgrade stages in the network with their start time.',
            }),
        })
        .meta({
          examples: [
            {
              products: { switchCatalyst: {} },
              stages: [
                { group: { id: '1234' }, milestones: { scheduledFor: '2018-02-11T00:00:00Z' } },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          products: z
            .object({
              switch: z
                .object({
                  nextUpgrade: z
                    .object({
                      toVersion: z
                        .object({ id: z.string().meta({ description: 'The version ID' }) })
                        .meta({ description: 'The version to be updated to for switch devices' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The next upgrade version for the switch network' })
                    .exactOptional(),
                })
                .meta({ description: 'Version information for the switch network being upgraded' })
                .exactOptional(),
              switchCatalyst: z
                .object({
                  nextUpgrade: z
                    .object({
                      toVersion: z
                        .object({ id: z.string().meta({ description: 'The version ID' }) })
                        .meta({
                          description: 'The version to be updated to for switch Catalyst devices',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The next upgrade version for the switch network' })
                    .exactOptional(),
                })
                .meta({ description: 'Version information for the switch network being upgraded' })
                .exactOptional(),
            })
            .meta({ description: 'Contains firmware upgrade version information' })
            .exactOptional(),
          stages: z
            .array(
              z.object({
                group: z
                  .object({
                    id: z.string().meta({ description: 'ID of the Staged Upgrade Group' }),
                  })
                  .meta({ description: 'The Staged Upgrade Group containing the name and ID' })
                  .exactOptional(),
                milestones: z
                  .object({
                    scheduledFor: z
                      .string()
                      .meta({
                        description:
                          'The start time of the staged upgrade stage. (In ISO-8601 format, in the time zone of the network.)',
                      }),
                  })
                  .meta({ description: 'The Staged Upgrade Milestones for the specific stage' })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'All firmware upgrade stages in the network with their start time.',
            }),
        })
        .meta({
          examples: [
            {
              products: {
                switch: { nextUpgrade: { toVersion: { id: '1234' } } },
                switchCatalyst: { nextUpgrade: { toVersion: { id: '4321' } } },
              },
              stages: [
                { group: { id: '1234' }, milestones: { scheduledFor: '2018-02-11T00:00:00Z' } },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events/defer',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events/rollbacks',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          stages: z
            .array(
              z.object({
                group: z
                  .object({
                    id: z.string().meta({ description: 'ID of the Staged Upgrade Group' }),
                  })
                  .meta({ description: 'The Staged Upgrade Group containing the name and ID' })
                  .exactOptional(),
                milestones: z
                  .object({
                    scheduledFor: z
                      .string()
                      .meta({
                        description:
                          'The start time of the staged upgrade stage. (In ISO-8601 format, in the time zone of the network.)',
                      }),
                  })
                  .meta({ description: 'The Staged Upgrade Milestones for the specific stage' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'All completed or in-progress stages in the network with their new start times. All pending stages will be canceled',
            }),
          reasons: z
            .array(
              z.object({
                category: z
                  .enum([
                    'broke old features',
                    'other',
                    'performance',
                    'stability',
                    'testing',
                    'unifying networks versions',
                  ])
                  .meta({ description: 'Reason for the rollback' }),
                comment: z.string().meta({ description: 'Additional comment about the rollback' }),
              }),
            )
            .meta({ description: 'The reason for rolling back the staged upgrade' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              stages: [
                { group: { id: '1234' }, milestones: { scheduledFor: '2018-02-11T00:00:00Z' } },
              ],
              reasons: [
                { category: 'performance', comment: 'Network was slower with the upgrade' },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/groups',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/groups',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description: 'Name of the Staged Upgrade Group. Length must be 1 to 255 characters',
            }),
          description: z
            .string()
            .meta({
              description:
                'Description of the Staged Upgrade Group. Length must be 1 to 255 characters',
            })
            .exactOptional(),
          isDefault: z
            .boolean()
            .meta({
              description:
                'Boolean indicating the default Group. Any device that does not have a group explicitly assigned will upgrade with this group',
            }),
          assignedDevices: z
            .object({
              devices: z
                .array(
                  z.object({
                    serial: z.string().meta({ description: 'Serial of the device' }),
                    name: z.string().meta({ description: 'Name of the device' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Data Array of Devices containing the name and serial' })
                .exactOptional(),
              switchStacks: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'ID of the Switch Stack' }),
                    name: z
                      .string()
                      .meta({ description: 'Name of the Switch Stack' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Data Array of Switch Stacks containing the name and id' })
                .exactOptional(),
            })
            .meta({ description: 'The devices and Switch Stacks assigned to the Group' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My Staged Upgrade Group',
              description: 'The description of the group',
              isDefault: false,
              assignedDevices: {
                devices: [{ serial: 'Q234-ABCD-5678', name: 'Device Name' }],
                switchStacks: [{ id: '1234', name: 'Stack Name' }],
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    sValidator('param', z.object({ networkId: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    sValidator('param', z.object({ networkId: z.string(), groupId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description: 'Name of the Staged Upgrade Group. Length must be 1 to 255 characters',
            }),
          description: z
            .string()
            .meta({
              description:
                'Description of the Staged Upgrade Group. Length must be 1 to 255 characters',
            })
            .exactOptional(),
          isDefault: z
            .boolean()
            .meta({
              description:
                'Boolean indicating the default Group. Any device that does not have a group explicitly assigned will upgrade with this group',
            }),
          assignedDevices: z
            .object({
              devices: z
                .array(
                  z.object({
                    serial: z.string().meta({ description: 'Serial of the device' }),
                    name: z.string().meta({ description: 'Name of the device' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Data Array of Devices containing the name and serial' })
                .exactOptional(),
              switchStacks: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'ID of the Switch Stack' }),
                    name: z
                      .string()
                      .meta({ description: 'Name of the Switch Stack' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Data Array of Switch Stacks containing the name and id' })
                .exactOptional(),
            })
            .meta({ description: 'The devices and Switch Stacks assigned to the Group' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My Staged Upgrade Group',
              description: 'The description of the group',
              isDefault: false,
              assignedDevices: {
                devices: [{ serial: 'Q234-ABCD-5678', name: 'Device Name' }],
                switchStacks: [{ id: '1234', name: 'Stack Name' }],
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    sValidator('param', z.object({ networkId: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/stages',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/stages',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          _json: z
            .array(
              z.object({
                group: z
                  .object({
                    id: z.string().meta({ description: 'ID of the Staged Upgrade Group' }),
                  })
                  .meta({ description: 'The Staged Upgrade Group' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of Staged Upgrade Groups' })
            .exactOptional(),
        })
        .meta({ examples: [{ _json: [{ group: { id: '1234' } }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of your floor plan.' }),
          center: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description:
                "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
            })
            .exactOptional(),
          bottomLeftCorner: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description:
                'The longitude and latitude of the bottom left corner of your floor plan.',
            })
            .exactOptional(),
          bottomRightCorner: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description:
                'The longitude and latitude of the bottom right corner of your floor plan.',
            })
            .exactOptional(),
          topLeftCorner: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description: 'The longitude and latitude of the top left corner of your floor plan.',
            })
            .exactOptional(),
          topRightCorner: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description: 'The longitude and latitude of the top right corner of your floor plan.',
            })
            .exactOptional(),
          floorNumber: z
            .float32()
            .meta({ description: 'The floor number of the floors within the building' })
            .exactOptional(),
          imageContents: z
            .string()
            .meta({
              description:
                'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
            }),
        })
        .meta({
          examples: [
            {
              name: 'HQ Floor Plan',
              center: { lat: 37.770040510499996, lng: -122.38714009525 },
              bottomLeftCorner: { lat: 37.770040510499996, lng: -122.38714009525 },
              bottomRightCorner: { lat: 37.770040510499996, lng: -122.38714009525 },
              topLeftCorner: { lat: 37.770040510499996, lng: -122.38714009525 },
              topRightCorner: { lat: 37.770040510499996, lng: -122.38714009525 },
              floorNumber: 5,
              imageContents: '2a9edd3f4ffd80130c647d13eacb59f3',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/batch',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          jobs: z
            .array(
              z.object({
                floorPlanId: z
                  .string()
                  .meta({ description: 'The ID of the floor plan to run auto locate for' }),
                refresh: z
                  .array(z.string())
                  .meta({
                    description:
                      "The types of location data that should be refreshed for this job. The list must either contain both 'gnss' and 'ranging' or be empty, as we currently only support refreshing both 'gnss' and 'ranging', or neither.",
                  })
                  .exactOptional(),
                scheduledAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Timestamp in ISO8601 format which indicates when the auto locate job should be run. If omitted, the auto locate job will start immediately.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The list of auto locate jobs to be scheduled. Up to 100 jobs can be provided in a request.',
            }),
        })
        .meta({
          examples: [
            {
              jobs: [
                {
                  floorPlanId: 'g_2176982374',
                  refresh: ['gnss', 'ranging'],
                  scheduledAt: '2018-02-11T00:00:00Z',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/cancel',
    sValidator('param', z.object({ networkId: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/publish',
    sValidator('param', z.object({ networkId: z.string(), jobId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          devices: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({ description: 'Serial for device to publish position for' }),
                lat: z.float32().min(-90).max(90).meta({ description: 'Latitude' }),
                lng: z.float32().min(-180).max(180).meta({ description: 'Longitude' }),
                autoLocate: z
                  .object({
                    isAnchor: z
                      .boolean()
                      .meta({
                        description:
                          "Whether or not this device's location should be saved as a user-defined anchor",
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The auto locate position for this device' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The list of devices to publish positions for' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              devices: [
                {
                  serial: 'Q234-ABCD-5678',
                  lat: 37.4180951010362,
                  lng: -122.098531723022,
                  autoLocate: { isAnchor: true },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/recalculate',
    sValidator('param', z.object({ networkId: z.string(), jobId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          devices: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Serial for device to update' }),
                autoLocate: z
                  .object({
                    isAnchor: z
                      .boolean()
                      .meta({
                        description:
                          'Whether or not this location should be saved as a user-defined anchor',
                      }),
                    lat: z
                      .float32()
                      .min(-90)
                      .max(90)
                      .meta({ description: 'Latitude' })
                      .exactOptional(),
                    lng: z
                      .float32()
                      .min(-180)
                      .max(180)
                      .meta({ description: 'Longitude' })
                      .exactOptional(),
                  })
                  .meta({ description: 'The auto locate position for this device' }),
              }),
            )
            .meta({ description: 'The list of devices to update anchor positions for' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              devices: [
                {
                  serial: 'Q234-ABCD-5678',
                  autoLocate: { isAnchor: true, lat: 37.4180951010362, lng: -122.098531723022 },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/devices/batchUpdate',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          assignments: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({
                    description: 'Serial of the device to change the floor plan assignment for',
                  }),
                floorPlan: z
                  .object({
                    id: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The ID of the floor plan to assign the device to, or null to unassign the device from its floor plan',
                      }),
                  })
                  .meta({ description: 'Floorplan to be assigned or unassigned' }),
              }),
            )
            .meta({
              description:
                'List of floorplan assignments to update. Up to 100 floor plan assignments can be provided in a request.',
            }),
        })
        .meta({
          examples: [
            { assignments: [{ serial: 'Q234-ABCD-5678', floorPlan: { id: 'g_2176982374' } }] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', z.object({ networkId: z.string(), floorPlanId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', z.object({ networkId: z.string(), floorPlanId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of your floor plan.' }).exactOptional(),
          center: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description:
                "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
            })
            .exactOptional(),
          bottomLeftCorner: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description:
                'The longitude and latitude of the bottom left corner of your floor plan.',
            })
            .exactOptional(),
          bottomRightCorner: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description:
                'The longitude and latitude of the bottom right corner of your floor plan.',
            })
            .exactOptional(),
          topLeftCorner: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description: 'The longitude and latitude of the top left corner of your floor plan.',
            })
            .exactOptional(),
          topRightCorner: z
            .object({
              lat: z.float32().meta({ description: 'Latitude' }),
              lng: z.float32().meta({ description: 'Longitude' }),
            })
            .meta({
              description: 'The longitude and latitude of the top right corner of your floor plan.',
            })
            .exactOptional(),
          floorNumber: z
            .float32()
            .meta({ description: 'The floor number of the floors within the building' })
            .exactOptional(),
          imageContents: z
            .string()
            .meta({
              description:
                "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'HQ Floor Plan',
              center: { lat: 37.770040510499996, lng: -122.38714009525 },
              bottomLeftCorner: { lat: 37.770040510499996, lng: -122.38714009525 },
              bottomRightCorner: { lat: 37.770040510499996, lng: -122.38714009525 },
              topLeftCorner: { lat: 37.770040510499996, lng: -122.38714009525 },
              topRightCorner: { lat: 37.770040510499996, lng: -122.38714009525 },
              floorNumber: 5,
              imageContents: '2a9edd3f4ffd80130c647d13eacb59f3',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', z.object({ networkId: z.string(), floorPlanId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/groupPolicies',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/groupPolicies',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name for your group policy. Required.' }),
          scheduling: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether scheduling is enabled (true) or disabled (false). Defaults to false. If true, the schedule objects for each day of the week (monday - sunday) are parsed.',
                })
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
            })
            .meta({
              description:
                '    The schedule for the group policy. Schedules are applied to days of the week.\n',
            })
            .exactOptional(),
          bandwidth: z
            .object({
              settings: z
                .enum(['custom', 'ignore', 'network default'])
                .meta({
                  description:
                    "How bandwidth limits are enforced. Can be 'network default', 'ignore' or 'custom'.",
                })
                .exactOptional(),
              bandwidthLimits: z
                .object({
                  limitUp: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                  limitDown: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "The bandwidth limits object, specifying upload and download speed for clients bound to the group policy. These are only enforced if 'settings' is set to 'custom'.",
                })
                .exactOptional(),
            })
            .meta({
              description: '    The bandwidth settings for clients bound to your group policy.\n',
            })
            .exactOptional(),
          firewallAndTrafficShaping: z
            .object({
              settings: z
                .enum(['custom', 'ignore', 'network default'])
                .meta({
                  description:
                    "How firewall and traffic shaping rules are enforced. Can be 'network default', 'ignore' or 'custom'.",
                })
                .exactOptional(),
              trafficShapingRules: z
                .array(
                  z.object({
                    definitions: z
                      .array(
                        z.object({
                          type: z
                            .enum([
                              'application',
                              'applicationCategory',
                              'host',
                              'ipRange',
                              'localNet',
                              'port',
                            ])
                            .meta({
                              description:
                                "The type of definition. Can be one of 'application', 'applicationCategory', 'host', 'port', 'ipRange' or 'localNet'.",
                            }),
                          value: z
                            .string()
                            .meta({
                              description:
                                '    If "type" is \'host\', \'port\', \'ipRange\' or \'localNet\', then "value" must be a string, matching either\n    a hostname (e.g. "somesite.com"), a port (e.g. 8080), or an IP range ("192.1.0.0",\n    "192.1.0.0/16", or "10.1.0.0/16:80"). \'localNet\' also supports CIDR notation, excluding\n    custom ports.\n     If "type" is \'application\' or \'applicationCategory\', then "value" must be an object\n    with the structure { "id": "meraki:layer7/..." }, where "id" is the application category or\n    application ID (for a list of IDs for your network, use the trafficShaping/applicationCategories\n    endpoint).\n',
                            }),
                        }),
                      )
                      .meta({
                        description:
                          '    A list of objects describing the definitions of your traffic shaping rule. At least one definition is required.\n',
                      }),
                    perClientBandwidthLimits: z
                      .object({
                        settings: z
                          .string()
                          .meta({
                            description:
                              "How bandwidth limits are applied by your rule. Can be one of 'network default', 'ignore' or 'custom'.",
                          })
                          .exactOptional(),
                        bandwidthLimits: z
                          .object({
                            limitUp: z
                              .int()
                              .meta({ description: 'The maximum upload limit (integer, in Kbps).' })
                              .exactOptional(),
                            limitDown: z
                              .int()
                              .meta({
                                description: 'The maximum download limit (integer, in Kbps).',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "The bandwidth limits object, specifying the upload ('limitUp') and download ('limitDown') speed in Kbps. These are only enforced if 'settings' is set to 'custom'.",
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          '    An object describing the bandwidth settings for your rule.\n',
                      })
                      .exactOptional(),
                    dscpTagValue: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "    The DSCP tag applied by your rule. null means 'Do not change DSCP tag'.\n    For a list of possible tag values, use the trafficShaping/dscpTaggingOptions endpoint.\n",
                      })
                      .exactOptional(),
                    pcpTagValue: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "    The PCP tag applied by your rule. Can be 0 (lowest priority) through 7 (highest priority).\n    null means 'Do not set PCP tag'.\n",
                      })
                      .exactOptional(),
                    priority: z
                      .string()
                      .meta({
                        description:
                          "    A string, indicating the priority level for packets bound to your rule.\n    Can be 'low', 'normal' or 'high'.\n",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '    An array of traffic shaping rules. Rules are applied in the order that\n    they are specified in. An empty list (or null) means no rules. Note that\n    you are allowed a maximum of 8 rules.\n',
                })
                .exactOptional(),
              l3FirewallRules: z
                .array(
                  z.object({
                    comment: z
                      .string()
                      .meta({ description: 'Description of the rule (optional)' })
                      .exactOptional(),
                    policy: z
                      .string()
                      .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
                    protocol: z
                      .string()
                      .meta({
                        description:
                          "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                      }),
                    destPort: z
                      .string()
                      .meta({
                        description:
                          "Destination port (integer in the range 1-65535), a port range (e.g. 8080-9090), or 'any'",
                      })
                      .exactOptional(),
                    destCidr: z
                      .string()
                      .meta({
                        description:
                          "Destination IP address (in IP or CIDR notation), a fully-qualified domain name (FQDN, if your network supports it) or 'any'.",
                      }),
                  }),
                )
                .meta({ description: 'An ordered array of the L3 firewall rules' })
                .exactOptional(),
              l7FirewallRules: z
                .array(
                  z.object({
                    policy: z
                      .literal('deny')
                      .meta({
                        description: "The policy applied to matching traffic. Must be 'deny'.",
                      })
                      .exactOptional(),
                    type: z
                      .enum(['application', 'applicationCategory', 'host', 'ipRange', 'port'])
                      .meta({
                        description:
                          "Type of the L7 Rule. Must be 'application', 'applicationCategory', 'host', 'port' or 'ipRange'",
                      })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({
                        description:
                          "The 'value' of what you want to block. If 'type' is 'host', 'port' or 'ipRange', 'value' must be a string matching either a hostname (e.g. somewhere.com), a port (e.g. 8080), or an IP range (e.g. 192.1.0.0/16). If 'type' is 'application' or 'applicationCategory', then 'value' must be an object with an ID for the application.",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'An ordered array of L7 firewall rules' })
                .exactOptional(),
            })
            .meta({
              description:
                '    The firewall and traffic shaping rules and settings for your policy.\n',
            })
            .exactOptional(),
          contentFiltering: z
            .object({
              allowedUrlPatterns: z
                .object({
                  settings: z
                    .enum(['append', 'network default', 'override'])
                    .meta({
                      description:
                        "How URL patterns are applied. Can be 'network default', 'append' or 'override'.",
                    })
                    .exactOptional(),
                  patterns: z
                    .array(z.string())
                    .meta({ description: 'A list of URL patterns that are allowed' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for allowed URL patterns' })
                .exactOptional(),
              blockedUrlPatterns: z
                .object({
                  settings: z
                    .enum(['append', 'network default', 'override'])
                    .meta({
                      description:
                        "How URL patterns are applied. Can be 'network default', 'append' or 'override'.",
                    })
                    .exactOptional(),
                  patterns: z
                    .array(z.string())
                    .meta({ description: 'A list of URL patterns that are blocked' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for blocked URL patterns' })
                .exactOptional(),
              blockedUrlCategories: z
                .object({
                  settings: z
                    .enum(['append', 'network default', 'override'])
                    .meta({
                      description:
                        "How URL categories are applied. Can be 'network default', 'append' or 'override'.",
                    })
                    .exactOptional(),
                  categories: z
                    .array(z.string())
                    .meta({ description: 'A list of URL categories to block' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for blocked URL categories' })
                .exactOptional(),
            })
            .meta({ description: 'The content filtering settings for your group policy' })
            .exactOptional(),
          splashAuthSettings: z
            .enum(['bypass', 'network default'])
            .meta({
              description:
                "Whether clients bound to your policy will bypass splash authorization or behave according to the network's rules. Can be one of 'network default' or 'bypass'. Only available if your network has a wireless configuration.",
            })
            .exactOptional(),
          vlanTagging: z
            .object({
              settings: z
                .enum(['custom', 'ignore', 'network default'])
                .meta({
                  description:
                    "How VLAN tagging is applied. Can be 'network default', 'ignore' or 'custom'.",
                })
                .exactOptional(),
              vlanId: z
                .string()
                .meta({
                  description:
                    "The ID of the vlan you want to tag. This only applies if 'settings' is set to 'custom'.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The VLAN tagging settings for your group policy. Only available if your network has a wireless configuration.',
            })
            .exactOptional(),
          bonjourForwarding: z
            .object({
              settings: z
                .enum(['custom', 'ignore', 'network default'])
                .meta({
                  description:
                    "How Bonjour rules are applied. Can be 'network default', 'ignore' or 'custom'.",
                })
                .exactOptional(),
              rules: z
                .array(
                  z.object({
                    description: z
                      .string()
                      .meta({
                        description: 'A description for your Bonjour forwarding rule. Optional.',
                      })
                      .exactOptional(),
                    vlanId: z
                      .string()
                      .meta({ description: 'The ID of the service VLAN. Required.' }),
                    services: z
                      .array(
                        z.enum([
                          'AFP',
                          'AirPlay',
                          'All Services',
                          'Apple screen share',
                          'BitTorrent',
                          'Chromecast',
                          'FTP',
                          'Printers',
                          'SSH',
                          'Samba',
                          'Scanners',
                          'Spotify',
                          'iChat',
                          'iTunes',
                        ]),
                      )
                      .meta({
                        description:
                          "A list of Bonjour services. At least one service must be specified. Available services are 'All Services', 'AFP', 'AirPlay', 'Apple screen share', 'BitTorrent', 'Chromecast', 'FTP', 'iChat', 'iTunes', 'Printers', 'Samba', 'Scanners', 'Spotify' and 'SSH'",
                      }),
                  }),
                )
                .meta({
                  description:
                    "A list of the Bonjour forwarding rules for your group policy. If 'settings' is set to 'custom', at least one rule must be specified.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The Bonjour settings for your group policy. Only valid if your network has a wireless configuration.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'No video streaming',
              scheduling: {
                enabled: true,
                monday: { active: true, from: '9:00', to: '17:00' },
                tuesday: { active: true, from: '9:00', to: '17:00' },
                wednesday: { active: true, from: '9:00', to: '17:00' },
                thursday: { active: true, from: '9:00', to: '17:00' },
                friday: { active: true, from: '9:00', to: '17:00' },
                saturday: { active: true, from: '9:00', to: '17:00' },
                sunday: { active: true, from: '9:00', to: '17:00' },
              },
              bandwidth: {
                settings: 'custom',
                bandwidthLimits: { limitUp: 1000000, limitDown: 1000000 },
              },
              firewallAndTrafficShaping: {
                settings: 'custom',
                trafficShapingRules: [
                  {
                    definitions: [{ type: 'host', value: 'google.com' }],
                    perClientBandwidthLimits: {
                      settings: 'custom',
                      bandwidthLimits: { limitUp: 1000000, limitDown: 1000000 },
                    },
                    dscpTagValue: 0,
                    pcpTagValue: 0,
                    priority: 'normal',
                  },
                ],
                l3FirewallRules: [
                  {
                    comment: 'Allow TCP traffic to subnet with HTTP servers.',
                    policy: 'allow',
                    protocol: 'tcp',
                    destPort: '443',
                    destCidr: '192.168.1.0/24',
                  },
                ],
                l7FirewallRules: [{ policy: 'deny', type: 'host', value: 'google.com' }],
              },
              contentFiltering: {
                allowedUrlPatterns: { settings: 'network default', patterns: [] },
                blockedUrlPatterns: {
                  settings: 'append',
                  patterns: ['http://www.example.com', 'http://www.betting.com'],
                },
                blockedUrlCategories: {
                  settings: 'override',
                  categories: [
                    'meraki:contentFiltering/category/1',
                    'meraki:contentFiltering/category/7',
                  ],
                },
              },
              splashAuthSettings: 'bypass',
              vlanTagging: { settings: 'custom', vlanId: '1' },
              bonjourForwarding: {
                settings: 'custom',
                rules: [
                  { description: 'A simple bonjour rule', vlanId: '1', services: ['All Services'] },
                ],
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    sValidator('param', z.object({ networkId: z.string(), groupPolicyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    sValidator('param', z.object({ networkId: z.string(), groupPolicyId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name for your group policy.' }).exactOptional(),
          scheduling: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether scheduling is enabled (true) or disabled (false). Defaults to false. If true, the schedule objects for each day of the week (monday - sunday) are parsed.',
                })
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
            })
            .meta({
              description:
                '    The schedule for the group policy. Schedules are applied to days of the week.\n',
            })
            .exactOptional(),
          bandwidth: z
            .object({
              settings: z
                .enum(['custom', 'ignore', 'network default'])
                .meta({
                  description:
                    "How bandwidth limits are enforced. Can be 'network default', 'ignore' or 'custom'.",
                })
                .exactOptional(),
              bandwidthLimits: z
                .object({
                  limitUp: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                  limitDown: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "The bandwidth limits object, specifying upload and download speed for clients bound to the group policy. These are only enforced if 'settings' is set to 'custom'.",
                })
                .exactOptional(),
            })
            .meta({
              description: '    The bandwidth settings for clients bound to your group policy.\n',
            })
            .exactOptional(),
          firewallAndTrafficShaping: z
            .object({
              settings: z
                .enum(['custom', 'ignore', 'network default'])
                .meta({
                  description:
                    "How firewall and traffic shaping rules are enforced. Can be 'network default', 'ignore' or 'custom'.",
                })
                .exactOptional(),
              trafficShapingRules: z
                .array(
                  z.object({
                    definitions: z
                      .array(
                        z.object({
                          type: z
                            .enum([
                              'application',
                              'applicationCategory',
                              'host',
                              'ipRange',
                              'localNet',
                              'port',
                            ])
                            .meta({
                              description:
                                "The type of definition. Can be one of 'application', 'applicationCategory', 'host', 'port', 'ipRange' or 'localNet'.",
                            }),
                          value: z
                            .string()
                            .meta({
                              description:
                                '    If "type" is \'host\', \'port\', \'ipRange\' or \'localNet\', then "value" must be a string, matching either\n    a hostname (e.g. "somesite.com"), a port (e.g. 8080), or an IP range ("192.1.0.0",\n    "192.1.0.0/16", or "10.1.0.0/16:80"). \'localNet\' also supports CIDR notation, excluding\n    custom ports.\n     If "type" is \'application\' or \'applicationCategory\', then "value" must be an object\n    with the structure { "id": "meraki:layer7/..." }, where "id" is the application category or\n    application ID (for a list of IDs for your network, use the trafficShaping/applicationCategories\n    endpoint).\n',
                            }),
                        }),
                      )
                      .meta({
                        description:
                          '    A list of objects describing the definitions of your traffic shaping rule. At least one definition is required.\n',
                      }),
                    perClientBandwidthLimits: z
                      .object({
                        settings: z
                          .string()
                          .meta({
                            description:
                              "How bandwidth limits are applied by your rule. Can be one of 'network default', 'ignore' or 'custom'.",
                          })
                          .exactOptional(),
                        bandwidthLimits: z
                          .object({
                            limitUp: z
                              .int()
                              .meta({ description: 'The maximum upload limit (integer, in Kbps).' })
                              .exactOptional(),
                            limitDown: z
                              .int()
                              .meta({
                                description: 'The maximum download limit (integer, in Kbps).',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "The bandwidth limits object, specifying the upload ('limitUp') and download ('limitDown') speed in Kbps. These are only enforced if 'settings' is set to 'custom'.",
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          '    An object describing the bandwidth settings for your rule.\n',
                      })
                      .exactOptional(),
                    dscpTagValue: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "    The DSCP tag applied by your rule. null means 'Do not change DSCP tag'.\n    For a list of possible tag values, use the trafficShaping/dscpTaggingOptions endpoint.\n",
                      })
                      .exactOptional(),
                    pcpTagValue: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "    The PCP tag applied by your rule. Can be 0 (lowest priority) through 7 (highest priority).\n    null means 'Do not set PCP tag'.\n",
                      })
                      .exactOptional(),
                    priority: z
                      .string()
                      .meta({
                        description:
                          "    A string, indicating the priority level for packets bound to your rule.\n    Can be 'low', 'normal' or 'high'.\n",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '    An array of traffic shaping rules. Rules are applied in the order that\n    they are specified in. An empty list (or null) means no rules. Note that\n    you are allowed a maximum of 8 rules.\n',
                })
                .exactOptional(),
              l3FirewallRules: z
                .array(
                  z.object({
                    comment: z
                      .string()
                      .meta({ description: 'Description of the rule (optional)' })
                      .exactOptional(),
                    policy: z
                      .string()
                      .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
                    protocol: z
                      .string()
                      .meta({
                        description:
                          "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                      }),
                    destPort: z
                      .string()
                      .meta({
                        description:
                          "Destination port (integer in the range 1-65535), a port range (e.g. 8080-9090), or 'any'",
                      })
                      .exactOptional(),
                    destCidr: z
                      .string()
                      .meta({
                        description:
                          "Destination IP address (in IP or CIDR notation), a fully-qualified domain name (FQDN, if your network supports it) or 'any'.",
                      }),
                  }),
                )
                .meta({ description: 'An ordered array of the L3 firewall rules' })
                .exactOptional(),
              l7FirewallRules: z
                .array(
                  z.object({
                    policy: z
                      .literal('deny')
                      .meta({
                        description: "The policy applied to matching traffic. Must be 'deny'.",
                      })
                      .exactOptional(),
                    type: z
                      .enum(['application', 'applicationCategory', 'host', 'ipRange', 'port'])
                      .meta({
                        description:
                          "Type of the L7 Rule. Must be 'application', 'applicationCategory', 'host', 'port' or 'ipRange'",
                      })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({
                        description:
                          "The 'value' of what you want to block. If 'type' is 'host', 'port' or 'ipRange', 'value' must be a string matching either a hostname (e.g. somewhere.com), a port (e.g. 8080), or an IP range (e.g. 192.1.0.0/16). If 'type' is 'application' or 'applicationCategory', then 'value' must be an object with an ID for the application.",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'An ordered array of L7 firewall rules' })
                .exactOptional(),
            })
            .meta({
              description:
                '    The firewall and traffic shaping rules and settings for your policy.\n',
            })
            .exactOptional(),
          contentFiltering: z
            .object({
              allowedUrlPatterns: z
                .object({
                  settings: z
                    .enum(['append', 'network default', 'override'])
                    .meta({
                      description:
                        "How URL patterns are applied. Can be 'network default', 'append' or 'override'.",
                    })
                    .exactOptional(),
                  patterns: z
                    .array(z.string())
                    .meta({ description: 'A list of URL patterns that are allowed' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for allowed URL patterns' })
                .exactOptional(),
              blockedUrlPatterns: z
                .object({
                  settings: z
                    .enum(['append', 'network default', 'override'])
                    .meta({
                      description:
                        "How URL patterns are applied. Can be 'network default', 'append' or 'override'.",
                    })
                    .exactOptional(),
                  patterns: z
                    .array(z.string())
                    .meta({ description: 'A list of URL patterns that are blocked' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for blocked URL patterns' })
                .exactOptional(),
              blockedUrlCategories: z
                .object({
                  settings: z
                    .enum(['append', 'network default', 'override'])
                    .meta({
                      description:
                        "How URL categories are applied. Can be 'network default', 'append' or 'override'.",
                    })
                    .exactOptional(),
                  categories: z
                    .array(z.string())
                    .meta({ description: 'A list of URL categories to block' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for blocked URL categories' })
                .exactOptional(),
            })
            .meta({ description: 'The content filtering settings for your group policy' })
            .exactOptional(),
          splashAuthSettings: z
            .enum(['bypass', 'network default'])
            .meta({
              description:
                "Whether clients bound to your policy will bypass splash authorization or behave according to the network's rules. Can be one of 'network default' or 'bypass'. Only available if your network has a wireless configuration.",
            })
            .exactOptional(),
          vlanTagging: z
            .object({
              settings: z
                .enum(['custom', 'ignore', 'network default'])
                .meta({
                  description:
                    "How VLAN tagging is applied. Can be 'network default', 'ignore' or 'custom'.",
                })
                .exactOptional(),
              vlanId: z
                .string()
                .meta({
                  description:
                    "The ID of the vlan you want to tag. This only applies if 'settings' is set to 'custom'.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The VLAN tagging settings for your group policy. Only available if your network has a wireless configuration.',
            })
            .exactOptional(),
          bonjourForwarding: z
            .object({
              settings: z
                .enum(['custom', 'ignore', 'network default'])
                .meta({
                  description:
                    "How Bonjour rules are applied. Can be 'network default', 'ignore' or 'custom'.",
                })
                .exactOptional(),
              rules: z
                .array(
                  z.object({
                    description: z
                      .string()
                      .meta({
                        description: 'A description for your Bonjour forwarding rule. Optional.',
                      })
                      .exactOptional(),
                    vlanId: z
                      .string()
                      .meta({ description: 'The ID of the service VLAN. Required.' }),
                    services: z
                      .array(
                        z.enum([
                          'AFP',
                          'AirPlay',
                          'All Services',
                          'Apple screen share',
                          'BitTorrent',
                          'Chromecast',
                          'FTP',
                          'Printers',
                          'SSH',
                          'Samba',
                          'Scanners',
                          'Spotify',
                          'iChat',
                          'iTunes',
                        ]),
                      )
                      .meta({
                        description:
                          "A list of Bonjour services. At least one service must be specified. Available services are 'All Services', 'AFP', 'AirPlay', 'Apple screen share', 'BitTorrent', 'Chromecast', 'FTP', 'iChat', 'iTunes', 'Printers', 'Samba', 'Scanners', 'Spotify' and 'SSH'",
                      }),
                  }),
                )
                .meta({
                  description:
                    "A list of the Bonjour forwarding rules for your group policy. If 'settings' is set to 'custom', at least one rule must be specified.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The Bonjour settings for your group policy. Only valid if your network has a wireless configuration.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'No video streaming',
              scheduling: {
                enabled: true,
                monday: { active: true, from: '9:00', to: '17:00' },
                tuesday: { active: true, from: '9:00', to: '17:00' },
                wednesday: { active: true, from: '9:00', to: '17:00' },
                thursday: { active: true, from: '9:00', to: '17:00' },
                friday: { active: true, from: '9:00', to: '17:00' },
                saturday: { active: true, from: '9:00', to: '17:00' },
                sunday: { active: true, from: '9:00', to: '17:00' },
              },
              bandwidth: {
                settings: 'custom',
                bandwidthLimits: { limitUp: 1000000, limitDown: 1000000 },
              },
              firewallAndTrafficShaping: {
                settings: 'custom',
                trafficShapingRules: [
                  {
                    definitions: [{ type: 'host', value: 'google.com' }],
                    perClientBandwidthLimits: {
                      settings: 'custom',
                      bandwidthLimits: { limitUp: 1000000, limitDown: 1000000 },
                    },
                    dscpTagValue: 0,
                    pcpTagValue: 0,
                    priority: 'normal',
                  },
                ],
                l3FirewallRules: [
                  {
                    comment: 'Allow TCP traffic to subnet with HTTP servers.',
                    policy: 'allow',
                    protocol: 'tcp',
                    destPort: '443',
                    destCidr: '192.168.1.0/24',
                  },
                ],
                l7FirewallRules: [{ policy: 'deny', type: 'host', value: 'google.com' }],
              },
              contentFiltering: {
                allowedUrlPatterns: { settings: 'network default', patterns: [] },
                blockedUrlPatterns: {
                  settings: 'append',
                  patterns: ['http://www.example.com', 'http://www.betting.com'],
                },
                blockedUrlCategories: {
                  settings: 'override',
                  categories: [
                    'meraki:contentFiltering/category/1',
                    'meraki:contentFiltering/category/7',
                  ],
                },
              },
              splashAuthSettings: 'bypass',
              vlanTagging: { settings: 'custom', vlanId: '1' },
              bonjourForwarding: {
                settings: 'custom',
                rules: [
                  { description: 'A simple bonjour rule', vlanId: '1', services: ['All Services'] },
                ],
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    sValidator('param', z.object({ networkId: z.string(), groupPolicyId: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/health/alerts',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/insight/applications/:applicationId/healthByTime',
    sValidator('param', z.object({ networkId: z.string(), applicationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/merakiAuthUsers',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          email: z.string().meta({ description: 'Email address of the user' }),
          name: z
            .string()
            .meta({
              description:
                'Name of the user. Only required If the user is not a Dashboard administrator.',
            })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                'The password for this user account. Only required If the user is not a Dashboard administrator.',
            })
            .exactOptional(),
          accountType: z
            .enum(['802.1X', 'Client VPN', 'Guest'])
            .default('802.1X')
            .meta({
              description:
                "Authorization type for user. Can be 'Guest' or '802.1X' for wireless networks, or 'Client VPN' for MX networks. Defaults to '802.1X'.",
            })
            .exactOptional(),
          emailPasswordToUser: z
            .boolean()
            .meta({
              description:
                'Whether or not Meraki should email the password to user. Default is false.',
            })
            .exactOptional(),
          isAdmin: z
            .boolean()
            .meta({ description: 'Whether or not the user is a Dashboard administrator.' })
            .exactOptional(),
          authorizations: z
            .array(
              z.object({
                ssidNumber: z
                  .int()
                  .meta({
                    description:
                      "Required for wireless networks. The SSID for which the user is being authorized, which must be configured for the user's given accountType.",
                  })
                  .exactOptional(),
                expiresAt: z
                  .string()
                  .default('Never')
                  .meta({
                    description:
                      "Date for authorization to expire. Set to 'Never' for the authorization to not expire, which is the default.",
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Authorization zones and expiration dates for the user.' }),
        })
        .meta({
          examples: [
            {
              email: 'miles@meraki.com',
              name: 'Miles Meraki',
              password: 'secret',
              accountType: '802.1X',
              emailPasswordToUser: false,
              isAdmin: false,
              authorizations: [{ ssidNumber: 1, expiresAt: '2018-03-13T00:00:00.090210Z' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    sValidator('param', z.object({ networkId: z.string(), merakiAuthUserId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    sValidator('param', z.object({ networkId: z.string(), merakiAuthUserId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'Name of the user. Only allowed If the user is not Dashboard administrator.',
            })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                'The password for this user account. Only allowed If the user is not Dashboard administrator.',
            })
            .exactOptional(),
          emailPasswordToUser: z
            .boolean()
            .meta({
              description:
                'Whether or not Meraki should email the password to user. Default is false.',
            })
            .exactOptional(),
          authorizations: z
            .array(
              z.object({
                ssidNumber: z
                  .int()
                  .meta({ description: 'SSID for which the user is being authorized' }),
                expiresAt: z
                  .string()
                  .default('Never')
                  .meta({
                    description:
                      'Date for authorization to expire. Default is for authorization to not expire.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Authorization zones and expiration dates for the user.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Miles Meraki',
              password: 'secret',
              emailPasswordToUser: false,
              authorizations: [{ ssidNumber: 1, expiresAt: '2018-03-13T00:00:00.090210Z' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    sValidator('param', z.object({ networkId: z.string(), merakiAuthUserId: z.string() })),
    sValidator('query', z.object({ delete: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/mqttBrokers',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/mqttBrokers',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the MQTT broker.' }),
          host: z
            .string()
            .meta({ description: 'Host name/IP address where the MQTT broker runs.' }),
          port: z
            .int()
            .meta({ description: 'Host port though which the MQTT broker can be reached.' }),
          security: z
            .object({
              mode: z
                .string()
                .meta({ description: 'Security protocol of the MQTT broker.' })
                .exactOptional(),
              tls: z
                .object({
                  caCertificate: z
                    .string()
                    .nullable()
                    .meta({ description: 'CA Certificate of the MQTT broker.' })
                    .exactOptional(),
                  verifyHostnames: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the TLS hostname verification is enabled for the MQTT broker.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'TLS settings of the MQTT broker.' })
                .exactOptional(),
            })
            .meta({ description: 'Security settings of the MQTT broker.' })
            .exactOptional(),
          authentication: z
            .object({
              username: z
                .string()
                .nullable()
                .meta({ description: 'Username for the MQTT broker.' })
                .exactOptional(),
              password: z
                .string()
                .nullable()
                .meta({ description: 'Password for the MQTT broker.' })
                .exactOptional(),
            })
            .meta({ description: 'Authentication settings of the MQTT broker' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'MQTT_Broker_1',
              host: '1.2.3.4',
              port: 443,
              security: { mode: 'tls', tls: { caCertificate: '*****', verifyHostnames: true } },
              authentication: { username: 'milesmeraki', password: '*****' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    sValidator('param', z.object({ networkId: z.string(), mqttBrokerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    sValidator('param', z.object({ networkId: z.string(), mqttBrokerId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the MQTT broker.' }).exactOptional(),
          host: z
            .string()
            .meta({ description: 'Host name/IP address where the MQTT broker runs.' })
            .exactOptional(),
          port: z
            .int()
            .meta({ description: 'Host port though which the MQTT broker can be reached.' })
            .exactOptional(),
          security: z
            .object({
              mode: z
                .string()
                .meta({ description: 'Security protocol of the MQTT broker.' })
                .exactOptional(),
              tls: z
                .object({
                  caCertificate: z
                    .string()
                    .nullable()
                    .meta({ description: 'CA Certificate of the MQTT broker.' })
                    .exactOptional(),
                  verifyHostnames: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the TLS hostname verification is enabled for the MQTT broker.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'TLS settings of the MQTT broker.' })
                .exactOptional(),
            })
            .meta({ description: 'Security settings of the MQTT broker.' })
            .exactOptional(),
          authentication: z
            .object({
              username: z
                .string()
                .nullable()
                .meta({ description: 'Username for the MQTT broker.' })
                .exactOptional(),
              password: z
                .string()
                .nullable()
                .meta({ description: 'Password for the MQTT broker.' })
                .exactOptional(),
            })
            .meta({ description: 'Authentication settings of the MQTT broker' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'MQTT_Broker_1',
              host: '1.2.3.4',
              port: 443,
              security: { mode: 'tls', tls: { caCertificate: '******', verifyHostnames: true } },
              authentication: { username: 'milesmeraki', password: '*****' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    sValidator('param', z.object({ networkId: z.string(), mqttBrokerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/netflow',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/netflow',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          reportingEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether NetFlow traffic reporting is enabled (true) or disabled (false).',
            })
            .exactOptional(),
          collectorIp: z
            .string()
            .meta({ description: 'The IPv4 address of the NetFlow collector.' })
            .exactOptional(),
          collectorPort: z
            .int()
            .meta({ description: 'The port that the NetFlow collector will be listening on.' })
            .exactOptional(),
          etaEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether Encrypted Traffic Analytics is enabled (true) or disabled (false).',
            })
            .exactOptional(),
          etaDstPort: z
            .int()
            .meta({
              description:
                'The port that the Encrypted Traffic Analytics collector will be listening on.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/networkHealth/channelUtilization',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/piiKeys',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        imei: z.string().exactOptional(),
        bluetoothMac: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/pii/requests',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          type: z
            .enum(['delete', 'restrict processing'])
            .meta({ description: 'One of "delete" or "restrict processing"' })
            .exactOptional(),
          datasets: z
            .array(z.string())
            .meta({
              description:
                'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
            })
            .exactOptional(),
          username: z
            .string()
            .meta({
              description: 'The username of a network log in. Only applies to "delete" requests.',
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description:
                'The email of a network user account. Only applies to "delete" requests.',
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
        })
        .meta({
          examples: [
            {
              type: 'delete',
              datasets: ['usage', 'events'],
              username: 'milesmeraki',
              email: 'miles@meraki.com',
              mac: '00:11:22:33:44:55',
              smDeviceId: '15551677676480',
              smUserId: '212406',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests/:requestId',
    sValidator('param', z.object({ networkId: z.string(), requestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/pii/requests/:requestId',
    sValidator('param', z.object({ networkId: z.string(), requestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smDevicesForKey',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        imei: z.string().exactOptional(),
        bluetoothMac: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smOwnersForKey',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        imei: z.string().exactOptional(),
        bluetoothMac: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/policies/byClient',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/alerts/current/overview/byMetric',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/alerts/overview/byMetric',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(31622400),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/alerts/profiles',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sensor/alerts/profiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the sensor alert profile.' }),
          schedule: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'ID of the sensor schedule to use with the alert profile. If not defined, the alert profile will be active at all times.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The sensor schedule to use with the alert profile.' })
            .exactOptional(),
          conditions: z
            .array(
              z.object({
                metric: z
                  .enum([
                    'apparentPower',
                    'co2',
                    'current',
                    'door',
                    'frequency',
                    'humidity',
                    'indoorAirQuality',
                    'noise',
                    'pm25',
                    'powerFactor',
                    'realPower',
                    'temperature',
                    'tvoc',
                    'upstreamPower',
                    'voltage',
                    'water',
                  ])
                  .meta({
                    description: 'The type of sensor metric that will be monitored for changes.',
                  }),
                threshold: z
                  .object({
                    temperature: z
                      .object({
                        celsius: z
                          .float32()
                          .meta({ description: 'Alerting threshold in degrees Celsius.' })
                          .exactOptional(),
                        fahrenheit: z
                          .float32()
                          .meta({ description: 'Alerting threshold in degrees Fahrenheit.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({
                            description: 'Alerting threshold as a qualitative temperature level.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "Temperature threshold. One of 'celsius', 'fahrenheit', or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    humidity: z
                      .object({
                        relativePercentage: z
                          .int()
                          .meta({ description: 'Alerting threshold in %RH.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({
                            description: 'Alerting threshold as a qualitative humidity level.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "Humidity threshold. One of 'relativePercentage' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    water: z
                      .object({
                        present: z
                          .boolean()
                          .meta({
                            description:
                              'Alerting threshold for a water detection event. Must be set to true.',
                          }),
                      })
                      .meta({
                        description:
                          "Water detection threshold. 'present' must be provided and set to true.",
                      })
                      .exactOptional(),
                    door: z
                      .object({
                        open: z
                          .boolean()
                          .meta({
                            description:
                              'Alerting threshold for a door open event. Must be set to true.',
                          }),
                      })
                      .meta({
                        description:
                          "Door open threshold. 'open' must be provided and set to true.",
                      })
                      .exactOptional(),
                    tvoc: z
                      .object({
                        concentration: z
                          .int()
                          .meta({
                            description: 'Alerting threshold as TVOC micrograms per cubic meter.',
                          })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({ description: 'Alerting threshold as a qualitative TVOC level.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "TVOC concentration threshold. One of 'concentration' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    co2: z
                      .object({
                        concentration: z
                          .int()
                          .meta({ description: 'Alerting threshold as CO2 parts per million.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({ description: 'Alerting threshold as a qualitative CO2 level.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "CO2 concentration threshold. One of 'concentration' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    pm25: z
                      .object({
                        concentration: z
                          .int()
                          .meta({ description: 'Alerting threshold as PM2.5 parts per million.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({ description: 'Alerting threshold as a qualitative PM2.5 level.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "PM2.5 concentration threshold. One of 'concentration' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    noise: z
                      .object({
                        ambient: z
                          .object({
                            level: z
                              .int()
                              .meta({ description: 'Alerting threshold as adjusted decibels.' })
                              .exactOptional(),
                            quality: z
                              .enum(['fair', 'good', 'inadequate', 'poor'])
                              .meta({
                                description:
                                  'Alerting threshold as a qualitative ambient noise level.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "Ambient noise threshold. One of 'level' or 'quality' must be provided.",
                          }),
                      })
                      .meta({ description: "Noise threshold. 'ambient' must be provided." })
                      .exactOptional(),
                    indoorAirQuality: z
                      .object({
                        score: z
                          .int()
                          .meta({ description: 'Alerting threshold as indoor air quality score.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({
                            description:
                              'Alerting threshold as a qualitative indoor air quality level.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "Indoor air quality score threshold. One of 'score' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    realPower: z
                      .object({
                        draw: z
                          .float32()
                          .meta({
                            description: 'Alerting threshold in watts. Must be between 0 and 3750.',
                          }),
                      })
                      .meta({ description: "Real power threshold. 'draw' must be provided." })
                      .exactOptional(),
                    apparentPower: z
                      .object({
                        draw: z
                          .float32()
                          .meta({
                            description:
                              'Alerting threshold in volt-amps. Must be between 0 and 3750.',
                          }),
                      })
                      .meta({ description: "Apparent power threshold. 'draw' must be provided." })
                      .exactOptional(),
                    powerFactor: z
                      .object({
                        percentage: z
                          .int()
                          .meta({
                            description:
                              'Alerting threshold as the ratio of active power to apparent power. Must be between 0 and 100.',
                          }),
                      })
                      .meta({
                        description: "Power factor threshold. 'percentage' must be provided.",
                      })
                      .exactOptional(),
                    current: z
                      .object({
                        draw: z
                          .float32()
                          .meta({
                            description: 'Alerting threshold in amps. Must be between 0 and 15.',
                          }),
                      })
                      .meta({
                        description: "Electrical current threshold. 'level' must be provided.",
                      })
                      .exactOptional(),
                    voltage: z
                      .object({
                        level: z
                          .float32()
                          .meta({
                            description: 'Alerting threshold in volts. Must be between 0 and 250.',
                          }),
                      })
                      .meta({ description: "Voltage threshold. 'level' must be provided." })
                      .exactOptional(),
                    frequency: z
                      .object({
                        level: z
                          .float32()
                          .meta({
                            description: 'Alerting threshold in hertz. Must be between 0 and 60.',
                          }),
                      })
                      .meta({
                        description: "Electrical frequency threshold. 'level' must be provided.",
                      })
                      .exactOptional(),
                    upstreamPower: z
                      .object({
                        outageDetected: z
                          .boolean()
                          .meta({
                            description:
                              'Alerting threshold for an upstream power event. Must be set to true.',
                          }),
                      })
                      .meta({
                        description:
                          "Upstream power threshold. 'outageDetected' must be provided and set to true.",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "Threshold for sensor readings that will cause an alert to be sent. This object should contain a single property key matching the condition's 'metric' value.",
                  }),
                direction: z
                  .enum(['above', 'below'])
                  .meta({
                    description:
                      "If 'above', an alert will be sent when a sensor reads above the threshold. If 'below', an alert will be sent when a sensor reads below the threshold. Only applicable for temperature, humidity, realPower, apparentPower, powerFactor, voltage, current, and frequency thresholds.",
                  })
                  .exactOptional(),
                duration: z
                  .union([
                    z.literal(0),
                    z.literal(60),
                    z.literal(120),
                    z.literal(180),
                    z.literal(240),
                    z.literal(300),
                    z.literal(600),
                    z.literal(900),
                    z.literal(1800),
                    z.literal(3600),
                    z.literal(5400),
                    z.literal(7200),
                    z.literal(14400),
                    z.literal(28800),
                  ])
                  .default(0)
                  .meta({
                    description:
                      'Length of time in seconds that the triggering state must persist before an alert is sent. Available options are 0 seconds, 1 minute, 2 minutes, 3 minutes, 4 minutes, 5 minutes, 10 minutes, 15 minutes, 30 minutes, 1 hour, 1 hour and 30 minutes, 2 hours, 4 hours, and 8 hours. Default is 0.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'List of conditions that will cause the profile to send an alert.',
            }),
          recipients: z
            .object({
              emails: z
                .array(z.string())
                .meta({
                  description: 'A list of emails that will receive information about the alert.',
                })
                .exactOptional(),
              smsNumbers: z
                .array(z.string())
                .meta({
                  description:
                    'A list of SMS numbers that will receive information about the alert.',
                })
                .exactOptional(),
              httpServerIds: z
                .array(z.string())
                .meta({
                  description:
                    'A list of webhook endpoint IDs that will receive information about the alert.',
                })
                .exactOptional(),
            })
            .meta({ description: 'List of recipients that will receive the alert.' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'List of device serials assigned to this sensor alert profile.' })
            .exactOptional(),
          includeSensorUrl: z
            .boolean()
            .default(true)
            .meta({ description: 'Include dashboard link to sensor in messages (default: true).' })
            .exactOptional(),
          message: z
            .string()
            .nullable()
            .meta({
              description: 'A custom message that will appear in email and text message alerts.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My Sensor Alert Profile',
              schedule: { id: '5' },
              conditions: [
                {
                  metric: 'temperature',
                  threshold: {
                    temperature: { celsius: 20.5, fahrenheit: 70, quality: 'good' },
                    humidity: { relativePercentage: 65, quality: 'inadequate' },
                    water: { present: true },
                    door: { open: true },
                    tvoc: { concentration: 400, quality: 'poor' },
                    co2: { concentration: 400, quality: 'poor' },
                    pm25: { concentration: 90, quality: 'fair' },
                    noise: { ambient: { level: 120, quality: 'poor' } },
                    indoorAirQuality: { score: 80, quality: 'fair' },
                    realPower: { draw: 14.1 },
                    apparentPower: { draw: 17.2 },
                    powerFactor: { percentage: 81 },
                    current: { draw: 0.14 },
                    voltage: { level: 119.5 },
                    frequency: { level: 58.8 },
                    upstreamPower: { outageDetected: true },
                  },
                  direction: 'above',
                  duration: 60,
                },
              ],
              recipients: {
                emails: ['miles@meraki.com'],
                smsNumbers: ['+15555555555'],
                httpServerIds: ['aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M='],
              },
              serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
              includeSensorUrl: true,
              message: 'Check with Miles on what to do.',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    sValidator('param', z.object({ networkId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    sValidator('param', z.object({ networkId: z.string(), id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'Name of the sensor alert profile.' })
            .exactOptional(),
          schedule: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'ID of the sensor schedule to use with the alert profile. If not defined, the alert profile will be active at all times.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The sensor schedule to use with the alert profile.' })
            .exactOptional(),
          conditions: z
            .array(
              z.object({
                metric: z
                  .enum([
                    'apparentPower',
                    'co2',
                    'current',
                    'door',
                    'frequency',
                    'humidity',
                    'indoorAirQuality',
                    'noise',
                    'pm25',
                    'powerFactor',
                    'realPower',
                    'temperature',
                    'tvoc',
                    'upstreamPower',
                    'voltage',
                    'water',
                  ])
                  .meta({
                    description: 'The type of sensor metric that will be monitored for changes.',
                  }),
                threshold: z
                  .object({
                    temperature: z
                      .object({
                        celsius: z
                          .float32()
                          .meta({ description: 'Alerting threshold in degrees Celsius.' })
                          .exactOptional(),
                        fahrenheit: z
                          .float32()
                          .meta({ description: 'Alerting threshold in degrees Fahrenheit.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({
                            description: 'Alerting threshold as a qualitative temperature level.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "Temperature threshold. One of 'celsius', 'fahrenheit', or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    humidity: z
                      .object({
                        relativePercentage: z
                          .int()
                          .meta({ description: 'Alerting threshold in %RH.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({
                            description: 'Alerting threshold as a qualitative humidity level.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "Humidity threshold. One of 'relativePercentage' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    water: z
                      .object({
                        present: z
                          .boolean()
                          .meta({
                            description:
                              'Alerting threshold for a water detection event. Must be set to true.',
                          }),
                      })
                      .meta({
                        description:
                          "Water detection threshold. 'present' must be provided and set to true.",
                      })
                      .exactOptional(),
                    door: z
                      .object({
                        open: z
                          .boolean()
                          .meta({
                            description:
                              'Alerting threshold for a door open event. Must be set to true.',
                          }),
                      })
                      .meta({
                        description:
                          "Door open threshold. 'open' must be provided and set to true.",
                      })
                      .exactOptional(),
                    tvoc: z
                      .object({
                        concentration: z
                          .int()
                          .meta({
                            description: 'Alerting threshold as TVOC micrograms per cubic meter.',
                          })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({ description: 'Alerting threshold as a qualitative TVOC level.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "TVOC concentration threshold. One of 'concentration' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    co2: z
                      .object({
                        concentration: z
                          .int()
                          .meta({ description: 'Alerting threshold as CO2 parts per million.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({ description: 'Alerting threshold as a qualitative CO2 level.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "CO2 concentration threshold. One of 'concentration' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    pm25: z
                      .object({
                        concentration: z
                          .int()
                          .meta({ description: 'Alerting threshold as PM2.5 parts per million.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({ description: 'Alerting threshold as a qualitative PM2.5 level.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "PM2.5 concentration threshold. One of 'concentration' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    noise: z
                      .object({
                        ambient: z
                          .object({
                            level: z
                              .int()
                              .meta({ description: 'Alerting threshold as adjusted decibels.' })
                              .exactOptional(),
                            quality: z
                              .enum(['fair', 'good', 'inadequate', 'poor'])
                              .meta({
                                description:
                                  'Alerting threshold as a qualitative ambient noise level.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "Ambient noise threshold. One of 'level' or 'quality' must be provided.",
                          }),
                      })
                      .meta({ description: "Noise threshold. 'ambient' must be provided." })
                      .exactOptional(),
                    indoorAirQuality: z
                      .object({
                        score: z
                          .int()
                          .meta({ description: 'Alerting threshold as indoor air quality score.' })
                          .exactOptional(),
                        quality: z
                          .enum(['fair', 'good', 'inadequate', 'poor'])
                          .meta({
                            description:
                              'Alerting threshold as a qualitative indoor air quality level.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "Indoor air quality score threshold. One of 'score' or 'quality' must be provided.",
                      })
                      .exactOptional(),
                    realPower: z
                      .object({
                        draw: z
                          .float32()
                          .meta({
                            description: 'Alerting threshold in watts. Must be between 0 and 3750.',
                          }),
                      })
                      .meta({ description: "Real power threshold. 'draw' must be provided." })
                      .exactOptional(),
                    apparentPower: z
                      .object({
                        draw: z
                          .float32()
                          .meta({
                            description:
                              'Alerting threshold in volt-amps. Must be between 0 and 3750.',
                          }),
                      })
                      .meta({ description: "Apparent power threshold. 'draw' must be provided." })
                      .exactOptional(),
                    powerFactor: z
                      .object({
                        percentage: z
                          .int()
                          .meta({
                            description:
                              'Alerting threshold as the ratio of active power to apparent power. Must be between 0 and 100.',
                          }),
                      })
                      .meta({
                        description: "Power factor threshold. 'percentage' must be provided.",
                      })
                      .exactOptional(),
                    current: z
                      .object({
                        draw: z
                          .float32()
                          .meta({
                            description: 'Alerting threshold in amps. Must be between 0 and 15.',
                          }),
                      })
                      .meta({
                        description: "Electrical current threshold. 'level' must be provided.",
                      })
                      .exactOptional(),
                    voltage: z
                      .object({
                        level: z
                          .float32()
                          .meta({
                            description: 'Alerting threshold in volts. Must be between 0 and 250.',
                          }),
                      })
                      .meta({ description: "Voltage threshold. 'level' must be provided." })
                      .exactOptional(),
                    frequency: z
                      .object({
                        level: z
                          .float32()
                          .meta({
                            description: 'Alerting threshold in hertz. Must be between 0 and 60.',
                          }),
                      })
                      .meta({
                        description: "Electrical frequency threshold. 'level' must be provided.",
                      })
                      .exactOptional(),
                    upstreamPower: z
                      .object({
                        outageDetected: z
                          .boolean()
                          .meta({
                            description:
                              'Alerting threshold for an upstream power event. Must be set to true.',
                          }),
                      })
                      .meta({
                        description:
                          "Upstream power threshold. 'outageDetected' must be provided and set to true.",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "Threshold for sensor readings that will cause an alert to be sent. This object should contain a single property key matching the condition's 'metric' value.",
                  }),
                direction: z
                  .enum(['above', 'below'])
                  .meta({
                    description:
                      "If 'above', an alert will be sent when a sensor reads above the threshold. If 'below', an alert will be sent when a sensor reads below the threshold. Only applicable for temperature, humidity, realPower, apparentPower, powerFactor, voltage, current, and frequency thresholds.",
                  })
                  .exactOptional(),
                duration: z
                  .union([
                    z.literal(0),
                    z.literal(60),
                    z.literal(120),
                    z.literal(180),
                    z.literal(240),
                    z.literal(300),
                    z.literal(600),
                    z.literal(900),
                    z.literal(1800),
                    z.literal(3600),
                    z.literal(5400),
                    z.literal(7200),
                    z.literal(14400),
                    z.literal(28800),
                  ])
                  .default(0)
                  .meta({
                    description:
                      'Length of time in seconds that the triggering state must persist before an alert is sent. Available options are 0 seconds, 1 minute, 2 minutes, 3 minutes, 4 minutes, 5 minutes, 10 minutes, 15 minutes, 30 minutes, 1 hour, 1 hour and 30 minutes, 2 hours, 4 hours, and 8 hours. Default is 0.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'List of conditions that will cause the profile to send an alert.',
            })
            .exactOptional(),
          recipients: z
            .object({
              emails: z
                .array(z.string())
                .meta({
                  description: 'A list of emails that will receive information about the alert.',
                })
                .exactOptional(),
              smsNumbers: z
                .array(z.string())
                .meta({
                  description:
                    'A list of SMS numbers that will receive information about the alert.',
                })
                .exactOptional(),
              httpServerIds: z
                .array(z.string())
                .meta({
                  description:
                    'A list of webhook endpoint IDs that will receive information about the alert.',
                })
                .exactOptional(),
            })
            .meta({ description: 'List of recipients that will receive the alert.' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'List of device serials assigned to this sensor alert profile.' })
            .exactOptional(),
          includeSensorUrl: z
            .boolean()
            .meta({ description: 'Include dashboard link to sensor in messages (default: true).' })
            .exactOptional(),
          message: z
            .string()
            .nullable()
            .meta({
              description: 'A custom message that will appear in email and text message alerts.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My Sensor Alert Profile',
              schedule: { id: '5' },
              conditions: [
                {
                  metric: 'temperature',
                  threshold: {
                    temperature: { celsius: 20.5, fahrenheit: 70, quality: 'good' },
                    humidity: { relativePercentage: 65, quality: 'inadequate' },
                    water: { present: true },
                    door: { open: true },
                    tvoc: { concentration: 400, quality: 'poor' },
                    co2: { concentration: 400, quality: 'poor' },
                    pm25: { concentration: 90, quality: 'fair' },
                    noise: { ambient: { level: 120, quality: 'poor' } },
                    indoorAirQuality: { score: 80, quality: 'fair' },
                    realPower: { draw: 14.1 },
                    apparentPower: { draw: 17.2 },
                    powerFactor: { percentage: 81 },
                    current: { draw: 0.14 },
                    voltage: { level: 119.5 },
                    frequency: { level: 58.8 },
                    upstreamPower: { outageDetected: true },
                  },
                  direction: 'above',
                  duration: 60,
                },
              ],
              recipients: {
                emails: ['miles@meraki.com'],
                smsNumbers: ['+15555555555'],
                httpServerIds: ['aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M='],
              },
              serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
              includeSensorUrl: true,
              message: 'Check with Miles on what to do.',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    sValidator('param', z.object({ networkId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/mqttBrokers',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/mqttBrokers/:mqttBrokerId',
    sValidator('param', z.object({ networkId: z.string(), mqttBrokerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sensor/mqttBrokers/:mqttBrokerId',
    sValidator('param', z.object({ networkId: z.string(), mqttBrokerId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Set to true to enable MQTT broker for sensor network' }),
        })
        .meta({ examples: [{ mqttBrokerId: '1234', enabled: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/relationships',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          localStatusPageEnabled: z
            .boolean()
            .meta({
              description:
                "Enables / disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to true)",
            })
            .exactOptional(),
          remoteStatusPageEnabled: z
            .boolean()
            .meta({
              description:
                "Enables / disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if localStatusPageEnabled is set to true",
            })
            .exactOptional(),
          localStatusPage: z
            .object({
              authentication: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enables / disables the authentication on Local Status page(s). Beta: For networks with a Catalyst router, authentication cannot be disabled and must be enabled when localStatusPageEnabled is true.',
                    })
                    .exactOptional(),
                  username: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The username used for Local Status Page(s). Setting this to null or empty string will clear the value, allowing you to use the default of 'admin'. Beta: For networks with a Catalyst router, only 'admin' or null is accepted.",
                    })
                    .exactOptional(),
                  password: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The password used for Local Status Page(s). Set this to null to clear the password.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "A hash of Local Status page(s)' authentication options applied to the Network.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "A hash of Local Status page(s)' authentication options applied to the Network.",
            })
            .exactOptional(),
          securePort: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enables / disables SecureConnect on the network. Optional.' })
                .exactOptional(),
            })
            .meta({ description: 'A hash of SecureConnect options applied to the Network.' })
            .exactOptional(),
          namedVlans: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enables / disables Named VLANs on the Network.' }),
            })
            .meta({ description: 'A hash of Named VLANs options applied to the Network.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              localStatusPageEnabled: true,
              remoteStatusPageEnabled: true,
              localStatusPage: {
                authentication: { enabled: false, username: 'admin', password: 'miles123' },
              },
              securePort: { enabled: false },
              namedVlans: { enabled: true },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/bypassActivationLockAttempts',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ids: z
            .array(z.string())
            .meta({ description: 'The ids of the devices to attempt activation lock bypass.' }),
        })
        .meta({ examples: [{ ids: ['1284392014819', '2983092129865'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/bypassActivationLockAttempts/:attemptId',
    sValidator('param', z.object({ networkId: z.string(), attemptId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        wifiMacs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        uuids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        systemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scope: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/checkin',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wifiMacs: z
            .array(z.string())
            .meta({ description: 'The wifiMacs of the devices to be checked-in.' })
            .exactOptional(),
          ids: z
            .array(z.string())
            .meta({ description: 'The ids of the devices to be checked-in.' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the devices to be checked-in.' })
            .exactOptional(),
          scope: z
            .array(z.string())
            .meta({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              wifiMacs: ['00:11:22:33:44:55'],
              ids: ['1284392014819', '2983092129865'],
              serials: ['XY0XX0Y0X0', 'A01B01CD00E', 'X02YZ1ZYZX'],
              scope: ['withAny', 'tag1', 'tag2'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/devices/fields',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wifiMac: z
            .string()
            .meta({ description: 'The wifiMac of the device to be modified.' })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'The id of the device to be modified.' })
            .exactOptional(),
          serial: z
            .string()
            .meta({ description: 'The serial of the device to be modified.' })
            .exactOptional(),
          deviceFields: z
            .object({
              name: z.string().meta({ description: 'New name for the device' }).exactOptional(),
              notes: z.string().meta({ description: 'New notes for the device' }).exactOptional(),
            })
            .meta({
              description: 'The new fields of the device. Each field of this object is optional.',
            }),
        })
        .meta({
          examples: [
            {
              wifiMac: '00:11:22:33:44:55',
              id: '1284392014819',
              serial: 'XY0XX0Y0X0',
              deviceFields: { name: "Miles's phone", notes: "Here's some info about my device" },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/lock',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wifiMacs: z
            .array(z.string())
            .meta({ description: 'The wifiMacs of the devices to be locked.' })
            .exactOptional(),
          ids: z
            .array(z.string())
            .meta({ description: 'The ids of the devices to be locked.' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the devices to be locked.' })
            .exactOptional(),
          scope: z
            .array(z.string())
            .meta({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be locked.',
            })
            .exactOptional(),
          pin: z
            .int()
            .meta({
              description:
                'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              wifiMacs: ['00:11:22:33:44:55'],
              ids: ['1284392014819', '2983092129865'],
              serials: ['XY0XX0Y0X0', 'A01B01CD00E', 'X02YZ1ZYZX'],
              scope: ['withAny', 'tag1', 'tag2'],
              pin: 123456,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/modifyTags',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wifiMacs: z
            .array(z.string())
            .meta({ description: 'The wifiMacs of the devices to be modified.' })
            .exactOptional(),
          ids: z
            .array(z.string())
            .meta({ description: 'The ids of the devices to be modified.' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the devices to be modified.' })
            .exactOptional(),
          scope: z
            .array(z.string())
            .meta({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
            })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({ description: 'The tags to be added, deleted, or updated.' }),
          updateAction: z
            .string()
            .meta({
              description:
                'One of add, delete, or update. Only devices that have been modified will be returned.',
            }),
        })
        .meta({
          examples: [
            {
              wifiMacs: ['00:11:22:33:44:55'],
              ids: ['1284392014819', '2983092129865'],
              serials: ['XY0XX0Y0X0', 'A01B01CD00E', 'X02YZ1ZYZX'],
              scope: ['withAny, old_tag'],
              tags: ['tag1', 'tag2'],
              updateAction: 'add',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/move',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wifiMacs: z
            .array(z.string())
            .meta({ description: 'The wifiMacs of the devices to be moved.' })
            .exactOptional(),
          ids: z
            .array(z.string())
            .meta({ description: 'The ids of the devices to be moved.' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the devices to be moved.' })
            .exactOptional(),
          scope: z
            .array(z.string())
            .meta({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be moved.',
            })
            .exactOptional(),
          newNetwork: z
            .string()
            .meta({ description: 'The new network to which the devices will be moved.' }),
        })
        .meta({
          examples: [
            {
              wifiMacs: ['00:11:22:33:44:55'],
              ids: ['1284392014819', '2983092129865'],
              serials: ['XY0XX0Y0X0', 'A01B01CD00E', 'X02YZ1ZYZX'],
              scope: ['withAny', 'tag1', 'tag2'],
              newNetwork: '1284392014819',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/reboot',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wifiMacs: z
            .array(z.string())
            .meta({ description: 'The wifiMacs of the endpoints to be rebooted.' })
            .exactOptional(),
          ids: z
            .array(z.string())
            .meta({ description: 'The ids of the endpoints to be rebooted.' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the endpoints to be rebooted.' })
            .exactOptional(),
          scope: z
            .array(z.string())
            .meta({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the endpoints to be rebooted.',
            })
            .exactOptional(),
          kextPaths: z
            .array(z.string())
            .meta({
              description: 'The KextPaths of the endpoints to be rebooted. Available for macOS 11+',
            })
            .exactOptional(),
          notifyUser: z
            .boolean()
            .meta({
              description:
                'Whether or not to notify the user before rebooting the endpoint. Available for macOS 11.3+',
            })
            .exactOptional(),
          rebuildKernelCache: z
            .boolean()
            .meta({
              description:
                'Whether or not to rebuild the kernel cache when rebooting the endpoint. Available for macOS 11+',
            })
            .exactOptional(),
          requestRequiresNetworkTether: z
            .boolean()
            .meta({
              description:
                'Whether or not the request requires network tethering. Available for macOS and supervised iOS or tvOS',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              wifiMacs: ['00:11:22:33:44:55'],
              ids: ['1284392014819', '2983092129865'],
              serials: ['XY0XX0Y0X0', 'A01B01CD00E', 'X02YZ1ZYZX'],
              scope: ['withAny', 'tag1', 'tag2'],
              kextPaths: ['test'],
              notifyUser: true,
              rebuildKernelCache: true,
              requestRequiresNetworkTether: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/shutdown',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wifiMacs: z
            .array(z.string())
            .meta({ description: 'The wifiMacs of the endpoints to be shutdown.' })
            .exactOptional(),
          ids: z
            .array(z.string())
            .meta({ description: 'The ids of the endpoints to be shutdown.' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the endpoints to be shutdown.' })
            .exactOptional(),
          scope: z
            .array(z.string())
            .meta({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the endpoints to be shutdown.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              wifiMacs: ['00:11:22:33:44:55'],
              ids: ['1284392014819', '2983092129865'],
              serials: ['XY0XX0Y0X0', 'A01B01CD00E', 'X02YZ1ZYZX'],
              scope: ['withAny', 'tag1', 'tag2'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/wipe',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wifiMac: z
            .string()
            .meta({ description: 'The wifiMac of the device to be wiped.' })
            .exactOptional(),
          id: z.string().meta({ description: 'The id of the device to be wiped.' }).exactOptional(),
          serial: z
            .string()
            .meta({ description: 'The serial of the device to be wiped.' })
            .exactOptional(),
          pin: z
            .int()
            .meta({
              description:
                'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              wifiMac: '00:11:22:33:44:55',
              id: '1284392014819',
              serial: 'XY0XX0Y0X0',
              pin: 123456,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/cellularUsageHistory',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/certs',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/connectivity',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/desktopLogs',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/deviceCommandLogs',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/deviceProfiles',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/installApps',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          appIds: z.array(z.string()).meta({ description: 'ids of applications to be installed' }),
          force: z
            .boolean()
            .meta({
              description:
                "By default, installation of an app which is believed to already be present on the device will be skipped. If you'd like to force the installation of the app, set this parameter to true.",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ appIds: ['1284392014819', '2983092129865'], force: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/networkAdapters',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/performanceHistory',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/refreshDetails',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/restrictions',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/securityCenters',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/softwares',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/unenroll',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/uninstallApps',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          appIds: z
            .array(z.string())
            .meta({ description: 'ids of applications to be uninstalled' }),
        })
        .meta({ examples: [{ appIds: ['1284392014819', '2983092129865'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/wlanLists',
    sValidator('param', z.object({ networkId: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/profiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        payloadTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator('query', z.object({ withDetails: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/targetGroups',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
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
        .meta({ examples: [{ name: 'Target group name', scope: 'withAny, tag1, tag2' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', z.object({ networkId: z.string(), targetGroupId: z.string() })),
    sValidator('query', z.object({ withDetails: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', z.object({ networkId: z.string(), targetGroupId: z.string() })),
    sValidator(
      'json',
      z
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
        .meta({ examples: [{ name: 'Target group name', scope: 'withAny, tag1, tag2' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', z.object({ networkId: z.string(), targetGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/trustedAccessConfigs',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/userAccessDevices',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sm/userAccessDevices/:userAccessDeviceId',
    sValidator('param', z.object({ networkId: z.string(), userAccessDeviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        usernames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scope: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users/:userId/deviceProfiles',
    sValidator('param', z.object({ networkId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users/:userId/softwares',
    sValidator('param', z.object({ networkId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/snmp',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/snmp',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          access: z
            .enum(['community', 'none', 'users'])
            .meta({
              description:
                "The type of SNMP access. Can be one of 'none' (disabled), 'community' (V1/V2c), or 'users' (V3).",
            })
            .exactOptional(),
          communityString: z
            .string()
            .meta({
              description:
                "The SNMP community string. Only relevant if 'access' is set to 'community'.",
            })
            .exactOptional(),
          users: z
            .array(
              z.object({
                username: z
                  .string()
                  .meta({ description: 'The username for the SNMP user. Required.' }),
                passphrase: z
                  .string()
                  .meta({ description: 'The passphrase for the SNMP user. Required.' }),
              }),
            )
            .meta({
              description: "The list of SNMP users. Only relevant if 'access' is set to 'users'.",
            })
            .exactOptional(),
          authentication: z
            .object({
              protocol: z
                .enum(['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'])
                .meta({ description: 'The SNMPv3 authentication protocol.' })
                .exactOptional(),
            })
            .meta({
              description:
                "SNMPv3 authentication settings. Only relevant if 'access' is set to 'users'.",
            })
            .exactOptional(),
          privacy: z
            .object({
              protocol: z
                .enum(['AES-128', 'DES'])
                .meta({ description: 'The SNMPv3 privacy protocol.' })
                .exactOptional(),
            })
            .meta({
              description: "SNMPv3 privacy settings. Only relevant if 'access' is set to 'users'.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              access: 'users',
              communityString: 'sample',
              users: [{ username: 'AzureDiamond', passphrase: 'hunter2' }],
              authentication: { protocol: 'SHA-1' },
              privacy: { protocol: 'AES-128' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/splashLoginAttempts',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        ssidNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/split',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/accessControlLists',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/accessControlLists',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional).' })
                  .exactOptional(),
                policy: z
                  .enum(['allow', 'deny'])
                  .meta({ description: "'allow' or 'deny' traffic specified by this rule." }),
                ipVersion: z
                  .enum(['any', 'ipv4', 'ipv6'])
                  .meta({
                    description:
                      "IP address version (must be 'any', 'ipv4' or 'ipv6'). Applicable only if network supports IPv6. Default value is 'ipv4'.",
                  })
                  .exactOptional(),
                protocol: z
                  .enum(['any', 'tcp', 'udp'])
                  .meta({ description: "The type of protocol (must be 'tcp', 'udp', or 'any')." }),
                srcCidr: z
                  .string()
                  .meta({ description: "Source IP address (in IP or CIDR notation) or 'any'." }),
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Source port. Must be in the range  of 1-65535 or 'any'. Default is 'any'.",
                  })
                  .exactOptional(),
                dstCidr: z
                  .string()
                  .meta({
                    description: "Destination IP address (in IP or CIDR notation) or 'any'.",
                  }),
                dstPort: z
                  .string()
                  .meta({
                    description:
                      "Destination port. Must be in the range of 1-65535 or 'any'. Default is 'any'.",
                  })
                  .exactOptional(),
                vlan: z
                  .string()
                  .meta({
                    description:
                      "Incoming traffic VLAN. Must be in the range of 1-4095 or 'any'. Default is 'any'.",
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An ordered array of the access control list rules (not including the default rule). An empty array will clear the rules.',
            }),
        })
        .meta({
          examples: [
            {
              rules: [
                {
                  comment: 'Deny SSH',
                  policy: 'deny',
                  ipVersion: 'ipv4',
                  protocol: 'tcp',
                  srcCidr: '10.1.10.0/24',
                  srcPort: 'any',
                  dstCidr: '172.16.30/24',
                  dstPort: '22',
                  vlan: '10',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/accessPolicies',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/accessPolicies',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the access policy(max length 255)' }),
          radiusServers: z
            .array(
              z.object({
                serverId: z
                  .string()
                  .meta({
                    description:
                      'Unique ID of an existing Access Policy authentication server to copy',
                  })
                  .exactOptional(),
                organizationRadiusServerId: z
                  .string()
                  .meta({
                    description:
                      'Organization wide RADIUS server ID. Omit host, port and secret when this field is provided. If supplied, host and port must match the organization-wide server; secret is ignored',
                  })
                  .exactOptional(),
                host: z
                  .string()
                  .meta({
                    description:
                      'Public IP address or fully-qualified domain name of the RADIUS server',
                  })
                  .exactOptional(),
                port: z
                  .int()
                  .meta({
                    description: 'Port that the RADIUS server listens on for access requests',
                  })
                  .exactOptional(),
                secret: z
                  .string()
                  .meta({ description: 'RADIUS client shared secret' })
                  .exactOptional(),
                radsec: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Whether this RADIUS server assignment is configured to use RadSec',
                      }),
                  })
                  .meta({
                    description:
                      'RadSec settings for this RADIUS server assignment. If omitted, a copied server preserves its current transport and a new server uses RADIUS over UDP',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'List of RADIUS servers to require connecting devices to authenticate against before granting network access',
            }),
          radius: z
            .object({
              criticalAuth: z
                .object({
                  dataVlanId: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'VLAN that clients who use data will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
                    })
                    .exactOptional(),
                  voiceVlanId: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'VLAN that clients who use voice will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
                    })
                    .exactOptional(),
                  suspendPortBounce: z
                    .boolean()
                    .meta({
                      description: 'Disable port bounce when RADIUS servers are unreachable',
                    })
                    .exactOptional(),
                  dataGroupPolicyId: z
                    .string()
                    .nullable()
                    .meta({ description: 'Group policy Number for data VLAN' })
                    .exactOptional(),
                  voiceGroupPolicyId: z
                    .string()
                    .nullable()
                    .meta({ description: 'Group policy Number for voice VLAN' })
                    .exactOptional(),
                  dataSgtId: z
                    .int()
                    .nullable()
                    .meta({ description: 'Security Group Tag ID for data VLAN' })
                    .exactOptional(),
                  voiceSgtId: z
                    .int()
                    .nullable()
                    .meta({ description: 'Security Group Tag ID for voice VLAN' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Critical auth settings for when authentication is rejected by the RADIUS server',
                })
                .exactOptional(),
              failedAuthVlanId: z
                .int()
                .nullable()
                .meta({
                  description:
                    'VLAN that clients will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
                })
                .exactOptional(),
              failedAuthGroupPolicyId: z
                .string()
                .nullable()
                .meta({ description: 'Group policy Number for failed authentication group policy' })
                .exactOptional(),
              failedAuthSgtId: z
                .int()
                .nullable()
                .meta({
                  description: 'Security Group Tag ID for failed authentication group policy',
                })
                .exactOptional(),
              reAuthenticationInterval: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Re-authentication period in seconds. Will be null if hostMode is Multi-Auth',
                })
                .exactOptional(),
              cache: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enable to cache authorization and authentication responses on the RADIUS server',
                    })
                    .exactOptional(),
                  timeout: z
                    .int()
                    .meta({
                      description:
                        'If RADIUS caching is enabled, this value dictates how long the cache will remain in the RADIUS server, in hours, to allow network access without authentication',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Object for RADIUS Cache Settings' })
                .exactOptional(),
              authentication: z
                .object({
                  mode: z
                    .enum(['Closed', 'Open'])
                    .nullable()
                    .meta({ description: 'Authentication mode of the policy  ( Open | Closed ) ' })
                    .exactOptional(),
                })
                .meta({ description: 'Object for authentication mode settings' })
                .exactOptional(),
              preAuthenticationGroupPolicyId: z
                .string()
                .nullable()
                .meta({ description: 'Group policy Number for pre-authentication group policy' })
                .exactOptional(),
            })
            .meta({ description: 'Object for RADIUS Settings' })
            .exactOptional(),
          guestPortBouncing: z
            .boolean()
            .meta({
              description:
                'If enabled, Meraki devices will periodically send access-request messages to these RADIUS servers',
            })
            .exactOptional(),
          radiusTestingEnabled: z
            .boolean()
            .meta({
              description:
                'If enabled, Meraki devices will periodically send access-request messages to these RADIUS servers',
            })
            .exactOptional(),
          radiusCoaSupportEnabled: z
            .boolean()
            .meta({
              description:
                'Change of authentication for RADIUS re-authentication and disconnection',
            })
            .exactOptional(),
          radiusAccountingEnabled: z
            .boolean()
            .meta({
              description:
                'Enable to send start, interim-update and stop messages to a configured RADIUS accounting server for tracking connected clients',
            }),
          radiusAccountingServers: z
            .array(
              z.object({
                serverId: z
                  .string()
                  .meta({
                    description: 'Unique ID of an existing Access Policy accounting server to copy',
                  })
                  .exactOptional(),
                organizationRadiusServerId: z
                  .string()
                  .meta({
                    description:
                      'Organization wide RADIUS server ID. Omit host, port and secret when this field is provided. If supplied, host and port must match the organization-wide server; secret is ignored',
                  })
                  .exactOptional(),
                host: z
                  .string()
                  .meta({
                    description:
                      'Public IP address or fully-qualified domain name of the RADIUS accounting server',
                  })
                  .exactOptional(),
                port: z
                  .int()
                  .meta({
                    description:
                      'Port that the RADIUS Accounting server listens on for access requests',
                  })
                  .exactOptional(),
                secret: z
                  .string()
                  .meta({ description: 'RADIUS client shared secret' })
                  .exactOptional(),
                radsec: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Whether this RADIUS accounting server assignment is configured to use RadSec',
                      }),
                  })
                  .meta({
                    description:
                      'RadSec settings for this RADIUS accounting server assignment. If omitted, a copied server preserves its current transport and a new server uses RADIUS over UDP',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'List of RADIUS accounting servers to require connecting devices to authenticate against before granting network access',
            })
            .exactOptional(),
          radiusGroupAttribute: z
            .string()
            .meta({
              description: 'Acceptable values are `""` for None, or `"11"` for Group Policies ACL',
            })
            .exactOptional(),
          hostMode: z
            .enum(['Multi-Auth', 'Multi-Domain', 'Multi-Host', 'Single-Host'])
            .meta({ description: 'Choose the Host Mode for the access policy.' })
            .exactOptional(),
          accessPolicyType: z
            .enum(['802.1x', 'Hybrid authentication', 'MAC authentication bypass'])
            .meta({
              description:
                "Access Type of the policy. Automatically 'Hybrid authentication' when hostMode is 'Multi-Domain'.",
            })
            .exactOptional(),
          increaseAccessSpeed: z
            .boolean()
            .meta({
              description:
                "Enabling this option will make switches execute 802.1X and MAC-bypass authentication simultaneously so that clients authenticate faster. Only required when accessPolicyType is 'Hybrid Authentication.",
            })
            .exactOptional(),
          guestVlanId: z
            .int()
            .nullable()
            .meta({
              description:
                'ID for the guest VLAN allow unauthorized devices access to limited network resources',
            })
            .exactOptional(),
          dot1x: z
            .object({
              controlDirection: z
                .enum(['both', 'inbound'])
                .nullable()
                .meta({
                  description:
                    "Supports either 'both' or 'inbound'. Set to 'inbound' to allow unauthorized egress on the switchport. Set to 'both' to control both traffic directions with authorization. Defaults to 'both'",
                })
                .exactOptional(),
            })
            .meta({ description: '802.1x Settings' })
            .exactOptional(),
          voiceVlanClients: z
            .boolean()
            .meta({
              description:
                "CDP/LLDP capable voice clients will be able to use this VLAN. Automatically true when hostMode is 'Multi-Domain'.",
            })
            .exactOptional(),
          urlRedirectWalledGardenEnabled: z
            .boolean()
            .meta({
              description:
                'Enable to restrict access for clients to a specific set of IP addresses or hostnames prior to authentication',
            })
            .exactOptional(),
          urlRedirectWalledGardenRanges: z
            .array(z.string())
            .meta({
              description:
                'IP address ranges, in CIDR notation, to restrict access for clients to a specific set of IP addresses or hostnames prior to authentication',
            })
            .exactOptional(),
          guestGroupPolicyId: z
            .string()
            .nullable()
            .meta({ description: 'Group policy Number for guest group policy' })
            .exactOptional(),
          guestSgtId: z
            .int()
            .nullable()
            .meta({ description: 'Security Group Tag ID for guest group policy' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Access policy #1',
              radiusServers: [
                {
                  serverId: '1',
                  organizationRadiusServerId: '42',
                  host: '1.2.3.4',
                  port: 22,
                  secret: 'secret',
                  radsec: { enabled: false },
                },
              ],
              radius: {
                criticalAuth: {
                  dataVlanId: 100,
                  voiceVlanId: 100,
                  suspendPortBounce: true,
                  dataGroupPolicyId: '1234',
                  voiceGroupPolicyId: '1234',
                  dataSgtId: 1234,
                  voiceSgtId: 1234,
                },
                failedAuthVlanId: 100,
                failedAuthGroupPolicyId: '1234',
                failedAuthSgtId: 1284392014819,
                reAuthenticationInterval: 120,
                cache: { enabled: false, timeout: 24 },
                authentication: { mode: 'Open' },
                preAuthenticationGroupPolicyId: '1234',
              },
              guestPortBouncing: false,
              radiusTestingEnabled: false,
              radiusCoaSupportEnabled: false,
              radiusAccountingEnabled: true,
              radiusAccountingServers: [
                {
                  serverId: '2',
                  organizationRadiusServerId: '42',
                  host: '1.2.3.4',
                  port: 22,
                  secret: 'secret',
                  radsec: { enabled: true },
                },
              ],
              radiusGroupAttribute: '11',
              hostMode: 'Single-Host',
              accessPolicyType: 'Hybrid authentication',
              increaseAccessSpeed: false,
              guestVlanId: 100,
              dot1x: { controlDirection: 'inbound' },
              voiceVlanClients: true,
              urlRedirectWalledGardenEnabled: true,
              urlRedirectWalledGardenRanges: ['192.168.1.0/24'],
              guestGroupPolicyId: '1234',
              guestSgtId: 1284392014819,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    sValidator('param', z.object({ networkId: z.string(), accessPolicyNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    sValidator('param', z.object({ networkId: z.string(), accessPolicyNumber: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'Name of the access policy(max length 255)' })
            .exactOptional(),
          radiusServers: z
            .array(
              z.object({
                serverId: z
                  .string()
                  .meta({ description: 'Unique ID of the RADIUS server to update' })
                  .exactOptional(),
                organizationRadiusServerId: z
                  .string()
                  .meta({
                    description:
                      'Organization wide RADIUS server ID. Omit host, port and secret when this field is provided. If supplied, host and port must match the organization-wide server; secret is ignored',
                  })
                  .exactOptional(),
                host: z
                  .string()
                  .meta({
                    description:
                      'Public IP address or fully-qualified domain name of the RADIUS server',
                  })
                  .exactOptional(),
                port: z
                  .int()
                  .meta({
                    description: 'Port that the RADIUS server listens on for access requests',
                  })
                  .exactOptional(),
                secret: z
                  .string()
                  .meta({ description: 'RADIUS client shared secret' })
                  .exactOptional(),
                radsec: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Whether this RADIUS server assignment is configured to use RadSec',
                      }),
                  })
                  .meta({
                    description:
                      'RadSec settings for this RADIUS server assignment. If omitted, an existing server preserves its current transport and a new server uses RADIUS over UDP',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'List of RADIUS servers to require connecting devices to authenticate against before granting network access',
            })
            .exactOptional(),
          radius: z
            .object({
              criticalAuth: z
                .object({
                  dataVlanId: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'VLAN that clients who use data will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
                    })
                    .exactOptional(),
                  voiceVlanId: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'VLAN that clients who use voice will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
                    })
                    .exactOptional(),
                  suspendPortBounce: z
                    .boolean()
                    .meta({
                      description: 'Disable port bounce when RADIUS servers are unreachable',
                    })
                    .exactOptional(),
                  dataGroupPolicyId: z
                    .string()
                    .nullable()
                    .meta({ description: 'Group policy Number for data VLAN' })
                    .exactOptional(),
                  voiceGroupPolicyId: z
                    .string()
                    .nullable()
                    .meta({ description: 'Group policy Number for voice VLAN' })
                    .exactOptional(),
                  dataSgtId: z
                    .int()
                    .nullable()
                    .meta({ description: 'Security Group Tag ID for data VLAN' })
                    .exactOptional(),
                  voiceSgtId: z
                    .int()
                    .nullable()
                    .meta({ description: 'Security Group Tag ID for voice VLAN' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Critical auth settings for when authentication is rejected by the RADIUS server',
                })
                .exactOptional(),
              failedAuthVlanId: z
                .int()
                .nullable()
                .meta({
                  description:
                    'VLAN that clients will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
                })
                .exactOptional(),
              failedAuthGroupPolicyId: z
                .string()
                .nullable()
                .meta({ description: 'Group policy Number for failed authentication group policy' })
                .exactOptional(),
              failedAuthSgtId: z
                .int()
                .nullable()
                .meta({
                  description: 'Security Group Tag ID for failed authentication group policy',
                })
                .exactOptional(),
              reAuthenticationInterval: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Re-authentication period in seconds. Will be null if hostMode is Multi-Auth',
                })
                .exactOptional(),
              cache: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enable to cache authorization and authentication responses on the RADIUS server',
                    })
                    .exactOptional(),
                  timeout: z
                    .int()
                    .meta({
                      description:
                        'If RADIUS caching is enabled, this value dictates how long the cache will remain in the RADIUS server, in hours, to allow network access without authentication',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Object for RADIUS Cache Settings' })
                .exactOptional(),
              authentication: z
                .object({
                  mode: z
                    .enum(['Closed', 'Open'])
                    .nullable()
                    .meta({ description: 'Authentication mode of the policy  ( Open | Closed ) ' })
                    .exactOptional(),
                })
                .meta({ description: 'Object for authentication mode settings' })
                .exactOptional(),
              preAuthenticationGroupPolicyId: z
                .string()
                .nullable()
                .meta({ description: 'Group policy Number for pre-authentication group policy' })
                .exactOptional(),
            })
            .meta({ description: 'Object for RADIUS Settings' })
            .exactOptional(),
          guestPortBouncing: z
            .boolean()
            .meta({
              description:
                'If enabled, Meraki devices will periodically send access-request messages to these RADIUS servers',
            })
            .exactOptional(),
          radiusTestingEnabled: z
            .boolean()
            .meta({
              description:
                'If enabled, Meraki devices will periodically send access-request messages to these RADIUS servers',
            })
            .exactOptional(),
          radiusCoaSupportEnabled: z
            .boolean()
            .meta({
              description:
                'Change of authentication for RADIUS re-authentication and disconnection',
            })
            .exactOptional(),
          radiusAccountingEnabled: z
            .boolean()
            .meta({
              description:
                'Enable to send start, interim-update and stop messages to a configured RADIUS accounting server for tracking connected clients',
            })
            .exactOptional(),
          radiusAccountingServers: z
            .array(
              z.object({
                serverId: z
                  .string()
                  .meta({ description: 'Unique ID of the RADIUS accounting server to update' })
                  .exactOptional(),
                organizationRadiusServerId: z
                  .string()
                  .meta({
                    description:
                      'Organization wide RADIUS server ID. Omit host, port and secret when this field is provided. If supplied, host and port must match the organization-wide server; secret is ignored',
                  })
                  .exactOptional(),
                host: z
                  .string()
                  .meta({
                    description:
                      'Public IP address or fully-qualified domain name of the RADIUS accounting server',
                  })
                  .exactOptional(),
                port: z
                  .int()
                  .meta({
                    description:
                      'Port that the RADIUS Accounting server listens on for access requests',
                  })
                  .exactOptional(),
                secret: z
                  .string()
                  .meta({ description: 'RADIUS client shared secret' })
                  .exactOptional(),
                radsec: z
                  .object({
                    enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Whether this RADIUS accounting server assignment is configured to use RadSec',
                      }),
                  })
                  .meta({
                    description:
                      'RadSec settings for this RADIUS accounting server assignment. If omitted, an existing server preserves its current transport and a new server uses RADIUS over UDP',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'List of RADIUS accounting servers to require connecting devices to authenticate against before granting network access',
            })
            .exactOptional(),
          radiusGroupAttribute: z
            .string()
            .meta({
              description: 'Acceptable values are `""` for None, or `"11"` for Group Policies ACL',
            })
            .exactOptional(),
          hostMode: z
            .enum(['Multi-Auth', 'Multi-Domain', 'Multi-Host', 'Single-Host'])
            .meta({ description: 'Choose the Host Mode for the access policy.' })
            .exactOptional(),
          accessPolicyType: z
            .enum(['802.1x', 'Hybrid authentication', 'MAC authentication bypass'])
            .meta({
              description:
                "Access Type of the policy. Automatically 'Hybrid authentication' when hostMode is 'Multi-Domain'.",
            })
            .exactOptional(),
          increaseAccessSpeed: z
            .boolean()
            .meta({
              description:
                "Enabling this option will make switches execute 802.1X and MAC-bypass authentication simultaneously so that clients authenticate faster. Only required when accessPolicyType is 'Hybrid Authentication.",
            })
            .exactOptional(),
          guestVlanId: z
            .int()
            .nullable()
            .meta({
              description:
                'ID for the guest VLAN allow unauthorized devices access to limited network resources',
            })
            .exactOptional(),
          dot1x: z
            .object({
              controlDirection: z
                .enum(['both', 'inbound'])
                .nullable()
                .meta({
                  description:
                    "Supports either 'both' or 'inbound'. Set to 'inbound' to allow unauthorized egress on the switchport. Set to 'both' to control both traffic directions with authorization. Defaults to 'both'",
                })
                .exactOptional(),
            })
            .meta({ description: '802.1x Settings' })
            .exactOptional(),
          voiceVlanClients: z
            .boolean()
            .meta({
              description:
                "CDP/LLDP capable voice clients will be able to use this VLAN. Automatically true when hostMode is 'Multi-Domain'.",
            })
            .exactOptional(),
          urlRedirectWalledGardenEnabled: z
            .boolean()
            .meta({
              description:
                'Enable to restrict access for clients to a specific set of IP addresses or hostnames prior to authentication',
            })
            .exactOptional(),
          urlRedirectWalledGardenRanges: z
            .array(z.string())
            .meta({
              description:
                'IP address ranges, in CIDR notation, to restrict access for clients to a specific set of IP addresses or hostnames prior to authentication',
            })
            .exactOptional(),
          guestGroupPolicyId: z
            .string()
            .nullable()
            .meta({ description: 'Group policy Number for guest group policy' })
            .exactOptional(),
          guestSgtId: z
            .int()
            .nullable()
            .meta({ description: 'Security Group Tag ID for guest group policy' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Access policy #1',
              radiusServers: [
                {
                  serverId: '1',
                  organizationRadiusServerId: '42',
                  host: '1.2.3.4',
                  port: 22,
                  secret: 'secret',
                  radsec: { enabled: false },
                },
              ],
              radius: {
                criticalAuth: {
                  dataVlanId: 100,
                  voiceVlanId: 100,
                  suspendPortBounce: true,
                  dataGroupPolicyId: '1234',
                  voiceGroupPolicyId: '1234',
                  dataSgtId: 1234,
                  voiceSgtId: 1234,
                },
                failedAuthVlanId: 100,
                failedAuthGroupPolicyId: '1234',
                failedAuthSgtId: 1284392014819,
                reAuthenticationInterval: 120,
                cache: { enabled: false, timeout: 24 },
                authentication: { mode: 'Open' },
                preAuthenticationGroupPolicyId: '1234',
              },
              guestPortBouncing: false,
              radiusTestingEnabled: false,
              radiusCoaSupportEnabled: false,
              radiusAccountingEnabled: true,
              radiusAccountingServers: [
                {
                  serverId: '2',
                  organizationRadiusServerId: '42',
                  host: '1.2.3.4',
                  port: 22,
                  secret: 'secret',
                  radsec: { enabled: true },
                },
              ],
              radiusGroupAttribute: '11',
              hostMode: 'Single-Host',
              accessPolicyType: 'Hybrid authentication',
              increaseAccessSpeed: false,
              guestVlanId: 100,
              dot1x: { controlDirection: 'inbound' },
              voiceVlanClients: true,
              urlRedirectWalledGardenEnabled: true,
              urlRedirectWalledGardenRanges: ['192.168.1.0/24'],
              guestGroupPolicyId: '1234',
              guestSgtId: 1284392014819,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    sValidator('param', z.object({ networkId: z.string(), accessPolicyNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/alternateManagementInterface',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/alternateManagementInterface',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Boolean value to enable or disable AMI configuration. If enabled, VLAN and protocols must be set',
            })
            .exactOptional(),
          vlanId: z
            .int()
            .meta({ description: 'Alternate management VLAN, must be between 1 and 4094' })
            .exactOptional(),
          protocols: z
            .array(z.enum(['radius', 'snmp', 'syslog']))
            .meta({
              description:
                "Can be one or more of the following values: 'radius', 'snmp' or 'syslog'",
            })
            .exactOptional(),
          switches: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Switch serial number' }),
                alternateManagementIp: z
                  .string()
                  .meta({
                    description:
                      'Switch alternative management IP. To remove a prior IP setting, provide an empty string',
                  }),
                subnetMask: z
                  .string()
                  .meta({
                    description:
                      'Switch subnet mask in IP format. Required for some switch models when configuring a static alternate management IP',
                  })
                  .exactOptional(),
                gateway: z
                  .string()
                  .meta({
                    description:
                      'Switch gateway in IP format. Required for some switch models when configuring a static alternate management IP',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "Array of switch serial number and IP assignment. If parameter is present, it cannot have empty body. Note: switches parameter is not applicable for template networks, in other words, do not put 'switches' in the body when updating template networks. Also, an empty 'switches' array will remove all previous assignments",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              vlanId: 100,
              protocols: ['radius', 'snmp', 'syslog'],
              switches: [
                {
                  serial: 'Q234-ABCD-5678',
                  alternateManagementIp: '1.2.3.4',
                  subnetMask: '255.255.255.0',
                  gateway: '1.2.3.5',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dhcp/v4/servers/seen',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/dhcpServerPolicy',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          alerts: z
            .object({
              email: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'When enabled, send an email if a new DHCP server is seen. Default value is false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Email alert settings for DHCP servers' })
                .exactOptional(),
            })
            .meta({ description: 'Alert settings for DHCP servers' })
            .exactOptional(),
          defaultPolicy: z
            .enum(['allow', 'block'])
            .meta({ description: "'allow' or 'block' new DHCP servers. Default value is 'allow'." })
            .exactOptional(),
          allowedServers: z
            .array(z.string())
            .meta({
              description:
                'List the MAC addresses of DHCP servers to permit on the network when defaultPolicy is set to block. An empty array will clear the entries.',
            })
            .exactOptional(),
          blockedServers: z
            .array(z.string())
            .meta({
              description:
                'List the MAC addresses of DHCP servers to block on the network when defaultPolicy is set to allow. An empty array will clear the entries.',
            })
            .exactOptional(),
          arpInspection: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Enable or disable Dynamic ARP Inspection on the network. Default value is false.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Dynamic ARP Inspection settings' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              alerts: { email: { enabled: true } },
              defaultPolicy: 'block',
              blockedServers: ['00:50:56:00:00:03', '00:50:56:00:00:04'],
              allowedServers: ['00:50:56:00:00:01', '00:50:56:00:00:02'],
              alwaysAllowedServers: ['00:50:56:00:00:05', '00:50:56:00:00:06'],
              arpInspection: { enabled: true },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mac: z
            .string()
            .meta({ description: 'The mac address of the trusted server being added' }),
          vlan: z
            .int()
            .meta({
              description:
                'The VLAN of the trusted server being added. It must be between 1 and 4094',
            }),
          ipv4: z
            .object({
              address: z
                .string()
                .meta({ description: 'The IPv4 address of the trusted server being added' }),
            })
            .meta({ description: 'The IPv4 attributes of the trusted server being added' }),
        })
        .meta({
          examples: [{ mac: '00:11:22:33:44:55', vlan: 100, ipv4: { address: '1.2.3.4' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers/:trustedServerId',
    sValidator('param', z.object({ networkId: z.string(), trustedServerId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mac: z
            .string()
            .meta({ description: 'The updated mac address of the trusted server' })
            .exactOptional(),
          vlan: z
            .int()
            .meta({
              description: 'The updated VLAN of the trusted server. It must be between 1 and 4094',
            })
            .exactOptional(),
          ipv4: z
            .object({
              address: z
                .string()
                .meta({ description: 'The updated IPv4 address of the trusted server' })
                .exactOptional(),
            })
            .meta({ description: 'The updated IPv4 attributes of the trusted server' })
            .exactOptional(),
        })
        .meta({
          examples: [{ mac: '00:11:22:33:44:55', vlan: 100, ipv4: { address: '1.2.3.4' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers/:trustedServerId',
    sValidator('param', z.object({ networkId: z.string(), trustedServerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/warnings/byDevice',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dscpToCosMappings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/dscpToCosMappings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mappings: z
            .array(
              z.object({
                dscp: z
                  .int()
                  .meta({
                    description:
                      'The Differentiated Services Code Point (DSCP) tag in the IP header that will be mapped to a particular Class-of-Service (CoS) queue. Value can be in the range of 0 to 63 inclusive.',
                  }),
                cos: z
                  .int()
                  .meta({
                    description:
                      'The actual layer-2 CoS queue the DSCP value is mapped to. These are not bits set on outgoing frames. Value can be in the range of 0 to 5 inclusive.',
                  }),
                title: z
                  .string()
                  .meta({ description: 'Label for the mapping (optional).' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An array of DSCP to CoS mappings. An empty array will reset the mappings to default.',
            }),
        })
        .meta({ examples: [{ mappings: [{ dscp: 1, cos: 1, title: 'Video' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/linkAggregations',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/linkAggregations',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          switchPorts: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Serial number of the switch.' }),
                portId: z
                  .string()
                  .meta({
                    description:
                      'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                  }),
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
                profile: z.string().meta({ description: 'Profile identifier.' }),
                portId: z
                  .string()
                  .meta({
                    description:
                      'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                  }),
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
              switchPorts: [{ serial: 'Q234-ABCD-0001', portId: '1' }],
              switchProfilePorts: [{ profile: '1234', portId: '2' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    sValidator('param', z.object({ networkId: z.string(), linkAggregationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          switchPorts: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Serial number of the switch.' }),
                portId: z
                  .string()
                  .meta({
                    description:
                      'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                  }),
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
                profile: z.string().meta({ description: 'Profile identifier.' }),
                portId: z
                  .string()
                  .meta({
                    description:
                      'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                  }),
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
              switchPorts: [{ serial: 'Q234-ABCD-0001', portId: '1' }],
              switchProfilePorts: [{ profile: '1234', portId: '2' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    sValidator('param', z.object({ networkId: z.string(), linkAggregationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/mtu',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/mtu',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          defaultMtuSize: z
            .int()
            .meta({ description: 'MTU size for the entire network. Default value is 9578.' })
            .exactOptional(),
          overrides: z
            .array(
              z.object({
                switches: z
                  .array(z.string())
                  .meta({
                    description: 'List of switch serials. Applicable only for switch network.',
                  })
                  .exactOptional(),
                switchProfiles: z
                  .array(z.string())
                  .meta({
                    description:
                      'List of switch template IDs. Applicable only for template network.',
                  })
                  .exactOptional(),
                mtuSize: z
                  .int()
                  .meta({ description: 'MTU size for the switches or switch templates.' }),
              }),
            )
            .meta({
              description:
                'Override MTU size for individual switches or switch templates. An empty array will clear overrides.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              defaultMtuSize: 9578,
              overrides: [
                {
                  switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
                  switchProfiles: ['1284392014819', '2983092129865'],
                  mtuSize: 1500,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/portSchedules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/portSchedules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name for your port schedule. Required' }),
          portSchedule: z
            .object({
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
                monday: { active: true, from: '9:00', to: '17:00' },
                tuesday: { active: true, from: '9:00', to: '17:00' },
                wednesday: { active: true, from: '9:00', to: '17:00' },
                thursday: { active: true, from: '9:00', to: '17:00' },
                friday: { active: true, from: '9:00', to: '17:00' },
                saturday: { active: false, from: '0:00', to: '24:00' },
                sunday: { active: false, from: '0:00', to: '24:00' },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    sValidator('param', z.object({ networkId: z.string(), portScheduleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name for your port schedule.' })
            .exactOptional(),
          portSchedule: z
            .object({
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
                monday: { active: true, from: '9:00', to: '17:00' },
                tuesday: { active: true, from: '9:00', to: '17:00' },
                wednesday: { active: true, from: '9:00', to: '17:00' },
                thursday: { active: true, from: '9:00', to: '17:00' },
                friday: { active: true, from: '9:00', to: '17:00' },
                saturday: { active: false, from: '0:00', to: '24:00' },
                sunday: { active: false, from: '0:00', to: '24:00' },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    sValidator('param', z.object({ networkId: z.string(), portScheduleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/qosRules',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/qosRules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          vlan: z
            .int()
            .nullable()
            .meta({
              description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
            }),
          protocol: z
            .enum(['ANY', 'TCP', 'UDP'])
            .meta({ description: 'The protocol of the incoming packet. Default value is "ANY"' })
            .exactOptional(),
          srcPort: z
            .int()
            .nullable()
            .meta({
              description:
                'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            })
            .exactOptional(),
          srcPortRange: z
            .string()
            .meta({
              description:
                'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP.',
            })
            .exactOptional(),
          dstPort: z
            .int()
            .nullable()
            .meta({
              description:
                'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            })
            .exactOptional(),
          dstPortRange: z
            .string()
            .meta({
              description:
                'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP.',
            })
            .exactOptional(),
          dscp: z
            .int()
            .meta({
              description:
                'DSCP tag for the incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              vlan: 100,
              protocol: 'TCP',
              srcPort: 2000,
              srcPortRange: '70-80',
              dstPort: 3000,
              dstPortRange: '3000-3100',
              dscp: 0,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/qosRules/order',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/qosRules/order',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ruleIds: z
            .array(z.string())
            .meta({
              description:
                'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
            }),
        })
        .meta({ examples: [{ ruleIds: ['1284392014819', '2983092129865'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    sValidator('param', z.object({ networkId: z.string(), qosRuleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    sValidator('param', z.object({ networkId: z.string(), qosRuleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          vlan: z
            .int()
            .nullable()
            .meta({
              description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
            })
            .exactOptional(),
          protocol: z
            .enum(['ANY', 'TCP', 'UDP'])
            .meta({ description: 'The protocol of the incoming packet. Default value is "ANY"' })
            .exactOptional(),
          srcPort: z
            .int()
            .nullable()
            .meta({
              description:
                'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            })
            .exactOptional(),
          srcPortRange: z
            .string()
            .meta({
              description:
                'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP.',
            })
            .exactOptional(),
          dstPort: z
            .int()
            .nullable()
            .meta({
              description:
                'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            })
            .exactOptional(),
          dstPortRange: z
            .string()
            .meta({
              description:
                'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP.',
            })
            .exactOptional(),
          dscp: z
            .int()
            .meta({
              description:
                'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              vlan: 100,
              protocol: 'TCP',
              srcPort: 2000,
              srcPortRange: '70-80',
              dstPort: 3000,
              dstPortRange: '3000-3100',
              dscp: 0,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    sValidator('param', z.object({ networkId: z.string(), qosRuleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/routing/multicast',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/routing/multicast',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          defaultSettings: z
            .object({
              igmpSnoopingEnabled: z
                .boolean()
                .meta({ description: 'IGMP snooping setting for entire network' }),
              floodUnknownMulticastTrafficEnabled: z
                .boolean()
                .meta({
                  description: 'Flood unknown multicast traffic setting for entire network',
                }),
            })
            .meta({
              description:
                'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
            })
            .exactOptional(),
          overrides: z
            .array(
              z.object({
                switchProfiles: z
                  .array(z.string())
                  .meta({ description: 'List of switch templates ids for template network' })
                  .exactOptional(),
                switches: z
                  .array(z.string())
                  .meta({ description: 'List of switch serials for non-template network' })
                  .exactOptional(),
                stacks: z
                  .array(z.string())
                  .meta({ description: 'List of switch stack ids for non-template network' })
                  .exactOptional(),
                igmpSnoopingEnabled: z
                  .boolean()
                  .meta({
                    description:
                      'IGMP snooping setting for switches, switch stacks or switch templates',
                  }),
                floodUnknownMulticastTrafficEnabled: z
                  .boolean()
                  .meta({
                    description:
                      'Flood unknown multicast traffic setting for switches, switch stacks or switch templates',
                  }),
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
              defaultSettings: {
                igmpSnoopingEnabled: true,
                floodUnknownMulticastTrafficEnabled: true,
              },
              overrides: [
                {
                  switchProfiles: ['1234', '4567'],
                  switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
                  stacks: ['789102', '123456', '129102'],
                  igmpSnoopingEnabled: true,
                  floodUnknownMulticastTrafficEnabled: true,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          interfaceIp: z
            .string()
            .meta({
              description: 'The IP address of the interface where the RP needs to be created.',
            }),
          multicastGroup: z
            .string()
            .meta({ description: "'Any', or the IP address of a multicast group" }),
          vrf: z
            .object({
              name: z.string().meta({ description: 'The name of the VRF' }).exactOptional(),
            })
            .meta({ description: 'The VRF with PIM enabled L3 interface' })
            .exactOptional(),
        })
        .meta({
          examples: [{ interfaceIp: '192.168.1.2', multicastGroup: 'Any', vrf: { name: 'Blue' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    sValidator('param', z.object({ networkId: z.string(), rendezvousPointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    sValidator('param', z.object({ networkId: z.string(), rendezvousPointId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          interfaceIp: z
            .string()
            .meta({
              description: 'The IP address of the interface where the RP needs to be created.',
            }),
          multicastGroup: z
            .string()
            .meta({ description: "'Any', or the IP address of a multicast group" }),
          vrf: z
            .object({
              name: z.string().meta({ description: 'The name of the VRF' }).exactOptional(),
            })
            .meta({ description: 'The VRF with PIM enabled L3 interface' })
            .exactOptional(),
        })
        .meta({
          examples: [{ interfaceIp: '192.168.1.2', multicastGroup: 'Any', vrf: { name: 'Blue' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    sValidator('param', z.object({ networkId: z.string(), rendezvousPointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/routing/ospf',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator('query', z.object({ vrf: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/routing/ospf',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator('query', z.object({ vrf: z.string().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Boolean value to enable or disable OSPF routing. OSPF routing is disabled by default.',
            })
            .exactOptional(),
          helloTimerInSeconds: z
            .int()
            .meta({
              description:
                'Time interval in seconds at which hello packet will be sent to OSPF neighbors to maintain connectivity. Value must be between 1 and 255. Default is 10 seconds.',
            })
            .exactOptional(),
          deadTimerInSeconds: z
            .int()
            .meta({
              description:
                'Time interval to determine when the peer will be declared inactive/dead. Value must be between 1 and 65535',
            })
            .exactOptional(),
          areas: z
            .array(
              z.object({
                areaId: z.string().meta({ description: 'OSPF area ID' }),
                areaName: z.string().meta({ description: 'Name of the OSPF area' }),
                areaType: z
                  .enum(['normal', 'nssa', 'stub'])
                  .meta({
                    description: 'Area types in OSPF. Must be one of: ["normal", "stub", "nssa"]',
                  }),
              }),
            )
            .meta({ description: 'OSPF areas' })
            .exactOptional(),
          v3: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Boolean value to enable or disable V3 OSPF routing. OSPF V3 routing is disabled by default.',
                })
                .exactOptional(),
              helloTimerInSeconds: z
                .int()
                .meta({
                  description:
                    'Time interval in seconds at which hello packet will be sent to OSPF neighbors to maintain connectivity. Value must be between 1 and 255. Default is 10 seconds.',
                })
                .exactOptional(),
              deadTimerInSeconds: z
                .int()
                .meta({
                  description:
                    'Time interval to determine when the peer will be declared inactive/dead. Value must be between 1 and 65535',
                })
                .exactOptional(),
              areas: z
                .array(
                  z.object({
                    areaId: z.string().meta({ description: 'OSPF area ID' }),
                    areaName: z.string().meta({ description: 'Name of the OSPF area' }),
                    areaType: z
                      .enum(['normal', 'nssa', 'stub'])
                      .meta({
                        description:
                          'Area types in OSPF. Must be one of: ["normal", "stub", "nssa"]',
                      }),
                  }),
                )
                .meta({ description: 'OSPF v3 areas' })
                .exactOptional(),
            })
            .meta({ description: 'OSPF v3 configuration' })
            .exactOptional(),
          md5AuthenticationEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean value to enable or disable MD5 authentication. MD5 authentication is disabled by default.',
            })
            .exactOptional(),
          md5AuthenticationKey: z
            .object({
              id: z
                .int()
                .meta({
                  description: 'MD5 authentication key index. Key index must be between 1 to 255',
                })
                .exactOptional(),
              passphrase: z
                .string()
                .meta({ description: 'MD5 authentication passphrase' })
                .exactOptional(),
            })
            .meta({
              description:
                'MD5 authentication credentials. This param is only relevant if md5AuthenticationEnabled is true',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              helloTimerInSeconds: 10,
              deadTimerInSeconds: 40,
              areas: [{ areaId: '1284392014819', areaName: 'Backbone', areaType: 'normal' }],
              v3: {
                enabled: true,
                helloTimerInSeconds: 10,
                deadTimerInSeconds: 40,
                areas: [{ areaId: '1284392014819', areaName: 'V3 Backbone', areaType: 'normal' }],
              },
              md5AuthenticationEnabled: true,
              md5AuthenticationKey: { id: 1234, passphrase: 'abc1234' },
              vrf: 'Blue',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          vlan: z.int().meta({ description: 'Management VLAN' }).exactOptional(),
          useCombinedPower: z
            .boolean()
            .meta({
              description:
                'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
            })
            .exactOptional(),
          powerExceptions: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Serial number of the switch' }),
                powerType: z
                  .enum(['combined', 'redundant', 'useNetworkSetting'])
                  .meta({
                    description: 'Per switch exception (combined, redundant, useNetworkSetting)',
                  }),
              }),
            )
            .meta({ description: 'Exceptions on a per switch basis to "useCombinedPower"' })
            .exactOptional(),
          uplinkClientSampling: z
            .object({ enabled: z.boolean().meta({ description: 'Enable uplink client sampling' }) })
            .meta({ description: 'Uplink client sampling' })
            .exactOptional(),
          macBlocklist: z
            .object({ enabled: z.boolean().meta({ description: 'Enable MAC blocklist' }) })
            .meta({ description: 'MAC blocklist' })
            .exactOptional(),
          clientTracking: z
            .object({
              deviceConfigMode: z
                .object({})
                .meta({ description: 'Device Config mode settings.' })
                .exactOptional(),
            })
            .meta({ description: 'Client tracking settings.' })
            .exactOptional(),
          portChannelFallback: z
            .boolean()
            .meta({ description: 'Port channel fallback' })
            .exactOptional(),
          uplinkSelection: z
            .object({
              failback: z
                .object({
                  enabled: z.boolean().meta({ description: 'Enable preferred uplink failback.' }),
                })
                .meta({
                  description:
                    'If a preferred uplink ever goes offline, we will periodically reattempt it.',
                }),
              candidates: z
                .enum(['all', 'designated'])
                .meta({
                  description:
                    "'all' lets devices try any potential interface. 'designated' restricts to specified candidates (configured via the Routing & DHCP page).",
                }),
            })
            .meta({ description: 'Settings related to uplink selection on IOS-XE switches.' })
            .exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the new stack' }),
          serials: z
            .array(z.string())
            .meta({ description: 'An array of switch serials to be added into the new stack' }),
        })
        .meta({
          examples: [{ name: 'A cool stack', serials: ['QBZY-XWVU-TSRQ', 'QBAB-CDEF-GHIJ'] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the switch stack' }).exactOptional(),
          members: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({ description: 'Serial number of a switch to include in the stack' }),
              }),
            )
            .meta({
              description:
                'The complete list of switches that should be in the stack. Minimum 2 and maximum 8 members. Omitting this field leaves stack membership unchanged.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'A cool stack', members: [{ serial: 'QBZY-XWVU-TSRQ' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/add',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serial: z.string().meta({ description: 'The serial of the switch to be added' }),
        })
        .meta({ examples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/remove',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serial: z.string().meta({ description: 'The serial of the switch to be removed' }),
        })
        .meta({ examples: [{ serial: 'QBZY-XWVU-TSRQ' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    sValidator(
      'query',
      z.object({
        mode: z.enum(['loopback', 'oob_management', 'routed', 'vlan']).exactOptional(),
        protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'A friendly name or description for the interface or VLAN (max length 128 characters).',
            }),
          mode: z
            .enum(['loopback', 'oob_management', 'routed', 'vlan'])
            .meta({
              description:
                "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
            })
            .exactOptional(),
          subnet: z
            .string()
            .nullable()
            .meta({
              description:
                'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
            })
            .exactOptional(),
          switchPortId: z
            .string()
            .nullable()
            .meta({
              description:
                'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
            })
            .exactOptional(),
          interfaceIp: z
            .string()
            .nullable()
            .meta({
              description:
                'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
            })
            .exactOptional(),
          mtu: z
            .int()
            .nullable()
            .meta({
              description:
                'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
            })
            .exactOptional(),
          multicastRouting: z
            .enum(['IGMP snooping querier', 'disabled', 'enabled'])
            .meta({
              description:
                "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
            })
            .exactOptional(),
          vlanId: z
            .int()
            .nullable()
            .meta({
              description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
            })
            .exactOptional(),
          defaultGateway: z
            .string()
            .meta({
              description:
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
            })
            .exactOptional(),
          ospfSettings: z
            .object({
              area: z
                .string()
                .meta({
                  description:
                    "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                })
                .exactOptional(),
              cost: z
                .int()
                .meta({
                  description:
                    'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                })
                .exactOptional(),
              isPassiveEnabled: z
                .boolean()
                .meta({
                  description:
                    'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                })
                .exactOptional(),
              networkType: z
                .enum(['broadcast', 'point-to-point'])
                .meta({ description: 'OSPF network type' })
                .exactOptional(),
            })
            .meta({ description: 'The OSPF routing settings of the interface.' })
            .exactOptional(),
          ipv6: z
            .object({
              assignmentMode: z
                .string()
                .nullable()
                .meta({
                  description:
                    "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                })
                .exactOptional(),
              prefix: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                })
                .exactOptional(),
              address: z
                .string()
                .nullable()
                .meta({
                  description:
                    "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                })
                .exactOptional(),
              gateway: z
                .string()
                .meta({
                  description:
                    'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The IPv6 settings of the interface.' })
            .exactOptional(),
          vrf: z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the VRF this interface belongs to.' })
                .exactOptional(),
            })
            .meta({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            })
            .exactOptional(),
          loopback: z
            .object({})
            .meta({ description: 'The loopback settings of the interface.' })
            .exactOptional(),
          bidirectionalForwardingDetection: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether BFD is enabled on the L3 interface.' })
                .exactOptional(),
              intervalInterface: z
                .object({
                  msecs: z
                    .int()
                    .nullable()
                    .meta({ description: 'BFD transmit interval in milliseconds.' })
                    .exactOptional(),
                  minRx: z
                    .int()
                    .nullable()
                    .meta({ description: 'Minimum BFD receive interval in milliseconds.' })
                    .exactOptional(),
                  multiplier: z
                    .int()
                    .nullable()
                    .meta({ description: 'BFD detection multiplier.' })
                    .exactOptional(),
                })
                .meta({ description: 'BFD interval configuration for the L3 interface.' })
                .exactOptional(),
            })
            .meta({ description: 'BFD configuration for the L3 interface.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'L3 interface',
              mode: 'vlan',
              subnet: '192.168.1.0/24',
              switchPortId: '1',
              interfaceIp: '192.168.1.2',
              mtu: 1500,
              multicastRouting: 'disabled',
              vlanId: 100,
              defaultGateway: '192.168.1.1',
              ospfSettings: {
                area: '0',
                cost: 1,
                isPassiveEnabled: true,
                networkType: 'broadcast',
              },
              ipv6: {
                assignmentMode: 'static',
                prefix: '2001:db8::/32',
                address: '2001:db8::1',
                gateway: '2001:db8::2',
              },
              vrf: { name: 'Blue' },
              bidirectionalForwardingDetection: {
                enabled: true,
                intervalInterface: { msecs: 100, minRx: 75, multiplier: 5 },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), switchStackId: z.string(), interfaceId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), switchStackId: z.string(), interfaceId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'A friendly name or description for the interface or VLAN (max length 128 characters).',
            })
            .exactOptional(),
          subnet: z
            .string()
            .nullable()
            .meta({
              description:
                'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
            })
            .exactOptional(),
          switchPortId: z
            .string()
            .nullable()
            .meta({
              description:
                'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
            })
            .exactOptional(),
          interfaceIp: z
            .string()
            .nullable()
            .meta({
              description:
                'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
            })
            .exactOptional(),
          mtu: z
            .int()
            .nullable()
            .meta({
              description:
                'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
            })
            .exactOptional(),
          multicastRouting: z
            .enum(['IGMP snooping querier', 'disabled', 'enabled'])
            .meta({
              description:
                "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
            })
            .exactOptional(),
          vlanId: z
            .int()
            .nullable()
            .meta({
              description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
            })
            .exactOptional(),
          defaultGateway: z
            .string()
            .meta({
              description:
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
            })
            .exactOptional(),
          ospfSettings: z
            .object({
              area: z
                .string()
                .meta({
                  description:
                    "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                })
                .exactOptional(),
              cost: z
                .int()
                .meta({
                  description:
                    'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                })
                .exactOptional(),
              isPassiveEnabled: z
                .boolean()
                .meta({
                  description:
                    'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                })
                .exactOptional(),
              networkType: z
                .enum(['broadcast', 'point-to-point'])
                .meta({ description: 'OSPF network type' })
                .exactOptional(),
            })
            .meta({ description: 'The OSPF routing settings of the interface.' })
            .exactOptional(),
          ipv6: z
            .object({
              assignmentMode: z
                .string()
                .nullable()
                .meta({
                  description:
                    "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                })
                .exactOptional(),
              prefix: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                })
                .exactOptional(),
              address: z
                .string()
                .nullable()
                .meta({
                  description:
                    "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                })
                .exactOptional(),
              gateway: z
                .string()
                .meta({
                  description:
                    'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The IPv6 settings of the interface.' })
            .exactOptional(),
          vrf: z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the VRF this interface belongs to.' })
                .exactOptional(),
            })
            .meta({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            })
            .exactOptional(),
          loopback: z
            .object({})
            .meta({ description: 'The loopback settings of the interface.' })
            .exactOptional(),
          bidirectionalForwardingDetection: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether BFD is enabled on the L3 interface.' })
                .exactOptional(),
              intervalInterface: z
                .object({
                  msecs: z
                    .int()
                    .nullable()
                    .meta({ description: 'BFD transmit interval in milliseconds.' })
                    .exactOptional(),
                  minRx: z
                    .int()
                    .nullable()
                    .meta({ description: 'Minimum BFD receive interval in milliseconds.' })
                    .exactOptional(),
                  multiplier: z
                    .int()
                    .nullable()
                    .meta({ description: 'BFD detection multiplier.' })
                    .exactOptional(),
                })
                .meta({ description: 'BFD interval configuration for the L3 interface.' })
                .exactOptional(),
            })
            .meta({ description: 'BFD configuration for the L3 interface.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'L3 interface',
              subnet: '192.168.1.0/24',
              switchPortId: '1',
              interfaceIp: '192.168.1.2',
              mtu: 1500,
              multicastRouting: 'disabled',
              vlanId: 100,
              defaultGateway: '192.168.1.1',
              ospfSettings: {
                area: '0',
                cost: 1,
                isPassiveEnabled: true,
                networkType: 'broadcast',
              },
              ipv6: {
                assignmentMode: 'static',
                prefix: '2001:db8::/32',
                address: '2001:db8::1',
                gateway: '2001:db8::2',
              },
              vrf: { name: 'Blue' },
              bidirectionalForwardingDetection: {
                enabled: true,
                intervalInterface: { msecs: 100, minRx: 75, multiplier: 5 },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), switchStackId: z.string(), interfaceId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId/dhcp',
    sValidator(
      'param',
      z.object({ networkId: z.string(), switchStackId: z.string(), interfaceId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId/dhcp',
    sValidator(
      'param',
      z.object({ networkId: z.string(), switchStackId: z.string(), interfaceId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          dhcpMode: z
            .enum(['dhcpDisabled', 'dhcpRelay', 'dhcpServer'])
            .meta({
              description:
                "The DHCP mode options for the switch stack interface\n        ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
            })
            .exactOptional(),
          dhcpRelayServerIps: z
            .array(z.string())
            .meta({
              description:
                'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
            })
            .exactOptional(),
          dhcpLeaseTime: z
            .enum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'])
            .meta({
              description:
                "The DHCP lease time config for the dhcp server running on switch stack interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
            })
            .exactOptional(),
          dnsNameserversOption: z
            .enum(['custom', 'googlePublicDns', 'openDns'])
            .meta({
              description:
                "The DHCP name server option for the dhcp server running on the switch stack interface\n        ('googlePublicDns', 'openDns' or 'custom')",
            })
            .exactOptional(),
          dnsCustomNameservers: z
            .array(z.string())
            .meta({
              description:
                "The DHCP name server IPs when DHCP name server option is '\n        custom'",
            })
            .exactOptional(),
          bootOptionsEnabled: z
            .boolean()
            .meta({
              description:
                'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        stack interface',
            })
            .exactOptional(),
          bootNextServer: z
            .string()
            .meta({
              description:
                'The PXE boot server IP for the DHCP server running on the switch stack interface',
            })
            .exactOptional(),
          bootFileName: z
            .string()
            .meta({
              description:
                'The PXE boot server file name for the DHCP server running on the switch stack interface',
            })
            .exactOptional(),
          dhcpOptions: z
            .array(
              z.object({
                code: z
                  .string()
                  .meta({
                    description:
                      'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                  }),
                type: z
                  .enum(['hex', 'integer', 'ip', 'text'])
                  .meta({
                    description:
                      "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
                  }),
                value: z.string().meta({ description: 'The value of the DHCP option' }),
              }),
            )
            .meta({
              description:
                'Array of DHCP options consisting of code, type and value for the DHCP server running on the\n        switch stack interface',
            })
            .exactOptional(),
          reservedIpRanges: z
            .array(
              z.object({
                start: z
                  .string()
                  .meta({ description: 'The starting IP address of the reserved IP range' }),
                end: z
                  .string()
                  .meta({ description: 'The ending IP address of the reserved IP range' }),
                comment: z
                  .string()
                  .meta({ description: 'The comment for the reserved IP range' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
            })
            .exactOptional(),
          fixedIpAssignments: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The name of the client which has fixed IP address' }),
                mac: z
                  .string()
                  .meta({
                    description: 'The MAC address of the client which has fixed IP address',
                  }),
                ip: z
                  .string()
                  .meta({
                    description:
                      'The IP address of the client which has fixed IP address assigned to it',
                  }),
              }),
            )
            .meta({
              description:
                'Array of DHCP fixed IP assignments for the DHCP server running on the switch stack interface',
            })
            .exactOptional(),
          dhcpDefaultRouterIps: z
            .string()
            .meta({
              description:
                'The DHCP default router IPs for the DHCP server running on the switch stack interface',
            })
            .exactOptional(),
          dhcpDomainName: z
            .string()
            .nullable()
            .meta({
              description:
                'The DHCP domain name for the DHCP server running on the switch stack interface',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              dhcpMode: 'dhcpServer',
              dhcpRelayServerIps: ['1.2.3.4'],
              dhcpLeaseTime: '1 day',
              dnsNameserversOption: 'custom',
              dnsCustomNameservers: ['8.8.8.8, 8.8.4.4'],
              bootOptionsEnabled: true,
              bootNextServer: '1.2.3.4',
              bootFileName: 'home_boot_file',
              dhcpOptions: [{ code: '5', type: 'text', value: 'five' }],
              reservedIpRanges: [
                { start: '192.168.1.1', end: '192.168.1.10', comment: 'A reserved IP range' },
              ],
              fixedIpAssignments: [
                {
                  name: 'Cisco Meraki valued client',
                  mac: '22:33:44:55:66:77',
                  ip: '192.168.1.12',
                },
              ],
              dhcpDefaultRouterIps: '192.168.1.1, 192.168.1.2',
              dhcpDomainName: 'example.com',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes',
    sValidator('param', z.object({ networkId: z.string(), switchStackId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'Name or description for layer 3 static route' })
            .exactOptional(),
          subnet: z
            .string()
            .meta({
              description:
                'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
            }),
          nextHopIp: z
            .string()
            .meta({
              description:
                'IP address of the next hop device to which the device sends its traffic for the subnet',
            }),
          advertiseViaOspfEnabled: z
            .boolean()
            .meta({ description: 'Option to advertise static route via OSPF' })
            .exactOptional(),
          preferOverOspfRoutesEnabled: z
            .boolean()
            .meta({ description: 'Option to prefer static route over OSPF routes' })
            .exactOptional(),
          vrf: z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the VRF this static route belongs to' })
                .exactOptional(),
              leakRouteToDefaultVrf: z
                .boolean()
                .meta({ description: 'Whether or not next-hop IP is reachable via default VRF' })
                .exactOptional(),
            })
            .meta({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My route',
              subnet: '192.168.1.0/24',
              nextHopIp: '1.2.3.4',
              advertiseViaOspfEnabled: false,
              preferOverOspfRoutesEnabled: false,
              vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), switchStackId: z.string(), staticRouteId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), switchStackId: z.string(), staticRouteId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'Name or description for layer 3 static route' })
            .exactOptional(),
          subnet: z
            .string()
            .meta({
              description:
                'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
            })
            .exactOptional(),
          nextHopIp: z
            .string()
            .meta({
              description:
                'IP address of the next hop device to which the device sends its traffic for the subnet',
            })
            .exactOptional(),
          managementNextHop: z
            .string()
            .nullable()
            .meta({ description: 'Optional fallback IP address for management traffic' })
            .exactOptional(),
          advertiseViaOspfEnabled: z
            .boolean()
            .meta({ description: 'Option to advertise static route via OSPF' })
            .exactOptional(),
          preferOverOspfRoutesEnabled: z
            .boolean()
            .meta({ description: 'Option to prefer static route over OSPF routes' })
            .exactOptional(),
          vrf: z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the VRF this static route belongs to' })
                .exactOptional(),
              leakRouteToDefaultVrf: z
                .boolean()
                .meta({ description: 'Whether or not next-hop IP is reachable via default VRF' })
                .exactOptional(),
            })
            .meta({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My route',
              subnet: '192.168.1.0/24',
              nextHopIp: '1.2.3.4',
              managementNextHop: '1.2.3.5',
              advertiseViaOspfEnabled: false,
              preferOverOspfRoutesEnabled: false,
              vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), switchStackId: z.string(), staticRouteId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stormControl',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stormControl',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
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
          treatTheseTrafficTypesAsOneThreshold: z
            .array(z.string())
            .meta({ description: 'Grouped traffic types' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              broadcastThreshold: 30,
              multicastThreshold: 30,
              unknownUnicastThreshold: 30,
              treatTheseTrafficTypesAsOneThreshold: ['broadcast', 'multicast'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stp',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stp',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rstpEnabled: z
            .boolean()
            .meta({ description: 'The spanning tree protocol status in network' })
            .exactOptional(),
          stpBridgePriority: z
            .array(
              z.object({
                switchProfiles: z
                  .array(z.string())
                  .meta({ description: 'List of switch template IDs' })
                  .exactOptional(),
                switches: z
                  .array(z.string())
                  .meta({ description: 'List of switch serial numbers' })
                  .exactOptional(),
                stacks: z
                  .array(z.string())
                  .meta({ description: 'List of stack IDs' })
                  .exactOptional(),
                stpPriority: z
                  .int()
                  .meta({ description: 'STP priority for switch, stacks, or switch templates' }),
              }),
            )
            .meta({
              description:
                'STP bridge priority for switches/stacks or switch templates. An empty array will clear the STP bridge priority settings.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              rstpEnabled: true,
              stpBridgePriority: [
                {
                  switchProfiles: ['1098', '1099', '1100'],
                  switches: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
                  stacks: ['789102', '123456', '129102'],
                  stpPriority: 4096,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/syslogServers',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/syslogServers',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          servers: z
            .array(
              z.object({
                host: z
                  .string()
                  .meta({ description: 'The IP address or FQDN of the syslog server' }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/topology/linkLayer',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/traffic',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2592000),
          )
          .exactOptional(),
        deviceType: z.enum(['appliance', 'combined', 'switch', 'wireless']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/trafficAnalysis',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/trafficAnalysis',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mode: z
            .enum(['basic', 'detailed', 'disabled'])
            .meta({
              description:
                "    The traffic analysis mode for the network. Can be one of 'disabled' (do not collect traffic types),\n    'basic' (collect generic traffic categories), or 'detailed' (collect destination hostnames).\n",
            })
            .exactOptional(),
          customPieChartItems: z
            .array(
              z.object({
                name: z.string().meta({ description: 'The name of the custom pie chart item.' }),
                type: z
                  .enum(['host', 'ipRange', 'port'])
                  .meta({
                    description:
                      "    The signature type for the custom pie chart item. Can be one of 'host', 'port' or 'ipRange'.\n",
                  }),
                value: z
                  .string()
                  .meta({
                    description:
                      '    The value of the custom pie chart item. Valid syntax depends on the signature type of the chart item\n    (see sample request/response for more details).\n',
                  }),
              }),
            )
            .meta({
              description:
                'The list of items that make up the custom pie chart for traffic reporting.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              mode: 'disabled',
              customPieChartItems: [
                { name: 'Item from hostname', type: 'host', value: 'example.com' },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/trafficShaping/applicationCategories',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/trafficShaping/dscpTaggingOptions',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/unbind',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          retainConfigs: z
            .boolean()
            .meta({
              description:
                'Optional boolean to retain all the current configs given by the template.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ retainConfigs: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlanProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/vlanProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description: 'Name of the profile, string length must be from 1 to 255 characters',
            }),
          activeVlans: z
            .string()
            .meta({
              description:
                'The active VLANs for the VLAN profile. Only applicable to trunk ports. The given range must be inclusive of all named VLANs.',
            })
            .exactOptional(),
          vlanNames: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({
                    description: 'Name of the VLAN, string length must be from 1 to 32 characters',
                  }),
                vlanId: z.string().meta({ description: 'VLAN ID' }),
                adaptivePolicyGroup: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Adaptive Policy Group ID' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Adaptive Policy Group assigned to Vlan ID' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An array of named VLANs' }),
          vlanGroups: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({
                    description: 'Name of the VLAN, string length must be from 1 to 32 characters',
                  }),
                vlanIds: z.string().meta({ description: 'Comma-separated VLAN IDs or ID ranges' }),
              }),
            )
            .meta({ description: 'An array of VLAN groups' }),
          iname: z.string().meta({ description: 'IName of the profile' }),
        })
        .meta({
          examples: [
            {
              name: 'My VLAN profile name',
              activeVlans: '1-1000',
              vlanNames: [{ name: 'named-1', vlanId: '1', adaptivePolicyGroup: { id: '791' } }],
              vlanGroups: [{ name: 'named-group-1', vlanIds: '2,5-7' }],
              iname: 'Profile1',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlanProfiles/assignments/byDevice',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['switch', 'wireless'])),
          )
          .exactOptional(),
        stackIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/vlanProfiles/assignments/reassign',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          vlanProfile: z
            .object({ iname: z.string().meta({ description: 'IName of the VLAN Profile' }) })
            .meta({ description: 'The VLAN Profile' })
            .exactOptional(),
          serials: z.array(z.string()).meta({ description: 'Array of Device Serials' }),
          stackIds: z.array(z.string()).meta({ description: 'Array of Switch Stack IDs' }),
        })
        .meta({
          examples: [
            { vlanProfile: { iname: 'Profile1' }, serials: ['Q234-ABCD-5678'], stackIds: ['1234'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlanProfiles/:iname',
    sValidator('param', z.object({ networkId: z.string(), iname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/vlanProfiles/:iname',
    sValidator('param', z.object({ networkId: z.string(), iname: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description: 'Name of the profile, string length must be from 1 to 255 characters',
            }),
          activeVlans: z
            .string()
            .meta({
              description:
                'The active VLANs for the VLAN profile. Only applicable to trunk ports. The given range must be inclusive of all named VLANs.',
            })
            .exactOptional(),
          vlanNames: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({
                    description: 'Name of the VLAN, string length must be from 1 to 32 characters',
                  }),
                vlanId: z.string().meta({ description: 'VLAN ID' }),
                adaptivePolicyGroup: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Adaptive Policy Group ID' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Adaptive Policy Group assigned to Vlan ID' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An array of named VLANs' }),
          vlanGroups: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({
                    description: 'Name of the VLAN, string length must be from 1 to 32 characters',
                  }),
                vlanIds: z.string().meta({ description: 'Comma-separated VLAN IDs or ID ranges' }),
              }),
            )
            .meta({ description: 'An array of VLAN groups' }),
        })
        .meta({
          examples: [
            {
              name: 'My VLAN profile name',
              activeVlans: '1-1000',
              vlanNames: [{ name: 'named-1', vlanId: '1', adaptivePolicyGroup: { id: '791' } }],
              vlanGroups: [{ name: 'named-group-1', vlanIds: '2,5-7' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/vlanProfiles/:iname',
    sValidator('param', z.object({ networkId: z.string(), iname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/httpServers',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/webhooks/httpServers',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'A name for easy reference to the HTTP server' }),
          url: z
            .string()
            .meta({ description: 'The URL of the HTTP server. Once set, cannot be updated.' }),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in POSTs sent to the HTTP server. This secret can be used to verify that the request was sent by Meraki.',
            })
            .exactOptional(),
          payloadTemplate: z
            .object({
              payloadTemplateId: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00001' for the Meraki template. For Meraki-included templates: for the Webex (included) template use 'wpt_00002'; for the Slack (included) template use 'wpt_00003'; for the Microsoft Teams (included) template use 'wpt_00004'; for the ServiceNow (included) template use 'wpt_00006'; for the PagerDuty (included) template use 'wpt_00007'; for the Push (included) template use 'wpt_00008'",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the payload template.' })
                .exactOptional(),
            })
            .meta({
              description: 'The payload template to use when posting data to the HTTP server.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Example Webhook Server',
              url: 'https://example.com',
              sharedSecret: 'shhh',
              payloadTemplate: { payloadTemplateId: 'wpt_00001', name: 'Meraki (included)' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    sValidator('param', z.object({ networkId: z.string(), httpServerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    sValidator('param', z.object({ networkId: z.string(), httpServerId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'A name for easy reference to the HTTP server' })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in POSTs sent to the HTTP server. This secret can be used to verify that the request was sent by Meraki.',
            })
            .exactOptional(),
          payloadTemplate: z
            .object({
              payloadTemplateId: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00001' for the Meraki template. For Meraki-included templates: for the Webex (included) template use 'wpt_00002'; for the Slack (included) template use 'wpt_00003'; for the Microsoft Teams (included) template use 'wpt_00004'; for the ServiceNow (included) template use 'wpt_00006'; for the PagerDuty (included) template use 'wpt_00007'; for the Push (included) template use 'wpt_00008'",
                })
                .exactOptional(),
            })
            .meta({
              description: 'The payload template to use when posting data to the HTTP server.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Example Webhook Server',
              sharedSecret: 'shhh',
              payloadTemplate: { payloadTemplateId: 'wpt_00001' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    sValidator('param', z.object({ networkId: z.string(), httpServerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/payloadTemplates',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/webhooks/payloadTemplates',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the new template' }),
          body: z
            .string()
            .meta({
              description:
                'The liquid template used for the body of the webhook message. Either `body` or `bodyFile` must be specified.',
            })
            .exactOptional(),
          headers: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The name of the header template' })
                  .exactOptional(),
                template: z
                  .string()
                  .meta({ description: 'The liquid template for the headers' })
                  .exactOptional(),
              }),
            )
            .nullable()
            .meta({ description: 'The liquid template used with the webhook headers.' })
            .exactOptional(),
          bodyFile: z
            .string()
            .meta({
              description:
                'A Base64 encoded file containing liquid template used for the body of the webhook message. Either `body` or `bodyFile` must be specified.',
            })
            .exactOptional(),
          headersFile: z
            .string()
            .meta({
              description:
                'A Base64 encoded file containing the liquid template used with the webhook headers.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Custom Template',
              body: '{"event_type":"{{alertTypeId}}","client_payload":{"text":"{{alertData}}"}}',
              headers: [{ name: 'Authorization', template: 'Bearer {{sharedSecret}}' }],
              bodyFile: 'Qm9keSBGaWxl',
              headersFile: 'SGVhZGVycyBGaWxl',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    sValidator('param', z.object({ networkId: z.string(), payloadTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    sValidator('param', z.object({ networkId: z.string(), payloadTemplateId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the template' }).exactOptional(),
          body: z
            .string()
            .meta({ description: 'The liquid template used for the body of the webhook message.' })
            .exactOptional(),
          headers: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The name of the header template' })
                  .exactOptional(),
                template: z
                  .string()
                  .meta({ description: 'The liquid template for the headers' })
                  .exactOptional(),
              }),
            )
            .nullable()
            .meta({ description: 'The liquid template used with the webhook headers.' })
            .exactOptional(),
          bodyFile: z
            .string()
            .meta({
              description:
                'A file containing liquid template used for the body of the webhook message.',
            })
            .exactOptional(),
          headersFile: z
            .string()
            .meta({
              description: 'A file containing the liquid template used with the webhook headers.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Custom Template',
              body: '{"event_type":"{{alertTypeId}}","client_payload":{"text":"{{alertData}}"}}',
              headers: [{ name: 'Authorization', template: 'Bearer {{sharedSecret}}' }],
              bodyFile: 'Qm9keSBGaWxl',
              headersFile: 'SGVhZGVycyBGaWxl',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    sValidator('param', z.object({ networkId: z.string(), payloadTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/webhooks/webhookTests',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          url: z.string().meta({ description: 'The URL where the test webhook will be sent' }),
          sharedSecret: z
            .string()
            .meta({
              description:
                "The shared secret the test webhook will send. Optional. Defaults to HTTP server's shared secret. Otherwise, defaults to an empty string.",
            })
            .exactOptional(),
          payloadTemplateId: z
            .string()
            .meta({
              description:
                "The ID of the payload template of the test webhook. Defaults to the HTTP server's template ID if one exists for the given URL, or Generic template ID otherwise",
            })
            .exactOptional(),
          payloadTemplateName: z
            .string()
            .meta({ description: 'The name of the payload template.' })
            .exactOptional(),
          alertTypeId: z
            .string()
            .default('power_supply_down')
            .meta({
              description:
                'The type of alert which the test webhook will send. Optional. Defaults to power_supply_down.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              url: 'https://www.example.com/path',
              sharedSecret: 'shhh',
              payloadTemplateId: 'wpt_00001',
              payloadTemplateName: 'Payload Template',
              alertTypeId: 'power_supply_down',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/webhookTests/:webhookTestId',
    sValidator('param', z.object({ networkId: z.string(), webhookTestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/airMarshal',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/airMarshal/rules',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          type: z
            .enum(['alert', 'allow', 'block'])
            .meta({ description: 'Indicates if this rule will allow, block, or alert.' }),
          match: z
            .object({
              type: z
                .enum(['bssid', 'contains', 'exact', 'wildcard'])
                .meta({ description: 'The type of match.' }),
              string: z.string().meta({ description: 'The string used to match.' }),
            })
            .meta({ description: 'Object describing the rule specification.' }),
        })
        .meta({
          examples: [{ type: 'allow', match: { type: 'bssid', string: '00:11:22:33:44:55' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/airMarshal/rules/:ruleId',
    sValidator('param', z.object({ networkId: z.string(), ruleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          type: z
            .enum(['alert', 'allow', 'block'])
            .meta({ description: 'Indicates if this rule will allow, block, or alert.' })
            .exactOptional(),
          match: z
            .object({
              type: z
                .enum(['bssid', 'contains', 'exact', 'wildcard'])
                .meta({ description: 'The type of match.' })
                .exactOptional(),
              string: z.string().meta({ description: 'The string used to match.' }).exactOptional(),
            })
            .meta({ description: 'Object describing the rule specification.' })
            .exactOptional(),
        })
        .meta({
          examples: [{ type: 'allow', match: { type: 'bssid', string: '00:11:22:33:44:55' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/airMarshal/rules/:ruleId',
    sValidator('param', z.object({ networkId: z.string(), ruleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/airMarshal/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          defaultPolicy: z
            .enum(['allow', 'block'])
            .meta({ description: 'Allows clients to access rogue networks. Blocked by default.' })
            .exactOptional(),
        })
        .meta({ examples: [{ defaultPolicy: 'allow' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/alternateManagementInterface',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/alternateManagementInterface',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({
              description: 'Boolean value to enable or disable alternate management interface',
            })
            .exactOptional(),
          vlanId: z
            .int()
            .meta({
              description: 'Alternate management interface VLAN, must be between 1 and 4094',
            })
            .exactOptional(),
          protocols: z
            .array(z.enum(['ldap', 'radius', 'snmp', 'syslog']))
            .meta({
              description:
                "Can be one or more of the following values: 'radius', 'snmp', 'syslog' or 'ldap'",
            })
            .exactOptional(),
          accessPoints: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({
                    description:
                      'Serial number of access point to be configured with alternate management IP',
                  }),
                alternateManagementIp: z
                  .string()
                  .meta({
                    description:
                      'Wireless alternate management interface device IP. Provide an empty string to remove alternate management IP assignment',
                  }),
                subnetMask: z
                  .string()
                  .meta({ description: 'Subnet mask must be in IP format' })
                  .exactOptional(),
                gateway: z
                  .string()
                  .meta({ description: 'Gateway must be in IP format' })
                  .exactOptional(),
                dns1: z
                  .string()
                  .meta({ description: 'Primary DNS must be in IP format' })
                  .exactOptional(),
                dns2: z
                  .string()
                  .meta({ description: 'Optional secondary DNS must be in IP format' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "Array of access point serial number and IP assignment. Note: accessPoints IP assignment is not applicable for template networks, in other words, do not put 'accessPoints' in the body when updating template networks. Also, an empty 'accessPoints' array will remove all previous static IP assignments",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              vlanId: 100,
              protocols: ['radius', 'snmp', 'syslog', 'ldap'],
              accessPoints: [
                {
                  serial: 'Q234-ABCD-5678',
                  alternateManagementIp: '1.2.3.4',
                  subnetMask: '255.255.255.0',
                  gateway: '1.2.3.5',
                  dns1: '8.8.8.8',
                  dns2: '8.8.4.4',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/billing',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/billing',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          currency: z
            .string()
            .meta({ description: "The currency code of this node group's billing plans" })
            .exactOptional(),
          plans: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'The id of the pricing plan to update.' })
                  .exactOptional(),
                price: z.float32().meta({ description: 'The price of the billing plan.' }),
                bandwidthLimits: z
                  .object({
                    limitUp: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          'The maximum upload limit (integer, in Kbps). null indicates no limit',
                      })
                      .exactOptional(),
                    limitDown: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          'The maximum download limit (integer, in Kbps). null indicates no limit',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The uplink bandwidth settings for the pricing plan.' }),
                timeLimit: z
                  .enum(['1 day', '1 hour', '1 week', '30 days'])
                  .meta({
                    description:
                      "The time limit of the pricing plan in minutes. Can be '1 hour', '1 day', '1 week', or '30 days'.",
                  }),
              }),
            )
            .meta({
              description:
                'Array of billing plans in the node group. (Can configure a maximum of 5)',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              currency: 'USD',
              plans: [
                {
                  id: '1',
                  price: 5,
                  bandwidthLimits: { limitUp: 1000000, limitDown: 1000000 },
                  timeLimit: '1 hour',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/bluetooth/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/bluetooth/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          scanningEnabled: z
            .boolean()
            .meta({ description: 'Whether APs will scan for Bluetooth enabled clients.' })
            .exactOptional(),
          advertisingEnabled: z
            .boolean()
            .meta({ description: 'Whether APs will advertise beacons.' })
            .exactOptional(),
          uuid: z
            .string()
            .meta({ description: 'The UUID to be used in the beacon identifier.' })
            .exactOptional(),
          majorMinorAssignmentMode: z
            .enum(['Non-unique', 'Unique'])
            .meta({
              description:
                "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
            })
            .exactOptional(),
          major: z
            .int()
            .meta({
              description:
                "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            })
            .exactOptional(),
          minor: z
            .int()
            .meta({
              description:
                "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              scanningEnabled: true,
              advertisingEnabled: true,
              uuid: '00000000-0000-0000-0000-000000000000',
              majorMinorAssignmentMode: 'Non-unique',
              major: 1,
              minor: 1,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/channelUtilizationHistory',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        autoResolution: z.stringbool().exactOptional(),
        clientId: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        apTag: z.string().exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clientCountHistory',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        autoResolution: z.stringbool().exactOptional(),
        clientId: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        apTag: z.string().exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/connectionStats',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/latencyStats',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/connectionStats',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/connectivityEvents',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assoc',
                'auth',
                'connection',
                'deauth',
                'dhcp',
                'disassoc',
                'dns',
                'roam',
                'sticky',
              ]),
            ),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssidNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        includedSeverities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['bad', 'good', 'info', 'warn'])),
          )
          .exactOptional(),
        deviceSerial: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/latencyHistory',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(68342400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/latencyStats',
    sValidator('param', z.object({ networkId: z.string(), clientId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/connectionStats',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/dataRateHistory',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        autoResolution: z.stringbool().exactOptional(),
        clientId: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        apTag: z.string().exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/devices/connectionStats',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/devices/latencyStats',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/electronicShelfLabel',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/electronicShelfLabel',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          hostname: z
            .string()
            .meta({ description: 'Desired ESL hostname of the network' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Turn ESL features on and off for this network' })
            .exactOptional(),
          mode: z
            .enum(['Bluetooth', 'high frequency'])
            .meta({
              description:
                "Electronic shelf label mode of the network. Valid options are 'Bluetooth', 'high frequency'",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ hostname: 'example.com', enabled: true, mode: 'high frequency' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/electronicShelfLabel/configuredDevices',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ethernet/ports/profiles',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'AP port profile name' }),
          ports: z
            .array(
              z.object({
                name: z.string().meta({ description: 'AP port name' }),
                enabled: z.boolean().meta({ description: 'AP port enabled' }).exactOptional(),
                ssid: z
                  .int()
                  .nullable()
                  .meta({ description: 'AP port ssid number' })
                  .exactOptional(),
                pskGroupId: z
                  .string()
                  .meta({ description: 'AP port PSK Group ID' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'AP ports configuration' }),
          usbPorts: z
            .array(
              z.object({
                name: z.string().meta({ description: 'AP usb port name' }),
                enabled: z.boolean().meta({ description: 'AP usb port enabled' }),
                ssid: z
                  .int()
                  .nullable()
                  .meta({ description: 'AP usb port ssid number' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'AP usb ports configuration' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'name',
              ports: [{ name: 'port', enabled: true, ssid: 1, pskGroupId: '2' }],
              usbPorts: [{ name: 'usb port', enabled: true, ssid: 2 }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles/assign',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serials: z.array(z.string()).meta({ description: 'List of AP serials' }),
          profileId: z.string().nullable().meta({ description: 'AP profile ID' }),
        })
        .meta({
          examples: [
            { serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'], profileId: '1001' },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles/setDefault',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({ profileId: z.string().nullable().meta({ description: 'AP profile ID' }) })
        .meta({ examples: [{ profileId: '1001' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    sValidator('param', z.object({ networkId: z.string(), profileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    sValidator('param', z.object({ networkId: z.string(), profileId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'AP port profile name' }).exactOptional(),
          ports: z
            .array(
              z.object({
                name: z.string().meta({ description: 'AP port name' }),
                enabled: z.boolean().meta({ description: 'AP port enabled' }).exactOptional(),
                ssid: z
                  .int()
                  .nullable()
                  .meta({ description: 'AP port ssid number' })
                  .exactOptional(),
                pskGroupId: z
                  .string()
                  .meta({ description: 'AP port PSK Group number' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'AP ports configuration' })
            .exactOptional(),
          usbPorts: z
            .array(
              z.object({
                name: z.string().meta({ description: 'AP usb port name' }),
                enabled: z.boolean().meta({ description: 'AP usb port enabled' }),
                ssid: z
                  .int()
                  .nullable()
                  .meta({ description: 'AP usb port ssid number' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'AP usb ports configuration' })
            .exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    sValidator('param', z.object({ networkId: z.string(), profileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/failedConnections',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/latencyHistory',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        autoResolution: z.stringbool().exactOptional(),
        clientId: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        apTag: z.string().exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        accessCategory: z
          .enum(['backgroundTraffic', 'bestEffortTraffic', 'videoTraffic', 'voiceTraffic'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/latencyStats',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        apTag: z.string().exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/location/scanning',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Collect location and scanning analytics' })
            .exactOptional(),
          api: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description: 'Enable push API for scanning events, analytics must be enabled',
                })
                .exactOptional(),
            })
            .meta({ description: 'Enable push API for scanning events, analytics must be enabled' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true, api: { enabled: false } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/meshStatuses',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/radio/rrm',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          busyHour: z
            .object({
              schedule: z
                .object({
                  mode: z
                    .enum(['automatic', 'manual'])
                    .meta({
                      description:
                        "The Busy Hour mode applied to the network when minimizeChanges is enabled. Must be one of 'automatic' or 'manual'. Automatic busy hour is only available on firmware versions >= MR 27.0",
                    })
                    .exactOptional(),
                  manual: z
                    .object({
                      start: z
                        .string()
                        .meta({
                          description:
                            'The hour that Manual Busy Hour starts each day, in the network time zone',
                        })
                        .exactOptional(),
                      end: z
                        .string()
                        .meta({
                          description:
                            'The hour that Manual Busy Hour ends each day, in the network time zone',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual Busy Hour settings' })
                    .exactOptional(),
                })
                .meta({ description: 'Busy hour mode settings' })
                .exactOptional(),
              minimizeChanges: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description: 'Toggle for enabling or disabling Busy Hour in a network',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Minimize Changes settings' })
                .exactOptional(),
            })
            .meta({ description: 'Busy Hour settings' })
            .exactOptional(),
          channel: z
            .object({
              avoidance: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Toggle for enabling or disabling channel avoidance in a network',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Avoidance settings' })
                .exactOptional(),
              selection: z
                .object({
                  preferred: z
                    .object({
                      mode: z
                        .enum(['automatic', 'enforced'])
                        .meta({
                          description:
                            "The preferred 6 GHz channel selection mode. 'automatic' lets RRM decide when non-PSC channels are used. 'enforced' restricts 6 GHz channel selection to PSC channels. If omitted on update, the existing mode is preserved.",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Preferred channel selection settings.' })
                    .exactOptional(),
                })
                .meta({ description: 'Channel selection settings.' })
                .exactOptional(),
            })
            .meta({ description: 'Channel settings' })
            .exactOptional(),
          fra: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Toggle to activate or deactivate FRA in a network, contingent on AI-RRM being enabled.',
                })
                .exactOptional(),
            })
            .meta({ description: 'FRA settings' })
            .exactOptional(),
          ai: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Toggle for enabling or disabling AI in a network' })
                .exactOptional(),
            })
            .meta({ description: 'AI settings' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              busyHour: {
                schedule: { mode: 'automatic', manual: { start: '10:00', end: '15:00' } },
                minimizeChanges: { enabled: true },
              },
              channel: {
                avoidance: { enabled: true },
                selection: { preferred: { mode: 'automatic' } },
              },
              fra: { enabled: false },
              ai: { enabled: true },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator('query', z.object({ includeTemplateProfiles: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/rfProfiles',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'The name of the new profile. Must be unique. This param is required on creation.',
            }),
          clientBalancingEnabled: z
            .boolean()
            .meta({
              description:
                'Steers client to best available access point. Can be either true or false. Defaults to true.',
            })
            .exactOptional(),
          minBitrateType: z
            .enum(['band', 'ssid'])
            .meta({
              description:
                "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
            })
            .exactOptional(),
          bandSelectionType: z
            .enum(['ap', 'ssid'])
            .meta({
              description:
                "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
            }),
          apBandSettings: z
            .object({
              bandOperationMode: z
                .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                .meta({
                  description:
                    "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'. Defaults to dual.",
                })
                .exactOptional(),
              bands: z
                .object({
                  enabled: z
                    .array(z.enum(['2.4', '5', '6', 'disabled']))
                    .meta({
                      description:
                        'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings related to all bands' })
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
          twoFourGhzSettings: z
            .object({
              maxPower: z
                .int()
                .meta({
                  description:
                    'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                })
                .exactOptional(),
              minPower: z
                .int()
                .meta({
                  description:
                    'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
                })
                .exactOptional(),
              minBitrate: z
                .float32()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
                })
                .exactOptional(),
              validAutoChannels: z
                .array(z.int())
                .meta({
                  description:
                    "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
                })
                .exactOptional(),
              axEnabled: z
                .boolean()
                .meta({
                  description:
                    'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 2.4 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. Deprecated; use dot11ax.enabled instead. Defaults to true.',
                })
                .exactOptional(),
              dot11ax: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 2.4 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'IEEE 802.11ax (Wi-Fi 6) settings.' })
                .exactOptional(),
              rxsop: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to 2.4Ghz band' })
            .exactOptional(),
          fiveGhzSettings: z
            .object({
              maxPower: z
                .int()
                .meta({
                  description:
                    'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                })
                .exactOptional(),
              minPower: z
                .int()
                .meta({
                  description:
                    'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
                })
                .exactOptional(),
              minBitrate: z
                .int()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
                })
                .exactOptional(),
              validAutoChannels: z
                .array(z.int())
                .meta({
                  description:
                    "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'. Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
                })
                .exactOptional(),
              channelWidth: z
                .string()
                .meta({
                  description:
                    "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
                })
                .exactOptional(),
              dot11ax: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 5 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'IEEE 802.11ax (Wi-Fi 6) settings.' })
                .exactOptional(),
              rxsop: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to 5Ghz band' })
            .exactOptional(),
          sixGhzSettings: z
            .object({
              maxPower: z
                .int()
                .meta({
                  description:
                    'Sets max power (dBm) of 6Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                })
                .exactOptional(),
              minPower: z
                .int()
                .meta({
                  description:
                    'Sets min power (dBm) of 6Ghz band. Can be integer between 2 and 30. Defaults to 8.',
                })
                .exactOptional(),
              minBitrate: z
                .int()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 6Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
                })
                .exactOptional(),
              validAutoChannels: z
                .array(z.int())
                .meta({
                  description:
                    "Sets valid auto channels for 6Ghz band. Can be one of '1', '5', '9', '13', '17', '21', '25', '29', '33', '37', '41', '45', '49', '53', '57', '61', '65', '69', '73', '77', '81', '85', '89', '93', '97', '101', '105', '109', '113', '117', '121', '125', '129', '133', '137', '141', '145', '149', '153', '157', '161', '165', '169', '173', '177', '181', '185', '189', '193', '197', '201', '205', '209', '213', '217', '221', '225', '229' or '233'. Defaults to [1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41, 45, 49, 53, 57, 61, 65, 69, 73, 77, 81, 85, 89, 93, 97, 101, 105, 109, 113, 117, 121, 125, 129, 133, 137, 141, 145, 149, 153, 157, 161, 165, 169, 173, 177, 181, 185, 189, 193, 197, 201, 205, 209, 213, 217, 221, 225, 229, 233].",
                })
                .exactOptional(),
              channelWidth: z
                .string()
                .meta({
                  description:
                    "Sets channel width (MHz) for 6Ghz band. Can be one of 'auto', '20', '40', '80', '160' or '320'. Defaults to auto.",
                })
                .exactOptional(),
              rxsop: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Settings related to 6Ghz band. Only applicable to networks with 6Ghz capable APs',
            })
            .exactOptional(),
          transmission: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Toggle for radio transmission. When false, radios will not transmit at all.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to radio transmission.' })
            .exactOptional(),
          perSsidSettings: z
            .object({
              '0': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 0' })
                .exactOptional(),
              '1': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 1' })
                .exactOptional(),
              '2': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 2' })
                .exactOptional(),
              '3': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 3' })
                .exactOptional(),
              '4': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 4' })
                .exactOptional(),
              '5': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 5' })
                .exactOptional(),
              '6': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 6' })
                .exactOptional(),
              '7': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 7' })
                .exactOptional(),
              '8': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 8' })
                .exactOptional(),
              '9': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 9' })
                .exactOptional(),
              '10': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 10' })
                .exactOptional(),
              '11': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 11' })
                .exactOptional(),
              '12': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 12' })
                .exactOptional(),
              '13': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 13' })
                .exactOptional(),
              '14': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 14' })
                .exactOptional(),
            })
            .meta({ description: 'Per-SSID radio settings by number.' })
            .exactOptional(),
          flexRadios: z
            .object({
              byModel: z
                .array(
                  z.object({
                    model: z.string().meta({ description: 'Model of the AP' }).exactOptional(),
                    bands: z
                      .array(z.enum(['2.4', '5', '6', 'disabled']))
                      .meta({
                        description:
                          "Band to use for each flex radio. For example, ['6'] will set the AP's first flex radio to 6 GHz",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Flex radios by model.' })
                .exactOptional(),
            })
            .meta({ description: 'Flex radio settings.' })
            .exactOptional(),
          dot11be: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether 802.11be is enabled on Wi-Fi 7 capable APs' })
                .exactOptional(),
              mode: z
                .enum(['all SSIDs', 'per SSID group'])
                .meta({ description: '802.11be is enabled for all SSIDs or per SSID group' })
                .exactOptional(),
              ssids: z
                .object({
                  groups: z
                    .object({
                      '1': z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11be is enabled for the SSID group' })
                            .exactOptional(),
                        })
                        .meta({ description: 'SSID group 1 includes SSIDs number 0-3' })
                        .exactOptional(),
                      '2': z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11be is enabled for the SSID group' })
                            .exactOptional(),
                        })
                        .meta({ description: 'SSID group 2 includes SSIDs number 4-7' })
                        .exactOptional(),
                      '3': z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11be is enabled for the SSID group' })
                            .exactOptional(),
                        })
                        .meta({ description: 'SSID group 3 includes SSIDs number 8-11' })
                        .exactOptional(),
                      '4': z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11be is enabled for the SSID group' })
                            .exactOptional(),
                        })
                        .meta({ description: 'SSID group 4 includes SSIDs number 12-14' })
                        .exactOptional(),
                    })
                    .meta({ description: '802.11be settings for SSID groups' })
                    .exactOptional(),
                })
                .meta({ description: '802.11be settings for SSIDs' })
                .exactOptional(),
            })
            .meta({ description: '802.11be settings' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Main Office',
              clientBalancingEnabled: true,
              minBitrateType: 'band',
              bandSelectionType: 'ap',
              apBandSettings: {
                bandOperationMode: 'dual',
                bands: { enabled: ['2.4', '5'] },
                bandSteeringEnabled: true,
              },
              twoFourGhzSettings: {
                maxPower: 30,
                minPower: 5,
                minBitrate: 11,
                validAutoChannels: [1, 6, 11],
                axEnabled: true,
                dot11ax: { enabled: true },
                rxsop: -95,
              },
              fiveGhzSettings: {
                maxPower: 30,
                minPower: 8,
                minBitrate: 12,
                validAutoChannels: [
                  36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                  140, 144, 149, 153, 157, 161, 165,
                ],
                channelWidth: 'auto',
                dot11ax: { enabled: true },
                rxsop: -95,
              },
              sixGhzSettings: {
                maxPower: 30,
                minPower: 8,
                minBitrate: 12,
                validAutoChannels: [
                  1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41, 45, 49, 53, 57, 61, 65, 69, 73, 77, 81,
                  85, 89, 93, 97, 101, 105, 109, 113, 117, 121, 125, 129, 133, 137, 141, 145, 149,
                  153, 157, 161, 165, 169, 173, 177, 181, 185, 189, 193, 197, 201, 205, 209, 213,
                  217, 221, 225, 229, 233,
                ],
                channelWidth: 'auto',
                rxsop: -95,
              },
              transmission: { enabled: true },
              perSsidSettings: {
                '0': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '1': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '2': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '3': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '4': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '5': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '6': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '7': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '8': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '9': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '10': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '11': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '12': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '13': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '14': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
              },
              flexRadios: { byModel: [{ model: 'MR34', bands: ['5'] }] },
              dot11be: {
                enabled: false,
                mode: 'all SSIDs',
                ssids: {
                  groups: {
                    '1': { enabled: true },
                    '2': { enabled: false },
                    '3': { enabled: true },
                    '4': { enabled: false },
                  },
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', z.object({ networkId: z.string(), rfProfileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', z.object({ networkId: z.string(), rfProfileId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the new profile. Must be unique.' })
            .exactOptional(),
          isIndoorDefault: z
            .boolean()
            .meta({
              description:
                "Set this profile as the default indoor rf profile. If the profile ID is one of 'indoor' or 'outdoor', then a new profile will be created from the respective ID and set as the default",
            })
            .exactOptional(),
          isOutdoorDefault: z
            .boolean()
            .meta({
              description:
                "Set this profile as the default outdoor rf profile. If the profile ID is one of 'indoor' or 'outdoor', then a new profile will be created from the respective ID and set as the default",
            })
            .exactOptional(),
          clientBalancingEnabled: z
            .boolean()
            .meta({
              description:
                'Steers client to best available access point. Can be either true or false.',
            })
            .exactOptional(),
          minBitrateType: z
            .enum(['band', 'ssid'])
            .meta({ description: "Minimum bitrate can be set to either 'band' or 'ssid'." })
            .exactOptional(),
          bandSelectionType: z
            .enum(['ap', 'ssid'])
            .meta({ description: "Band selection can be set to either 'ssid' or 'ap'." })
            .exactOptional(),
          apBandSettings: z
            .object({
              bandOperationMode: z
                .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                .meta({
                  description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                })
                .exactOptional(),
              bands: z
                .object({
                  enabled: z
                    .array(z.enum(['2.4', '5', '6', 'disabled']))
                    .meta({
                      description:
                        'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings related to all bands' })
                .exactOptional(),
              bandSteeringEnabled: z
                .boolean()
                .meta({
                  description: 'Steers client to most open band. Can be either true or false.',
                })
                .exactOptional(),
            })
            .meta({ description: "Settings that will be enabled if selectionType is set to 'ap'." })
            .exactOptional(),
          twoFourGhzSettings: z
            .object({
              maxPower: z
                .int()
                .meta({
                  description:
                    'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                })
                .exactOptional(),
              minPower: z
                .int()
                .meta({
                  description:
                    'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                })
                .exactOptional(),
              minBitrate: z
                .float32()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                })
                .exactOptional(),
              validAutoChannels: z
                .array(z.int())
                .meta({
                  description:
                    "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
                })
                .exactOptional(),
              axEnabled: z
                .boolean()
                .meta({
                  description:
                    'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 2.4 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. Deprecated; use dot11ax.enabled instead.',
                })
                .exactOptional(),
              dot11ax: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 2.4 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. If omitted, the existing 2.4 GHz IEEE 802.11ax setting is preserved.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'IEEE 802.11ax (Wi-Fi 6) settings.' })
                .exactOptional(),
              rxsop: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to 2.4Ghz band' })
            .exactOptional(),
          fiveGhzSettings: z
            .object({
              maxPower: z
                .int()
                .meta({
                  description:
                    'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                })
                .exactOptional(),
              minPower: z
                .int()
                .meta({
                  description:
                    'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                })
                .exactOptional(),
              minBitrate: z
                .int()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
                })
                .exactOptional(),
              validAutoChannels: z
                .array(z.int())
                .meta({
                  description:
                    "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
                })
                .exactOptional(),
              channelWidth: z
                .string()
                .meta({
                  description:
                    "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
                })
                .exactOptional(),
              dot11ax: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 5 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. If omitted, the existing 5 GHz IEEE 802.11ax setting is preserved.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'IEEE 802.11ax (Wi-Fi 6) settings.' })
                .exactOptional(),
              rxsop: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to 5Ghz band' })
            .exactOptional(),
          sixGhzSettings: z
            .object({
              maxPower: z
                .int()
                .meta({
                  description:
                    'Sets max power (dBm) of 6Ghz band. Can be integer between 2 and 30.',
                })
                .exactOptional(),
              minPower: z
                .int()
                .meta({
                  description:
                    'Sets min power (dBm) of 6Ghz band. Can be integer between 2 and 30.',
                })
                .exactOptional(),
              minBitrate: z
                .int()
                .meta({
                  description:
                    "Sets min bitrate (Mbps) of 6Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
                })
                .exactOptional(),
              validAutoChannels: z
                .array(z.int())
                .meta({
                  description:
                    "Sets valid auto channels for 6Ghz band. Can be one of '1', '5', '9', '13', '17', '21', '25', '29', '33', '37', '41', '45', '49', '53', '57', '61', '65', '69', '73', '77', '81', '85', '89', '93', '97', '101', '105', '109', '113', '117', '121', '125', '129', '133', '137', '141', '145', '149', '153', '157', '161', '165', '169', '173', '177', '181', '185', '189', '193', '197', '201', '205', '209', '213', '217', '221', '225', '229' or '233'.",
                })
                .exactOptional(),
              channelWidth: z
                .string()
                .meta({
                  description:
                    "Sets channel width (MHz) for 6Ghz band. Can be one of 'auto', '20', '40', '80', '160' or '320'.",
                })
                .exactOptional(),
              rxsop: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Settings related to 6Ghz band. Only applicable to networks with 6Ghz capable APs',
            })
            .exactOptional(),
          transmission: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Toggle for radio transmission. When false, radios will not transmit at all.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Settings related to radio transmission.' })
            .exactOptional(),
          perSsidSettings: z
            .object({
              '0': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 0' })
                .exactOptional(),
              '1': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 1' })
                .exactOptional(),
              '2': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 2' })
                .exactOptional(),
              '3': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 3' })
                .exactOptional(),
              '4': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 4' })
                .exactOptional(),
              '5': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 5' })
                .exactOptional(),
              '6': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 6' })
                .exactOptional(),
              '7': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 7' })
                .exactOptional(),
              '8': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 8' })
                .exactOptional(),
              '9': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 9' })
                .exactOptional(),
              '10': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 10' })
                .exactOptional(),
              '11': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 11' })
                .exactOptional(),
              '12': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 12' })
                .exactOptional(),
              '13': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 13' })
                .exactOptional(),
              '14': z
                .object({
                  minBitrate: z
                    .float32()
                    .meta({
                      description:
                        "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                    })
                    .exactOptional(),
                  bandOperationMode: z
                    .enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
                    .meta({
                      description: "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
                    })
                    .exactOptional(),
                  bands: z
                    .object({
                      enabled: z
                        .array(z.enum(['2.4', '5', '6', 'disabled']))
                        .meta({
                          description:
                            'List of enabled bands. Can include ["2.4", "5", "6", "disabled"]',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings related to all bands' })
                    .exactOptional(),
                  bandSteeringEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for SSID 14' })
                .exactOptional(),
            })
            .meta({ description: 'Per-SSID radio settings by number.' })
            .exactOptional(),
          flexRadios: z
            .object({
              byModel: z
                .array(
                  z.object({
                    model: z.string().meta({ description: 'Model of the AP' }).exactOptional(),
                    bands: z
                      .array(z.enum(['2.4', '5', '6', 'disabled']))
                      .meta({
                        description:
                          "Band to use for each flex radio. For example, ['6'] will set the AP's first flex radio to 6 GHz",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Flex radios by model.' })
                .exactOptional(),
            })
            .meta({ description: 'Flex radio settings.' })
            .exactOptional(),
          dot11be: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether 802.11be is enabled on Wi-Fi 7 capable APs' })
                .exactOptional(),
              mode: z
                .enum(['all SSIDs', 'per SSID group'])
                .meta({ description: '802.11be is enabled for all SSIDs or per SSID group' })
                .exactOptional(),
              ssids: z
                .object({
                  groups: z
                    .object({
                      '1': z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11be is enabled for the SSID group' })
                            .exactOptional(),
                        })
                        .meta({ description: 'SSID group 1 includes SSIDs number 0-3' })
                        .exactOptional(),
                      '2': z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11be is enabled for the SSID group' })
                            .exactOptional(),
                        })
                        .meta({ description: 'SSID group 2 includes SSIDs number 4-7' })
                        .exactOptional(),
                      '3': z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11be is enabled for the SSID group' })
                            .exactOptional(),
                        })
                        .meta({ description: 'SSID group 3 includes SSIDs number 8-11' })
                        .exactOptional(),
                      '4': z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11be is enabled for the SSID group' })
                            .exactOptional(),
                        })
                        .meta({ description: 'SSID group 4 includes SSIDs number 12-14' })
                        .exactOptional(),
                    })
                    .meta({ description: '802.11be settings for SSID groups' })
                    .exactOptional(),
                })
                .meta({ description: '802.11be settings for SSIDs' })
                .exactOptional(),
            })
            .meta({ description: '802.11be settings' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: '1234',
              isIndoorDefault: true,
              isOutdoorDefault: true,
              clientBalancingEnabled: true,
              minBitrateType: 'band',
              bandSelectionType: 'ap',
              apBandSettings: {
                bandOperationMode: 'dual',
                bands: { enabled: ['2.4', '5'] },
                bandSteeringEnabled: true,
              },
              twoFourGhzSettings: {
                maxPower: 30,
                minPower: 5,
                minBitrate: 11,
                validAutoChannels: [1, 6, 11],
                axEnabled: true,
                dot11ax: { enabled: true },
                rxsop: -95,
              },
              fiveGhzSettings: {
                maxPower: 30,
                minPower: 8,
                minBitrate: 12,
                validAutoChannels: [
                  36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                  140, 144, 149, 153, 157, 161, 165,
                ],
                channelWidth: 'auto',
                dot11ax: { enabled: true },
                rxsop: -95,
              },
              sixGhzSettings: {
                maxPower: 30,
                minPower: 8,
                minBitrate: 12,
                validAutoChannels: [
                  1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41, 45, 49, 53, 57, 61, 65, 69, 73, 77, 81,
                  85, 89, 93, 97, 101, 105, 109, 113, 117, 121, 125, 129, 133, 137, 141, 145, 149,
                  153, 157, 161, 165, 169, 173, 177, 181, 185, 189, 193, 197, 201, 205, 209, 213,
                  217, 221, 225, 229, 233,
                ],
                channelWidth: 'auto',
                rxsop: -95,
              },
              transmission: { enabled: true },
              perSsidSettings: {
                '0': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '1': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '2': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '3': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '4': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '5': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '6': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '7': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '8': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '9': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '10': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '11': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '12': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '13': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
                '14': {
                  minBitrate: 11,
                  bandOperationMode: 'dual',
                  bands: { enabled: ['2.4', '5'] },
                  bandSteeringEnabled: true,
                },
              },
              flexRadios: { byModel: [{ model: 'MR34', bands: ['5'] }] },
              dot11be: {
                enabled: false,
                mode: 'all SSIDs',
                ssids: {
                  groups: {
                    '1': { enabled: true },
                    '2': { enabled: false },
                    '3': { enabled: true },
                    '4': { enabled: false },
                  },
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', z.object({ networkId: z.string(), rfProfileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/settings',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          meshingEnabled: z
            .boolean()
            .meta({ description: 'Toggle for enabling or disabling meshing in a network' })
            .exactOptional(),
          ipv6BridgeEnabled: z
            .boolean()
            .meta({
              description:
                'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
            })
            .exactOptional(),
          locationAnalyticsEnabled: z
            .boolean()
            .meta({
              description: 'Toggle for enabling or disabling location analytics for your network',
            })
            .exactOptional(),
          upgradeStrategy: z
            .enum(['minimizeClientDowntime', 'minimizeUpgradeTime'])
            .meta({
              description:
                'The default strategy that network devices will use to perform an upgrade. Requires firmware version MR 26.8 or higher.',
            })
            .exactOptional(),
          upgrade: z
            .object({
              predownload: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'The default setting for upgrade firmware predownload. Only applies to devices running MR 32 or higher.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Predownload settings for firmware upgrades' })
                .exactOptional(),
            })
            .meta({ description: 'Upgrade settings for the network' })
            .exactOptional(),
          ledLightsOn: z
            .boolean()
            .meta({
              description:
                'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
            })
            .exactOptional(),
          multicastToUnicastConversion: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Toggle for enabling or disabling multicast-to-unicast conversion across the network',
                })
                .exactOptional(),
            })
            .meta({ description: 'Multicast-to-unicast conversion settings across the network' })
            .exactOptional(),
          namedVlans: z
            .object({
              poolDhcpMonitoring: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not devices using named VLAN pools should remove dirty VLANs from the pool, thereby preventing clients from being assigned to VLANs where they would be unable to obtain an IP address via DHCP.',
                    })
                    .exactOptional(),
                  duration: z
                    .int()
                    .meta({
                      description:
                        'The duration in minutes that devices will refrain from using dirty VLANs before adding them back to the pool.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Named VLAN Pool DHCP Monitoring settings.' })
                .exactOptional(),
            })
            .meta({ description: 'Named VLAN settings for wireless networks.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              meshingEnabled: true,
              ipv6BridgeEnabled: false,
              locationAnalyticsEnabled: false,
              upgradeStrategy: 'minimizeUpgradeTime',
              upgrade: { predownload: { enabled: false } },
              ledLightsOn: false,
              multicastToUnicastConversion: { enabled: true },
              namedVlans: { poolDhcpMonitoring: { enabled: true, duration: 5 } },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/signalQualityHistory',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        autoResolution: z.stringbool().exactOptional(),
        clientId: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        apTag: z.string().exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids',
    sValidator('param', z.object({ networkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/owe',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          transitions: z
            .array(
              z.object({
                ssids: z
                  .object({
                    legacy: z
                      .object({ number: z.int().meta({ description: 'SSID number (0-14)' }) })
                      .meta({ description: 'The legacy (Open) SSID. Omit to remove pairing' })
                      .exactOptional(),
                    encrypted: z
                      .object({ number: z.int().meta({ description: 'SSID number (0-14)' }) })
                      .meta({ description: 'The encrypted (OWE) SSID' }),
                  })
                  .meta({ description: 'The paired SSIDs in this transition' }),
              }),
            )
            .meta({ description: 'Array of OWE transition pairs' }),
        })
        .meta({
          examples: [
            { transitions: [{ ssids: { legacy: { number: 2 }, encrypted: { number: 0 } } }] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the SSID' }).exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Whether or not the SSID is enabled' })
            .exactOptional(),
          authMode: z
            .enum([
              '8021x-entra',
              '8021x-google',
              '8021x-localradius',
              '8021x-meraki',
              '8021x-nac',
              '8021x-radius',
              'ipsk-with-nac',
              'ipsk-with-radius',
              'ipsk-with-radius-easy-psk',
              'ipsk-without-radius',
              'open',
              'open-enhanced',
              'open-enhanced-with-radius',
              'open-with-nac',
              'open-with-radius',
              'psk',
            ])
            .meta({
              description:
                "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-enhanced-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-entra', '8021x-localradius', 'ipsk-with-radius', 'ipsk-without-radius', 'ipsk-with-nac' or 'ipsk-with-radius-easy-psk')",
            })
            .exactOptional(),
          enterpriseAdminAccess: z
            .enum(['access disabled', 'access enabled'])
            .meta({
              description:
                "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
            })
            .exactOptional(),
          ssidAdminAccessible: z
            .boolean()
            .meta({ description: 'SSID Administrator access status' })
            .exactOptional(),
          encryptionMode: z
            .enum(['open', 'wep', 'wpa', 'wpa-eap'])
            .meta({
              description:
                "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
            })
            .exactOptional(),
          psk: z
            .string()
            .meta({
              description:
                "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
            })
            .exactOptional(),
          wpaEncryptionMode: z
            .enum([
              'WPA1 and WPA2',
              'WPA1 only',
              'WPA2 only',
              'WPA3 192-bit Security',
              'WPA3 Transition Mode',
              'WPA3 only',
            ])
            .meta({
              description:
                "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode', 'WPA3 only' or 'WPA3 192-bit Security')",
            })
            .exactOptional(),
          dot11w: z
            .object({
              enabled: z.boolean().meta({ description: 'Whether 802.11w is enabled or not.' }),
              required: z
                .boolean()
                .meta({ description: '(Optional) Whether 802.11w is required or not.' })
                .exactOptional(),
            })
            .meta({ description: 'The current setting for Protected Management Frames (802.11w).' })
            .exactOptional(),
          dot11r: z
            .object({
              enabled: z.boolean().meta({ description: 'Whether 802.11r is enabled or not.' }),
              adaptive: z
                .boolean()
                .meta({ description: '(Optional) Whether 802.11r is adaptive or not.' })
                .exactOptional(),
            })
            .meta({ description: 'The current setting for 802.11r' })
            .exactOptional(),
          dot11k: z
            .object({
              enabled: z.boolean().meta({ description: 'Whether 802.11k is enabled or not.' }),
            })
            .meta({ description: 'The current setting for 802.11k' })
            .exactOptional(),
          splashPage: z
            .enum([
              'Billing',
              'Cisco ISE',
              'Click-through splash page',
              'Facebook Wi-Fi',
              'Google OAuth',
              'Microsoft Entra ID',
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
                "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Microsoft Entra ID', 'Sponsored guest' or 'Cisco ISE').This attribute is not supported for template children.",
            })
            .exactOptional(),
          splashGuestSponsorDomains: z
            .array(z.string())
            .meta({
              description: 'Array of valid sponsor email domains for sponsored guest splash type.',
            })
            .exactOptional(),
          oauth: z
            .object({
              allowedDomains: z
                .array(z.string())
                .meta({
                  description: '(Optional) The list of domains allowed access to the network.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                "The OAuth settings of this SSID. Only valid if splashPage is 'Google OAuth'.",
            })
            .exactOptional(),
          localRadius: z
            .object({
              cacheTimeout: z
                .int()
                .meta({
                  description:
                    'The duration (in seconds) for which LDAP and OCSP lookups are cached.',
                })
                .exactOptional(),
              passwordAuthentication: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not to use EAP-TTLS/PAP or PEAP-GTC password-based authentication via LDAP lookup.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The current setting for password-based authentication.' })
                .exactOptional(),
              certificateAuthentication: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not to use EAP-TLS certificate-based authentication to validate wireless clients.',
                    })
                    .exactOptional(),
                  useLdap: z
                    .boolean()
                    .meta({ description: 'Whether or not to verify the certificate with LDAP.' })
                    .exactOptional(),
                  useOcsp: z
                    .boolean()
                    .meta({ description: 'Whether or not to verify the certificate with OCSP.' })
                    .exactOptional(),
                  ocspResponderUrl: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        '(Optional) The URL of the OCSP responder to verify client certificate status.',
                    })
                    .exactOptional(),
                  clientRootCaCertificate: z
                    .object({
                      contents: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The contents of the Client CA Certificate. Must be in PEM or DER format.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The Client CA Certificate used to sign the client certificate.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The current setting for certificate verification.' })
                .exactOptional(),
            })
            .meta({
              description:
                "The current setting for Local Authentication, a built-in RADIUS server on the access point. Only valid if authMode is '8021x-localradius'.",
            })
            .exactOptional(),
          ldap: z
            .object({
              servers: z
                .array(
                  z.object({
                    host: z
                      .string()
                      .meta({ description: 'IP address (or FQDN) of your LDAP server.' }),
                    port: z.int().meta({ description: 'UDP port the LDAP server listens on.' }),
                  }),
                )
                .meta({ description: 'The LDAP servers to be used for authentication.' })
                .exactOptional(),
              credentials: z
                .object({
                  distinguishedName: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The distinguished name of the LDAP user account (example: cn=user,dc=meraki,dc=com).',
                    })
                    .exactOptional(),
                  password: z
                    .string()
                    .nullable()
                    .meta({ description: 'The password of the LDAP user account.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    '(Optional) The credentials of the user account to be used by the AP to bind to your LDAP server. The LDAP account should have permissions on all your LDAP servers.',
                })
                .exactOptional(),
              baseDistinguishedName: z
                .string()
                .nullable()
                .meta({ description: 'The base distinguished name of users on the LDAP server.' })
                .exactOptional(),
              serverCaCertificate: z
                .object({
                  contents: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The contents of the CA certificate. Must be in PEM or DER format.',
                    })
                    .exactOptional(),
                })
                .meta({ description: "The CA certificate used to sign the LDAP server's key." })
                .exactOptional(),
            })
            .meta({
              description:
                "The current setting for LDAP. Only valid if splashPage is 'Password-protected with LDAP'.",
            })
            .exactOptional(),
          activeDirectory: z
            .object({
              servers: z
                .array(
                  z.object({
                    host: z
                      .string()
                      .meta({
                        description: 'IP address (or FQDN) of your Active Directory server.',
                      }),
                    port: z
                      .int()
                      .meta({
                        description:
                          '(Optional) UDP port the Active Directory server listens on. By default, uses port 3268.',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'The Active Directory servers to be used for authentication.',
                })
                .exactOptional(),
              credentials: z
                .object({
                  logonName: z
                    .string()
                    .nullable()
                    .meta({ description: 'The logon name of the Active Directory account.' })
                    .exactOptional(),
                  password: z
                    .string()
                    .nullable()
                    .meta({ description: 'The password to the Active Directory user account.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "(Optional) The credentials of the user account to be used by the AP to bind to your Active Directory server. The Active Directory account should have permissions on all your Active Directory servers. Only valid if the splashPage is 'Password-protected with Active Directory'.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "The current setting for Active Directory. Only valid if splashPage is 'Password-protected with Active Directory'",
            })
            .exactOptional(),
          radiusServers: z
            .array(
              z.object({
                host: z
                  .string()
                  .meta({ description: 'IP address (or FQDN) of your RADIUS server' }),
                port: z
                  .int()
                  .meta({
                    description: 'UDP port the RADIUS server listens on for Access-requests',
                  })
                  .exactOptional(),
                secret: z
                  .string()
                  .meta({ description: 'RADIUS client shared secret' })
                  .exactOptional(),
                radsecEnabled: z
                  .boolean()
                  .meta({
                    description:
                      'Use RadSec (TLS over TCP) to connect to this RADIUS server. Requires radiusProxyEnabled.',
                  })
                  .exactOptional(),
                openRoamingCertificateId: z
                  .int()
                  .nullable()
                  .meta({
                    description: 'The ID of the Openroaming Certificate attached to radius server.',
                  })
                  .exactOptional(),
                caCertificate: z
                  .string()
                  .nullable()
                  .meta({ description: 'Certificate used for authorization for the RadSec Server' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
            })
            .exactOptional(),
          radiusProxyEnabled: z
            .boolean()
            .meta({
              description:
                'If true, Meraki devices will proxy RADIUS messages through the Meraki cloud to the configured RADIUS auth and accounting servers.',
            })
            .exactOptional(),
          radiusTestingEnabled: z
            .boolean()
            .meta({
              description:
                "If true, Meraki devices will periodically send Access-Request messages to configured RADIUS servers using identity 'meraki_8021x_test' to ensure that the RADIUS servers are reachable.",
            })
            .exactOptional(),
          radiusCalledStationId: z
            .string()
            .meta({
              description:
                'The template of the called station identifier to be used for RADIUS (ex. $NODE_MAC$:$VAP_NUM$).',
            })
            .exactOptional(),
          radiusAuthenticationNasId: z
            .string()
            .meta({
              description:
                'The NAS identifier to use for RADIUS authentication. With 802.11r enabled or adaptive, use $NODE_MAC$, $VAP_NUM$, $VAP_NAME$, and/or custom text. The complete rendered NAS identifier must be 1–48 bytes.',
            })
            .exactOptional(),
          radiusServerTimeout: z
            .int()
            .meta({
              description:
                'The amount of time for which a RADIUS client waits for a reply from the RADIUS server (must be between 1-10 seconds).',
            })
            .exactOptional(),
          radiusServerAttemptsLimit: z
            .int()
            .meta({
              description:
                'The maximum number of transmit attempts after which a RADIUS server is failed over (must be between 1-5).',
            })
            .exactOptional(),
          radiusFallbackEnabled: z
            .boolean()
            .meta({
              description:
                'Whether or not higher priority RADIUS servers should be retried after 60 seconds.',
            })
            .exactOptional(),
          radiusRadsec: z
            .object({
              tlsTunnel: z
                .object({
                  timeout: z
                    .int()
                    .meta({
                      description:
                        'The interval (in seconds) to determines how long a TLS session can remain idle for a RadSec server before it is automatically terminated',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'RadSec TLS tunnel settings' })
                .exactOptional(),
            })
            .meta({ description: 'The current settings for RADIUS RadSec' })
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
                    description:
                      'IP address (or FQDN) to which the APs will send RADIUS accounting messages',
                  }),
                port: z
                  .int()
                  .meta({
                    description:
                      'Port on the RADIUS server that is listening for accounting messages',
                  })
                  .exactOptional(),
                secret: z
                  .string()
                  .meta({
                    description:
                      'Shared key used to authenticate messages between the APs and RADIUS server',
                  })
                  .exactOptional(),
                radsecEnabled: z
                  .boolean()
                  .meta({
                    description:
                      'Use RadSec (TLS over TCP) to connect to this RADIUS accounting server. Requires radiusProxyEnabled.',
                  })
                  .exactOptional(),
                caCertificate: z
                  .string()
                  .nullable()
                  .meta({ description: 'Certificate used for authorization for the RadSec Server' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
            })
            .exactOptional(),
          radiusAccountingInterimInterval: z
            .int()
            .meta({
              description:
                'The interval (in seconds) in which accounting information is updated and sent to the RADIUS accounting server.',
            })
            .exactOptional(),
          radiusAttributeForGroupPolicies: z
            .enum(['Airespace-ACL-Name', 'Aruba-User-Role', 'Filter-Id', 'Reply-Message'])
            .meta({
              description:
                "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
            })
            .exactOptional(),
          ipAssignmentMode: z
            .string()
            .meta({
              description:
                "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator', 'VPN' or 'Campus Gateway')",
            })
            .exactOptional(),
          campusGateway: z
            .object({
              cluster: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The campus gateway cluster ID to use when the ipAssignmentMode is 'Campus Gateway'. This param is only valid when ipAssignmentMode is 'Campus Gateway'.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Cluster configuration' })
                .exactOptional(),
            })
            .meta({ description: 'Campus gateway settings' })
            .exactOptional(),
          useVlanTagging: z
            .boolean()
            .meta({
              description:
                "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
            })
            .exactOptional(),
          concentratorNetworkId: z
            .string()
            .meta({
              description:
                "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
            })
            .exactOptional(),
          secondaryConcentratorNetworkId: z
            .string()
            .meta({
              description:
                "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
            })
            .exactOptional(),
          disassociateClientsOnVpnFailover: z
            .boolean()
            .meta({
              description:
                "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
            })
            .exactOptional(),
          vlanId: z
            .int()
            .meta({
              description:
                "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
            })
            .exactOptional(),
          defaultVlanId: z
            .int()
            .meta({
              description:
                "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
            })
            .exactOptional(),
          apTagsAndVlanIds: z
            .array(
              z.object({
                tags: z.array(z.string()).meta({ description: 'Array of AP tags' }).exactOptional(),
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
          walledGardenEnabled: z
            .boolean()
            .meta({
              description:
                'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
            })
            .exactOptional(),
          walledGardenRanges: z
            .array(z.string())
            .meta({
              description:
                "Specify your walled garden by entering an array of addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. '192.168.1.1/24', '192.168.37.10/32', 'www.yahoo.com', '*.google.com']). Meraki's splash page is automatically included in your walled garden.",
            })
            .exactOptional(),
          gre: z
            .object({
              concentrator: z
                .object({
                  host: z
                    .string()
                    .meta({
                      description:
                        "The EoGRE concentrator's IP or FQDN. This param is required when ipAssignmentMode is 'Ethernet over GRE'.",
                    }),
                })
                .meta({ description: "The EoGRE concentrator's settings" })
                .exactOptional(),
              key: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Optional numerical identifier that will add the GRE key field to the GRE header. Used to identify an individual traffic flow within a tunnel.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Ethernet over GRE settings' })
            .exactOptional(),
          radiusOverride: z
            .boolean()
            .meta({
              description:
                "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
            })
            .exactOptional(),
          radiusGuestVlanEnabled: z
            .boolean()
            .meta({
              description:
                "Whether or not RADIUS Guest VLAN is enabled. This param is only valid if the authMode is 'open-with-radius' and addressing mode is not set to 'isolated' or 'nat' mode",
            })
            .exactOptional(),
          radiusGuestVlanId: z
            .int()
            .meta({
              description:
                "VLAN ID of the RADIUS Guest VLAN. This param is only valid if the authMode is 'open-with-radius' and addressing mode is not set to 'isolated' or 'nat' mode",
            })
            .exactOptional(),
          minBitrate: z
            .float32()
            .meta({
              description:
                "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
            })
            .exactOptional(),
          bandSelection: z
            .string()
            .meta({
              description:
                "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
            })
            .exactOptional(),
          perClientBandwidthLimitUp: z
            .int()
            .meta({ description: 'The upload bandwidth limit in Kbps. (0 represents no limit.)' })
            .exactOptional(),
          perClientBandwidthLimitDown: z
            .int()
            .meta({ description: 'The download bandwidth limit in Kbps. (0 represents no limit.)' })
            .exactOptional(),
          perSsidBandwidthLimitUp: z
            .int()
            .meta({
              description: 'The total upload bandwidth limit in Kbps. (0 represents no limit.)',
            })
            .exactOptional(),
          perSsidBandwidthLimitDown: z
            .int()
            .meta({
              description: 'The total download bandwidth limit in Kbps. (0 represents no limit.)',
            })
            .exactOptional(),
          lanIsolationEnabled: z
            .boolean()
            .meta({
              description:
                "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
            })
            .exactOptional(),
          visible: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
            })
            .exactOptional(),
          availableOnAllAps: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
            })
            .exactOptional(),
          availabilityTags: z
            .array(z.string())
            .meta({
              description:
                'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
            })
            .exactOptional(),
          adaptivePolicyGroupId: z
            .string()
            .meta({ description: 'Adaptive policy group ID this SSID is assigned to.' })
            .exactOptional(),
          mandatoryDhcpEnabled: z
            .boolean()
            .meta({
              description:
                "If true, Mandatory DHCP will enforce that clients connecting to this SSID must use the IP address assigned by the DHCP server. Clients who use a static IP address won't be able to associate.",
            })
            .exactOptional(),
          adultContentFilteringEnabled: z
            .boolean()
            .meta({
              description: 'Boolean indicating whether or not adult content will be blocked',
            })
            .exactOptional(),
          dnsRewrite: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Boolean indicating whether or not DNS server rewrite is enabled. If disabled, upstream DNS will be used',
                })
                .exactOptional(),
              dnsCustomNameservers: z
                .array(z.string())
                .meta({ description: 'User specified DNS servers (up to two servers)' })
                .exactOptional(),
            })
            .meta({ description: 'DNS servers rewrite settings' })
            .exactOptional(),
          speedBurst: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Boolean indicating whether or not to allow users to temporarily exceed the bandwidth limit for short periods while still keeping them under the bandwidth limit over time.',
                }),
            })
            .meta({ description: "The SpeedBurst setting for this SSID'" })
            .exactOptional(),
          namedVlans: z
            .object({
              tagging: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not traffic should be directed to use specific VLAN names.',
                    })
                    .exactOptional(),
                  defaultVlanName: z
                    .string()
                    .meta({
                      description:
                        'The default VLAN name used to tag traffic in the absence of a matching AP tag.',
                    })
                    .exactOptional(),
                  byApTags: z
                    .array(
                      z.object({
                        tags: z
                          .array(z.string())
                          .meta({ description: 'List of AP tags.' })
                          .exactOptional(),
                        vlanName: z
                          .string()
                          .meta({ description: 'VLAN name that will be used to tag traffic.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'The list of AP tags and VLAN names used for named VLAN tagging. If an AP has a tag matching one in the list, then traffic on this SSID will be directed to use the VLAN name associated to the tag.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "VLAN tagging settings. This param is only valid when ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'.",
                })
                .exactOptional(),
              radius: z
                .object({
                  guestVlan: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether or not RADIUS guest named VLAN is enabled.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'RADIUS guest VLAN name.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Guest VLAN settings. Used to direct traffic to a guest VLAN when none of the RADIUS servers are reachable or a client receives access-reject from the RADIUS server.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "RADIUS settings. This param is only valid when authMode is 'open-with-radius' and ipAssignmentMode is not 'NAT mode'.",
                })
                .exactOptional(),
            })
            .meta({ description: 'Named VLAN settings.' })
            .exactOptional(),
          security: z
            .object({
              encryption: z
                .object({
                  ciphers: z
                    .array(z.enum(['CCMP 128', 'GCMP 256']))
                    .meta({
                      description:
                        'Encryption ciphers used by the SSID. CCMP 128 is required and cannot be removed.',
                    })
                    .exactOptional(),
                  akms: z
                    .array(z.enum(['SAE', 'SAE-EXT']))
                    .meta({ description: 'Authentication key management systems used by the SSID' })
                    .exactOptional(),
                })
                .meta({ description: 'Encryption settings for WPA3 modes' })
                .exactOptional(),
            })
            .meta({ description: 'Security settings for the SSID' })
            .exactOptional(),
          localAuthFallback: z
            .object({
              cacheTimeout: z
                .int()
                .meta({
                  description:
                    "The duration (in seconds) for which auths are cached. The timeout is measured from the user's most recent non-cached authentication to the network. Between 3600 (1 hour) and 86400 (1 day)",
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({
                  description:
                    'If true, MR devices will cache authentication credentials for EAP-TLS or for MAC based authentication.',
                })
                .exactOptional(),
              serverCaCertificate: z
                .object({
                  contents: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The contents of the Server CA Certificate. Must be in PEM or DER format.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'The Server CA Certificate used to sign the client certificate.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The current configuration for Local Authentication Fallback. Enables the Access Point (AP) to store client authentication data for a specified duration that can be adjusted as needed.',
            })
            .exactOptional(),
          radiusAccountingStartDelay: z
            .int()
            .meta({
              description:
                'The delay (in seconds) before sending the first RADIUS accounting start message. Must be between 0 and 60 seconds.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My SSID',
              enabled: true,
              authMode: '8021x-radius',
              enterpriseAdminAccess: 'access enabled',
              ssidAdminAccessible: false,
              encryptionMode: 'wpa',
              psk: 'deadbeef',
              wpaEncryptionMode: 'WPA2 only',
              dot11w: { enabled: true, required: false },
              dot11r: { enabled: true, adaptive: true },
              dot11k: { enabled: true },
              splashPage: 'Click-through splash page',
              splashGuestSponsorDomains: ['example.com'],
              oauth: { allowedDomains: ['example.com'] },
              localRadius: {
                cacheTimeout: 60,
                passwordAuthentication: { enabled: false },
                certificateAuthentication: {
                  enabled: true,
                  useLdap: false,
                  useOcsp: true,
                  ocspResponderUrl: 'http://ocsp-server.example.com',
                  clientRootCaCertificate: {
                    contents:
                      '-----BEGIN CERTIFICATE-----\nMIIEKjCCAxKgAwIBAgIRANb+lsED3eb4+6YKLFFYqEkwDQYJKoZIhvcNAQELBQAw\ngYcxCzAJBgNVBAYTAlVTMRMwEQYDVQQIDApDYWxpZm9ybmlhMREwDwYDVQQHDAhT\nYW4gSm9zZTEcMBoGA1UECgwTQ2lzY28gU3lzdGVtcywgSW5jLjESMBAGA1UECwwJ\nRE5BU3BhY2VzMR4wHAYDVQQDDBVjaXNjby5vcGVucm9hbWluZy5vcmcwHhcNMjAx\nMTA1MjEzMzM1WhcNMjExMTA1MjIzMzM1WjCBpDEcMBoGCgmSJomT8ixkAQETDGRu\nYXNwYWNlczpVUzELMAkGA1UEBhMCVVMxCzAJBgNVBAgTAkNBMQ4wDAYDVQQKEwVD\naXNjbzEcMBoGA1UECxMTV0JBOldSSVggRW5kLUVudGl0eTE8MDoGA1UEAxMzNjQ3\nMDcwNDM4NDQ5NjQxMjAwMDAuMTg4MzQuaHMuY2lzY28ub3BlbnJvYW1pbmcub3Jn\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoqjP9QgRGyUO3p7SH9QK\nuTq6UYK7nAyjImgS4yQxeBkyZ5f2EUkX8m/AOcewpPxxPBhjPKRwxGeX3S50ksiA\nayFomUeslR0S0Z7RN9rzJa+CFyi9MwWIHMbLgXpB8tsSpgTAqwrzoTzOGq9fgC6u\npZhdZrBkg3FeJgD88goCi9mZDsY2YAoeGRLFJ2fR8iICqIVQy+Htq9pE22WBLpnS\nKjL3+mR9FArHNFtWlhKF2YHMUqyHHrnZnF/Ns7QNoMMF7/CK18iAKgnb+2wuGKM2\naEMddOeOTtz+i/rgjkp/RGMt011EdCsso0/cTo9qqX/bxOOCE4/Mne/ChMkQPnNU\nCwIDAQABo3IwcDAJBgNVHRMEAjAAMB8GA1UdIwQYMBaAFIG+4l5yiB01gP0sw4ML\nUSopqYcuMB0GA1UdDgQWBBSby1T9leYVOVVdOZXiHCSaDDEMiDAOBgNVHQ8BAf8E\nBAMCBaAwEwYDVR0lBAwwCgYIKwYBBQUHAwIwDQYJKoZIhvcNAQELBQADggEBAEyE\n1mjSUyY6uNp6W4l20w7SskALSJDRKkOeZxAgF3VMxlsCuEl70s9oEfntwIpyQtSa\njON/9yJHbwm/Az824bmk8Dc7AXIPhay+dftXb8j529gPuYB9AKoPNg0NctkyYCQh\na/3YQVdDWX7XgmEiXkL57M7G6+IdcPDONLArfjOcT9qHdkVVq1AIjlMSx3OQQmm/\nuoLb/G9q/97QA2/l8shG/Na8HjVqGLcl5TNZdbNhs2w9ogxr/GNzqdvym6RQ8vT/\nUR2n+uwH4n1MUxmHYYeyot5dnIV1IJ6hQ54JAncM9HvCLFk1WHz6RKshQUCuPBiJ\nwTw70BVktzJnb0VLeDg=\n-----END CERTIFICATE-----',
                  },
                },
              },
              ldap: {
                servers: [{ host: '127.0.0.1', port: 389 }],
                credentials: {
                  distinguishedName: 'cn=user,dc=example,dc=com',
                  password: 'password',
                },
                baseDistinguishedName: 'dc=example,dc=com',
                serverCaCertificate: {
                  contents:
                    '-----BEGIN CERTIFICATE-----\nMIIEKjCCAxKgAwIBAgIRANb+lsED3eb4+6YKLFFYqEkwDQYJKoZIhvcNAQELBQAw\ngYcxCzAJBgNVBAYTAlVTMRMwEQYDVQQIDApDYWxpZm9ybmlhMREwDwYDVQQHDAhT\nYW4gSm9zZTEcMBoGA1UECgwTQ2lzY28gU3lzdGVtcywgSW5jLjESMBAGA1UECwwJ\nRE5BU3BhY2VzMR4wHAYDVQQDDBVjaXNjby5vcGVucm9hbWluZy5vcmcwHhcNMjAx\nMTA1MjEzMzM1WhcNMjExMTA1MjIzMzM1WjCBpDEcMBoGCgmSJomT8ixkAQETDGRu\nYXNwYWNlczpVUzELMAkGA1UEBhMCVVMxCzAJBgNVBAgTAkNBMQ4wDAYDVQQKEwVD\naXNjbzEcMBoGA1UECxMTV0JBOldSSVggRW5kLUVudGl0eTE8MDoGA1UEAxMzNjQ3\nMDcwNDM4NDQ5NjQxMjAwMDAuMTg4MzQuaHMuY2lzY28ub3BlbnJvYW1pbmcub3Jn\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoqjP9QgRGyUO3p7SH9QK\nuTq6UYK7nAyjImgS4yQxeBkyZ5f2EUkX8m/AOcewpPxxPBhjPKRwxGeX3S50ksiA\nayFomUeslR0S0Z7RN9rzJa+CFyi9MwWIHMbLgXpB8tsSpgTAqwrzoTzOGq9fgC6u\npZhdZrBkg3FeJgD88goCi9mZDsY2YAoeGRLFJ2fR8iICqIVQy+Htq9pE22WBLpnS\nKjL3+mR9FArHNFtWlhKF2YHMUqyHHrnZnF/Ns7QNoMMF7/CK18iAKgnb+2wuGKM2\naEMddOeOTtz+i/rgjkp/RGMt011EdCsso0/cTo9qqX/bxOOCE4/Mne/ChMkQPnNU\nCwIDAQABo3IwcDAJBgNVHRMEAjAAMB8GA1UdIwQYMBaAFIG+4l5yiB01gP0sw4ML\nUSopqYcuMB0GA1UdDgQWBBSby1T9leYVOVVdOZXiHCSaDDEMiDAOBgNVHQ8BAf8E\nBAMCBaAwEwYDVR0lBAwwCgYIKwYBBQUHAwIwDQYJKoZIhvcNAQELBQADggEBAEyE\n1mjSUyY6uNp6W4l20w7SskALSJDRKkOeZxAgF3VMxlsCuEl70s9oEfntwIpyQtSa\njON/9yJHbwm/Az824bmk8Dc7AXIPhay+dftXb8j529gPuYB9AKoPNg0NctkyYCQh\na/3YQVdDWX7XgmEiXkL57M7G6+IdcPDONLArfjOcT9qHdkVVq1AIjlMSx3OQQmm/\nuoLb/G9q/97QA2/l8shG/Na8HjVqGLcl5TNZdbNhs2w9ogxr/GNzqdvym6RQ8vT/\nUR2n+uwH4n1MUxmHYYeyot5dnIV1IJ6hQ54JAncM9HvCLFk1WHz6RKshQUCuPBiJ\nwTw70BVktzJnb0VLeDg=\n-----END CERTIFICATE-----',
                },
              },
              activeDirectory: {
                servers: [{ host: '127.0.0.1', port: 3268 }],
                credentials: { logonName: 'user', password: 'password' },
              },
              radiusServers: [
                {
                  host: '0.0.0.0',
                  port: 3000,
                  secret: 'secret-string',
                  radsecEnabled: true,
                  openRoamingCertificateId: 2,
                  caCertificate:
                    '-----BEGIN CERTIFICATE-----\nMIIEKjCCAxKgAwIBAgIRANb+lsED3eb4+6YKLFFYqEkwDQYJKoZIhvcNAQELBQAw\ngYcxCzAJBgNVBAYTAlVTMRMwEQYDVQQIDApDYWxpZm9ybmlhMREwDwYDVQQHDAhT\nYW4gSm9zZTEcMBoGA1UECgwTQ2lzY28gU3lzdGVtcywgSW5jLjESMBAGA1UECwwJ\nRE5BU3BhY2VzMR4wHAYDVQQDDBVjaXNjby5vcGVucm9hbWluZy5vcmcwHhcNMjAx\nMTA1MjEzMzM1WhcNMjExMTA1MjIzMzM1WjCBpDEcMBoGCgmSJomT8ixkAQETDGRu\nYXNwYWNlczpVUzELMAkGA1UEBhMCVVMxCzAJBgNVBAgTAkNBMQ4wDAYDVQQKEwVD\naXNjbzEcMBoGA1UECxMTV0JBOldSSVggRW5kLUVudGl0eTE8MDoGA1UEAxMzNjQ3\nMDcwNDM4NDQ5NjQxMjAwMDAuMTg4MzQuaHMuY2lzY28ub3BlbnJvYW1pbmcub3Jn\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoqjP9QgRGyUO3p7SH9QK\nuTq6UYK7nAyjImgS4yQxeBkyZ5f2EUkX8m/AOcewpPxxPBhjPKRwxGeX3S50ksiA\nayFomUeslR0S0Z7RN9rzJa+CFyi9MwWIHMbLgXpB8tsSpgTAqwrzoTzOGq9fgC6u\npZhdZrBkg3FeJgD88goCi9mZDsY2YAoeGRLFJ2fR8iICqIVQy+Htq9pE22WBLpnS\nKjL3+mR9FArHNFtWlhKF2YHMUqyHHrnZnF/Ns7QNoMMF7/CK18iAKgnb+2wuGKM2\naEMddOeOTtz+i/rgjkp/RGMt011EdCsso0/cTo9qqX/bxOOCE4/Mne/ChMkQPnNU\nCwIDAQABo3IwcDAJBgNVHRMEAjAAMB8GA1UdIwQYMBaAFIG+4l5yiB01gP0sw4ML\nUSopqYcuMB0GA1UdDgQWBBSby1T9leYVOVVdOZXiHCSaDDEMiDAOBgNVHQ8BAf8E\nBAMCBaAwEwYDVR0lBAwwCgYIKwYBBQUHAwIwDQYJKoZIhvcNAQELBQADggEBAEyE\n1mjSUyY6uNp6W4l20w7SskALSJDRKkOeZxAgF3VMxlsCuEl70s9oEfntwIpyQtSa\njON/9yJHbwm/Az824bmk8Dc7AXIPhay+dftXb8j529gPuYB9AKoPNg0NctkyYCQh\na/3YQVdDWX7XgmEiXkL57M7G6+IdcPDONLArfjOcT9qHdkVVq1AIjlMSx3OQQmm/\nuoLb/G9q/97QA2/l8shG/Na8HjVqGLcl5TNZdbNhs2w9ogxr/GNzqdvym6RQ8vT/\nUR2n+uwH4n1MUxmHYYeyot5dnIV1IJ6hQ54JAncM9HvCLFk1WHz6RKshQUCuPBiJ\nwTw70BVktzJnb0VLeDg=\n-----END CERTIFICATE-----',
                },
              ],
              radiusProxyEnabled: false,
              radiusTestingEnabled: true,
              radiusCalledStationId: '00-11-22-33-44-55:AP1',
              radiusAuthenticationNasId: '00-11-22-33-44-55:AP1',
              radiusServerTimeout: 5,
              radiusServerAttemptsLimit: 5,
              radiusFallbackEnabled: true,
              radiusRadsec: { tlsTunnel: { timeout: 600 } },
              radiusCoaEnabled: true,
              radiusFailoverPolicy: 'Deny access',
              radiusLoadBalancingPolicy: 'Round robin',
              radiusAccountingEnabled: true,
              radiusAccountingServers: [
                {
                  host: '0.0.0.0',
                  port: 3000,
                  secret: 'secret-string',
                  radsecEnabled: true,
                  caCertificate:
                    '-----BEGIN CERTIFICATE-----\nMIIEKjCCAxKgAwIBAgIRANb+lsED3eb4+6YKLFFYqEkwDQYJKoZIhvcNAQELBQAw\ngYcxCzAJBgNVBAYTAlVTMRMwEQYDVQQIDApDYWxpZm9ybmlhMREwDwYDVQQHDAhT\nYW4gSm9zZTEcMBoGA1UECgwTQ2lzY28gU3lzdGVtcywgSW5jLjESMBAGA1UECwwJ\nRE5BU3BhY2VzMR4wHAYDVQQDDBVjaXNjby5vcGVucm9hbWluZy5vcmcwHhcNMjAx\nMTA1MjEzMzM1WhcNMjExMTA1MjIzMzM1WjCBpDEcMBoGCgmSJomT8ixkAQETDGRu\nYXNwYWNlczpVUzELMAkGA1UEBhMCVVMxCzAJBgNVBAgTAkNBMQ4wDAYDVQQKEwVD\naXNjbzEcMBoGA1UECxMTV0JBOldSSVggRW5kLUVudGl0eTE8MDoGA1UEAxMzNjQ3\nMDcwNDM4NDQ5NjQxMjAwMDAuMTg4MzQuaHMuY2lzY28ub3BlbnJvYW1pbmcub3Jn\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoqjP9QgRGyUO3p7SH9QK\nuTq6UYK7nAyjImgS4yQxeBkyZ5f2EUkX8m/AOcewpPxxPBhjPKRwxGeX3S50ksiA\nayFomUeslR0S0Z7RN9rzJa+CFyi9MwWIHMbLgXpB8tsSpgTAqwrzoTzOGq9fgC6u\npZhdZrBkg3FeJgD88goCi9mZDsY2YAoeGRLFJ2fR8iICqIVQy+Htq9pE22WBLpnS\nKjL3+mR9FArHNFtWlhKF2YHMUqyHHrnZnF/Ns7QNoMMF7/CK18iAKgnb+2wuGKM2\naEMddOeOTtz+i/rgjkp/RGMt011EdCsso0/cTo9qqX/bxOOCE4/Mne/ChMkQPnNU\nCwIDAQABo3IwcDAJBgNVHRMEAjAAMB8GA1UdIwQYMBaAFIG+4l5yiB01gP0sw4ML\nUSopqYcuMB0GA1UdDgQWBBSby1T9leYVOVVdOZXiHCSaDDEMiDAOBgNVHQ8BAf8E\nBAMCBaAwEwYDVR0lBAwwCgYIKwYBBQUHAwIwDQYJKoZIhvcNAQELBQADggEBAEyE\n1mjSUyY6uNp6W4l20w7SskALSJDRKkOeZxAgF3VMxlsCuEl70s9oEfntwIpyQtSa\njON/9yJHbwm/Az824bmk8Dc7AXIPhay+dftXb8j529gPuYB9AKoPNg0NctkyYCQh\na/3YQVdDWX7XgmEiXkL57M7G6+IdcPDONLArfjOcT9qHdkVVq1AIjlMSx3OQQmm/\nuoLb/G9q/97QA2/l8shG/Na8HjVqGLcl5TNZdbNhs2w9ogxr/GNzqdvym6RQ8vT/\nUR2n+uwH4n1MUxmHYYeyot5dnIV1IJ6hQ54JAncM9HvCLFk1WHz6RKshQUCuPBiJ\nwTw70BVktzJnb0VLeDg=\n-----END CERTIFICATE-----',
                },
              ],
              radiusAccountingInterimInterval: 5,
              radiusAttributeForGroupPolicies: 'Filter-Id',
              ipAssignmentMode: 'NAT mode',
              campusGateway: { cluster: { id: '10' } },
              useVlanTagging: false,
              concentratorNetworkId: 'N_24329156',
              secondaryConcentratorNetworkId: 'disabled',
              disassociateClientsOnVpnFailover: false,
              vlanId: 10,
              defaultVlanId: 1,
              apTagsAndVlanIds: [{ tags: ['tag1', 'tag2'], vlanId: 100 }],
              walledGardenEnabled: true,
              walledGardenRanges: ['example.com', '1.1.1.1/32'],
              gre: { concentrator: { host: '192.168.1.1' }, key: 5 },
              radiusOverride: false,
              radiusGuestVlanEnabled: true,
              radiusGuestVlanId: 1,
              minBitrate: 5.5,
              bandSelection: '5 GHz band only',
              perClientBandwidthLimitUp: 0,
              perClientBandwidthLimitDown: 0,
              perSsidBandwidthLimitUp: 0,
              perSsidBandwidthLimitDown: 0,
              lanIsolationEnabled: true,
              visible: true,
              availableOnAllAps: false,
              availabilityTags: ['tag1', 'tag2'],
              adaptivePolicyGroupId: '1234',
              mandatoryDhcpEnabled: false,
              adultContentFilteringEnabled: false,
              dnsRewrite: { enabled: true, dnsCustomNameservers: ['8.8.8.8', '8.8.4.4'] },
              speedBurst: { enabled: true },
              namedVlans: {
                tagging: {
                  enabled: true,
                  defaultVlanName: 'My VLAN',
                  byApTags: [{ tags: ['tag1', 'tag2'], vlanName: 'My VLAN' }],
                },
                radius: { guestVlan: { enabled: true, name: 'Guest VLAN' } },
              },
              security: { encryption: { ciphers: ['CCMP 128'], akms: ['SAE'] } },
              localAuthFallback: {
                cacheTimeout: 6500,
                enabled: true,
                serverCaCertificate: {
                  contents:
                    '-----BEGIN CERTIFICATE-----\nMIIEKjCCAxKgAwIBAgIRANb+lsED3eb4+6YKLFFYqEkwDQYJKoZIhvcNAQELBQAw\ngYcxCzAJBgNVBAYTAlVTMRMwEQYDVQQIDApDYWxpZm9ybmlhMREwDwYDVQQHDAhT\nYW4gSm9zZTEcMBoGA1UECgwTQ2lzY28gU3lzdGVtcywgSW5jLjESMBAGA1UECwwJ\nRE5BU3BhY2VzMR4wHAYDVQQDDBVjaXNjby5vcGVucm9hbWluZy5vcmcwHhcNMjAx\nMTA1MjEzMzM1WhcNMjExMTA1MjIzMzM1WjCBpDEcMBoGCgmSJomT8ixkAQETDGRu\nYXNwYWNlczpVUzELMAkGA1UEBhMCVVMxCzAJBgNVBAgTAkNBMQ4wDAYDVQQKEwVD\naXNjbzEcMBoGA1UECxMTV0JBOldSSVggRW5kLUVudGl0eTE8MDoGA1UEAxMzNjQ3\nMDcwNDM4NDQ5NjQxMjAwMDAuMTg4MzQuaHMuY2lzY28ub3BlbnJvYW1pbmcub3Jn\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoqjP9QgRGyUO3p7SH9QK\nuTq6UYK7nAyjImgS4yQxeBkyZ5f2EUkX8m/AOcewpPxxPBhjPKRwxGeX3S50ksiA\nayFomUeslR0S0Z7RN9rzJa+CFyi9MwWIHMbLgXpB8tsSpgTAqwrzoTzOGq9fgC6u\npZhdZrBkg3FeJgD88goCi9mZDsY2YAoeGRLFJ2fR8iICqIVQy+Htq9pE22WBLpnS\nKjL3+mR9FArHNFtWlhKF2YHMUqyHHrnZnF/Ns7QNoMMF7/CK18iAKgnb+2wuGKM2\naEMddOeOTtz+i/rgjkp/RGMt011EdCsso0/cTo9qqX/bxOOCE4/Mne/ChMkQPnNU\nCwIDAQABo3IwcDAJBgNVHRMEAjAAMB8GA1UdIwQYMBaAFIG+4l5yiB01gP0sw4ML\nUSopqYcuMB0GA1UdDgQWBBSby1T9leYVOVVdOZXiHCSaDDEMiDAOBgNVHQ8BAf8E\nBAMCBaAwEwYDVR0lBAwwCgYIKwYBBQUHAwIwDQYJKoZIhvcNAQELBQADggEBAEyE\n1mjSUyY6uNp6W4l20w7SskALSJDRKkOeZxAgF3VMxlsCuEl70s9oEfntwIpyQtSa\njON/9yJHbwm/Az824bmk8Dc7AXIPhay+dftXb8j529gPuYB9AKoPNg0NctkyYCQh\na/3YQVdDWX7XgmEiXkL57M7G6+IdcPDONLArfjOcT9qHdkVVq1AIjlMSx3OQQmm/\nuoLb/G9q/97QA2/l8shG/Na8HjVqGLcl5TNZdbNhs2w9ogxr/GNzqdvym6RQ8vT/\nUR2n+uwH4n1MUxmHYYeyot5dnIV1IJ6hQ54JAncM9HvCLFk1WHz6RKshQUCuPBiJ\nwTw70BVktzJnb0VLeDg=\n-----END CERTIFICATE-----',
                },
              },
              radiusAccountingStartDelay: 0,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/bonjourForwarding',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/bonjourForwarding',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'If true, Bonjour forwarding is enabled on this SSID.' })
            .exactOptional(),
          rules: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'A description for your Bonjour forwarding rule. Optional.',
                  })
                  .exactOptional(),
                vlanId: z.string().meta({ description: 'The ID of the service VLAN. Required.' }),
                services: z
                  .array(
                    z.enum([
                      'AFP',
                      'AirPlay',
                      'All Services',
                      'Apple screen share',
                      'BitTorrent',
                      'Chromecast',
                      'FTP',
                      'Printers',
                      'SSH',
                      'Samba',
                      'Scanners',
                      'Spotify',
                      'iChat',
                      'iTunes',
                    ]),
                  )
                  .meta({
                    description:
                      "A list of Bonjour services. At least one service must be specified. Available services are 'All Services', 'AFP', 'AirPlay', 'Apple screen share', 'BitTorrent', 'Chromecast', 'FTP', 'iChat', 'iTunes', 'Printers', 'Samba', 'Scanners', 'Spotify' and 'SSH'",
                  }),
              }),
            )
            .meta({ description: 'List of bonjour forwarding rules.' })
            .exactOptional(),
          exception: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'If true, Bonjour forwarding exception is enabled on this SSID. Exception is required to enable L2 isolation and Bonjour forwarding to work together.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Bonjour forwarding exception' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              rules: [
                { description: 'A simple bonjour rule', vlanId: '1', services: ['All Services'] },
              ],
              exception: { enabled: true },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/deviceTypeGroupPolicies',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/deviceTypeGroupPolicies',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'If true, the SSID device type group policies are enabled.' })
            .exactOptional(),
          deviceTypePolicies: z
            .array(
              z.object({
                deviceType: z
                  .enum([
                    'Android',
                    'B&N Nook',
                    'BlackBerry',
                    'Chrome OS',
                    'Mac OS X',
                    'Other OS',
                    'Windows',
                    'Windows Phone',
                    'iPad',
                    'iPhone',
                    'iPod',
                  ])
                  .meta({
                    description:
                      "The device type. Can be one of 'Android', 'BlackBerry', 'Chrome OS', 'iPad', 'iPhone', 'iPod', 'Mac OS X', 'Windows', 'Windows Phone', 'B&N Nook' or 'Other OS'",
                  }),
                devicePolicy: z
                  .enum(['Allowed', 'Blocked', 'Group policy'])
                  .meta({
                    description:
                      "The device policy. Can be one of 'Allowed', 'Blocked' or 'Group policy'",
                  }),
                groupPolicyId: z
                  .int()
                  .meta({ description: 'ID of the group policy object.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of device type policies.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              deviceTypePolicies: [
                { deviceType: 'Android', devicePolicy: 'Allowed' },
                { deviceType: 'iPhone', devicePolicy: 'Group policy', groupPolicyId: 101 },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/eapOverride',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/eapOverride',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          timeout: z.int().meta({ description: 'General EAP timeout in seconds.' }).exactOptional(),
          identity: z
            .object({
              retries: z
                .int()
                .meta({ description: 'Maximum number of EAP retries.' })
                .exactOptional(),
              timeout: z.int().meta({ description: 'EAP timeout in seconds.' }).exactOptional(),
            })
            .meta({ description: 'EAP settings for identity requests.' })
            .exactOptional(),
          maxRetries: z
            .int()
            .meta({ description: 'Maximum number of general EAP retries.' })
            .exactOptional(),
          eapolKey: z
            .object({
              retries: z
                .int()
                .meta({ description: 'Maximum number of EAPOL key retries.' })
                .exactOptional(),
              timeoutInMs: z
                .int()
                .meta({ description: 'EAPOL Key timeout in milliseconds.' })
                .exactOptional(),
            })
            .meta({ description: 'EAPOL Key settings.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              timeout: 5,
              identity: { retries: 5, timeout: 5 },
              maxRetries: 5,
              eapolKey: { retries: 5, timeoutInMs: 5000 },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/firewall/l3FirewallRules',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/firewall/l3FirewallRules',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional)' })
                  .exactOptional(),
                policy: z
                  .enum(['allow', 'deny'])
                  .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
                ipVer: z
                  .enum(['both', 'ipv4', 'ipv6'])
                  .default('both')
                  .meta({
                    description:
                      "IP version to which this rule applies (must be one of 'both', 'ipv4' or 'ipv6'). Defaults to 'both' if not specified.",
                  })
                  .exactOptional(),
                protocol: z
                  .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                  .meta({
                    description:
                      "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  }),
                destPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                destCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                  }),
              }),
            )
            .meta({ description: 'An ordered array of the firewall rules for this SSID.' })
            .exactOptional(),
          allowLanAccess: z
            .boolean()
            .meta({
              description:
                'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              rules: [
                {
                  comment: 'Allow TCP traffic to subnet with HTTP servers.',
                  policy: 'allow',
                  ipVer: 'both',
                  protocol: 'tcp',
                  destPort: '443',
                  destCidr: '192.168.1.0/24',
                },
              ],
              allowLanAccess: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/firewall/l7FirewallRules',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/firewall/l7FirewallRules',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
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
                      "Type of the L7 firewall rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({
                    description:
                      'The value of what needs to get blocked. Format of the value varies depending on type of the firewall rule selected.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An array of L7 firewall rules for this SSID. Rules will get applied in the same order user has specified in request. Empty array will clear the L7 firewall rule configuration.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ rules: [{ policy: 'deny', type: 'host', value: 'google.com' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/hotspot20',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/hotspot20',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether or not Hotspot 2.0 for this SSID is enabled' })
            .exactOptional(),
          operator: z
            .object({ name: z.string().meta({ description: 'Operator name' }).exactOptional() })
            .meta({ description: 'Operator settings for this SSID' })
            .exactOptional(),
          venue: z
            .object({
              name: z.string().meta({ description: 'Venue name' }).exactOptional(),
              type: z
                .enum([
                  'Airplane',
                  'Alcohol and Drug Rehabilitation Center',
                  'Amphitheater',
                  'Amusement Park',
                  'Arena',
                  'Attorney Office',
                  'Automobile or Truck',
                  'Automotive Service Station',
                  'Bank',
                  'Bar',
                  'Boarding House',
                  'Bus',
                  'Bus Stop',
                  'City Park',
                  'Coffee Shop',
                  'Convention Center',
                  'Doctor or Dentist office',
                  'Dormitory',
                  'Emergency Coordination Center',
                  'Factory',
                  'Ferry',
                  'Fire Station',
                  'Gas Station',
                  'Grocery Market',
                  'Group Home',
                  'Hospital',
                  'Hotel or Motel',
                  'Kiosk',
                  'Library',
                  'Long-Term Care Facility',
                  'Motor Bike',
                  'Muni-mesh Network',
                  'Museum',
                  'Passenger Terminal',
                  'Place of Worship',
                  'Police Station',
                  'Post Office',
                  'Prison or Jail',
                  'Private Residence',
                  'Professional Office',
                  'Research and Development Facility',
                  'Rest Area',
                  'Restaurant',
                  'Retail Store',
                  'School, Primary',
                  'School, Secondary',
                  'Ship or Boat',
                  'Shopping Mall',
                  'Stadium',
                  'Theater',
                  'Traffic Control',
                  'Train',
                  'University or College',
                  'Unspecified',
                  'Unspecified Assembly',
                  'Unspecified Business',
                  'Unspecified Educational',
                  'Unspecified Factory and Industrial',
                  'Unspecified Institutional',
                  'Unspecified Mercantile',
                  'Unspecified Outdoor',
                  'Unspecified Residential',
                  'Unspecified Storage',
                  'Unspecified Utility and Miscellaneous',
                  'Unspecified Vehicular',
                  'Zoo or Aquarium',
                ])
                .meta({
                  description:
                    "Venue type ('Unspecified', 'Unspecified Assembly', 'Arena', 'Stadium', 'Passenger Terminal', 'Amphitheater', 'Amusement Park', 'Place of Worship', 'Convention Center', 'Library', 'Museum', 'Restaurant', 'Theater', 'Bar', 'Coffee Shop', 'Zoo or Aquarium', 'Emergency Coordination Center', 'Unspecified Business', 'Doctor or Dentist office', 'Bank', 'Fire Station', 'Police Station', 'Post Office', 'Professional Office', 'Research and Development Facility', 'Attorney Office', 'Unspecified Educational', 'School, Primary', 'School, Secondary', 'University or College', 'Unspecified Factory and Industrial', 'Factory', 'Unspecified Institutional', 'Hospital', 'Long-Term Care Facility', 'Alcohol and Drug Rehabilitation Center', 'Group Home', 'Prison or Jail', 'Unspecified Mercantile', 'Retail Store', 'Grocery Market', 'Automotive Service Station', 'Shopping Mall', 'Gas Station', 'Unspecified Residential', 'Private Residence', 'Hotel or Motel', 'Dormitory', 'Boarding House', 'Unspecified Storage', 'Unspecified Utility and Miscellaneous', 'Unspecified Vehicular', 'Automobile or Truck', 'Airplane', 'Bus', 'Ferry', 'Ship or Boat', 'Train', 'Motor Bike', 'Unspecified Outdoor', 'Muni-mesh Network', 'City Park', 'Rest Area', 'Traffic Control', 'Bus Stop', 'Kiosk')",
                })
                .exactOptional(),
            })
            .meta({ description: 'Venue settings for this SSID' })
            .exactOptional(),
          networkAccessType: z
            .enum([
              'Chargeable public network',
              'Emergency services only network',
              'Free public network',
              'Personal device network',
              'Private network',
              'Private network with guest access',
              'Test or experimental',
              'Wildcard',
            ])
            .meta({
              description:
                "The network type of this SSID ('Private network', 'Private network with guest access', 'Chargeable public network', 'Free public network', 'Personal device network', 'Emergency services only network', 'Test or experimental', 'Wildcard')",
            })
            .exactOptional(),
          domains: z
            .array(z.string())
            .meta({ description: 'An array of domain names' })
            .exactOptional(),
          roamConsortOis: z
            .array(z.string())
            .meta({
              description:
                'An array of roaming consortium OIs (hexadecimal number 3-5 octets in length)',
            })
            .exactOptional(),
          mccMncs: z
            .array(
              z.object({
                mcc: z.string().meta({ description: 'MCC value' }).exactOptional(),
                mnc: z.string().meta({ description: 'MNC value' }).exactOptional(),
              }),
            )
            .meta({ description: 'An array of MCC/MNC pairs' })
            .exactOptional(),
          naiRealms: z
            .array(
              z.object({
                format: z
                  .enum(['0', '1'])
                  .meta({ description: "The format for the realm ('1' or '0')" })
                  .exactOptional(),
                realm: z.string().meta({ description: 'The name of the realm' }).exactOptional(),
                methods: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'ID of method' }).exactOptional(),
                      authenticationTypes: z
                        .object({
                          nonEapInnerAuthentication: z
                            .array(z.string())
                            .meta({ description: 'An array of non-EAP inner authentication types' })
                            .exactOptional(),
                          eapInnerAuthentication: z
                            .array(z.string())
                            .meta({ description: 'An array of EAP inner authentication types' })
                            .exactOptional(),
                          credentials: z
                            .array(z.string())
                            .meta({ description: 'An array of credentials' })
                            .exactOptional(),
                          tunneledEapMethodCredentials: z
                            .array(z.string())
                            .meta({ description: 'An array of tunneled EAP method credentials' })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'The authentication types for the method. These should be formatted as an object with the EAP method category in camelcase as the key and the list of types as the value (nonEapInnerAuthentication: Reserved, PAP, CHAP, MSCHAP, MSCHAPV2; eapInnerAuthentication: EAP-TLS, EAP-SIM, EAP-AKA, EAP-TTLS with MSCHAPv2; credentials: SIM, USIM, NFC Secure Element, Hardware Token, Softoken, Certificate, username/password, none, Reserved, Vendor Specific; tunneledEapMethodCredentials: SIM, USIM, NFC Secure Element, Hardware Token, Softoken, Certificate, username/password, Reserved, Anonymous, Vendor Specific)',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'An array of EAP methods for the realm.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An array of NAI realms' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              operator: { name: 'Meraki Product Management' },
              venue: { name: 'SF Branch', type: 'Unspecified Assembly' },
              networkAccessType: 'Private network',
              domains: ['meraki.local', 'domain2.com'],
              roamConsortOis: ['ABC123', '456EFG'],
              mccMncs: [{ mcc: '123', mnc: '456' }],
              naiRealms: [
                {
                  format: '1',
                  realm: 'Realm 1',
                  methods: [
                    {
                      id: '1',
                      authenticationTypes: {
                        nonEapInnerAuthentication: ['MSCHAP'],
                        eapInnerAuthentication: ['EAP-TTLS with MSCHAPv2'],
                        credentials: [],
                        tunneledEapMethodCredentials: [],
                      },
                    },
                  ],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/identityPsks',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/ssids/:number/identityPsks',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the Identity PSK' }),
          passphrase: z
            .string()
            .meta({
              description:
                'The passphrase for client authentication. If left blank, one will be auto-generated.',
            })
            .exactOptional(),
          groupPolicyId: z
            .string()
            .meta({ description: 'The group policy to be applied to clients' }),
          expiresAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Timestamp for when the Identity PSK expires. Will not expire if left blank.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Sample Identity PSK',
              passphrase: 'secret',
              groupPolicyId: '101',
              expiresAt: '2018-02-11T00:00:00.090210Z',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), number: z.string(), identityPskId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), number: z.string(), identityPskId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the Identity PSK' }).exactOptional(),
          passphrase: z
            .string()
            .meta({ description: 'The passphrase for client authentication' })
            .exactOptional(),
          groupPolicyId: z
            .string()
            .meta({ description: 'The group policy to be applied to clients' })
            .exactOptional(),
          expiresAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description: "Timestamp for when the Identity PSK expires, or 'null' to never expire",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Sample Identity PSK',
              passphrase: 'secret',
              groupPolicyId: '101',
              expiresAt: '2018-02-11T00:00:00.090210Z',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    sValidator(
      'param',
      z.object({ networkId: z.string(), number: z.string(), identityPskId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/openRoaming',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'If true, OpenRoaming is enabled on this SSID.' })
            .exactOptional(),
          tenantId: z
            .string()
            .meta({ description: 'The OpenRoaming DNA Spaces tenant ID.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true, tenantId: '12345' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/overrides',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/overrides',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ccxNameIeEnabled: z
            .boolean()
            .meta({
              description:
                'When true, enables CCX name IE, which allows the AP to broadcast its device name as part of its beacon (as defined by the network admin in the Dashboard).',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ ccxNameIeEnabled: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/schedules',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/schedules',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'If true, the SSID outage schedule is enabled.' })
            .exactOptional(),
          ranges: z
            .array(
              z.object({
                startDay: z
                  .string()
                  .meta({
                    description:
                      'Day of when the outage starts. Can be either full day name, or three letter abbreviation.',
                  }),
                startTime: z.string().meta({ description: '24 hour time when the outage starts.' }),
                endDay: z
                  .string()
                  .meta({
                    description:
                      'Day of when the outage ends. Can be either full day name, or three letter abbreviation',
                  }),
                endTime: z.string().meta({ description: '24 hour time when the outage ends.' }),
              }),
            )
            .meta({
              description:
                'List of outage ranges. Has a start date and time, and end date and time. If this parameter is passed in along with rangesInSeconds parameter, this will take precedence.',
            })
            .exactOptional(),
          rangesInSeconds: z
            .array(
              z.object({
                start: z
                  .int()
                  .meta({
                    description: 'Seconds since Sunday at midnight when the outage range starts.',
                  }),
                end: z
                  .int()
                  .meta({
                    description: 'Seconds since Sunday at midnight when that outage range ends.',
                  }),
              }),
            )
            .meta({
              description:
                'List of outage ranges in seconds since Sunday at Midnight. Has a start and end. If this parameter is passed in along with the ranges parameter, ranges will take precedence.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              ranges: [
                { startDay: 'Tuesday', startTime: '01:00', endDay: 'Tuesday', endTime: '05:00' },
              ],
              rangesInSeconds: [{ start: 604800, end: 0 }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/splash/settings',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/splash/settings',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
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
                "[optional] Boolean indicating whether the users will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
            })
            .exactOptional(),
          splashTimeout: z
            .union([
              z.literal(30),
              z.literal(60),
              z.literal(120),
              z.literal(240),
              z.literal(480),
              z.literal(720),
              z.literal(1080),
              z.literal(1440),
              z.literal(2880),
              z.literal(5760),
              z.literal(7200),
              z.literal(10080),
              z.literal(20160),
              z.literal(43200),
              z.literal(86400),
              z.literal(129600),
            ])
            .meta({
              description:
                'Splash timeout in minutes. This will determine how often users will see the splash page.',
            })
            .exactOptional(),
          redirectUrl: z
            .string()
            .meta({
              description: 'The custom redirect URL where the users will go after the splash page.',
            })
            .exactOptional(),
          useRedirectUrl: z
            .boolean()
            .meta({
              description:
                'The Boolean indicating whether the the user will be redirected to the custom redirect URL after the splash page. A custom redirect URL must be set if this is true.',
            })
            .exactOptional(),
          welcomeMessage: z
            .string()
            .meta({ description: 'The welcome message for the users on the splash page.' })
            .exactOptional(),
          userConsent: z
            .object({
              required: z
                .boolean()
                .meta({ description: 'Whether users must provide consent' })
                .exactOptional(),
              message: z
                .string()
                .meta({ description: 'Consent message displayed to users' })
                .exactOptional(),
            })
            .meta({ description: 'User consent settings' })
            .exactOptional(),
          themeId: z
            .string()
            .meta({ description: 'The id of the selected splash theme.' })
            .exactOptional(),
          splashLogo: z
            .object({
              md5: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The MD5 value of the logo file. Setting this to null will remove the logo from the splash page.',
                })
                .exactOptional(),
              extension: z
                .string()
                .meta({ description: 'The extension of the logo file.' })
                .exactOptional(),
              image: z
                .object({
                  format: z
                    .enum(['gif', 'jpg', 'png'])
                    .meta({
                      description:
                        "The format of the encoded contents. Supported formats are 'png', 'gif', and jpg'.",
                    })
                    .exactOptional(),
                  contents: z
                    .string()
                    .meta({
                      description: 'The file contents (a base 64 encoded string) of your new logo.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Properties for setting a new image.' })
                .exactOptional(),
            })
            .meta({ description: 'The logo used in the splash page.' })
            .exactOptional(),
          splashImage: z
            .object({
              md5: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The MD5 value of the image file. Setting this to null will remove the image from the splash page.',
                })
                .exactOptional(),
              extension: z
                .string()
                .meta({ description: 'The extension of the image file.' })
                .exactOptional(),
              image: z
                .object({
                  format: z
                    .enum(['gif', 'jpg', 'png'])
                    .meta({
                      description:
                        "The format of the encoded contents. Supported formats are 'png', 'gif', and jpg'.",
                    })
                    .exactOptional(),
                  contents: z
                    .string()
                    .meta({
                      description:
                        'The file contents (a base 64 encoded string) of your new image.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Properties for setting a new image.' })
                .exactOptional(),
            })
            .meta({ description: 'The image used in the splash page.' })
            .exactOptional(),
          splashPrepaidFront: z
            .object({
              md5: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The MD5 value of the prepaid front image file. Setting this to null will remove the prepaid front from the splash page.',
                })
                .exactOptional(),
              extension: z
                .string()
                .meta({ description: 'The extension of the prepaid front image file.' })
                .exactOptional(),
              image: z
                .object({
                  format: z
                    .enum(['gif', 'jpg', 'png'])
                    .meta({
                      description:
                        "The format of the encoded contents. Supported formats are 'png', 'gif', and jpg'.",
                    })
                    .exactOptional(),
                  contents: z
                    .string()
                    .meta({
                      description:
                        'The file contents (a base 64 encoded string) of your new prepaid front.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Properties for setting a new image.' })
                .exactOptional(),
            })
            .meta({ description: 'The prepaid front image used in the splash page.' })
            .exactOptional(),
          blockAllTrafficBeforeSignOn: z
            .boolean()
            .meta({
              description:
                'How restricted allowing traffic should be. If true, all traffic types are blocked until the splash page is acknowledged. If false, all non-HTTP traffic is allowed before the splash page is acknowledged.',
            })
            .exactOptional(),
          controllerDisconnectionBehavior: z
            .enum(['default', 'open', 'restricted'])
            .meta({
              description:
                "How login attempts should be handled when the controller is unreachable. Can be either 'open', 'restricted', or 'default'.",
            })
            .exactOptional(),
          allowSimultaneousLogins: z
            .boolean()
            .meta({
              description: 'Whether or not to allow simultaneous logins from different devices.',
            })
            .exactOptional(),
          guestSponsorship: z
            .object({
              durationInMinutes: z
                .int()
                .meta({
                  description:
                    'Duration in minutes of sponsored guest authorization. Must be between 1 and 60480 (6 weeks)',
                })
                .exactOptional(),
              guestCanRequestTimeframe: z
                .boolean()
                .meta({
                  description:
                    'Whether or not guests can specify how much time they are requesting.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Details associated with guest sponsored splash.' })
            .exactOptional(),
          billing: z
            .object({
              freeAccess: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether or not free access is enabled.' })
                    .exactOptional(),
                  durationInMinutes: z
                    .int()
                    .meta({ description: 'How long a device can use a network for free.' })
                    .exactOptional(),
                })
                .meta({ description: 'Details associated with a free access plan with limits.' })
                .exactOptional(),
              prepaidAccessFastLoginEnabled: z
                .boolean()
                .meta({
                  description: 'Whether or not billing uses the fast login prepaid access option.',
                })
                .exactOptional(),
              replyToEmailAddress: z
                .string()
                .meta({ description: 'The email address that receives replies from clients.' })
                .exactOptional(),
            })
            .meta({ description: 'Details associated with billing splash.' })
            .exactOptional(),
          sentryEnrollment: z
            .object({
              systemsManagerNetwork: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'The network ID of the Systems Manager network.' }),
                })
                .meta({ description: 'Systems Manager network targeted for sentry enrollment.' })
                .exactOptional(),
              strength: z
                .enum(['click-through', 'focused', 'strict'])
                .meta({
                  description:
                    "The strength of the enforcement of selected system types. Must be one of: 'focused', 'click-through', and 'strict'.",
                })
                .exactOptional(),
              enforcedSystems: z
                .array(z.string())
                .meta({
                  description:
                    "The system types that the Sentry enforces. Must be included in: 'iOS, 'Android', 'macOS', and 'Windows'.",
                })
                .exactOptional(),
            })
            .meta({ description: 'Systems Manager sentry enrollment splash settings.' })
            .exactOptional(),
          selfRegistration: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether or not to allow users to create their own account on the network.',
                })
                .exactOptional(),
              authorizationType: z
                .enum(['admin', 'auto', 'self_email'])
                .meta({
                  description:
                    'How created user accounts should be authorized. Must be included in: [admin, auto, self_email]',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Self-registration settings for splash with Meraki authentication.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              splashUrl: 'https://www.custom_splash_url.com',
              useSplashUrl: true,
              splashTimeout: 1440,
              redirectUrl: 'https://example.com',
              useRedirectUrl: true,
              welcomeMessage: 'Welcome!',
              userConsent: {
                required: true,
                message: 'By continuing, you agree to our terms and conditions.',
              },
              themeId: 'c3ddcb4f16785ee747ab5ffc10867d6c8ea704be',
              splashLogo: {
                md5: 'abcd1234',
                extension: 'jpg',
                image: { format: 'jpg', contents: 'Q2lzY28gTWVyYWtp' },
              },
              splashImage: {
                md5: '542cccac8d7dedee0f185311d154d194',
                extension: 'jpg',
                image: { format: 'jpg', contents: 'Q2lzY28gTWVyYWtp' },
              },
              splashPrepaidFront: {
                md5: '542cccac8d7dedee0f185311d154d194',
                extension: 'jpg',
                image: { format: 'jpg', contents: 'Q2lzY28gTWVyYWtp' },
              },
              blockAllTrafficBeforeSignOn: false,
              controllerDisconnectionBehavior: 'default',
              allowSimultaneousLogins: false,
              guestSponsorship: { durationInMinutes: 30, guestCanRequestTimeframe: false },
              billing: {
                freeAccess: { enabled: true, durationInMinutes: 120 },
                prepaidAccessFastLoginEnabled: true,
                replyToEmailAddress: 'user@email.com',
              },
              sentryEnrollment: {
                systemsManagerNetwork: { id: 'N_1234' },
                strength: 'focused',
                enforcedSystems: ['iOS'],
              },
              selfRegistration: { enabled: true, authorizationType: 'admin' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/trafficShaping/rules',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/trafficShaping/rules',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          trafficShapingEnabled: z
            .boolean()
            .meta({
              description: 'Whether traffic shaping rules are applied to clients on your SSID.',
            })
            .exactOptional(),
          defaultRulesEnabled: z
            .boolean()
            .meta({
              description:
                "Whether default traffic shaping rules are enabled (true) or disabled (false). There are 4 default rules, which can be seen on your network's traffic shaping page. Note that default rules count against the rule limit of 8.",
            })
            .exactOptional(),
          rules: z
            .array(
              z.object({
                definitions: z
                  .array(
                    z.object({
                      type: z
                        .enum([
                          'application',
                          'applicationCategory',
                          'host',
                          'ipRange',
                          'localNet',
                          'port',
                        ])
                        .meta({
                          description:
                            "The type of definition. Can be one of 'application', 'applicationCategory', 'host', 'port', 'ipRange' or 'localNet'.",
                        }),
                      value: z
                        .string()
                        .meta({
                          description:
                            '    If "type" is \'host\', \'port\', \'ipRange\' or \'localNet\', then "value" must be a string, matching either\n    a hostname (e.g. "somesite.com"), a port (e.g. 8080), or an IP range ("192.1.0.0",\n    "192.1.0.0/16", or "10.1.0.0/16:80"). \'localNet\' also supports CIDR notation, excluding\n    custom ports.\n     If "type" is \'application\' or \'applicationCategory\', then "value" must be an object\n    with the structure { "id": "meraki:layer7/..." }, where "id" is the application category or\n    application ID (for a list of IDs for your network, use the trafficShaping/applicationCategories\n    endpoint).\n',
                        }),
                    }),
                  )
                  .meta({
                    description:
                      '    A list of objects describing the definitions of your traffic shaping rule. At least one definition is required.\n',
                  }),
                perClientBandwidthLimits: z
                  .object({
                    settings: z
                      .string()
                      .meta({
                        description:
                          "How bandwidth limits are applied by your rule. Can be one of 'network default', 'ignore' or 'custom'.",
                      })
                      .exactOptional(),
                    bandwidthLimits: z
                      .object({
                        limitUp: z
                          .int()
                          .meta({ description: 'The maximum upload limit (integer, in Kbps).' })
                          .exactOptional(),
                        limitDown: z
                          .int()
                          .meta({ description: 'The maximum download limit (integer, in Kbps).' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "The bandwidth limits object, specifying the upload ('limitUp') and download ('limitDown') speed in Kbps. These are only enforced if 'settings' is set to 'custom'.",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: '    An object describing the bandwidth settings for your rule.\n',
                  })
                  .exactOptional(),
                dscpTagValue: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      "    The DSCP tag applied by your rule. null means 'Do not change DSCP tag'.\n    For a list of possible tag values, use the trafficShaping/dscpTaggingOptions endpoint.\n",
                  })
                  .exactOptional(),
                pcpTagValue: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      "    The PCP tag applied by your rule. Can be 0 (lowest priority) through 7 (highest priority).\n    null means 'Do not set PCP tag'.\n",
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                '    An array of traffic shaping rules. Rules are applied in the order that\n    they are specified in. An empty list (or null) means no rules. Note that\n    you are allowed a maximum of 8 rules.\n',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              trafficShapingEnabled: true,
              defaultRulesEnabled: true,
              rules: [
                {
                  definitions: [{ type: 'host', value: 'google.com' }],
                  perClientBandwidthLimits: {
                    settings: 'custom',
                    bandwidthLimits: { limitUp: 1000000, limitDown: 1000000 },
                  },
                  dscpTagValue: 0,
                  pcpTagValue: 0,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/vpn',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/vpn',
    sValidator('param', z.object({ networkId: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          concentrator: z
            .object({
              networkId: z
                .string()
                .meta({ description: 'The network ID of the concentrator that should be set.' })
                .exactOptional(),
              vlanId: z
                .int()
                .meta({ description: 'The VLAN that should be tagged for the concentrator.' })
                .exactOptional(),
            })
            .meta({ description: 'The VPN concentrator settings for this SSID.' })
            .exactOptional(),
          splitTunnel: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'If true, VPN split tunnel is enabled.' })
                .exactOptional(),
              rules: z
                .array(
                  z.object({
                    protocol: z
                      .enum(['Any', 'TCP', 'UDP'])
                      .meta({ description: 'Protocol for this split tunnel rule.' })
                      .exactOptional(),
                    destCidr: z
                      .string()
                      .meta({
                        description:
                          "Destination for this split tunnel rule. IP address, fully-qualified domain names (FQDN) or 'any'.",
                      }),
                    destPort: z
                      .string()
                      .meta({
                        description:
                          "Destination port for this split tunnel rule, (integer in the range 1-65535), or 'any'.",
                      })
                      .exactOptional(),
                    policy: z
                      .string()
                      .meta({
                        description:
                          "Traffic policy specified for this split tunnel rule, 'allow' or 'deny'.",
                      }),
                    comment: z
                      .string()
                      .meta({ description: 'Description for this split tunnel rule (optional).' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'List of VPN split tunnel rules.' })
                .exactOptional(),
            })
            .meta({ description: 'The VPN split tunnel settings for this SSID.' })
            .exactOptional(),
          failover: z
            .object({
              requestIp: z
                .string()
                .meta({
                  description: 'IP addressed reserved on DHCP server where SSID will terminate.',
                })
                .exactOptional(),
              heartbeatInterval: z
                .int()
                .meta({ description: 'Idle timer interval in seconds.' })
                .exactOptional(),
              idleTimeout: z
                .int()
                .meta({ description: 'Idle timer timeout in seconds.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Secondary VPN concentrator settings. This is only used when two VPN concentrators are configured on the SSID.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              concentrator: { networkId: 'N_123', vlanId: 44 },
              splitTunnel: {
                enabled: true,
                rules: [
                  {
                    protocol: 'Any',
                    destCidr: '1.1.1.1/32',
                    destPort: 'any',
                    policy: 'allow',
                    comment: 'split tunnel rule 1',
                  },
                ],
              },
              failover: { requestIp: '1.1.1.1', heartbeatInterval: 10, idleTimeout: 30 },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/usageHistory',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        autoResolution: z.stringbool().exactOptional(),
        clientId: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        apTag: z.string().exactOptional(),
        band: z.enum(['2.4', '5', '6']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/zigbee',
    sValidator('param', z.object({ networkId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'To enable/disable Zigbee on the network' })
            .exactOptional(),
          iotController: z
            .object({
              serial: z
                .string()
                .nullable()
                .meta({ description: 'Device Serial number' })
                .exactOptional(),
            })
            .meta({ description: "Zigbee's IoT controller details" })
            .exactOptional(),
          lockManagement: z
            .object({
              address: z
                .string()
                .meta({ description: 'Valid hostname or IP address' })
                .exactOptional(),
              username: z.string().meta({ description: 'Username' }).exactOptional(),
              password: z.string().meta({ description: 'Password' }).exactOptional(),
            })
            .meta({ description: 'Login Credentials of on-premises lock management' })
            .exactOptional(),
          defaults: z
            .object({
              transmitPowerLevel: z
                .int()
                .min(10)
                .max(20)
                .meta({ description: 'Transmit Power Level' })
                .exactOptional(),
              channel: z.string().meta({ description: 'Channel' }).exactOptional(),
            })
            .meta({ description: 'Default Settings for Zigbee Devices' })
            .exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
