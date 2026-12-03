import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const networksHandler = new Hono()
  .get('/networks/:networkId', sValidator('param', type({ networkId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/networks/:networkId',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the network'),
        'timeZone?': type('string').describe(
          "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        ),
        'tags?': type('string[]').describe('A list of tags to be applied to the network'),
        'enrollmentString?': type('string').describe(
          'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
        ),
        'notes?': type('string | null').describe(
          'Add any notes or additional information about this network here.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/networks/:networkId', sValidator('param', type({ networkId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/networks/:networkId/alerts/history',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/alerts/settings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/alerts/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'defaultDestinations?': type({
          'emails?': type('string[]').describe('A list of emails that will receive the alert(s).'),
          'allAdmins?': type('boolean').describe(
            'If true, then all network admins will receive emails.',
          ),
          'snmp?': type('boolean').describe(
            'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
          ),
          'httpServerIds?': type('string[]').describe(
            'A list of HTTP server IDs to send a Webhook to',
          ),
        }).describe('The network-wide destinations for all alerts on the network.'),
        'alerts?': type(
          type({
            type: type('string').describe('The type of alert'),
            'enabled?': type('boolean').describe(
              'A boolean depicting if the alert is turned on or off',
            ),
            'alertDestinations?': type({
              'emails?': type('string[]').describe(
                'A list of emails that will receive information about the alert',
              ),
              'smsNumbers?': type('string[]').describe(
                'A list of phone numbers that will receive text messages about the alert. Only available for sensors status alerts.',
              ),
              'allAdmins?': type('boolean').describe(
                'If true, then all network admins will receive emails for this alert',
              ),
              'snmp?': type('boolean').describe(
                'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
              ),
              'httpServerIds?': type('string[]').describe(
                'A list of HTTP server IDs to send a Webhook to for this alert',
              ),
            }).describe('A hash of destinations for this specific alert'),
            'filters?': type({
              'conditions?': type(
                type({
                  'type?': type('string').describe('Type of condition'),
                  'unit?': type('string | null').describe('Unit'),
                  'duration?': type('number.integer').describe('Duration'),
                  'direction?': type("'+' | '-'").describe('Direction'),
                  'threshold?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('Threshold'),
                }),
              )
                .array()
                .describe('Conditions'),
              'failureType?': type('string').describe('Failure Type'),
              'lookbackWindow?': type('number.integer').describe('Loopback Window (in sec)'),
              'minDuration?': type('number.integer').describe('Min Duration'),
              'name?': type('string').describe('Name'),
              'period?': type('number.integer').describe('Period'),
              'priority?': type('string').describe('Priority'),
              'regex?': type('string').describe('Regex'),
              'selector?': type('string').describe('Selector'),
              'serials?': type('string[]').describe('Serials'),
              'ssidNum?': type('number.integer').describe('SSID Number'),
              'tag?': type('string').describe('Tag'),
              'threshold?': type('number.integer').describe('Threshold'),
              'timeout?': type('number.integer').describe('Timeout'),
            }).describe(
              'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
            ),
          }),
        )
          .array()
          .describe(
            'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
          ),
        'muting?': type({
          'byPortSchedules?': type({
            'enabled?': type('boolean').describe(
              'If true, then wireless unreachable alerts will be muted when caused by a port schedule',
            ),
          }).describe('Mute wireless unreachable alerts based on switch port schedules'),
        }).describe('Mute alerts under certain conditions'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/clients/:clientId/security/events',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(68342400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/connectivityMonitoringDestinations',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/connectivityMonitoringDestinations',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'destinations?': type(
          type({
            ip: type('string').describe('The IP address to test connectivity with'),
            'description?': type('string | null').describe(
              'Description of the testing destination. Optional, defaults to null',
            ),
            'default?': type('boolean').describe(
              'Boolean indicating whether this is the default testing destination (true) or not (false). Defaults to false. Only one default is allowed',
            ),
          }),
        )
          .array()
          .describe('The list of connectivity monitoring destinations'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/contentFiltering',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/contentFiltering',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'allowedUrlPatterns?': type('string[]').describe('A list of URL patterns that are allowed'),
        'blockedUrlPatterns?': type('string[]').describe('A list of URL patterns that are blocked'),
        'blockedUrlCategories?': type('string[]').describe('A list of URL categories to block'),
        'urlCategoryListSize?': type("'fullList' | 'topSites'").describe(
          "URL category list size which is either 'topSites' or 'fullList'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/contentFiltering/categories',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/devices/redundancy',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe('Enable warm spare'),
        'mode?': type("'active-active' | 'active-passive' | 'disabled'").describe(
          'HA mode (disabled|active-passive|active-active)',
        ),
        'designations?': type(
          type({
            'serial?': type('string').describe('Appliance serial'),
            'priority?': type('number.integer').describe('Role priority (1=primary, 2=spare)'),
          }),
        )
          .array()
          .describe('Ordered warm spare roles'),
        'uplink?': type({
          'mode?': type("'public' | 'virtual'").describe('Uplink mode (public|virtual)'),
          'interfaces?': type(
            type({
              'name?': type('string').describe('Interface name (wan1, wan2, ...)'),
              'addresses?': type(
                type({
                  'address?': type('string').describe('Virtual IP'),
                  'subnet?': type('string').describe('Subnet for the VIP (optional)'),
                }),
              )
                .array()
                .describe('Interface VIP addresses'),
            }),
          )
            .array()
            .describe('Interfaces to configure'),
          'sharing?': type({
            'enabled?': type('boolean').describe('Enable uplink sharing'),
            'vlanId?': type('string | null').describe('Uplink sharing VLAN ID'),
            'byInterface?': type(
              type({
                'name?': type('string').describe('Interface name (wan1, wan2, ...)'),
                'parent?': type('string').describe('Parent appliance role (primary|secondary)'),
              }),
            )
              .array()
              .describe('Per-interface sharing configuration'),
          }).describe('HA uplink sharing properties'),
        }).describe('Uplink configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/devices/redundancy/swap',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/cellularFirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/cellularFirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            ),
            'syslogEnabled?': type('boolean').describe(
              'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
            ),
          }),
        )
          .array()
          .describe('An ordered array of the firewall rules (not including the default rule)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/firewalledServices',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/firewalledServices/:service',
    sValidator('param', type({ networkId: 'string', service: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/firewalledServices/:service',
    sValidator('param', type({ networkId: 'string', service: 'string' })),
    sValidator(
      'json',
      type({
        access: type("'blocked' | 'restricted' | 'unrestricted'").describe(
          'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only allowed IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
        ),
        'allowedIps?': type('string[]').describe(
          'An array of allowed CIDRs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundCellularFirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundCellularFirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            ),
            'syslogEnabled?': type('boolean').describe(
              'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
            ),
          }),
        )
          .array()
          .describe('An ordered array of the firewall rules (not including the default rule)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/l3FirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/l3FirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/l7FirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/l7FirewallRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'policy?': type("'deny'").describe("'Deny' traffic specified by this rule"),
            'type?': type(
              "'allowedCountries' | 'application' | 'applicationCategory' | 'blacklistedCountries' | 'blockedCountries' | 'host' | 'ipRange' | 'port' | 'whitelistedCountries'",
            ).describe(
              "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange' Country variants accepted: 'allowedCountries'/'blockedCountries' (and backward-compatible 'whitelistedCountries'/'blacklistedCountries').",
            ),
            'value?': type('string').describe(
              "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
            ),
          }),
        )
          .array()
          .describe(
            "An ordered array of the MX L7 firewall rules. Each rule is an object with 'policy', 'type', and 'value'. The 'value' shape depends on 'type': object for application/applicationCategory, string for host/port/ipRange, and an array of 2-letter ISO 3166-1 alpha-2 country codes for allowedCountries/blockedCountries. For backward compatibility, request types also accept whitelistedCountries/blacklistedCountries.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/l7FirewallRules/applicationCategories',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/multicastForwarding',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        rules: type(
          type({
            description: type('string').describe('Forwarding rule description.'),
            address: type('string').describe('IP address'),
            vlanIds: type('string[]').describe('List of VLAN IDs'),
          }),
        )
          .array()
          .describe('Static multicast forwarding rules. Pass an empty array to clear all rules.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/oneToManyNatRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/oneToManyNatRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        rules: type(
          type({
            publicIp: type('string').describe(
              'The IP address that will be used to access the internal resource from the WAN',
            ),
            uplink: type('string').describe(
              "The physical WAN interface on which the traffic will arrive, formatted as 'internetN' where N is an integer representing a valid uplink for the network's appliance",
            ),
            portRules: type(
              type({
                'name?': type('string').describe('A description of the rule'),
                'protocol?': type("'tcp' | 'udp'").describe("'tcp' or 'udp'"),
                'publicPort?': type('string').describe(
                  'Destination port of the traffic that is arriving on the WAN',
                ),
                'localIp?': type('string').describe(
                  'Local IP address to which traffic will be forwarded',
                ),
                'localPort?': type('string').describe(
                  'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                ),
                'allowedIps?': type('string[]').describe(
                  "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                ),
              }),
            )
              .array()
              .describe('An array of associated forwarding rules'),
          }),
        )
          .array()
          .describe('An array of 1:Many nat rules'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/oneToOneNatRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/oneToOneNatRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        rules: type(
          type({
            'name?': type('string').describe('A descriptive name for the rule'),
            'publicIp?': type('string').describe(
              'The IP address that will be used to access the internal resource from the WAN',
            ),
            lanIp: type('string').describe(
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            ),
            'uplink?': type('string').describe(
              "The physical WAN interface on which the traffic will arrive, formatted as 'internetN' where N is an integer representing a valid uplink for the network's appliance",
            ),
            'allowedInbound?': type(
              type({
                'protocol?': type("'any' | 'icmp-ping' | 'tcp' | 'udp'").describe(
                  "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                ),
                'destinationPorts?': type('string[]').describe(
                  'An array of ports or port ranges that will be forwarded to the host on the LAN',
                ),
                'allowedIps?': type('string[]').describe(
                  "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                ),
              }),
            )
              .array()
              .describe(
                'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
              ),
          }),
        )
          .array()
          .describe('An array of 1:1 nat rules'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/portForwardingRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/portForwardingRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        rules: type(
          type({
            'name?': type('string').describe('A descriptive name for the rule'),
            lanIp: type('string').describe(
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            ),
            'uplink?': type(
              "'all' | 'both' | 'internet1' | 'internet2' | 'internet3' | 'internet4'",
            ).describe(
              "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
            ),
            publicPort: type('string').describe(
              'A port or port ranges that will be forwarded to the host on the LAN',
            ),
            localPort: type('string').describe(
              'A port or port ranges that will receive the forwarded traffic from the WAN',
            ),
            allowedIps: type('string[]').describe(
              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
            ),
            protocol: type("'tcp' | 'udp'").describe('TCP or UDP'),
          }),
        )
          .array()
          .describe('An array of port forwarding params'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/firewall/settings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/firewall/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'spoofingProtection?': type({
          'ipSourceGuard?': type({
            'mode?': type("'block' | 'log'").describe('Mode of protection'),
          }).describe('IP source address spoofing settings'),
        }).describe('Spoofing protection settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/interfaces/l3',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'port?': type({
          'interface?': type({
            'name?': type('string').describe('Read-only full interface name for the port'),
            slot: type('number.integer').describe('Slot number for the port'),
            subslot: type('number.integer').describe('Subslot number for the port'),
            number: type('number.integer').describe('Leaf port number for the port'),
          }).describe('Structured interface identifier for the port being modified'),
        }).describe('Port configuration'),
        ipv4: type({
          address: type('string').describe('IPv4 address'),
          subnet: type('string').describe('IPv4 subnet in CIDR notation'),
        }).describe('IPv4 configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/interfaces/l3/:interfaceId',
    sValidator('param', type({ networkId: 'string', interfaceId: 'string' })),
    sValidator(
      'json',
      type({
        'port?': type(
          type({
            'interface?': type({
              'name?': type('string | null').describe('Read-only full interface name for the port'),
              slot: type('number.integer | null').describe('Slot number for the port'),
              subslot: type('number.integer | null').describe('Subslot number for the port'),
              number: type('number.integer | null').describe('Leaf port number for the port'),
            }).describe('Structured interface identifier for the port being modified'),
          }),
        )
          .or('null')
          .describe('Port configuration. Set to null to remove the port association.'),
        'ipv4?': type({
          'address?': type('string').describe('IPv4 address'),
          'subnet?': type('string').describe('IPv4 subnet in CIDR notation'),
        }).describe('IPv4 configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/interfaces/l3/:interfaceId',
    sValidator('param', type({ networkId: 'string', interfaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/ports',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/ports/:portId',
    sValidator('param', type({ networkId: 'string', portId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/ports/:portId',
    sValidator('param', type({ networkId: 'string', portId: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('The status of the port'),
        'dropUntaggedTraffic?': type('boolean').describe(
          'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
        ),
        'type?': type('string').describe("The type of the port: 'access' or 'trunk'."),
        'vlan?': type('number.integer').describe(
          'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
        ),
        'allowedVlans?': type('string').describe(
          "Comma-delimited list of VLAN IDs (e.g. '2,15') for all devices. Secure Routers also support VLAN ranges (e.g. '2-10,15'). Use 'all' to permit all VLANs on the port.",
        ),
        'accessPolicy?': type('string').describe(
          "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybrid-radius', 'access-manager' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
        ),
        'sgt?': type({
          'id?': type('number.integer | null').describe(
            'Adaptive policy group ID this port is assigned to.',
          ),
          'enabled?': type('boolean').describe(
            'Whether or not Peer SGT is enabled for traffic through this port.',
          ),
        }).describe('Security Group Tag settings for the port.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/prefixes/delegated/statics',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/prefixes/delegated/statics',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        prefix: type('string').describe('A static IPv6 prefix'),
        origin: type({
          type: type("'independent' | 'internet'").describe('Type of the origin'),
          'interfaces?': type('string[]').describe(
            'Interfaces associated with the prefix. Required when origin type is internet.',
          ),
        }).describe('The origin of the prefix'),
        'description?': type('string').describe('A name or description for the prefix'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    sValidator('param', type({ networkId: 'string', staticDelegatedPrefixId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    sValidator('param', type({ networkId: 'string', staticDelegatedPrefixId: 'string' })),
    sValidator(
      'json',
      type({
        'prefix?': type('string').describe('A static IPv6 prefix'),
        'origin?': type({
          type: type("'independent' | 'internet'").describe('Type of the origin'),
          'interfaces?': type('string[]').describe(
            'Interfaces associated with the prefix. Required when origin type is internet.',
          ),
        }).describe('The origin of the prefix'),
        'description?': type('string').describe('A name or description for the prefix'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    sValidator('param', type({ networkId: 'string', staticDelegatedPrefixId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/rfProfiles',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/rfProfiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'The name of the new profile. Must be unique. This param is required on creation.',
        ),
        'twoFourGhzSettings?': type({
          'minBitrate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
            ),
          'axEnabled?': type('boolean').describe(
            'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
          ),
        }).describe('Settings related to 2.4Ghz band'),
        'fiveGhzSettings?': type({
          'minBitrate?': type('number.integer').describe(
            "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
          ),
          'axEnabled?': type('boolean').describe(
            'Determines whether ax radio on 5GHz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
          ),
        }).describe('Settings related to 5Ghz band'),
        'perSsidSettings?': type({
          '1?': type({
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 1'),
          '2?': type({
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 2'),
          '3?': type({
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 3'),
          '4?': type({
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 4'),
        }).describe('Per-SSID radio settings by number.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    sValidator('param', type({ networkId: 'string', rfProfileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    sValidator('param', type({ networkId: 'string', rfProfileId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the new profile. Must be unique.'),
        'twoFourGhzSettings?': type({
          'minBitrate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
            ),
          'axEnabled?': type('boolean').describe(
            'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
          ),
        }).describe('Settings related to 2.4Ghz band'),
        'fiveGhzSettings?': type({
          'minBitrate?': type('number.integer').describe(
            "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
          ),
          'axEnabled?': type('boolean').describe(
            'Determines whether ax radio on 5GHz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
          ),
        }).describe('Settings related to 5Ghz band'),
        'perSsidSettings?': type({
          '1?': type({
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 1'),
          '2?': type({
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 2'),
          '3?': type({
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 3'),
          '4?': type({
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 4'),
        }).describe('Per-SSID radio settings by number.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    sValidator('param', type({ networkId: 'string', rfProfileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/sdwan/internetPolicies',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wanTrafficUplinkPreferences?': type(
          type({
            preferredUplink: type('string').describe(
              "Preferred uplink for uplink preference rule. Must be one of: 'wan1', 'wan2', 'bestForVoIP', 'loadBalancing', 'defaultUplink' or 'cellular'",
            ),
            'failOverCriterion?': type("'poorPerformance' | 'uplinkDown'").describe(
              'WAN failover and failback behavior',
            ),
            'performanceClass?': type({
              'type?': type("'builtin' | 'custom' | null").describe(
                "Type of this performance class. Must be one of: 'builtin' or 'custom'",
              ),
              'builtinPerformanceClassName?': type("'VoIP' | null").describe(
                "Name of builtin performance class. Must be present when performanceClass type is 'builtin' and value must be one of: 'VoIP'",
              ),
              'customPerformanceClassId?': type('string | null').describe(
                'ID of created custom performance class, must be present when performanceClass type is "custom"',
              ),
            }).describe('Performance class setting for uplink preference rule'),
            trafficFilters: type(
              type({
                type: type("'application' | 'custom' | 'majorApplication'").describe(
                  "Traffic filter type. Must be 'custom', 'major_application', 'application (NBAR)', if type is 'application', you can pass either an NBAR App Category or Application",
                ),
                value: type({
                  'protocol?': type("'any' | 'icmp6' | 'tcp' | 'udp'").describe(
                    "Protocol of the traffic filter. Must be one of: 'tcp', 'udp', 'icmp6' or 'any'",
                  ),
                  source: type({
                    'port?': type('string').describe(
                      'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                    ),
                    'cidr?': type('string').describe(
                      'CIDR format address (e.g."192.168.10.1", which is the same as "192.168.10.1/32"), or "any". Cannot be used in combination with the "vlan" property',
                    ),
                    'vlan?': type('number.integer').describe(
                      'VLAN ID of the configured VLAN in the Meraki network. Cannot be used in combination with the "cidr" property and is currently only available under a template network.',
                    ),
                    'host?': type('number.integer').describe(
                      'Host ID in the VLAN. Should not exceed the VLAN subnet capacity. Must be used along with the "vlan" property and is currently only available under a template network.',
                    ),
                  }).describe('Source of traffic filter'),
                  destination: type({
                    'port?': type('string | null').describe(
                      'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                    ),
                    'cidr?': type('string | null').describe(
                      'CIDR format address (e.g."192.168.10.1", which is the same as "192.168.10.1/32"), or "any"',
                    ),
                    'applications?': type(
                      type(
                        type({
                          'id?': type('string | null').describe(
                            'Id of the major application, or a list of NBAR Application Category or Application selections',
                          ),
                          'name?': type('string | null').describe(
                            'Name of the major application or application category selected',
                          ),
                          'type?': type('string | null').describe('app type (major or nbar)'),
                        }),
                      ).array(),
                    )
                      .or('null')
                      .describe('list of application objects (either majorApplication or nbar)'),
                  }).describe("Destination of 'custom' type traffic filter"),
                }).describe('Value of traffic filter'),
              }),
            )
              .array()
              .describe('Traffic filters'),
            'vrf?': type({
              id: type('string').describe('VRF ID for the policy. Use 0 for the default VRF.'),
            }).describe(
              'VRF settings for the policy. Omit this field to use the default VRF for the policy.',
            ),
          }),
        )
          .array()
          .describe('policies with respective traffic filters for an MX network'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/security/events',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(31536000),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/security/httpsInspection',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe('Whether HTTPS inspection is enabled.'),
        'allowLists?': type({
          'l3?': type('string[]')
            .and(type('unknown[] <= 600'))
            .describe(
              'Layer 3 allow list of source IP addresses excluded from inspection. Maximum 600 entries.',
            ),
          'l7?': type('string[]')
            .and(type('unknown[] <= 600'))
            .describe(
              'Layer 7 allow list of domains excluded from inspection. Maximum 600 entries.',
            ),
          'applications?': type(
            type(
              type({
                id: type('string').describe('Application ID.'),
                'name?': type('string').describe('Application name.'),
              }),
            ).array(),
          )
            .and(type('unknown[] <= 600'))
            .describe('Specific applications to be excluded from inspection. Maximum 600 entries.'),
        }).describe('Allow lists for HTTPS inspection exclusions.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/security/intrusion',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/security/intrusion',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'mode?': type("'detection' | 'disabled' | 'prevention'").describe(
          "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
        ),
        'idsRulesets?': type("'balanced' | 'connectivity' | 'security'").describe(
          "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
        ),
        'policy?': type({
          id: type('string').describe(
            'The identifier of an existing custom intrusion policy in this organization',
          ),
        }).describe(
          'Set a custom intrusion policy by id (optional - omitting will leave current config unchanged)',
        ),
        'protectedNetworks?': type({
          useDefault: type('boolean').describe(
            'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
          ),
          'includedCidr?': type('string[]').describe(
            "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
          ),
          'excludedCidr?': type('string[]').describe(
            "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
          ),
        }).describe(
          "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/security/malware',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/security/malware',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        mode: type("'disabled' | 'enabled'").describe(
          "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
        ),
        'allowedUrls?': type(
          type({
            url: type('string').describe('The url to allow'),
            comment: type('string').describe('Comment about the allowed entity'),
          }),
        )
          .array()
          .describe(
            'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          ),
        'allowedFiles?': type(
          type({
            sha256: type('string').describe('The file sha256 hash to allow'),
            comment: type('string').describe('Comment about the allowed entity'),
          }),
        )
          .array()
          .describe(
            'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/settings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'clientTrackingMethod?': type(
          "'IP address' | 'MAC address' | 'Unique client identifier'",
        ).describe('Client tracking method of a network'),
        'deploymentMode?': type("'passthrough' | 'routed'").describe(
          'Deployment mode of a network',
        ),
        'dynamicDns?': type({
          'prefix?': type('string').describe(
            'Dynamic DNS url prefix. DDNS must be enabled to update',
          ),
          'enabled?': type('boolean').describe('Dynamic DNS enabled'),
        }).describe('Dynamic DNS settings for a network'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/singleLan',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/singleLan',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'subnet?': type('string').describe('The subnet of the single LAN configuration'),
        'applianceIp?': type('string').describe('The appliance IP address of the single LAN'),
        'ipv6?': type({
          'enabled?': type('boolean').describe('Enable IPv6 on VLAN.'),
          'prefixAssignments?': type(
            type({
              'autonomous?': type('boolean').describe(
                'Auto assign a /64 prefix from the origin to the VLAN',
              ),
              disabled: type('boolean').describe('Disable the prefix assignment'),
              'staticPrefix?': type('string | null').describe(
                'Manual configuration of a /64 prefix on the VLAN',
              ),
              'staticApplianceIp6?': type('string | null').describe(
                'Manual configuration of the IPv6 Appliance IP',
              ),
              'origin?': type({
                type: type("'independent' | 'internet'").describe('Type of the origin'),
                'interfaces?': type('string[]').describe('Interfaces associated with the prefix'),
              }).describe('The origin of the prefix'),
            }),
          )
            .array()
            .describe('Prefix assignments on the VLAN'),
        }).describe('IPv6 configuration on the VLAN'),
        'mandatoryDhcp?': type({
          'enabled?': type('boolean').describe('Enable Mandatory DHCP on LAN.'),
        }).describe(
          "Mandatory DHCP will enforce that clients connecting to this LAN must use the IP address assigned by the DHCP server. Clients who use a static IP address won't be able to associate. Only available on firmware versions 17.0 and above",
        ),
        'vrf?': type({
          id: type('string').describe('VRF ID. Use 0 for the default VRF.'),
        }).describe(
          'VRF configuration on the Single LAN. Omit this field to preserve the current VRF.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/ssids',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/ssids/:number',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/ssids/:number',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the SSID.'),
        'enabled?': type('boolean').describe('Whether or not the SSID is enabled.'),
        'defaultVlanId?': type('number.integer').describe(
          'The VLAN ID of the VLAN associated to this SSID. This parameter is only valid if the network is in routed mode.',
        ),
        'authMode?': type(
          "'8021x-meraki' | '8021x-nac' | '8021x-radius' | 'open' | 'psk'",
        ).describe(
          "The association control method for the SSID ('open', 'psk', '8021x-meraki', '8021x-radius' or '8021x-nac').",
        ),
        'psk?': type('string').describe(
          "The passkey for the SSID. This param is only valid if the authMode is 'psk'.",
        ),
        'radiusServers?': type(
          type({
            'host?': type('string').describe('The IP address of your RADIUS server.'),
            'port?': type('number.integer').describe(
              'The UDP port your RADIUS servers listens on for Access-requests.',
            ),
            'secret?': type('string').describe('The RADIUS client shared secret.'),
          }),
        )
          .array()
          .describe(
            "The RADIUS 802.1x servers to be used for authentication. This param is only valid if the authMode is '8021x-radius'.",
          ),
        'encryptionMode?': type("'wep' | 'wpa'").describe(
          "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'.",
        ),
        'wpaEncryptionMode?': type(
          "'WPA1 and WPA2' | 'WPA2 only' | 'WPA3 Transition Mode' | 'WPA3 only'",
        ).describe(
          "The types of WPA encryption. ('WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only'). This param is only valid if (1) the authMode is 'psk' & the encryptionMode is 'wpa' OR (2) the authMode is '8021x-meraki' OR (3) the authMode is '8021x-radius' OR (4) the authMode is '8021x-nac'",
        ),
        'visible?': type('boolean').describe(
          'Boolean indicating whether the MX should advertise or hide this SSID.',
        ),
        'dhcpEnforcedDeauthentication?': type({
          'enabled?': type('boolean').describe(
            'Enable DCHP Enforced Deauthentication on the SSID.',
          ),
        }).describe(
          'DHCP Enforced Deauthentication enables the disassociation of wireless clients in addition to Mandatory DHCP. This param is only valid on firmware versions >= MX 17.0 where the associated LAN has Mandatory DHCP Enabled ',
        ),
        'dot11w?': type({
          enabled: type('boolean').describe('Whether 802.11w is enabled or not.'),
          'required?': type('boolean').describe('(Optional) Whether 802.11w is required or not.'),
        }).describe('The current setting for Protected Management Frames (802.11w).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/staticRoutes',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/staticRoutes',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the route'),
        subnet: type('string').describe('Subnet of the route'),
        gatewayIp: type('string').describe('Gateway IP address (next hop)'),
        'gatewayVlanId?': type('number.integer >= 0 & number.integer <= 4094').describe(
          'Gateway VLAN ID',
        ),
        'enabled?': type('boolean').describe('Enable/disable the static route'),
        'vrf?': type({
          'id?': type('string').describe(
            'VRF ID for the static route. Use "0" for the default VRF.',
          ),
        }).describe('VRF settings for the static route.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    sValidator('param', type({ networkId: 'string', staticRouteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    sValidator('param', type({ networkId: 'string', staticRouteId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the route'),
        'subnet?': type('string').describe('Subnet of the route'),
        'gatewayIp?': type('string').describe('Gateway IP address (next hop)'),
        'gatewayVlanId?': type('number.integer >= 0 & number.integer <= 4094 | null').describe(
          'Gateway VLAN ID',
        ),
        'enabled?': type('boolean').describe('Whether the route should be enabled or not'),
        'fixedIpAssignments?': type({
          '[string]': type({
            'ip?': type('string').describe('Assigned IP address'),
            'name?': type('string').describe('Client name'),
          }).describe(
            'An object representing MAC address to IP address and client name mapping. This should be the MAC address',
          ),
        }).describe('Fixed DHCP IP assignments on the route'),
        'reservedIpRanges?': type(
          type({
            start: type('string').describe('First address in the reserved range'),
            end: type('string').describe('Last address in the reserved range'),
            comment: type('string').describe('Description of the range'),
          }),
        )
          .array()
          .describe('DHCP reserved IP ranges'),
        'vrf?': type({
          'id?': type('string').describe(
            'VRF ID for the static route. Use "0" for the default VRF.',
          ),
        }).describe('VRF settings for the static route.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    sValidator('param', type({ networkId: 'string', staticRouteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        globalBandwidthLimits: type({
          limitUp: type('number.integer').describe(
            'The upload bandwidth limit in Kbps. (0 represents no limit.)',
          ),
          limitDown: type('number.integer').describe(
            'The download bandwidth limit in Kbps. (0 represents no limit.)',
          ),
        }).describe('Global per-client bandwidth limit'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the custom performance class'),
        'maxLatency?': type('number.integer | null').describe('Maximum latency in milliseconds'),
        'maxJitter?': type('number.integer | null').describe('Maximum jitter in milliseconds'),
        'maxLossPercentage?': type('number.integer | null').describe(
          'Maximum percentage of packet loss',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    sValidator('param', type({ networkId: 'string', customPerformanceClassId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    sValidator('param', type({ networkId: 'string', customPerformanceClassId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the custom performance class'),
        'maxLatency?': type('number.integer | null').describe('Maximum latency in milliseconds'),
        'maxJitter?': type('number.integer | null').describe('Maximum jitter in milliseconds'),
        'maxLossPercentage?': type('number.integer | null').describe(
          'Maximum percentage of packet loss',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    sValidator('param', type({ networkId: 'string', customPerformanceClassId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/rules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/rules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'defaultRulesEnabled?': type('boolean').describe(
          "Whether default traffic shaping rules are enabled (true) or disabled (false). There are 4 default rules, which can be seen on your network's traffic shaping page. Note that default rules count against the rule limit of 8.",
        ),
        'rules?': type(
          type({
            definitions: type(
              type({
                type: type(
                  "'application' | 'applicationCategory' | 'destination' | 'destination_port' | 'host' | 'ipRange' | 'localNet' | 'port' | 'source' | 'source_port'",
                ).describe(
                  "    The type of definition. Can be one of 'application', 'applicationCategory', 'host', 'port', 'ipRange', 'localNet', 'source', 'source_port', 'destination' or 'destination_port'.\n    Security Appliance networks support 'host', 'port', 'ipRange', 'localNet', 'application', and 'applicationCategory'.\n    Secure Router networks support 'source', 'source_port', 'destination', 'destination_port', 'application', and 'applicationCategory'.\n",
                ),
                value: type('string').describe(
                  '    If "type" is \'host\', \'port\', \'ipRange\' or \'localNet\', then "value" must be a string, matching either\n    a hostname (e.g. "somesite.com"), a port (e.g. 8080), or an IP range ("192.1.0.0",\n    "192.1.0.0/16", or "10.1.0.0/16:80"). \'localNet\' also supports CIDR notation, excluding\n    custom ports.\n    If "type" is \'source\', \'source_port\', \'destination\' or \'destination_port\', then "value" must be a string:\n    for \'source\' and \'destination\', the string must be an IPv4 address or CIDR with optional port\n    information (e.g. "192.1.0.0", "192.1.0.0/16", "10.1.0.0/16:80", "10.1.0.0/16:80-90");\n    for \'source_port\' and \'destination_port\', the string must be a single port or port range (e.g. 8080, 8000-9000).\n    If "type" is \'application\' or \'applicationCategory\', then "value" must be an object\n    with the structure { "id": "meraki:layer7/..." }, where "id" is the application category or\n    application ID (for a list of IDs for your network, use the trafficShaping/applicationCategories\n    endpoint).\n',
                ),
              }),
            )
              .array()
              .describe(
                '    A list of objects describing the definitions of your traffic shaping rule. At least one definition is required.\n',
              ),
            'perClientBandwidthLimits?': type({
              'settings?': type("'custom' | 'ignore' | 'network default'").describe(
                "    How bandwidth limits are applied by your rule. Can be one of 'network default', 'ignore' or 'custom'.\n    Secure Router networks support only the 'ignore' setting.\n",
              ),
              'bandwidthLimits?': type({
                'limitUp?': type('number.integer').describe(
                  'The maximum upload limit (integer, in Kbps).',
                ),
                'limitDown?': type('number.integer').describe(
                  'The maximum download limit (integer, in Kbps).',
                ),
              }).describe(
                "The bandwidth limits object, specifying the upload ('limitUp') and download ('limitDown') speed in Kbps. These are only enforced if 'settings' is set to 'custom'.",
              ),
            }).describe('    An object describing the bandwidth settings for your rule.\n'),
            'dscpTagValue?': type('number.integer | null').describe(
              "    The DSCP tag applied by your rule. null means 'Do not change DSCP tag'.\n    For a list of possible tag values, use the trafficShaping/dscpTaggingOptions endpoint.\n",
            ),
            'priority?': type('string').describe(
              "    A string, indicating the priority level for packets bound to your rule.\n    Can be 'low', 'normal' or 'high'. This field is supported for Security Appliance networks.\n",
            ),
          }),
        )
          .array()
          .describe(
            '    An array of traffic shaping rules. Rules are applied in the order that\n    they are specified in. An empty list (or null) means no rules. Note that\n    you are allowed a maximum of 8 rules.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/uplinkBandwidth',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/uplinkBandwidth',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'bandwidthLimits?': type({
          'wan1?': type({
            'limitUp?': type('number.integer | null').describe(
              'The maximum upload limit (integer, in Kbps). null indicates no limit',
            ),
            'limitDown?': type('number.integer | null').describe(
              'The maximum download limit (integer, in Kbps). null indicates no limit',
            ),
          }).describe("The bandwidth settings for the 'wan1' uplink"),
          'wan2?': type({
            'limitUp?': type('number.integer | null').describe(
              'The maximum upload limit (integer, in Kbps). null indicates no limit',
            ),
            'limitDown?': type('number.integer | null').describe(
              'The maximum download limit (integer, in Kbps). null indicates no limit',
            ),
          }).describe("The bandwidth settings for the 'wan2' uplink"),
          'cellular?': type({
            'limitUp?': type('number.integer | null').describe(
              'The maximum upload limit (integer, in Kbps). null indicates no limit',
            ),
            'limitDown?': type('number.integer | null').describe(
              'The maximum download limit (integer, in Kbps). null indicates no limit',
            ),
          }).describe("The bandwidth settings for the 'cellular' uplink"),
        }).describe(
          'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/uplinkSelection',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/uplinkSelection',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'activeActiveAutoVpnEnabled?': type('boolean').describe(
          'Toggle for enabling or disabling active-active AutoVPN',
        ),
        'defaultUplink?': type('string').describe(
          "The default uplink. Must be a WAN interface 'wanX'",
        ),
        'loadBalancingEnabled?': type('boolean').describe(
          'Toggle for enabling or disabling load balancing',
        ),
        'failoverAndFailback?': type({
          immediate: type({
            enabled: type('boolean').describe(
              'Toggle for enabling or disabling immediate WAN failover and failback',
            ),
          }).describe(
            'Immediate WAN transition terminates all flows (new and existing) on current WAN when it is deemed unreliable.',
          ),
        }).describe('WAN failover and failback behavior'),
        'wanTrafficUplinkPreferences?': type(
          type({
            trafficFilters: type(
              type({
                type: type("'custom'").describe(
                  "Type of this traffic filter. Must be one of: 'custom'",
                ),
                value: type({
                  'protocol?': type("'any' | 'icmp6' | 'tcp' | 'udp'").describe(
                    "Protocol of this custom type traffic filter. Must be one of: 'tcp', 'udp', 'icmp6' or 'any'",
                  ),
                  source: type({
                    'port?': type('string').describe(
                      'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                    ),
                    'cidr?': type('string').describe(
                      'CIDR format address, or "any". E.g.: "192.168.10.0/24",  "192.168.10.1" (same as "192.168.10.1/32"), "0.0.0.0/0" (same as "any")',
                    ),
                    'vlan?': type('number.integer').describe(
                      'VLAN ID of the configured VLAN in the Meraki network. Currently only available under a template network.',
                    ),
                    'host?': type('number.integer').describe(
                      "Host ID in the VLAN, should be used along with 'vlan', and not exceed the vlan subnet capacity. Currently only available under a template network.",
                    ),
                  }).describe('Source of this custom type traffic filter'),
                  destination: type({
                    'port?': type('string').describe(
                      'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                    ),
                    'cidr?': type('string').describe(
                      'CIDR format address, or "any". E.g.: "192.168.10.0/24",  "192.168.10.1" (same as "192.168.10.1/32"), "0.0.0.0/0" (same as "any")',
                    ),
                  }).describe('Destination of this custom type traffic filter'),
                }).describe('Value object of this traffic filter'),
              }),
            )
              .array()
              .describe('Array of traffic filters for this uplink preference rule'),
            preferredUplink: type('string').describe(
              "Preferred uplink for this uplink preference rule. Must be one of: 'wan1' or 'wan2', or any other valid uplink(wanX) if it applies to the network",
            ),
            'vrf?': type({
              id: type('string').describe(
                'VRF ID for this uplink preference rule. Use 0 for the default VRF.',
              ),
            }).describe(
              "VRF settings for this uplink preference rule. Omit this field to use the default VRF for the rule. Only 'vrf.id' may be set by the client.",
            ),
          }),
        )
          .array()
          .describe('Array of uplink preference rules for WAN traffic'),
        'vpnTrafficUplinkPreferences?': type(
          type({
            trafficFilters: type(
              type({
                type: type("'application' | 'applicationCategory' | 'custom'").describe(
                  "Type of this traffic filter. Must be one of: 'applicationCategory', 'application' or 'custom'",
                ),
                value: type({
                  'id?': type('string').describe(
                    'ID of this applicationCategory or application type traffic filter. E.g.: "meraki:layer7/category/1", "meraki:layer7/application/4"',
                  ),
                  'protocol?': type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
                    "Protocol of this custom type traffic filter. Must be one of: 'tcp', 'udp', 'icmp', 'icmp6' or 'any'",
                  ),
                  'source?': type({
                    'port?': type('string').describe(
                      'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                    ),
                    'cidr?': type('string').describe(
                      'CIDR format address, or "any". E.g.: "192.168.10.0/24",  "192.168.10.1" (same as "192.168.10.1/32"), "0.0.0.0/0" (same as "any")',
                    ),
                    'network?': type('string').describe(
                      'Meraki network ID. Currently only available under a template network, and the value should be ID of either same template network, or another template network currently. E.g.: "L_12345678".',
                    ),
                    'vlan?': type('number.integer').describe(
                      'VLAN ID of the configured VLAN in the Meraki network. Currently only available under a template network.',
                    ),
                    'host?': type('number.integer').describe(
                      "Host ID in the VLAN, should be used along with 'vlan', and not exceed the vlan subnet capacity. Currently only available under a template network.",
                    ),
                  }).describe('Source of this custom type traffic filter'),
                  'destination?': type({
                    'port?': type('string').describe(
                      'E.g.: "any", "0" (also means "any"), "8080", "1-1024"',
                    ),
                    'cidr?': type('string').describe(
                      'CIDR format address, or "any". E.g.: "192.168.10.0/24",  "192.168.10.1" (same as "192.168.10.1/32"), "0.0.0.0/0" (same as "any")',
                    ),
                    'network?': type('string').describe(
                      'Meraki network ID. Currently only available under a template network, and the value should be ID of either same template network, or another template network currently. E.g.: "L_12345678".',
                    ),
                    'vlan?': type('number.integer').describe(
                      'VLAN ID of the configured VLAN in the Meraki network. Currently only available under a template network.',
                    ),
                    'host?': type('number.integer').describe(
                      "Host ID in the VLAN, should be used along with 'vlan', and not exceed the vlan subnet capacity. Currently only available under a template network.",
                    ),
                    'fqdn?': type('string').describe(
                      "FQDN format address. Currently only availabe in 'destination' of 'vpnTrafficUplinkPreference' object. E.g.: 'www.google.com'",
                    ),
                  }).describe('Destination of this custom type traffic filter'),
                }).describe('Value object of this traffic filter'),
              }),
            )
              .array()
              .describe('Array of traffic filters for this uplink preference rule'),
            preferredUplink: type('string').describe(
              "Preferred uplink for this uplink preference rule. Must be one of: 'wan1', 'wan2', 'bestForVoIP', 'loadBalancing', 'defaultUplink' or 'cellular', or any other valid uplink(wanX) if it applies to the network",
            ),
            'vrf?': type({
              id: type('string').describe(
                'VRF ID for this uplink preference rule. Use 0 for the default VRF.',
              ),
            }).describe(
              "VRF settings for this uplink preference rule. Omit this field to use the default VRF for the rule. Only 'vrf.id' may be set by the client.",
            ),
            'failOverCriterion?': type("'poorPerformance' | 'uplinkDown'").describe(
              "Fail over criterion for this uplink preference rule. Must be one of: 'poorPerformance' or 'uplinkDown'",
            ),
            'performanceClass?': type({
              type: type("'builtin' | 'custom'").describe(
                "Type of this performance class. Must be one of: 'builtin' or 'custom'",
              ),
              'builtinPerformanceClassName?': type("'VoIP'").describe(
                "Name of builtin performance class, must be present when performanceClass type is 'builtin', and value must be one of: 'VoIP'",
              ),
              'customPerformanceClassId?': type('string').describe(
                "ID of created custom performance class, must be present when performanceClass type is 'custom'",
              ),
            }).describe('Performance class setting for this uplink preference rule'),
          }),
        )
          .array()
          .describe('Array of uplink preference rules for VPN traffic'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/vpnExclusions',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'custom?': type(
          type({
            protocol: type("'any' | 'dns' | 'icmp' | 'tcp' | 'udp'").describe('Protocol.'),
            'destination?': type('string').describe(
              'Destination address; hostname required for DNS, IPv4 otherwise.',
            ),
            'port?': type('string').describe('Destination port.'),
          }),
        )
          .array()
          .describe('Custom VPN exclusion rules. Pass an empty array to clear existing rules.'),
        'majorApplications?': type(
          type({
            id: type('string').describe("Application's Meraki ID."),
            'name?': type(
              "'AWS' | 'Box' | 'Office 365 Sharepoint' | 'Office 365 Suite' | 'Oracle' | 'SAP' | 'Salesforce' | 'Skype & Teams' | 'Slack' | 'Webex' | 'Webex Calling' | 'Webex Meetings' | 'Zoom'",
            ).describe("Application's name."),
          }),
        )
          .array()
          .describe(
            'Major Application based VPN exclusion rules. Pass an empty array to clear existing rules.',
          ),
        'applicationCategoryMapping?': type({
          'enabled?': type('boolean').describe(
            'When true, map the configured majorApplications to application categories and add the results to applications. Keep majorApplications unchanged. Defaults to false.',
          ),
        }).describe('Options for mapping configured majorApplications to application categories.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/umbrella/account/connect',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        api: type({
          key: type('string').describe('API key for the Umbrella account'),
          secret: type('string').describe('API secret for the Umbrella account'),
        }).describe('Umbrella API credentials'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/umbrella/account/disconnect',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/umbrella/domains/exclusions',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        domains: type('string[]').describe(
          "Domain names to exclude from Umbrella DNS routing (e.g., 'example.com', 'corp.example.org'). Standard FQDNs only — wildcards are not supported. Values are lowercased before saving. Each call replaces the full exclusion list.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/umbrella/policies/add',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Umbrella policy ID') }).describe(
          'Umbrella policy to add',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/umbrella/policies/remove',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Umbrella policy ID') }).describe(
          'Umbrella policy to remove',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/umbrella/protection',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({ enabled: type('boolean').describe('Enable or disable umbrella protection') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/uplinks/nat',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        uplinks: type(
          type({
            interface: type('string').describe('Interface name of the uplink'),
            nat: type({
              enabled: type('boolean').describe('Whether NAT is enabled on the uplink'),
            }).describe('NAT settings of the uplink'),
          }),
        )
          .array()
          .describe('Per-uplink NAT exception configuration on the network.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/uplinks/usageHistory',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vlans',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/vlans',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        id: type('string').describe('The VLAN ID of the new VLAN (must be between 1 and 4094)'),
        name: type('string').describe('The name of the new VLAN'),
        'subnet?': type('string').describe('The subnet of the VLAN'),
        'applianceIp?': type('string').describe('The local IP of the appliance on the VLAN'),
        'groupPolicyId?': type('string | null').describe(
          'The id of the desired group policy to apply to the VLAN',
        ),
        'templateVlanType?': type("'same' | 'unique'").describe(
          'Type of subnetting of the VLAN. Applicable only for template network.',
        ),
        'cidr?': type('string').describe(
          'CIDR of the pool of subnets. Applicable only for template network. Each network bound to the template will automatically pick a subnet from this pool to build its own VLAN.',
        ),
        'mask?': type('number.integer').describe(
          'Mask used for the subnet of all bound to the template networks. Applicable only for template network.',
        ),
        'ipv6?': type({
          'enabled?': type('boolean').describe('Enable IPv6 on VLAN.'),
          'prefixAssignments?': type(
            type({
              'autonomous?': type('boolean').describe(
                'Auto assign a /64 prefix from the origin to the VLAN',
              ),
              'disabled?': type('boolean').describe(
                'Disable the prefix assignment. Required when IPv6 is enabled on the VLAN.',
              ),
              'staticPrefix?': type('string | null').describe(
                'Manual configuration of a /64 prefix on the VLAN',
              ),
              'staticApplianceIp6?': type('string | null').describe(
                'Manual configuration of the IPv6 Appliance IP',
              ),
              'origin?': type({
                type: type("'independent' | 'internet'").describe('Type of the origin'),
                'interfaces?': type('string[]').describe('Interfaces associated with the prefix'),
              }).describe('The origin of the prefix'),
            }),
          )
            .array()
            .describe('Prefix assignments on the VLAN'),
        }).describe('IPv6 configuration on the VLAN'),
        'dhcpHandling?': type(
          "'Do not respond to DHCP requests' | 'Relay DHCP to another server' | 'Run a DHCP server'",
        ).describe(
          "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
        ),
        'dhcpRelayServerIps?': type('string[]').describe(
          'The IPs (IPv4) of the DHCP servers that DHCP requests should be relayed to. CIDR/subnet notation and hostnames are not supported.',
        ),
        'dhcpLeaseTime?': type(
          "'1 day' | '1 hour' | '1 week' | '12 hours' | '30 minutes' | '4 hours'",
        ).describe(
          "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
        ),
        'mandatoryDhcp?': type({
          'enabled?': type('boolean').describe('Enable Mandatory DHCP on VLAN.'),
        }).describe(
          "Mandatory DHCP will enforce that clients connecting to this VLAN must use the IP address assigned by the DHCP server. Clients who use a static IP address won't be able to associate. Only available on firmware versions 17.0 and above",
        ),
        'dhcpBootOptionsEnabled?': type('boolean').describe(
          'Use DHCP boot options specified in other properties',
        ),
        'dhcpBootNextServer?': type('string').describe(
          'DHCP boot option to direct boot clients to the server to load the boot file from',
        ),
        'dhcpBootFilename?': type('string').describe('DHCP boot option for boot filename'),
        'dhcpOptions?': type(
          type({
            code: type('string').describe(
              'The code for the DHCP option. This should be an integer between 2 and 254, excluding reserved DHCP protocol options such as option 53.',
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
        'sgt?': type({
          'id?': type('number.integer | null').describe(
            'Adaptive policy group ID this VLAN is assigned to.',
          ),
        }).describe('Security Group Tag settings for the VLAN.'),
        'vrf?': type(
          type({ 'id?': type('string | null').describe('VRF ID. Use "0" for the default VRF.') }),
        )
          .or('null')
          .describe('VRF configuration on the VLAN.'),
        'uplinks?': type(
          type({
            interface: type('string').describe('Interface name of the uplink'),
            nat: type({
              enabled: type('boolean').describe('Whether NAT is enabled on the uplink'),
            }).describe('NAT settings of the uplink'),
          }),
        )
          .array()
          .describe(
            'Per-uplink NAT exception override configuration on the VLAN. Applicable only for networks that support NAT exceptions.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vlans/settings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/vlans/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'vlansEnabled?': type('boolean').describe(
          'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vlans/:vlanId',
    sValidator('param', type({ networkId: 'string', vlanId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/vlans/:vlanId',
    sValidator('param', type({ networkId: 'string', vlanId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the VLAN'),
        'subnet?': type('string').describe('The subnet of the VLAN'),
        'applianceIp?': type('string').describe('The local IP of the appliance on the VLAN'),
        'groupPolicyId?': type('string | null').describe(
          'The id of the desired group policy to apply to the VLAN',
        ),
        'vpnNatSubnet?': type('string').describe(
          'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
        ),
        'dhcpHandling?': type(
          "'Do not respond to DHCP requests' | 'Relay DHCP to another server' | 'Run a DHCP server'",
        ).describe(
          "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
        ),
        'dhcpRelayServerIps?': type('string[]').describe(
          'The IPs (IPv4) of the DHCP servers that DHCP requests should be relayed to. CIDR/subnet notation and hostnames are not supported.',
        ),
        'dhcpLeaseTime?': type(
          "'1 day' | '1 hour' | '1 week' | '12 hours' | '30 minutes' | '4 hours'",
        ).describe(
          "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
        ),
        'dhcpBootOptionsEnabled?': type('boolean').describe(
          'Use DHCP boot options specified in other properties',
        ),
        'dhcpBootNextServer?': type('string').describe(
          'DHCP boot option to direct boot clients to the server to load the boot file from',
        ),
        'dhcpBootFilename?': type('string').describe('DHCP boot option for boot filename'),
        'fixedIpAssignments?': type({}).describe(
          'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
        ),
        'reservedIpRanges?': type(
          type({
            start: type('string').describe('The first IP in the reserved range'),
            end: type('string').describe('The last IP in the reserved range'),
            comment: type('string').describe('A text comment for the reserved range'),
          }),
        )
          .array()
          .describe('The DHCP reserved IP ranges on the VLAN'),
        'dnsNameservers?': type('string').describe(
          'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
        ),
        'dhcpOptions?': type(
          type({
            code: type('string').describe(
              'The code for the DHCP option. This should be an integer between 2 and 254, excluding reserved DHCP protocol options such as option 53.',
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
        'templateVlanType?': type("'same' | 'unique'").describe(
          'Type of subnetting of the VLAN. Applicable only for template network.',
        ),
        'cidr?': type('string').describe(
          'CIDR of the pool of subnets. Applicable only for template network. Each network bound to the template will automatically pick a subnet from this pool to build its own VLAN.',
        ),
        'mask?': type('number.integer').describe(
          'Mask used for the subnet of all bound to the template networks. Applicable only for template network.',
        ),
        'ipv6?': type({
          'enabled?': type('boolean').describe('Enable IPv6 on VLAN.'),
          'prefixAssignments?': type(
            type({
              'autonomous?': type('boolean').describe(
                'Auto assign a /64 prefix from the origin to the VLAN',
              ),
              'staticPrefix?': type('string | null').describe(
                'Manual configuration of a /64 prefix on the VLAN',
              ),
              'staticApplianceIp6?': type('string | null').describe(
                'Manual configuration of the IPv6 Appliance IP',
              ),
              'origin?': type({
                type: type("'independent' | 'internet'").describe('Type of the origin'),
                'interfaces?': type('string[]').describe('Interfaces associated with the prefix'),
              }).describe('The origin of the prefix'),
            }),
          )
            .array()
            .describe('Prefix assignments on the VLAN'),
        }).describe('IPv6 configuration on the VLAN'),
        'mandatoryDhcp?': type({
          'enabled?': type('boolean').describe('Enable Mandatory DHCP on VLAN.'),
        }).describe(
          "Mandatory DHCP will enforce that clients connecting to this VLAN must use the IP address assigned by the DHCP server. Clients who use a static IP address won't be able to associate. Only available on firmware versions 17.0 and above",
        ),
        'sgt?': type({
          'id?': type('number.integer | null').describe(
            'Adaptive policy group ID this VLAN is assigned to.',
          ),
        }).describe('Security Group Tag settings for the VLAN.'),
        'vrf?': type(
          type({ 'id?': type('string | null').describe('VRF ID. Use "0" for the default VRF.') }),
        )
          .or('null')
          .describe('VRF configuration on the VLAN.'),
        'uplinks?': type(
          type({
            interface: type('string').describe('Interface name of the uplink'),
            nat: type({
              enabled: type('boolean').describe('Whether NAT is enabled on the uplink'),
            }).describe('NAT settings of the uplink'),
          }),
        )
          .array()
          .describe(
            'Per-uplink NAT exception override configuration on the VLAN. Applicable only for networks that support NAT exceptions.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/appliance/vlans/:vlanId',
    sValidator('param', type({ networkId: 'string', vlanId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vpn/bgp',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/vpn/bgp',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe(
          'Boolean value to enable or disable the BGP configuration. When BGP is enabled, the asNumber (ASN) will be autopopulated with the preconfigured ASN at other Hubs or a default value if there is no ASN configured.',
        ),
        'asNumber?': type('number.integer').describe(
          'An Autonomous System Number (ASN) is required if you are to run BGP and peer with another BGP Speaker outside of the Auto VPN domain. This ASN will be applied to the entire Auto VPN domain and is only configurable for Auto VPN BGP networks. The entire 4-byte ASN range is supported. So, the ASN must be an integer between 1 and 4294967295. When absent, this field is not updated. If no value exists then it defaults to 64512.',
        ),
        'ibgpHoldTimer?': type('number.integer').describe(
          'The iBGP holdtimer in seconds. The iBGP holdtimer must be an integer between 12 and 240. When absent, this field is not updated. If no value exists then it defaults to 240.',
        ),
        'ipv6?': type({
          'singlePeering?': type({
            'enabled?': type('boolean | null').describe(
              'Whether a single IPv6 BGP peer is enabled.',
            ),
          }).describe('Settings for IPv6 single peering.'),
        }).describe('Settings for IPv6 configurations on the organization.'),
        'tunnelDownTermination?': type({
          'enabled?': type('boolean | null').describe(
            'Whether tunnel down termination is enabled.',
          ),
        }).describe('Settings for tunnel down termination on the organization.'),
        'localAsNumber?': type('number.integer | null').describe(
          'Network-specific local Autonomous System Number (ASN) to which the appliance belongs. This field is only configurable for Independent BGP networks.',
        ),
        'priorityRoute?': type("'Auto VPN' | 'eBGP'").describe(
          'Sets the priority route between eBGP and Auto VPN.',
        ),
        'routerId?': type('string | null').describe('The router ID of the appliance'),
        'neighbors?': type(
          type({
            'ip?': type('string').describe('The IPv4 address of the neighbor'),
            'ipv6?': type({
              address: type('string').describe('The IPv6 address of the neighbor.'),
            }).describe(
              'Information regarding IPv6 address of the neighbor, Required if `ip` is not present.',
            ),
            remoteAsNumber: type('number.integer').describe(
              'Remote ASN of the neighbor. The remote ASN must be an integer between 1 and 4294967295.',
            ),
            'receiveLimit?': type('number.integer').describe(
              'The receive limit is the maximum number of routes that can be received from any BGP peer. The receive limit must be an integer between 0 and 2147483647. When absent, it defaults to 0.',
            ),
            'allowTransit?': type('boolean').describe(
              'When this feature is on, the Meraki device will advertise routes learned from other Autonomous Systems, thereby allowing traffic between Autonomous Systems to transit this AS. When absent, it defaults to false.',
            ),
            ebgpHoldTimer: type('number.integer').describe(
              'The eBGP hold timer in seconds for each neighbor. The eBGP hold timer must be an integer between 12 and 240.',
            ),
            ebgpMultihop: type('number.integer').describe(
              'Configure this if the neighbor is not adjacent. The eBGP multi-hop must be an integer between 1 and 255.',
            ),
            'sourceInterface?': type('string').describe(
              "The output interface for peering with the remote BGP peer. Valid values are: 'wan{NUMBER}' (e.g. 'wan3') or 'vlan{VLAN ID}' (e.g. 'vlan123') for MX; 'l3lan{ID}' (e.g. 'l3lan123') or an eligible 'wan{NUMBER}' for Secure/Catalyst Router. Secure/Catalyst Router WAN interfaces must be enabled, non-cellular uplinks on supported AutoVPN hub networks. NAT and no-NAT uplinks are supported.",
            ),
            'nextHopIp?': type('string').describe(
              'The IPv4 address of the remote BGP peer that will establish a TCP session with the local MX.',
            ),
            'ttlSecurity?': type({
              'enabled?': type('boolean').describe(
                'Boolean value to enable or disable BGP TTL security.',
              ),
            }).describe(
              'Settings for BGP TTL security to protect BGP peering sessions from forged IP attacks.',
            ),
            'authentication?': type({
              'password?': type('string').describe(
                'Password to configure MD5 authentication between BGP peers.',
              ),
            }).describe('Authentication settings between BGP peers.'),
            'multiExitDiscriminator?': type('number.integer').describe(
              'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
            ),
            'pathPrepend?': type('number.integer[]').describe(
              'Prepends the AS_PATH BGP Attribute associated with routes received from the remote peer. Configurable value of ASNs to prepend. Length of the array may not exceed 10, and each ASN in the array must be an integer between 1 and 4294967295. AS_PATH is 4th in the decision tree when identical routes from multiple peers exist.',
            ),
            'weight?': type('number.integer').describe(
              'Sets the local weight for routes received from the remote peer. Routes from peers with higher weights will be preferred. Must be an integer between 0 and 49 for Secure Appliance or between 0 and 65535 for Secure Router.',
            ),
            'filterIn?': type('string[]').describe(
              "Filters routes received from an eBGP neighbor. Each entry must be an IPv4 CIDR string (e.g., '10.0.0.0/8' or '10.0.0.5/32').",
            ),
            'filter?': type({
              'out?': type('string[] | null').describe(
                "Filters routes advertised to an eBGP neighbor. Each entry must be an IPv4 CIDR string (e.g., '10.0.0.0/8' or '10.0.0.5/32').",
              ),
            }).describe('Filters routes received from an eBGP neighbor.'),
            'communityOut?': type('string[]').describe(
              'List of BGP communities tagged to the routes advertised to an eBGP neighbor.',
            ),
            'explicitOutboundRouteAdvertisement?': type(
              type({
                'enabled?': type('boolean | null').describe(
                  'Whether explicit outbound routes are advertised to the eBGP neighbor.',
                ),
              }),
            )
              .or('null')
              .describe('Settings for explicit outbound route advertisement to an eBGP neighbor.'),
          }),
        )
          .array()
          .describe(
            'List of BGP neighbors. This list replaces the existing set of neighbors. When absent, this field is not updated.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/vpn/siteToSiteVpn',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/vpn/siteToSiteVpn',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'confirmed?': type('boolean').describe(
          'Whether to accept the confirmation warnings for these changes. Defaults to true, which accepts confirmation warnings and preserves the existing update behavior. Set to false to opt in to confirmation warnings. Review the warnings returned in confirmations, then retry with confirmed: true to accept them. Fatal errors must be corrected before retrying.',
        ),
        mode: type("'hub' | 'none' | 'spoke'").describe(
          "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
        ),
        'natTraversal?': type({
          mode: type("'automatic' | 'manual'").describe(
            'Whether NAT traversal is automatic or manually configured.',
          ),
          'publicIp?': type('string').describe(
            'The public IP address used for manual NAT traversal.',
          ),
          'publicPort?': type('number.integer').describe(
            'The public port used for manual NAT traversal. Must be between 1024 and 65535.',
          ),
        }).describe('NAT traversal settings. Omit to leave the existing setting unchanged.'),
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
        'subnets?': type(
          type({
            'localSubnet?': type('string').describe(
              'The CIDR notation subnet used within the VPN. Required for standalone networks.',
            ),
            'useVpn?': type('boolean').describe('Indicates the presence of the subnet in the VPN'),
            'nat?': type({
              'enabled?': type('boolean').describe(
                'Whether or not VPN subnet translation is enabled for the subnet',
              ),
              'remoteSubnet?': type('string').describe(
                'The translated subnet to be used in the VPN',
              ),
              'legacy?': type({}).describe(
                'DEPRECATED: Legacy VPN NAT settings. For VLAN entries, when the corresponding NFO is enabled, the related field is returned for every VLAN, including false values.',
              ),
            }).describe('Configuration of NAT for the subnet'),
          }),
        )
          .array()
          .describe(
            'The list of local VPN subnets and their VPN presence. VLAN entries include vlanId and subnetting where applicable. When the corresponding NFO is enabled, NAT settings are returned for every VLAN; non-VLAN entries omit vlanId, subnetting, and nat.legacy.',
          ),
        'sgt?': type({
          'enabled?': type('boolean').describe(
            'Whether or not Peer SGT is enabled for traffic to this VPN peer.',
          ),
        }).describe('Security Group Tag settings for the VPN peer.'),
        'subnet?': type({
          'nat?': type({
            'isAllowed?': type('boolean').describe(
              'If enabled, VPN subnet translation can be used to translate any local subnets that are allowed to use the VPN into a new subnet with the same number of addresses.',
            ),
          }).describe('Configuration of NAT for subnets'),
        }).describe('Configuration of subnet features'),
        'hostTranslations?': type(
          type({
            'name?': type('string').describe('The name of the translated host.'),
            'local?': type({
              'address?': type('string').describe('The local IP address of the translated host.'),
            }).describe('Configuration of the local address of the translated host.'),
            'remote?': type({
              'address?': type('string').describe('The remote IP address of the translated host.'),
            }).describe('Configuration of the remote address of the translated host.'),
          }),
        )
          .array()
          .describe(
            'The list of VPN host translations. Host translations are supported starting from MX firmware version 26.1.2',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/appliance/warmSpare',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/appliance/warmSpare',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe('Enable warm spare'),
        'spareSerial?': type('string').describe('Serial number of the warm spare appliance'),
        'uplinkMode?': type('string').describe('Uplink mode, either virtual or public'),
        'virtualIp1?': type('string').describe('The WAN 1 shared IP'),
        'virtualIp2?': type('string').describe('The WAN 2 shared IP'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/appliance/warmSpare/swap',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/bind',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        configTemplateId: type('string').describe(
          'The ID of the template to which the network should be bound.',
        ),
        'autoBind?': type('boolean').describe(
          "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'includeConnectivityHistory?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/bluetoothClients/:bluetoothClientId',
    sValidator('param', type({ networkId: 'string', bluetoothClientId: 'string' })),
    sValidator(
      'query',
      type({
        'includeConnectivityHistory?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'connectivityHistoryTimespan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'The name of the new profile. Must be unique. This parameter is required.',
        ),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'audioRecordingEnabled?': type('boolean').describe(
          'Whether or not to record audio. Can be either true or false. Defaults to false.',
        ),
        'cloudArchiveEnabled?': type('boolean').describe(
          'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        ),
        'motionDetectorVersion?': type('number.integer').describe(
          'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        ),
        'smartRetention?': type({
          'enabled?': type('boolean').describe(
            'Boolean indicating if Smart Retention is enabled(true) or disabled(false).',
          ),
        }).describe(
          'Smart Retention records footage in two qualities and intelligently retains higher quality when motion, people or vehicles are detected.',
        ),
        'scheduleId?': type('string | null').describe(
          "Schedule for which this camera will record video, or 'null' to always record.",
        ),
        'maxRetentionDays?': type('number.integer | null').describe(
          "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be in the range of one to ninety days.",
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
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV13 camera models.'),
          'MV13M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV13M camera models.'),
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
          'MV23?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV23 camera models.'),
          'MV23M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV23M camera models.'),
          'MV23X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV23X camera models.'),
          'MV32?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
            ),
          }).describe('Quality and resolution for MV32 camera models.'),
          'MV33?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV33 camera models.'),
          'MV33M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV33M camera models.'),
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
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63 camera models.'),
          'MV63M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63M camera models.'),
          'MV63X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63X camera models.'),
          'MV73?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV73 camera models.'),
          'MV73M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV73M camera models.'),
          'MV73X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV73X camera models.'),
          'MV93?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93 camera models.'),
          'MV93M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93M camera models.'),
          'MV93X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93X camera models.'),
          'MV53X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV53X camera models.'),
          'MV84X?': type({
            quality: type("'Enhanced' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard' or 'Enhanced'.",
            ),
            resolution: type("'1440x1080' | '2560x1920'").describe(
              "Resolution of the camera. Can be one of '1440x1080' or '2560x1920'.",
            ),
          }).describe('Quality and resolution for MV84X camera models.'),
          'MV44X?': type({
            quality: type("'Enhanced' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard' or 'Enhanced'.",
            ),
            resolution: type("'1440x1080' | '2560x1920'").describe(
              "Resolution of the camera. Can be one of '1440x1080' or '2560x1920'.",
            ),
          }).describe('Quality and resolution for MV44X camera models.'),
        }).describe('Video quality and resolution settings for all the camera models.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', type({ networkId: 'string', qualityRetentionProfileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', type({ networkId: 'string', qualityRetentionProfileId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the new profile. Must be unique.'),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'audioRecordingEnabled?': type('boolean').describe(
          'Whether or not to record audio. Can be either true or false. Defaults to false.',
        ),
        'cloudArchiveEnabled?': type('boolean').describe(
          'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        ),
        'motionDetectorVersion?': type('number.integer').describe(
          'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        ),
        'smartRetention?': type({
          'enabled?': type('boolean').describe(
            'Boolean indicating if Smart Retention is enabled(true) or disabled(false).',
          ),
        }).describe(
          'Smart Retention records footage in two qualities and intelligently retains higher quality when motion, people or vehicles are detected.',
        ),
        'scheduleId?': type('string | null').describe(
          "Schedule for which this camera will record video, or 'null' to always record.",
        ),
        'maxRetentionDays?': type('number.integer | null').describe(
          "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be in the range of one to ninety days.",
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
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV13 camera models.'),
          'MV13M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV13M camera models.'),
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
          'MV23?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV23 camera models.'),
          'MV23M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV23M camera models.'),
          'MV23X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV23X camera models.'),
          'MV32?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
            ),
          }).describe('Quality and resolution for MV32 camera models.'),
          'MV33?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV33 camera models.'),
          'MV33M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV33M camera models.'),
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
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63 camera models.'),
          'MV63M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63M camera models.'),
          'MV63X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63X camera models.'),
          'MV73?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV73 camera models.'),
          'MV73M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV73M camera models.'),
          'MV73X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV73X camera models.'),
          'MV93?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93 camera models.'),
          'MV93M?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93M camera models.'),
          'MV93X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93X camera models.'),
          'MV53X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV53X camera models.'),
          'MV84X?': type({
            quality: type("'Enhanced' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard' or 'Enhanced'.",
            ),
            resolution: type("'1440x1080' | '2560x1920'").describe(
              "Resolution of the camera. Can be one of '1440x1080' or '2560x1920'.",
            ),
          }).describe('Quality and resolution for MV84X camera models.'),
          'MV44X?': type({
            quality: type("'Enhanced' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard' or 'Enhanced'.",
            ),
            resolution: type("'1440x1080' | '2560x1920'").describe(
              "Resolution of the camera. Can be one of '1440x1080' or '2560x1920'.",
            ),
          }).describe('Quality and resolution for MV44X camera models.'),
        }).describe('Video quality and resolution settings for all the camera models.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    sValidator('param', type({ networkId: 'string', qualityRetentionProfileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/schedules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/wirelessProfiles',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/camera/wirelessProfiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'The name of the camera wireless profile. This parameter is required.',
        ),
        ssid: type({
          name: type('string').describe('The name of the SSID.'),
          authMode: type("'8021x-radius' | 'psk'").describe(
            "The auth mode of the SSID. It can be set to ('psk', '8021x-radius').",
          ),
          'encryptionMode?': type('string').describe(
            "The encryption mode of the SSID. It can be set to ('wpa', 'wpa-eap'). With 'wpa' mode, the authMode should be 'psk' and with 'wpa-eap' the authMode should be '8021x-radius'",
          ),
          'psk?': type('string').describe('The pre-shared key of the SSID.'),
        }).describe('The details of the SSID config.'),
        'identity?': type({
          'username?': type('string').describe('The username of the identity.'),
          'password?': type('string').describe('The password of the identity.'),
        }).describe(
          'The identity of the wireless profile. Required for creating wireless profiles in 8021x-radius auth mode.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    sValidator('param', type({ networkId: 'string', wirelessProfileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    sValidator('param', type({ networkId: 'string', wirelessProfileId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the camera wireless profile.'),
        'ssid?': type({
          'name?': type('string').describe('The name of the SSID.'),
          'authMode?': type("'8021x-radius' | 'psk'").describe(
            "The auth mode of the SSID. It can be set to ('psk', '8021x-radius').",
          ),
          'encryptionMode?': type('string').describe(
            "The encryption mode of the SSID. It can be set to ('wpa', 'wpa-eap'). With 'wpa' mode, the authMode should be 'psk' and with 'wpa-eap' the authMode should be '8021x-radius'",
          ),
          'psk?': type('string').describe('The pre-shared key of the SSID.'),
        }).describe('The details of the SSID config.'),
        'identity?': type({
          'username?': type('string').describe('The username of the identity.'),
          'password?': type('string').describe('The password of the identity.'),
        }).describe(
          'The identity of the wireless profile. Required for creating wireless profiles in 8021x-radius auth mode.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    sValidator('param', type({ networkId: 'string', wirelessProfileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/campusGateway/clusters',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the new cluster'),
        uplinks: type(
          type({
            interface: type('string').describe('Interface identifier, should be set to man1'),
            vlan: type('number.integer').describe('VLAN ID of the interface'),
            addresses: type(
              type({
                assignmentMode: type("'dynamic' | 'static'").describe(
                  'Assignment mode of the interface',
                ),
                'protocol?': type("'ipv4'").describe(
                  'Protocol of the interface when assignment mode is static',
                ),
                'gateway?': type('string').describe(
                  'Gateway of the interface when assignment mode is static',
                ),
                'subnetMask?': type('string').describe(
                  'Subnet mask of the interface when assignment mode is static',
                ),
              }),
            )
              .array()
              .describe('Addresses of the interface'),
          }),
        )
          .array()
          .describe('Uplink interface settings of the cluster'),
        tunnels: type(
          type({
            'uplink?': type({
              interface: type('string').describe('Uplink interface identifier'),
            }).describe('Uplink interface details if uplink is reused as tunnel'),
            'interface?': type('string').describe(
              "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
            ),
            'vlan?': type('number.integer').describe('VLAN ID of the interface'),
            'addresses?': type(
              type({
                protocol: type("'ipv4'").describe('Protocol of the interface'),
                gateway: type('string').describe('Gateway of the interface'),
                subnetMask: type('string').describe('Subnet mask of the interface'),
              }),
            )
              .array()
              .describe('Addresses of the interface'),
          }),
        )
          .array()
          .describe(
            'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
          ),
        nameservers: type({
          addresses: type('string[]').describe('Addresses of the nameservers'),
        }).describe('Nameservers of the cluster'),
        portChannels: type(
          type({
            name: type('string').describe('Name of the port channel'),
            vlan: type('number.integer').describe('VLAN ID of the port channel'),
            allowedVlans: type('string').describe('Allowed VLANs of the port channel'),
          }),
        )
          .array()
          .describe('Port channel settings of the cluster'),
        'devices?': type(
          type({
            serial: type('string').describe('Serial of the device'),
            'uplinks?': type(
              type({
                interface: type('string').describe('Uplink interface name'),
                addresses: type(
                  type({
                    protocol: type("'ipv4'").describe('Protocol of the interface'),
                    address: type('string').describe('IP address of the interface'),
                  }),
                )
                  .array()
                  .describe('Uplink IP addresses of the device'),
              }),
            )
              .array()
              .describe(
                'Uplink settings of the device when uplink assignment mode of cluster is static',
              ),
            'tunnels?': type(
              type({
                interface: type('string').describe('Tunnel interface name'),
                addresses: type(
                  type({
                    protocol: type("'ipv4'").describe('Protocol of the interface'),
                    address: type('string').describe('IP address of the interface'),
                  }),
                )
                  .array()
                  .describe('Tunnel IP addresses of the device'),
              }),
            )
              .array()
              .describe(
                'Tunnel settings of the device when tunnel interface of cluster is specified',
              ),
          }),
        )
          .array()
          .describe('Devices to be added to the cluster'),
        'notes?': type('string').describe(
          'Notes about cluster with max size of 511 characters allowed',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/campusGateway/clusters/:clusterId',
    sValidator('param', type({ networkId: 'string', clusterId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the cluster'),
        'uplinks?': type(
          type({
            interface: type('string').describe('Interface identifier, should be set to man1'),
            'vlan?': type('number.integer').describe('VLAN ID of the interface'),
            'addresses?': type(
              type({
                'assignmentMode?': type("'dynamic' | 'static'").describe(
                  'Assignment mode of the interface',
                ),
                'protocol?': type("'ipv4'").describe(
                  'Protocol of the interface when assignmentMode is static',
                ),
                'gateway?': type('string').describe(
                  'Gateway of the interface when assignmentMode is static',
                ),
                'subnetMask?': type('string').describe(
                  'Subnet mask of the interface when assignmentMode is static',
                ),
              }),
            )
              .array()
              .describe('Addresses of the interface'),
          }),
        )
          .array()
          .describe('Uplink interface settings of the cluster'),
        'tunnels?': type(
          type({
            'uplink?': type({
              interface: type('string').describe('Uplink interface identifier'),
            }).describe('Uplink interface details if uplink is reused as tunnel'),
            'interface?': type('string').describe(
              "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
            ),
            'vlan?': type('number.integer').describe('VLAN ID of the interface'),
            'addresses?': type(
              type({
                'protocol?': type("'ipv4'").describe('Protocol of the interface'),
                'gateway?': type('string').describe('Gateway of the interface'),
                'subnetMask?': type('string').describe('Subnet mask of the interface'),
              }),
            )
              .array()
              .describe('Addresses of the interface'),
          }),
        )
          .array()
          .describe(
            'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
          ),
        'nameservers?': type({
          'addresses?': type('string[]').describe('Addresses of the nameservers'),
        }).describe('Nameservers of the cluster'),
        'portChannels?': type(
          type({
            name: type('string').describe('Name of the port channel'),
            'vlan?': type('number.integer').describe('VLAN ID of the port channel'),
            'allowedVlans?': type('string').describe('Allowed VLANs of the port channel'),
          }),
        )
          .array()
          .describe('Port channel settings of the cluster'),
        'devices?': type(
          type({
            serial: type('string').describe('Serial of the device'),
            'uplinks?': type(
              type({
                interface: type('string').describe('Uplink interface name'),
                addresses: type(
                  type({
                    'protocol?': type("'ipv4'").describe('Protocol of the interface'),
                    address: type('string').describe('IP address of the interface'),
                  }),
                )
                  .array()
                  .describe('Uplink IP addresses of the device'),
              }),
            )
              .array()
              .describe(
                'Uplink settings of the device when uplink assignment mode of cluster is static',
              ),
            'tunnels?': type(
              type({
                interface: type('string').describe('Tunnel interface name'),
                addresses: type(
                  type({
                    'protocol?': type("'ipv4'").describe('Protocol of the interface'),
                    address: type('string').describe('IP address of the interface'),
                  }),
                )
                  .array()
                  .describe('Tunnel IP addresses of the device'),
              }),
            )
              .array()
              .describe(
                'Tunnel settings of the device when tunnel interface of cluster is specified',
              ),
          }),
        )
          .array()
          .describe('Devices in the cluster'),
        'notes?': type('string').describe(
          'Notes about cluster with max size of 511 characters allowed',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/campusGateway/clusters/:clusterId',
    sValidator('param', type({ networkId: 'string', clusterId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/campusGateway/ssids/:number/mdns',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'If true, mDNS gateway is enabled for this SSID and cluster.',
        ),
        'rules?': type(
          type({
            'services?': type('string[]').describe(
              'Keys of predefined or custom mDNS services available to this network',
            ),
          }),
        )
          .array()
          .describe('List of mDNS forwarding rules.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularGateway/connectivityMonitoringDestinations',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularGateway/connectivityMonitoringDestinations',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'destinations?': type(
          type({
            ip: type('string').describe('The IP address to test connectivity with'),
            'description?': type('string | null').describe(
              'Description of the testing destination. Optional, defaults to an empty string',
            ),
            'default?': type('boolean').describe(
              'Boolean indicating whether this is the default testing destination (true) or not (false). Defaults to false. Only one default is allowed',
            ),
          }),
        )
          .array()
          .describe('The list of connectivity monitoring destinations'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularGateway/dhcp',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularGateway/dhcp',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'dhcpLeaseTime?': type('string').describe(
          "DHCP Lease time for all MG of the network. Possible values are '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'.",
        ),
        'dnsNameservers?': type('string').describe(
          "DNS name servers mode for all MG of the network. Possible values are: 'upstream_dns', 'google_dns', 'opendns', 'custom'.",
        ),
        'dnsCustomNameservers?': type('string[]').describe(
          "list of fixed IPs representing the the DNS Name servers when the mode is 'custom'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularGateway/subnetPool',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularGateway/subnetPool',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'mask?': type('number.integer').describe(
          'Mask used for the subnet of all MGs in  this network.',
        ),
        'cidr?': type('string').describe(
          'CIDR of the pool of subnets. Each MG in this network will automatically pick a subnet from this pool.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/cellularGateway/uplink',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/cellularGateway/uplink',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'bandwidthLimits?': type({
          'limitUp?': type('number.integer | null').describe(
            'The maximum upload limit (integer, in Kbps). null indicates no limit',
          ),
          'limitDown?': type('number.integer | null').describe(
            'The maximum download limit (integer, in Kbps). null indicates no limit',
          ),
        }).describe("The bandwidth settings for the 'cellular' uplink"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Offline' | 'Online'").array(),
        ),
        'ip?': 'string',
        'ip6?': 'string',
        'ip6Local?': 'string',
        'mac?': 'string',
        'os?': 'string',
        'pskGroup?': 'string',
        'description?': 'string',
        'vlan?': 'string',
        'namedVlan?': 'string',
        'recentDeviceConnections?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Wired' | 'Wireless'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/applicationUsage',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        clients: 'string',
        'ssidNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/bandwidthUsageHistory',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/overview',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/clients/provision',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        clients: type(
          type({
            mac: type('string').describe('The MAC address of the client. Required.'),
            'name?': type('string').describe(
              'The display name for the client. Optional. Limited to 255 bytes.',
            ),
          }),
        )
          .array()
          .describe('The array of clients to provision'),
        devicePolicy: type(
          "'Allowed' | 'Blocked' | 'Group policy' | 'Normal' | 'Per connection'",
        ).describe(
          "The policy to apply to the specified client. Can be 'Group policy', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
        ),
        'groupPolicyId?': type('string').describe(
          'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
        ),
        'policiesBySecurityAppliance?': type({
          devicePolicy: type("'Allowed' | 'Blocked' | 'Normal'").describe(
            "The policy to apply to the specified client. Can be 'Allowed', 'Blocked' or 'Normal'. Required.",
          ),
        }).describe(
          'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
        ),
        'policiesBySsid?': type({
          '0?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '1?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '2?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '3?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '4?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '5?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '6?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '7?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '8?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '9?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '10?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '11?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '12?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '13?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '14?': type({
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy' | 'Normal'").describe(
              "The policy to apply to the specified client. Can be 'Allowed', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
        }).describe(
          "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/usageHistories',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        clients: 'string',
        'ssidNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/policy',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/policy',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    sValidator(
      'json',
      type({
        devicePolicy: type('string').describe(
          "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
        ),
        'groupPolicyId?': type('string').describe(
          "[Optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/trafficHistory',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/clients/:clientId/usageHistory',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/devices',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/claim',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'addAtomically?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        serials: type('string[]').describe('A list of serials of devices to claim'),
        'detailsByDevice?': type(
          type({
            serial: type('string').describe('The serial of the device these details relate to'),
            details: type(
              type({
                name: type('string').describe('Name of device detail'),
                'value?': type('string').describe('Value of device detail'),
              }),
            )
              .array()
              .describe(
                'An array of details. Supported list\n        of details includes: "device mode", "username", "password", "enable password", "ap mapping type" and\n        "ap network id". For onboarding into hybrid mode, the value of the device mode detail must be "monitored"',
              ),
          }),
        )
          .array()
          .describe(
            'Optional details for claimed devices (currently only used for Catalyst devices)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/claim/vmx',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        size: type("'100' | 'large' | 'medium' | 'small' | 'xlarge'").describe(
          'The size of the vMX you claim. It can be one of: small, medium, large, xlarge, 100',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/devices/remove',
    sValidator('param', type({ networkId: 'string' })),
    sValidator('json', type({ serial: type('string').describe('The serial of a device') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/devices/syslog/servers',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        servers: type(
          type({
            host: type('string').describe('The IP address or FQDN of the syslog server'),
            port: type('number.integer').describe('The port of the syslog server'),
            roles: type('string[]').describe(
              'A list of roles for the syslog server, specific to Product Type. Options can be found by querying GET api/v1/organizations/:id/devices/syslog/servers/roles/byNetwork and using the value property. Maximum array size is limited by the number of unique roles, which is about 10',
            ),
            'transportProtocol?': type("'TCP' | 'UDP'").describe(
              'The transport protocol for the syslog server, defaults to UDP',
            ),
            'encryption?': type({
              'enabled?': type('boolean').describe(
                'When true, traffic will be encrypted to the syslog server. Defaults to false',
              ),
              'certificate?': type({
                'id?': type('string').describe(
                  'The ID of the certificate for encryption with the syslog server',
                ),
              }).describe('The certificate for encryption with the syslog server'),
            }).describe('Encryption settings for the syslog server'),
          }),
        )
          .array()
          .describe(
            'A list of the syslog servers for this network; suggested maximum array size is 10',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'productType?':
          "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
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
        'eventDetails?': 'string',
        'eventSeverity?': 'string',
        'isCatalyst?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/events/eventTypes',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firmwareUpgrades',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'upgradeWindow?': type({
          dayOfWeek: type(
            "'fri' | 'friday' | 'mon' | 'monday' | 'sat' | 'saturday' | 'sun' | 'sunday' | 'thu' | 'thursday' | 'tue' | 'tuesday' | 'wed' | 'wednesday'",
          ).describe('Day of the week'),
          hourOfDay: type
            .enumerated(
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
            )
            .describe('Hour of the day'),
        }).describe('Upgrade window for devices in network'),
        'timezone?': type('string').describe('The timezone for the network'),
        'products?': type({
          'wireless?': type({
            'nextUpgrade?': type({
              'strategy?': type("'minimizeClientDowntime' | 'minimizeUpgradeTime'").describe(
                'The strategy that network devices will use to perform the upgrade. If unspecified, the scheduled upgrade will use the default strategy for the network.',
              ),
              'predownload?': type({
                'enabled?': type('boolean').describe(
                  'Whether or not the network devices will predownload the firmware image in advance of the actual upgrade',
                ),
              }).describe('Predownload settings for the firmware upgrade'),
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'appliance?': type({
            'nextUpgrade?': type({
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'switch?': type({
            'nextUpgrade?': type({
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'camera?': type({
            'nextUpgrade?': type({
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'cellularGateway?': type({
            'nextUpgrade?': type({
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'sensor?': type({
            'nextUpgrade?': type({
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'wirelessController?': type({
            'nextUpgrade?': type({
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'campusGateway?': type({
            'nextUpgrade?': type({
              'strategy?': type("'minimizeClientDowntime' | 'minimizeUpgradeTime'").describe(
                'The strategy that network devices will use to perform the upgrade. If unspecified, the scheduled upgrade will use the default strategy for the network.',
              ),
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'secureConnect?': type({
            'nextUpgrade?': type({
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
          'switchCatalyst?': type({
            'nextUpgrade?': type({
              'time?': type('string').describe('The time of the last successful upgrade'),
              'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
                'The version to be updated to',
              ),
            }).describe('The pending firmware upgrade if it exists'),
            'participateInNextBetaRelease?': type('boolean').describe(
              'Whether or not the network wants beta firmware',
            ),
          }).describe('The network device to be updated'),
        }).describe('Contains information about the network to update'),
        'featureLossAcknowledgements?': type(
          type({
            networkId: type('string').describe(
              'The network ID to acknowledge the failing check for. Must refer to a node group.',
            ),
            'productType?': type(
              "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
            ).describe(
              'The product type within the given network to acknowledge feature loss for (if the network is a combined network). Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, sensor, wirelessController, campusGateway, and secureConnect.',
            ),
            removedFeatureCheckNames: type("'snmp-auth-and-privacy-check'[]").describe(
              'The names of the removed feature checks to acknowledge.',
            ),
          }),
        )
          .array()
          .describe(
            'Acknowledges the target version has removed certain features that the network is currently using.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/rollbacks',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'product?': type(
          "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'switch' | 'switchCatalyst' | 'wireless' | 'wirelessController'",
        ).describe('Product type to rollback (if the network is a combined network)'),
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Scheduled time for the rollback'),
        reasons: type(
          type({
            category: type(
              "'broke old features' | 'other' | 'performance' | 'stability' | 'testing' | 'unifying networks versions'",
            ).describe('Reason for the rollback'),
            comment: type('string').describe('Additional comment about the rollback'),
          }),
        )
          .array()
          .describe('Reasons for the rollback'),
        'toVersion?': type({ 'id?': type('string').describe('The version ID') }).describe(
          'Version to downgrade to (if the network has firmware flexibility)',
        ),
        'predownload?': type({
          'enabled?': type('boolean').describe(
            'Whether or not the network devices will predownload the firmware image in advance of the actual upgrade. Only applies to wireless devices running MR 32 or higher.',
          ),
        }).describe('Predownload settings for the firmware upgrade'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'products?': type({
          'switchCatalyst?': type({
            'nextUpgrade?': type({}).describe('Settings for the next switch Catalyst upgrade'),
          }).describe('Settings for the switch Catalyst network being upgraded'),
        }).describe('Contains firmware upgrade settings'),
        stages: type(
          type({
            'group?': type({
              id: type('string').describe('ID of the Staged Upgrade Group'),
            }).describe('The Staged Upgrade Group containing the name and ID'),
            'milestones?': type({
              scheduledFor: type('string').describe(
                'The start time of the staged upgrade stage. (In ISO-8601 format, in the time zone of the network.)',
              ),
            }).describe('The Staged Upgrade Milestones for the specific stage'),
          }),
        )
          .array()
          .describe('All firmware upgrade stages in the network with their start time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'products?': type({
          'switch?': type({
            'nextUpgrade?': type({
              'toVersion?': type({ id: type('string').describe('The version ID') }).describe(
                'The version to be updated to for switch devices',
              ),
            }).describe('The next upgrade version for the switch network'),
          }).describe('Version information for the switch network being upgraded'),
          'switchCatalyst?': type({
            'nextUpgrade?': type({
              'toVersion?': type({ id: type('string').describe('The version ID') }).describe(
                'The version to be updated to for switch Catalyst devices',
              ),
            }).describe('The next upgrade version for the switch network'),
          }).describe('Version information for the switch network being upgraded'),
        }).describe('Contains firmware upgrade version information'),
        stages: type(
          type({
            'group?': type({
              id: type('string').describe('ID of the Staged Upgrade Group'),
            }).describe('The Staged Upgrade Group containing the name and ID'),
            'milestones?': type({
              scheduledFor: type('string').describe(
                'The start time of the staged upgrade stage. (In ISO-8601 format, in the time zone of the network.)',
              ),
            }).describe('The Staged Upgrade Milestones for the specific stage'),
          }),
        )
          .array()
          .describe('All firmware upgrade stages in the network with their start time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events/defer',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events/rollbacks',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        stages: type(
          type({
            'group?': type({
              id: type('string').describe('ID of the Staged Upgrade Group'),
            }).describe('The Staged Upgrade Group containing the name and ID'),
            'milestones?': type({
              scheduledFor: type('string').describe(
                'The start time of the staged upgrade stage. (In ISO-8601 format, in the time zone of the network.)',
              ),
            }).describe('The Staged Upgrade Milestones for the specific stage'),
          }),
        )
          .array()
          .describe(
            'All completed or in-progress stages in the network with their new start times. All pending stages will be canceled',
          ),
        'reasons?': type(
          type({
            category: type(
              "'broke old features' | 'other' | 'performance' | 'stability' | 'testing' | 'unifying networks versions'",
            ).describe('Reason for the rollback'),
            comment: type('string').describe('Additional comment about the rollback'),
          }),
        )
          .array()
          .describe('The reason for rolling back the staged upgrade'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/groups',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/groups',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Name of the Staged Upgrade Group. Length must be 1 to 255 characters',
        ),
        'description?': type('string').describe(
          'Description of the Staged Upgrade Group. Length must be 1 to 255 characters',
        ),
        isDefault: type('boolean').describe(
          'Boolean indicating the default Group. Any device that does not have a group explicitly assigned will upgrade with this group',
        ),
        'assignedDevices?': type({
          'devices?': type(
            type({
              serial: type('string').describe('Serial of the device'),
              'name?': type('string').describe('Name of the device'),
            }),
          )
            .array()
            .describe('Data Array of Devices containing the name and serial'),
          'switchStacks?': type(
            type({
              id: type('string').describe('ID of the Switch Stack'),
              'name?': type('string').describe('Name of the Switch Stack'),
            }),
          )
            .array()
            .describe('Data Array of Switch Stacks containing the name and id'),
        }).describe('The devices and Switch Stacks assigned to the Group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    sValidator('param', type({ networkId: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    sValidator('param', type({ networkId: 'string', groupId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Name of the Staged Upgrade Group. Length must be 1 to 255 characters',
        ),
        'description?': type('string').describe(
          'Description of the Staged Upgrade Group. Length must be 1 to 255 characters',
        ),
        isDefault: type('boolean').describe(
          'Boolean indicating the default Group. Any device that does not have a group explicitly assigned will upgrade with this group',
        ),
        'assignedDevices?': type({
          'devices?': type(
            type({
              serial: type('string').describe('Serial of the device'),
              'name?': type('string').describe('Name of the device'),
            }),
          )
            .array()
            .describe('Data Array of Devices containing the name and serial'),
          'switchStacks?': type(
            type({
              id: type('string').describe('ID of the Switch Stack'),
              'name?': type('string').describe('Name of the Switch Stack'),
            }),
          )
            .array()
            .describe('Data Array of Switch Stacks containing the name and id'),
        }).describe('The devices and Switch Stacks assigned to the Group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    sValidator('param', type({ networkId: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/stages',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/stages',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        '_json?': type(
          type({
            'group?': type({
              id: type('string').describe('ID of the Staged Upgrade Group'),
            }).describe('The Staged Upgrade Group'),
          }),
        )
          .array()
          .describe('Array of Staged Upgrade Groups'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of your floor plan.'),
        'center?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe(
          "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
        ),
        'bottomLeftCorner?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the bottom left corner of your floor plan.'),
        'bottomRightCorner?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the bottom right corner of your floor plan.'),
        'topLeftCorner?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the top left corner of your floor plan.'),
        'topRightCorner?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the top right corner of your floor plan.'),
        'floorNumber?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The floor number of the floors within the building'),
        imageContents: type('string').describe(
          'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/batch',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        jobs: type(
          type({
            floorPlanId: type('string').describe('The ID of the floor plan to run auto locate for'),
            'refresh?': type('string[]').describe(
              "The types of location data that should be refreshed for this job. The list must either contain both 'gnss' and 'ranging' or be empty, as we currently only support refreshing both 'gnss' and 'ranging', or neither.",
            ),
            'scheduledAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'Timestamp in ISO8601 format which indicates when the auto locate job should be run. If omitted, the auto locate job will start immediately.',
            ),
          }),
        )
          .array()
          .describe(
            'The list of auto locate jobs to be scheduled. Up to 100 jobs can be provided in a request.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/cancel',
    sValidator('param', type({ networkId: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/publish',
    sValidator('param', type({ networkId: 'string', jobId: 'string' })),
    sValidator(
      'json',
      type({
        'devices?': type(
          type({
            serial: type('string').describe('Serial for device to publish position for'),
            lat: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-90)
              .atMost(90)
              .describe('Latitude'),
            lng: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-180)
              .atMost(180)
              .describe('Longitude'),
            'autoLocate?': type({
              'isAnchor?': type('boolean').describe(
                "Whether or not this device's location should be saved as a user-defined anchor",
              ),
            }).describe('The auto locate position for this device'),
          }),
        )
          .array()
          .describe('The list of devices to publish positions for'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/recalculate',
    sValidator('param', type({ networkId: 'string', jobId: 'string' })),
    sValidator(
      'json',
      type({
        'devices?': type(
          type({
            serial: type('string').describe('Serial for device to update'),
            autoLocate: type({
              isAnchor: type('boolean').describe(
                'Whether or not this location should be saved as a user-defined anchor',
              ),
              'lat?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .atLeast(-90)
                .atMost(90)
                .describe('Latitude'),
              'lng?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .atLeast(-180)
                .atMost(180)
                .describe('Longitude'),
            }).describe('The auto locate position for this device'),
          }),
        )
          .array()
          .describe('The list of devices to update anchor positions for'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/floorPlans/devices/batchUpdate',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        assignments: type(
          type({
            serial: type('string').describe(
              'Serial of the device to change the floor plan assignment for',
            ),
            floorPlan: type({
              id: type('string | null').describe(
                'The ID of the floor plan to assign the device to, or null to unassign the device from its floor plan',
              ),
            }).describe('Floorplan to be assigned or unassigned'),
          }),
        )
          .array()
          .describe(
            'List of floorplan assignments to update. Up to 100 floor plan assignments can be provided in a request.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', type({ networkId: 'string', floorPlanId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', type({ networkId: 'string', floorPlanId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of your floor plan.'),
        'center?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe(
          "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
        ),
        'bottomLeftCorner?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the bottom left corner of your floor plan.'),
        'bottomRightCorner?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the bottom right corner of your floor plan.'),
        'topLeftCorner?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the top left corner of your floor plan.'),
        'topRightCorner?': type({
          lat: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          lng: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the top right corner of your floor plan.'),
        'floorNumber?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The floor number of the floors within the building'),
        'imageContents?': type('string').describe(
          "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/floorPlans/:floorPlanId',
    sValidator('param', type({ networkId: 'string', floorPlanId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/groupPolicies',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/groupPolicies',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name for your group policy. Required.'),
        'scheduling?': type({
          'enabled?': type('boolean').describe(
            'Whether scheduling is enabled (true) or disabled (false). Defaults to false. If true, the schedule objects for each day of the week (monday - sunday) are parsed.',
          ),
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
        }).describe(
          '    The schedule for the group policy. Schedules are applied to days of the week.\n',
        ),
        'bandwidth?': type({
          'settings?': type("'custom' | 'ignore' | 'network default'").describe(
            "How bandwidth limits are enforced. Can be 'network default', 'ignore' or 'custom'.",
          ),
          'bandwidthLimits?': type({
            'limitUp?': type('number.integer | null').describe(
              'The maximum upload limit (integer, in Kbps). null indicates no limit',
            ),
            'limitDown?': type('number.integer | null').describe(
              'The maximum download limit (integer, in Kbps). null indicates no limit',
            ),
          }).describe(
            "The bandwidth limits object, specifying upload and download speed for clients bound to the group policy. These are only enforced if 'settings' is set to 'custom'.",
          ),
        }).describe('    The bandwidth settings for clients bound to your group policy.\n'),
        'firewallAndTrafficShaping?': type({
          'settings?': type("'custom' | 'ignore' | 'network default'").describe(
            "How firewall and traffic shaping rules are enforced. Can be 'network default', 'ignore' or 'custom'.",
          ),
          'trafficShapingRules?': type(
            type({
              definitions: type(
                type({
                  type: type(
                    "'application' | 'applicationCategory' | 'host' | 'ipRange' | 'localNet' | 'port'",
                  ).describe(
                    "The type of definition. Can be one of 'application', 'applicationCategory', 'host', 'port', 'ipRange' or 'localNet'.",
                  ),
                  value: type('string').describe(
                    '    If "type" is \'host\', \'port\', \'ipRange\' or \'localNet\', then "value" must be a string, matching either\n    a hostname (e.g. "somesite.com"), a port (e.g. 8080), or an IP range ("192.1.0.0",\n    "192.1.0.0/16", or "10.1.0.0/16:80"). \'localNet\' also supports CIDR notation, excluding\n    custom ports.\n     If "type" is \'application\' or \'applicationCategory\', then "value" must be an object\n    with the structure { "id": "meraki:layer7/..." }, where "id" is the application category or\n    application ID (for a list of IDs for your network, use the trafficShaping/applicationCategories\n    endpoint).\n',
                  ),
                }),
              )
                .array()
                .describe(
                  '    A list of objects describing the definitions of your traffic shaping rule. At least one definition is required.\n',
                ),
              'perClientBandwidthLimits?': type({
                'settings?': type('string').describe(
                  "How bandwidth limits are applied by your rule. Can be one of 'network default', 'ignore' or 'custom'.",
                ),
                'bandwidthLimits?': type({
                  'limitUp?': type('number.integer').describe(
                    'The maximum upload limit (integer, in Kbps).',
                  ),
                  'limitDown?': type('number.integer').describe(
                    'The maximum download limit (integer, in Kbps).',
                  ),
                }).describe(
                  "The bandwidth limits object, specifying the upload ('limitUp') and download ('limitDown') speed in Kbps. These are only enforced if 'settings' is set to 'custom'.",
                ),
              }).describe('    An object describing the bandwidth settings for your rule.\n'),
              'dscpTagValue?': type('number.integer | null').describe(
                "    The DSCP tag applied by your rule. null means 'Do not change DSCP tag'.\n    For a list of possible tag values, use the trafficShaping/dscpTaggingOptions endpoint.\n",
              ),
              'pcpTagValue?': type('number.integer | null').describe(
                "    The PCP tag applied by your rule. Can be 0 (lowest priority) through 7 (highest priority).\n    null means 'Do not set PCP tag'.\n",
              ),
              'priority?': type('string').describe(
                "    A string, indicating the priority level for packets bound to your rule.\n    Can be 'low', 'normal' or 'high'.\n",
              ),
            }),
          )
            .array()
            .describe(
              '    An array of traffic shaping rules. Rules are applied in the order that\n    they are specified in. An empty list (or null) means no rules. Note that\n    you are allowed a maximum of 8 rules.\n',
            ),
          'l3FirewallRules?': type(
            type({
              'comment?': type('string').describe('Description of the rule (optional)'),
              policy: type('string').describe("'allow' or 'deny' traffic specified by this rule"),
              protocol: type('string').describe(
                "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              ),
              'destPort?': type('string').describe(
                "Destination port (integer in the range 1-65535), a port range (e.g. 8080-9090), or 'any'",
              ),
              destCidr: type('string').describe(
                "Destination IP address (in IP or CIDR notation), a fully-qualified domain name (FQDN, if your network supports it) or 'any'.",
              ),
            }),
          )
            .array()
            .describe('An ordered array of the L3 firewall rules'),
          'l7FirewallRules?': type(
            type({
              'policy?': type("'deny'").describe(
                "The policy applied to matching traffic. Must be 'deny'.",
              ),
              'type?': type(
                "'application' | 'applicationCategory' | 'host' | 'ipRange' | 'port'",
              ).describe(
                "Type of the L7 Rule. Must be 'application', 'applicationCategory', 'host', 'port' or 'ipRange'",
              ),
              'value?': type('string').describe(
                "The 'value' of what you want to block. If 'type' is 'host', 'port' or 'ipRange', 'value' must be a string matching either a hostname (e.g. somewhere.com), a port (e.g. 8080), or an IP range (e.g. 192.1.0.0/16). If 'type' is 'application' or 'applicationCategory', then 'value' must be an object with an ID for the application.",
              ),
            }),
          )
            .array()
            .describe('An ordered array of L7 firewall rules'),
        }).describe('    The firewall and traffic shaping rules and settings for your policy.\n'),
        'contentFiltering?': type({
          'allowedUrlPatterns?': type({
            'settings?': type("'append' | 'network default' | 'override'").describe(
              "How URL patterns are applied. Can be 'network default', 'append' or 'override'.",
            ),
            'patterns?': type('string[]').describe('A list of URL patterns that are allowed'),
          }).describe('Settings for allowed URL patterns'),
          'blockedUrlPatterns?': type({
            'settings?': type("'append' | 'network default' | 'override'").describe(
              "How URL patterns are applied. Can be 'network default', 'append' or 'override'.",
            ),
            'patterns?': type('string[]').describe('A list of URL patterns that are blocked'),
          }).describe('Settings for blocked URL patterns'),
          'blockedUrlCategories?': type({
            'settings?': type("'append' | 'network default' | 'override'").describe(
              "How URL categories are applied. Can be 'network default', 'append' or 'override'.",
            ),
            'categories?': type('string[]').describe('A list of URL categories to block'),
          }).describe('Settings for blocked URL categories'),
        }).describe('The content filtering settings for your group policy'),
        'splashAuthSettings?': type("'bypass' | 'network default'").describe(
          "Whether clients bound to your policy will bypass splash authorization or behave according to the network's rules. Can be one of 'network default' or 'bypass'. Only available if your network has a wireless configuration.",
        ),
        'vlanTagging?': type({
          'settings?': type("'custom' | 'ignore' | 'network default'").describe(
            "How VLAN tagging is applied. Can be 'network default', 'ignore' or 'custom'.",
          ),
          'vlanId?': type('string').describe(
            "The ID of the vlan you want to tag. This only applies if 'settings' is set to 'custom'.",
          ),
        }).describe(
          'The VLAN tagging settings for your group policy. Only available if your network has a wireless configuration.',
        ),
        'bonjourForwarding?': type({
          'settings?': type("'custom' | 'ignore' | 'network default'").describe(
            "How Bonjour rules are applied. Can be 'network default', 'ignore' or 'custom'.",
          ),
          'rules?': type(
            type({
              'description?': type('string').describe(
                'A description for your Bonjour forwarding rule. Optional.',
              ),
              vlanId: type('string').describe('The ID of the service VLAN. Required.'),
              services: type(
                "'AFP' | 'AirPlay' | 'All Services' | 'Apple screen share' | 'BitTorrent' | 'Chromecast' | 'FTP' | 'Printers' | 'SSH' | 'Samba' | 'Scanners' | 'Spotify' | 'iChat' | 'iTunes'",
              )
                .array()
                .describe(
                  "A list of Bonjour services. At least one service must be specified. Available services are 'All Services', 'AFP', 'AirPlay', 'Apple screen share', 'BitTorrent', 'Chromecast', 'FTP', 'iChat', 'iTunes', 'Printers', 'Samba', 'Scanners', 'Spotify' and 'SSH'",
                ),
            }),
          )
            .array()
            .describe(
              "A list of the Bonjour forwarding rules for your group policy. If 'settings' is set to 'custom', at least one rule must be specified.",
            ),
        }).describe(
          'The Bonjour settings for your group policy. Only valid if your network has a wireless configuration.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    sValidator('param', type({ networkId: 'string', groupPolicyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    sValidator('param', type({ networkId: 'string', groupPolicyId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name for your group policy.'),
        'scheduling?': type({
          'enabled?': type('boolean').describe(
            'Whether scheduling is enabled (true) or disabled (false). Defaults to false. If true, the schedule objects for each day of the week (monday - sunday) are parsed.',
          ),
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
        }).describe(
          '    The schedule for the group policy. Schedules are applied to days of the week.\n',
        ),
        'bandwidth?': type({
          'settings?': type("'custom' | 'ignore' | 'network default'").describe(
            "How bandwidth limits are enforced. Can be 'network default', 'ignore' or 'custom'.",
          ),
          'bandwidthLimits?': type({
            'limitUp?': type('number.integer | null').describe(
              'The maximum upload limit (integer, in Kbps). null indicates no limit',
            ),
            'limitDown?': type('number.integer | null').describe(
              'The maximum download limit (integer, in Kbps). null indicates no limit',
            ),
          }).describe(
            "The bandwidth limits object, specifying upload and download speed for clients bound to the group policy. These are only enforced if 'settings' is set to 'custom'.",
          ),
        }).describe('    The bandwidth settings for clients bound to your group policy.\n'),
        'firewallAndTrafficShaping?': type({
          'settings?': type("'custom' | 'ignore' | 'network default'").describe(
            "How firewall and traffic shaping rules are enforced. Can be 'network default', 'ignore' or 'custom'.",
          ),
          'trafficShapingRules?': type(
            type({
              definitions: type(
                type({
                  type: type(
                    "'application' | 'applicationCategory' | 'host' | 'ipRange' | 'localNet' | 'port'",
                  ).describe(
                    "The type of definition. Can be one of 'application', 'applicationCategory', 'host', 'port', 'ipRange' or 'localNet'.",
                  ),
                  value: type('string').describe(
                    '    If "type" is \'host\', \'port\', \'ipRange\' or \'localNet\', then "value" must be a string, matching either\n    a hostname (e.g. "somesite.com"), a port (e.g. 8080), or an IP range ("192.1.0.0",\n    "192.1.0.0/16", or "10.1.0.0/16:80"). \'localNet\' also supports CIDR notation, excluding\n    custom ports.\n     If "type" is \'application\' or \'applicationCategory\', then "value" must be an object\n    with the structure { "id": "meraki:layer7/..." }, where "id" is the application category or\n    application ID (for a list of IDs for your network, use the trafficShaping/applicationCategories\n    endpoint).\n',
                  ),
                }),
              )
                .array()
                .describe(
                  '    A list of objects describing the definitions of your traffic shaping rule. At least one definition is required.\n',
                ),
              'perClientBandwidthLimits?': type({
                'settings?': type('string').describe(
                  "How bandwidth limits are applied by your rule. Can be one of 'network default', 'ignore' or 'custom'.",
                ),
                'bandwidthLimits?': type({
                  'limitUp?': type('number.integer').describe(
                    'The maximum upload limit (integer, in Kbps).',
                  ),
                  'limitDown?': type('number.integer').describe(
                    'The maximum download limit (integer, in Kbps).',
                  ),
                }).describe(
                  "The bandwidth limits object, specifying the upload ('limitUp') and download ('limitDown') speed in Kbps. These are only enforced if 'settings' is set to 'custom'.",
                ),
              }).describe('    An object describing the bandwidth settings for your rule.\n'),
              'dscpTagValue?': type('number.integer | null').describe(
                "    The DSCP tag applied by your rule. null means 'Do not change DSCP tag'.\n    For a list of possible tag values, use the trafficShaping/dscpTaggingOptions endpoint.\n",
              ),
              'pcpTagValue?': type('number.integer | null').describe(
                "    The PCP tag applied by your rule. Can be 0 (lowest priority) through 7 (highest priority).\n    null means 'Do not set PCP tag'.\n",
              ),
              'priority?': type('string').describe(
                "    A string, indicating the priority level for packets bound to your rule.\n    Can be 'low', 'normal' or 'high'.\n",
              ),
            }),
          )
            .array()
            .describe(
              '    An array of traffic shaping rules. Rules are applied in the order that\n    they are specified in. An empty list (or null) means no rules. Note that\n    you are allowed a maximum of 8 rules.\n',
            ),
          'l3FirewallRules?': type(
            type({
              'comment?': type('string').describe('Description of the rule (optional)'),
              policy: type('string').describe("'allow' or 'deny' traffic specified by this rule"),
              protocol: type('string').describe(
                "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              ),
              'destPort?': type('string').describe(
                "Destination port (integer in the range 1-65535), a port range (e.g. 8080-9090), or 'any'",
              ),
              destCidr: type('string').describe(
                "Destination IP address (in IP or CIDR notation), a fully-qualified domain name (FQDN, if your network supports it) or 'any'.",
              ),
            }),
          )
            .array()
            .describe('An ordered array of the L3 firewall rules'),
          'l7FirewallRules?': type(
            type({
              'policy?': type("'deny'").describe(
                "The policy applied to matching traffic. Must be 'deny'.",
              ),
              'type?': type(
                "'application' | 'applicationCategory' | 'host' | 'ipRange' | 'port'",
              ).describe(
                "Type of the L7 Rule. Must be 'application', 'applicationCategory', 'host', 'port' or 'ipRange'",
              ),
              'value?': type('string').describe(
                "The 'value' of what you want to block. If 'type' is 'host', 'port' or 'ipRange', 'value' must be a string matching either a hostname (e.g. somewhere.com), a port (e.g. 8080), or an IP range (e.g. 192.1.0.0/16). If 'type' is 'application' or 'applicationCategory', then 'value' must be an object with an ID for the application.",
              ),
            }),
          )
            .array()
            .describe('An ordered array of L7 firewall rules'),
        }).describe('    The firewall and traffic shaping rules and settings for your policy.\n'),
        'contentFiltering?': type({
          'allowedUrlPatterns?': type({
            'settings?': type("'append' | 'network default' | 'override'").describe(
              "How URL patterns are applied. Can be 'network default', 'append' or 'override'.",
            ),
            'patterns?': type('string[]').describe('A list of URL patterns that are allowed'),
          }).describe('Settings for allowed URL patterns'),
          'blockedUrlPatterns?': type({
            'settings?': type("'append' | 'network default' | 'override'").describe(
              "How URL patterns are applied. Can be 'network default', 'append' or 'override'.",
            ),
            'patterns?': type('string[]').describe('A list of URL patterns that are blocked'),
          }).describe('Settings for blocked URL patterns'),
          'blockedUrlCategories?': type({
            'settings?': type("'append' | 'network default' | 'override'").describe(
              "How URL categories are applied. Can be 'network default', 'append' or 'override'.",
            ),
            'categories?': type('string[]').describe('A list of URL categories to block'),
          }).describe('Settings for blocked URL categories'),
        }).describe('The content filtering settings for your group policy'),
        'splashAuthSettings?': type("'bypass' | 'network default'").describe(
          "Whether clients bound to your policy will bypass splash authorization or behave according to the network's rules. Can be one of 'network default' or 'bypass'. Only available if your network has a wireless configuration.",
        ),
        'vlanTagging?': type({
          'settings?': type("'custom' | 'ignore' | 'network default'").describe(
            "How VLAN tagging is applied. Can be 'network default', 'ignore' or 'custom'.",
          ),
          'vlanId?': type('string').describe(
            "The ID of the vlan you want to tag. This only applies if 'settings' is set to 'custom'.",
          ),
        }).describe(
          'The VLAN tagging settings for your group policy. Only available if your network has a wireless configuration.',
        ),
        'bonjourForwarding?': type({
          'settings?': type("'custom' | 'ignore' | 'network default'").describe(
            "How Bonjour rules are applied. Can be 'network default', 'ignore' or 'custom'.",
          ),
          'rules?': type(
            type({
              'description?': type('string').describe(
                'A description for your Bonjour forwarding rule. Optional.',
              ),
              vlanId: type('string').describe('The ID of the service VLAN. Required.'),
              services: type(
                "'AFP' | 'AirPlay' | 'All Services' | 'Apple screen share' | 'BitTorrent' | 'Chromecast' | 'FTP' | 'Printers' | 'SSH' | 'Samba' | 'Scanners' | 'Spotify' | 'iChat' | 'iTunes'",
              )
                .array()
                .describe(
                  "A list of Bonjour services. At least one service must be specified. Available services are 'All Services', 'AFP', 'AirPlay', 'Apple screen share', 'BitTorrent', 'Chromecast', 'FTP', 'iChat', 'iTunes', 'Printers', 'Samba', 'Scanners', 'Spotify' and 'SSH'",
                ),
            }),
          )
            .array()
            .describe(
              "A list of the Bonjour forwarding rules for your group policy. If 'settings' is set to 'custom', at least one rule must be specified.",
            ),
        }).describe(
          'The Bonjour settings for your group policy. Only valid if your network has a wireless configuration.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    sValidator('param', type({ networkId: 'string', groupPolicyId: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/health/alerts',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/insight/applications/:applicationId/healthByTime',
    sValidator('param', type({ networkId: 'string', applicationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/merakiAuthUsers',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        email: type('string').describe('Email address of the user'),
        'name?': type('string').describe(
          'Name of the user. Only required If the user is not a Dashboard administrator.',
        ),
        'password?': type('string').describe(
          'The password for this user account. Only required If the user is not a Dashboard administrator.',
        ),
        'accountType?': type("'802.1X' | 'Client VPN' | 'Guest'").describe(
          "Authorization type for user. Can be 'Guest' or '802.1X' for wireless networks, or 'Client VPN' for MX networks. Defaults to '802.1X'.",
        ),
        'emailPasswordToUser?': type('boolean').describe(
          'Whether or not Meraki should email the password to user. Default is false.',
        ),
        'isAdmin?': type('boolean').describe(
          'Whether or not the user is a Dashboard administrator.',
        ),
        authorizations: type(
          type({
            'ssidNumber?': type('number.integer').describe(
              "Required for wireless networks. The SSID for which the user is being authorized, which must be configured for the user's given accountType.",
            ),
            'expiresAt?': type('string').describe(
              "Date for authorization to expire. Set to 'Never' for the authorization to not expire, which is the default.",
            ),
          }),
        )
          .array()
          .describe('Authorization zones and expiration dates for the user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    sValidator('param', type({ networkId: 'string', merakiAuthUserId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    sValidator('param', type({ networkId: 'string', merakiAuthUserId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          'Name of the user. Only allowed If the user is not Dashboard administrator.',
        ),
        'password?': type('string').describe(
          'The password for this user account. Only allowed If the user is not Dashboard administrator.',
        ),
        'emailPasswordToUser?': type('boolean').describe(
          'Whether or not Meraki should email the password to user. Default is false.',
        ),
        'authorizations?': type(
          type({
            ssidNumber: type('number.integer').describe(
              'SSID for which the user is being authorized',
            ),
            'expiresAt?': type('string').describe(
              'Date for authorization to expire. Default is for authorization to not expire.',
            ),
          }),
        )
          .array()
          .describe('Authorization zones and expiration dates for the user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    sValidator('param', type({ networkId: 'string', merakiAuthUserId: 'string' })),
    sValidator(
      'query',
      type({
        'delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/mqttBrokers',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/mqttBrokers',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the MQTT broker.'),
        host: type('string').describe('Host name/IP address where the MQTT broker runs.'),
        port: type('number.integer').describe(
          'Host port though which the MQTT broker can be reached.',
        ),
        'security?': type({
          'mode?': type('string').describe('Security protocol of the MQTT broker.'),
          'tls?': type({
            'caCertificate?': type('string | null').describe('CA Certificate of the MQTT broker.'),
            'verifyHostnames?': type('boolean').describe(
              'Whether the TLS hostname verification is enabled for the MQTT broker.',
            ),
          }).describe('TLS settings of the MQTT broker.'),
        }).describe('Security settings of the MQTT broker.'),
        'authentication?': type({
          'username?': type('string | null').describe('Username for the MQTT broker.'),
          'password?': type('string | null').describe('Password for the MQTT broker.'),
        }).describe('Authentication settings of the MQTT broker'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    sValidator('param', type({ networkId: 'string', mqttBrokerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    sValidator('param', type({ networkId: 'string', mqttBrokerId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the MQTT broker.'),
        'host?': type('string').describe('Host name/IP address where the MQTT broker runs.'),
        'port?': type('number.integer').describe(
          'Host port though which the MQTT broker can be reached.',
        ),
        'security?': type({
          'mode?': type('string').describe('Security protocol of the MQTT broker.'),
          'tls?': type({
            'caCertificate?': type('string | null').describe('CA Certificate of the MQTT broker.'),
            'verifyHostnames?': type('boolean').describe(
              'Whether the TLS hostname verification is enabled for the MQTT broker.',
            ),
          }).describe('TLS settings of the MQTT broker.'),
        }).describe('Security settings of the MQTT broker.'),
        'authentication?': type({
          'username?': type('string | null').describe('Username for the MQTT broker.'),
          'password?': type('string | null').describe('Password for the MQTT broker.'),
        }).describe('Authentication settings of the MQTT broker'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    sValidator('param', type({ networkId: 'string', mqttBrokerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/netflow',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/netflow',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'reportingEnabled?': type('boolean').describe(
          'Boolean indicating whether NetFlow traffic reporting is enabled (true) or disabled (false).',
        ),
        'collectorIp?': type('string').describe('The IPv4 address of the NetFlow collector.'),
        'collectorPort?': type('number.integer').describe(
          'The port that the NetFlow collector will be listening on.',
        ),
        'etaEnabled?': type('boolean').describe(
          'Boolean indicating whether Encrypted Traffic Analytics is enabled (true) or disabled (false).',
        ),
        'etaDstPort?': type('number.integer').describe(
          'The port that the Encrypted Traffic Analytics collector will be listening on.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/networkHealth/channelUtilization',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/piiKeys',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'username?': 'string',
        'email?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'imei?': 'string',
        'bluetoothMac?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/pii/requests',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'type?': type("'delete' | 'restrict processing'").describe(
          'One of "delete" or "restrict processing"',
        ),
        'datasets?': type('string[]').describe(
          'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
        ),
        'username?': type('string').describe(
          'The username of a network log in. Only applies to "delete" requests.',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/requests/:requestId',
    sValidator('param', type({ networkId: 'string', requestId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/pii/requests/:requestId',
    sValidator('param', type({ networkId: 'string', requestId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smDevicesForKey',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'username?': 'string',
        'email?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'imei?': 'string',
        'bluetoothMac?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/pii/smOwnersForKey',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'username?': 'string',
        'email?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'imei?': 'string',
        'bluetoothMac?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/policies/byClient',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/alerts/current/overview/byMetric',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/alerts/overview/byMetric',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(31622400),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/alerts/profiles',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sensor/alerts/profiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the sensor alert profile.'),
        'schedule?': type({
          'id?': type('string | null').describe(
            'ID of the sensor schedule to use with the alert profile. If not defined, the alert profile will be active at all times.',
          ),
        }).describe('The sensor schedule to use with the alert profile.'),
        conditions: type(
          type({
            metric: type(
              "'apparentPower' | 'co2' | 'current' | 'door' | 'frequency' | 'humidity' | 'indoorAirQuality' | 'noise' | 'pm25' | 'powerFactor' | 'realPower' | 'temperature' | 'tvoc' | 'upstreamPower' | 'voltage' | 'water'",
            ).describe('The type of sensor metric that will be monitored for changes.'),
            threshold: type({
              'temperature?': type({
                'celsius?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in degrees Celsius.'),
                'fahrenheit?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in degrees Fahrenheit.'),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative temperature level.',
                ),
              }).describe(
                "Temperature threshold. One of 'celsius', 'fahrenheit', or 'quality' must be provided.",
              ),
              'humidity?': type({
                'relativePercentage?': type('number.integer').describe(
                  'Alerting threshold in %RH.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative humidity level.',
                ),
              }).describe(
                "Humidity threshold. One of 'relativePercentage' or 'quality' must be provided.",
              ),
              'water?': type({
                present: type('boolean').describe(
                  'Alerting threshold for a water detection event. Must be set to true.',
                ),
              }).describe("Water detection threshold. 'present' must be provided and set to true."),
              'door?': type({
                open: type('boolean').describe(
                  'Alerting threshold for a door open event. Must be set to true.',
                ),
              }).describe("Door open threshold. 'open' must be provided and set to true."),
              'tvoc?': type({
                'concentration?': type('number.integer').describe(
                  'Alerting threshold as TVOC micrograms per cubic meter.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative TVOC level.',
                ),
              }).describe(
                "TVOC concentration threshold. One of 'concentration' or 'quality' must be provided.",
              ),
              'co2?': type({
                'concentration?': type('number.integer').describe(
                  'Alerting threshold as CO2 parts per million.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative CO2 level.',
                ),
              }).describe(
                "CO2 concentration threshold. One of 'concentration' or 'quality' must be provided.",
              ),
              'pm25?': type({
                'concentration?': type('number.integer').describe(
                  'Alerting threshold as PM2.5 parts per million.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative PM2.5 level.',
                ),
              }).describe(
                "PM2.5 concentration threshold. One of 'concentration' or 'quality' must be provided.",
              ),
              'noise?': type({
                ambient: type({
                  'level?': type('number.integer').describe(
                    'Alerting threshold as adjusted decibels.',
                  ),
                  'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                    'Alerting threshold as a qualitative ambient noise level.',
                  ),
                }).describe(
                  "Ambient noise threshold. One of 'level' or 'quality' must be provided.",
                ),
              }).describe("Noise threshold. 'ambient' must be provided."),
              'indoorAirQuality?': type({
                'score?': type('number.integer').describe(
                  'Alerting threshold as indoor air quality score.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative indoor air quality level.',
                ),
              }).describe(
                "Indoor air quality score threshold. One of 'score' or 'quality' must be provided.",
              ),
              'realPower?': type({
                draw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in watts. Must be between 0 and 3750.'),
              }).describe("Real power threshold. 'draw' must be provided."),
              'apparentPower?': type({
                draw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in volt-amps. Must be between 0 and 3750.'),
              }).describe("Apparent power threshold. 'draw' must be provided."),
              'powerFactor?': type({
                percentage: type('number.integer').describe(
                  'Alerting threshold as the ratio of active power to apparent power. Must be between 0 and 100.',
                ),
              }).describe("Power factor threshold. 'percentage' must be provided."),
              'current?': type({
                draw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in amps. Must be between 0 and 15.'),
              }).describe("Electrical current threshold. 'level' must be provided."),
              'voltage?': type({
                level: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in volts. Must be between 0 and 250.'),
              }).describe("Voltage threshold. 'level' must be provided."),
              'frequency?': type({
                level: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in hertz. Must be between 0 and 60.'),
              }).describe("Electrical frequency threshold. 'level' must be provided."),
              'upstreamPower?': type({
                outageDetected: type('boolean').describe(
                  'Alerting threshold for an upstream power event. Must be set to true.',
                ),
              }).describe(
                "Upstream power threshold. 'outageDetected' must be provided and set to true.",
              ),
            }).describe(
              "Threshold for sensor readings that will cause an alert to be sent. This object should contain a single property key matching the condition's 'metric' value.",
            ),
            'direction?': type("'above' | 'below'").describe(
              "If 'above', an alert will be sent when a sensor reads above the threshold. If 'below', an alert will be sent when a sensor reads below the threshold. Only applicable for temperature, humidity, realPower, apparentPower, powerFactor, voltage, current, and frequency thresholds.",
            ),
            'duration?': type
              .enumerated(0, 60, 120, 180, 240, 300, 600, 900, 1800, 3600, 5400, 7200, 14400, 28800)
              .describe(
                'Length of time in seconds that the triggering state must persist before an alert is sent. Available options are 0 seconds, 1 minute, 2 minutes, 3 minutes, 4 minutes, 5 minutes, 10 minutes, 15 minutes, 30 minutes, 1 hour, 1 hour and 30 minutes, 2 hours, 4 hours, and 8 hours. Default is 0.',
              ),
          }),
        )
          .array()
          .describe('List of conditions that will cause the profile to send an alert.'),
        'recipients?': type({
          'emails?': type('string[]').describe(
            'A list of emails that will receive information about the alert.',
          ),
          'smsNumbers?': type('string[]').describe(
            'A list of SMS numbers that will receive information about the alert.',
          ),
          'httpServerIds?': type('string[]').describe(
            'A list of webhook endpoint IDs that will receive information about the alert.',
          ),
        }).describe('List of recipients that will receive the alert.'),
        'serials?': type('string[]').describe(
          'List of device serials assigned to this sensor alert profile.',
        ),
        'includeSensorUrl?': type('boolean').describe(
          'Include dashboard link to sensor in messages (default: true).',
        ),
        'message?': type('string | null').describe(
          'A custom message that will appear in email and text message alerts.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    sValidator('param', type({ networkId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    sValidator('param', type({ networkId: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the sensor alert profile.'),
        'schedule?': type({
          'id?': type('string | null').describe(
            'ID of the sensor schedule to use with the alert profile. If not defined, the alert profile will be active at all times.',
          ),
        }).describe('The sensor schedule to use with the alert profile.'),
        'conditions?': type(
          type({
            metric: type(
              "'apparentPower' | 'co2' | 'current' | 'door' | 'frequency' | 'humidity' | 'indoorAirQuality' | 'noise' | 'pm25' | 'powerFactor' | 'realPower' | 'temperature' | 'tvoc' | 'upstreamPower' | 'voltage' | 'water'",
            ).describe('The type of sensor metric that will be monitored for changes.'),
            threshold: type({
              'temperature?': type({
                'celsius?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in degrees Celsius.'),
                'fahrenheit?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in degrees Fahrenheit.'),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative temperature level.',
                ),
              }).describe(
                "Temperature threshold. One of 'celsius', 'fahrenheit', or 'quality' must be provided.",
              ),
              'humidity?': type({
                'relativePercentage?': type('number.integer').describe(
                  'Alerting threshold in %RH.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative humidity level.',
                ),
              }).describe(
                "Humidity threshold. One of 'relativePercentage' or 'quality' must be provided.",
              ),
              'water?': type({
                present: type('boolean').describe(
                  'Alerting threshold for a water detection event. Must be set to true.',
                ),
              }).describe("Water detection threshold. 'present' must be provided and set to true."),
              'door?': type({
                open: type('boolean').describe(
                  'Alerting threshold for a door open event. Must be set to true.',
                ),
              }).describe("Door open threshold. 'open' must be provided and set to true."),
              'tvoc?': type({
                'concentration?': type('number.integer').describe(
                  'Alerting threshold as TVOC micrograms per cubic meter.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative TVOC level.',
                ),
              }).describe(
                "TVOC concentration threshold. One of 'concentration' or 'quality' must be provided.",
              ),
              'co2?': type({
                'concentration?': type('number.integer').describe(
                  'Alerting threshold as CO2 parts per million.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative CO2 level.',
                ),
              }).describe(
                "CO2 concentration threshold. One of 'concentration' or 'quality' must be provided.",
              ),
              'pm25?': type({
                'concentration?': type('number.integer').describe(
                  'Alerting threshold as PM2.5 parts per million.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative PM2.5 level.',
                ),
              }).describe(
                "PM2.5 concentration threshold. One of 'concentration' or 'quality' must be provided.",
              ),
              'noise?': type({
                ambient: type({
                  'level?': type('number.integer').describe(
                    'Alerting threshold as adjusted decibels.',
                  ),
                  'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                    'Alerting threshold as a qualitative ambient noise level.',
                  ),
                }).describe(
                  "Ambient noise threshold. One of 'level' or 'quality' must be provided.",
                ),
              }).describe("Noise threshold. 'ambient' must be provided."),
              'indoorAirQuality?': type({
                'score?': type('number.integer').describe(
                  'Alerting threshold as indoor air quality score.',
                ),
                'quality?': type("'fair' | 'good' | 'inadequate' | 'poor'").describe(
                  'Alerting threshold as a qualitative indoor air quality level.',
                ),
              }).describe(
                "Indoor air quality score threshold. One of 'score' or 'quality' must be provided.",
              ),
              'realPower?': type({
                draw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in watts. Must be between 0 and 3750.'),
              }).describe("Real power threshold. 'draw' must be provided."),
              'apparentPower?': type({
                draw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in volt-amps. Must be between 0 and 3750.'),
              }).describe("Apparent power threshold. 'draw' must be provided."),
              'powerFactor?': type({
                percentage: type('number.integer').describe(
                  'Alerting threshold as the ratio of active power to apparent power. Must be between 0 and 100.',
                ),
              }).describe("Power factor threshold. 'percentage' must be provided."),
              'current?': type({
                draw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in amps. Must be between 0 and 15.'),
              }).describe("Electrical current threshold. 'level' must be provided."),
              'voltage?': type({
                level: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in volts. Must be between 0 and 250.'),
              }).describe("Voltage threshold. 'level' must be provided."),
              'frequency?': type({
                level: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Alerting threshold in hertz. Must be between 0 and 60.'),
              }).describe("Electrical frequency threshold. 'level' must be provided."),
              'upstreamPower?': type({
                outageDetected: type('boolean').describe(
                  'Alerting threshold for an upstream power event. Must be set to true.',
                ),
              }).describe(
                "Upstream power threshold. 'outageDetected' must be provided and set to true.",
              ),
            }).describe(
              "Threshold for sensor readings that will cause an alert to be sent. This object should contain a single property key matching the condition's 'metric' value.",
            ),
            'direction?': type("'above' | 'below'").describe(
              "If 'above', an alert will be sent when a sensor reads above the threshold. If 'below', an alert will be sent when a sensor reads below the threshold. Only applicable for temperature, humidity, realPower, apparentPower, powerFactor, voltage, current, and frequency thresholds.",
            ),
            'duration?': type
              .enumerated(0, 60, 120, 180, 240, 300, 600, 900, 1800, 3600, 5400, 7200, 14400, 28800)
              .describe(
                'Length of time in seconds that the triggering state must persist before an alert is sent. Available options are 0 seconds, 1 minute, 2 minutes, 3 minutes, 4 minutes, 5 minutes, 10 minutes, 15 minutes, 30 minutes, 1 hour, 1 hour and 30 minutes, 2 hours, 4 hours, and 8 hours. Default is 0.',
              ),
          }),
        )
          .array()
          .describe('List of conditions that will cause the profile to send an alert.'),
        'recipients?': type({
          'emails?': type('string[]').describe(
            'A list of emails that will receive information about the alert.',
          ),
          'smsNumbers?': type('string[]').describe(
            'A list of SMS numbers that will receive information about the alert.',
          ),
          'httpServerIds?': type('string[]').describe(
            'A list of webhook endpoint IDs that will receive information about the alert.',
          ),
        }).describe('List of recipients that will receive the alert.'),
        'serials?': type('string[]').describe(
          'List of device serials assigned to this sensor alert profile.',
        ),
        'includeSensorUrl?': type('boolean').describe(
          'Include dashboard link to sensor in messages (default: true).',
        ),
        'message?': type('string | null').describe(
          'A custom message that will appear in email and text message alerts.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    sValidator('param', type({ networkId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/mqttBrokers',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/mqttBrokers/:mqttBrokerId',
    sValidator('param', type({ networkId: 'string', mqttBrokerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sensor/mqttBrokers/:mqttBrokerId',
    sValidator('param', type({ networkId: 'string', mqttBrokerId: 'string' })),
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe('Set to true to enable MQTT broker for sensor network'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sensor/relationships',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/settings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'localStatusPageEnabled?': type('boolean').describe(
          "Enables / disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to true)",
        ),
        'remoteStatusPageEnabled?': type('boolean').describe(
          "Enables / disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if localStatusPageEnabled is set to true",
        ),
        'localStatusPage?': type({
          'authentication?': type({
            'enabled?': type('boolean').describe(
              'Enables / disables the authentication on Local Status page(s). Beta: For networks with a Catalyst router, authentication cannot be disabled and must be enabled when localStatusPageEnabled is true.',
            ),
            'username?': type('string | null').describe(
              "The username used for Local Status Page(s). Setting this to null or empty string will clear the value, allowing you to use the default of 'admin'. Beta: For networks with a Catalyst router, only 'admin' or null is accepted.",
            ),
            'password?': type('string | null').describe(
              'The password used for Local Status Page(s). Set this to null to clear the password.',
            ),
          }).describe(
            "A hash of Local Status page(s)' authentication options applied to the Network.",
          ),
        }).describe(
          "A hash of Local Status page(s)' authentication options applied to the Network.",
        ),
        'securePort?': type({
          'enabled?': type('boolean').describe(
            'Enables / disables SecureConnect on the network. Optional.',
          ),
        }).describe('A hash of SecureConnect options applied to the Network.'),
        'namedVlans?': type({
          enabled: type('boolean').describe('Enables / disables Named VLANs on the Network.'),
        }).describe('A hash of Named VLANs options applied to the Network.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/bypassActivationLockAttempts',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        ids: type('string[]').describe('The ids of the devices to attempt activation lock bypass.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/bypassActivationLockAttempts/:attemptId',
    sValidator('param', type({ networkId: 'string', attemptId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'wifiMacs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'uuids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'systemTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'scope?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/checkin',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wifiMacs?': type('string[]').describe('The wifiMacs of the devices to be checked-in.'),
        'ids?': type('string[]').describe('The ids of the devices to be checked-in.'),
        'serials?': type('string[]').describe('The serials of the devices to be checked-in.'),
        'scope?': type('string[]').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/devices/fields',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wifiMac?': type('string').describe('The wifiMac of the device to be modified.'),
        'id?': type('string').describe('The id of the device to be modified.'),
        'serial?': type('string').describe('The serial of the device to be modified.'),
        deviceFields: type({
          'name?': type('string').describe('New name for the device'),
          'notes?': type('string').describe('New notes for the device'),
        }).describe('The new fields of the device. Each field of this object is optional.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/lock',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wifiMacs?': type('string[]').describe('The wifiMacs of the devices to be locked.'),
        'ids?': type('string[]').describe('The ids of the devices to be locked.'),
        'serials?': type('string[]').describe('The serials of the devices to be locked.'),
        'scope?': type('string[]').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be locked.',
        ),
        'pin?': type('number.integer').describe(
          'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/modifyTags',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wifiMacs?': type('string[]').describe('The wifiMacs of the devices to be modified.'),
        'ids?': type('string[]').describe('The ids of the devices to be modified.'),
        'serials?': type('string[]').describe('The serials of the devices to be modified.'),
        'scope?': type('string[]').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
        ),
        tags: type('string[]').describe('The tags to be added, deleted, or updated.'),
        updateAction: type('string').describe(
          'One of add, delete, or update. Only devices that have been modified will be returned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/move',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wifiMacs?': type('string[]').describe('The wifiMacs of the devices to be moved.'),
        'ids?': type('string[]').describe('The ids of the devices to be moved.'),
        'serials?': type('string[]').describe('The serials of the devices to be moved.'),
        'scope?': type('string[]').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be moved.',
        ),
        newNetwork: type('string').describe('The new network to which the devices will be moved.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/reboot',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wifiMacs?': type('string[]').describe('The wifiMacs of the endpoints to be rebooted.'),
        'ids?': type('string[]').describe('The ids of the endpoints to be rebooted.'),
        'serials?': type('string[]').describe('The serials of the endpoints to be rebooted.'),
        'scope?': type('string[]').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the endpoints to be rebooted.',
        ),
        'kextPaths?': type('string[]').describe(
          'The KextPaths of the endpoints to be rebooted. Available for macOS 11+',
        ),
        'notifyUser?': type('boolean').describe(
          'Whether or not to notify the user before rebooting the endpoint. Available for macOS 11.3+',
        ),
        'rebuildKernelCache?': type('boolean').describe(
          'Whether or not to rebuild the kernel cache when rebooting the endpoint. Available for macOS 11+',
        ),
        'requestRequiresNetworkTether?': type('boolean').describe(
          'Whether or not the request requires network tethering. Available for macOS and supervised iOS or tvOS',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/shutdown',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wifiMacs?': type('string[]').describe('The wifiMacs of the endpoints to be shutdown.'),
        'ids?': type('string[]').describe('The ids of the endpoints to be shutdown.'),
        'serials?': type('string[]').describe('The serials of the endpoints to be shutdown.'),
        'scope?': type('string[]').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the endpoints to be shutdown.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/wipe',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'wifiMac?': type('string').describe('The wifiMac of the device to be wiped.'),
        'id?': type('string').describe('The id of the device to be wiped.'),
        'serial?': type('string').describe('The serial of the device to be wiped.'),
        'pin?': type('number.integer').describe(
          'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/cellularUsageHistory',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/certs',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/connectivity',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/desktopLogs',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/deviceCommandLogs',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/deviceProfiles',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/installApps',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    sValidator(
      'json',
      type({
        appIds: type('string[]').describe('ids of applications to be installed'),
        'force?': type('boolean').describe(
          "By default, installation of an app which is believed to already be present on the device will be skipped. If you'd like to force the installation of the app, set this parameter to true.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/networkAdapters',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/performanceHistory',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/refreshDetails',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/restrictions',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/securityCenters',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/softwares',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/unenroll',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/uninstallApps',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    sValidator(
      'json',
      type({ appIds: type('string[]').describe('ids of applications to be uninstalled') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/wlanLists',
    sValidator('param', type({ networkId: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/profiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'payloadTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'withDetails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/sm/targetGroups',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of this target group'),
        'scope?': type('string').describe(
          'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', type({ networkId: 'string', targetGroupId: 'string' })),
    sValidator(
      'query',
      type({
        'withDetails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', type({ networkId: 'string', targetGroupId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of this target group'),
        'scope?': type('string').describe(
          'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    sValidator('param', type({ networkId: 'string', targetGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/trustedAccessConfigs',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/userAccessDevices',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/sm/userAccessDevices/:userAccessDeviceId',
    sValidator('param', type({ networkId: 'string', userAccessDeviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'usernames?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'emails?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'scope?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users/:userId/deviceProfiles',
    sValidator('param', type({ networkId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/sm/users/:userId/softwares',
    sValidator('param', type({ networkId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/networks/:networkId/snmp', sValidator('param', type({ networkId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/networks/:networkId/snmp',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'access?': type("'community' | 'none' | 'users'").describe(
          "The type of SNMP access. Can be one of 'none' (disabled), 'community' (V1/V2c), or 'users' (V3).",
        ),
        'communityString?': type('string').describe(
          "The SNMP community string. Only relevant if 'access' is set to 'community'.",
        ),
        'users?': type(
          type({
            username: type('string').describe('The username for the SNMP user. Required.'),
            passphrase: type('string').describe('The passphrase for the SNMP user. Required.'),
          }),
        )
          .array()
          .describe("The list of SNMP users. Only relevant if 'access' is set to 'users'."),
        'authentication?': type({
          'protocol?': type("'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512'").describe(
            'The SNMPv3 authentication protocol.',
          ),
        }).describe("SNMPv3 authentication settings. Only relevant if 'access' is set to 'users'."),
        'privacy?': type({
          'protocol?': type("'AES-128' | 'DES'").describe('The SNMPv3 privacy protocol.'),
        }).describe("SNMPv3 privacy settings. Only relevant if 'access' is set to 'users'."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/splashLoginAttempts',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/networks/:networkId/split', sValidator('param', type({ networkId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/networks/:networkId/switch/accessControlLists',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/accessControlLists',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        rules: type(
          type({
            'comment?': type('string').describe('Description of the rule (optional).'),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule.",
            ),
            'ipVersion?': type("'any' | 'ipv4' | 'ipv6'").describe(
              "IP address version (must be 'any', 'ipv4' or 'ipv6'). Applicable only if network supports IPv6. Default value is 'ipv4'.",
            ),
            protocol: type("'any' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', or 'any').",
            ),
            srcCidr: type('string').describe(
              "Source IP address (in IP or CIDR notation) or 'any'.",
            ),
            'srcPort?': type('string').describe(
              "Source port. Must be in the range  of 1-65535 or 'any'. Default is 'any'.",
            ),
            dstCidr: type('string').describe(
              "Destination IP address (in IP or CIDR notation) or 'any'.",
            ),
            'dstPort?': type('string').describe(
              "Destination port. Must be in the range of 1-65535 or 'any'. Default is 'any'.",
            ),
            'vlan?': type('string').describe(
              "Incoming traffic VLAN. Must be in the range of 1-4095 or 'any'. Default is 'any'.",
            ),
          }),
        )
          .array()
          .describe(
            'An ordered array of the access control list rules (not including the default rule). An empty array will clear the rules.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/accessPolicies',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/accessPolicies',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the access policy(max length 255)'),
        radiusServers: type(
          type({
            'serverId?': type('string').describe(
              'Unique ID of an existing Access Policy authentication server to copy',
            ),
            'organizationRadiusServerId?': type('string').describe(
              'Organization wide RADIUS server ID. Omit host, port and secret when this field is provided. If supplied, host and port must match the organization-wide server; secret is ignored',
            ),
            'host?': type('string').describe(
              'Public IP address or fully-qualified domain name of the RADIUS server',
            ),
            'port?': type('number.integer').describe(
              'Port that the RADIUS server listens on for access requests',
            ),
            'secret?': type('string').describe('RADIUS client shared secret'),
            'radsec?': type({
              enabled: type('boolean').describe(
                'Whether this RADIUS server assignment is configured to use RadSec',
              ),
            }).describe(
              'RadSec settings for this RADIUS server assignment. If omitted, a copied server preserves its current transport and a new server uses RADIUS over UDP',
            ),
          }),
        )
          .array()
          .describe(
            'List of RADIUS servers to require connecting devices to authenticate against before granting network access',
          ),
        'radius?': type({
          'criticalAuth?': type({
            'dataVlanId?': type('number.integer | null').describe(
              'VLAN that clients who use data will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
            ),
            'voiceVlanId?': type('number.integer | null').describe(
              'VLAN that clients who use voice will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
            ),
            'suspendPortBounce?': type('boolean').describe(
              'Disable port bounce when RADIUS servers are unreachable',
            ),
            'dataGroupPolicyId?': type('string | null').describe(
              'Group policy Number for data VLAN',
            ),
            'voiceGroupPolicyId?': type('string | null').describe(
              'Group policy Number for voice VLAN',
            ),
            'dataSgtId?': type('number.integer | null').describe(
              'Security Group Tag ID for data VLAN',
            ),
            'voiceSgtId?': type('number.integer | null').describe(
              'Security Group Tag ID for voice VLAN',
            ),
          }).describe(
            'Critical auth settings for when authentication is rejected by the RADIUS server',
          ),
          'failedAuthVlanId?': type('number.integer | null').describe(
            'VLAN that clients will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
          ),
          'failedAuthGroupPolicyId?': type('string | null').describe(
            'Group policy Number for failed authentication group policy',
          ),
          'failedAuthSgtId?': type('number.integer | null').describe(
            'Security Group Tag ID for failed authentication group policy',
          ),
          'reAuthenticationInterval?': type('number.integer | null').describe(
            'Re-authentication period in seconds. Will be null if hostMode is Multi-Auth',
          ),
          'cache?': type({
            'enabled?': type('boolean').describe(
              'Enable to cache authorization and authentication responses on the RADIUS server',
            ),
            'timeout?': type('number.integer').describe(
              'If RADIUS caching is enabled, this value dictates how long the cache will remain in the RADIUS server, in hours, to allow network access without authentication',
            ),
          }).describe('Object for RADIUS Cache Settings'),
          'authentication?': type({
            'mode?': type("'Closed' | 'Open' | null").describe(
              'Authentication mode of the policy  ( Open | Closed ) ',
            ),
          }).describe('Object for authentication mode settings'),
          'preAuthenticationGroupPolicyId?': type('string | null').describe(
            'Group policy Number for pre-authentication group policy',
          ),
        }).describe('Object for RADIUS Settings'),
        'guestPortBouncing?': type('boolean').describe(
          'If enabled, Meraki devices will periodically send access-request messages to these RADIUS servers',
        ),
        'radiusTestingEnabled?': type('boolean').describe(
          'If enabled, Meraki devices will periodically send access-request messages to these RADIUS servers',
        ),
        'radiusCoaSupportEnabled?': type('boolean').describe(
          'Change of authentication for RADIUS re-authentication and disconnection',
        ),
        radiusAccountingEnabled: type('boolean').describe(
          'Enable to send start, interim-update and stop messages to a configured RADIUS accounting server for tracking connected clients',
        ),
        'radiusAccountingServers?': type(
          type({
            'serverId?': type('string').describe(
              'Unique ID of an existing Access Policy accounting server to copy',
            ),
            'organizationRadiusServerId?': type('string').describe(
              'Organization wide RADIUS server ID. Omit host, port and secret when this field is provided. If supplied, host and port must match the organization-wide server; secret is ignored',
            ),
            'host?': type('string').describe(
              'Public IP address or fully-qualified domain name of the RADIUS accounting server',
            ),
            'port?': type('number.integer').describe(
              'Port that the RADIUS Accounting server listens on for access requests',
            ),
            'secret?': type('string').describe('RADIUS client shared secret'),
            'radsec?': type({
              enabled: type('boolean').describe(
                'Whether this RADIUS accounting server assignment is configured to use RadSec',
              ),
            }).describe(
              'RadSec settings for this RADIUS accounting server assignment. If omitted, a copied server preserves its current transport and a new server uses RADIUS over UDP',
            ),
          }),
        )
          .array()
          .describe(
            'List of RADIUS accounting servers to require connecting devices to authenticate against before granting network access',
          ),
        'radiusGroupAttribute?': type('string').describe(
          'Acceptable values are `""` for None, or `"11"` for Group Policies ACL',
        ),
        'hostMode?': type("'Multi-Auth' | 'Multi-Domain' | 'Multi-Host' | 'Single-Host'").describe(
          'Choose the Host Mode for the access policy.',
        ),
        'accessPolicyType?': type(
          "'802.1x' | 'Hybrid authentication' | 'MAC authentication bypass'",
        ).describe(
          "Access Type of the policy. Automatically 'Hybrid authentication' when hostMode is 'Multi-Domain'.",
        ),
        'increaseAccessSpeed?': type('boolean').describe(
          "Enabling this option will make switches execute 802.1X and MAC-bypass authentication simultaneously so that clients authenticate faster. Only required when accessPolicyType is 'Hybrid Authentication.",
        ),
        'guestVlanId?': type('number.integer | null').describe(
          'ID for the guest VLAN allow unauthorized devices access to limited network resources',
        ),
        'dot1x?': type({
          'controlDirection?': type("'both' | 'inbound' | null").describe(
            "Supports either 'both' or 'inbound'. Set to 'inbound' to allow unauthorized egress on the switchport. Set to 'both' to control both traffic directions with authorization. Defaults to 'both'",
          ),
        }).describe('802.1x Settings'),
        'voiceVlanClients?': type('boolean').describe(
          "CDP/LLDP capable voice clients will be able to use this VLAN. Automatically true when hostMode is 'Multi-Domain'.",
        ),
        'urlRedirectWalledGardenEnabled?': type('boolean').describe(
          'Enable to restrict access for clients to a specific set of IP addresses or hostnames prior to authentication',
        ),
        'urlRedirectWalledGardenRanges?': type('string[]').describe(
          'IP address ranges, in CIDR notation, to restrict access for clients to a specific set of IP addresses or hostnames prior to authentication',
        ),
        'guestGroupPolicyId?': type('string | null').describe(
          'Group policy Number for guest group policy',
        ),
        'guestSgtId?': type('number.integer | null').describe(
          'Security Group Tag ID for guest group policy',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    sValidator('param', type({ networkId: 'string', accessPolicyNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    sValidator('param', type({ networkId: 'string', accessPolicyNumber: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the access policy(max length 255)'),
        'radiusServers?': type(
          type({
            'serverId?': type('string').describe('Unique ID of the RADIUS server to update'),
            'organizationRadiusServerId?': type('string').describe(
              'Organization wide RADIUS server ID. Omit host, port and secret when this field is provided. If supplied, host and port must match the organization-wide server; secret is ignored',
            ),
            'host?': type('string').describe(
              'Public IP address or fully-qualified domain name of the RADIUS server',
            ),
            'port?': type('number.integer').describe(
              'Port that the RADIUS server listens on for access requests',
            ),
            'secret?': type('string').describe('RADIUS client shared secret'),
            'radsec?': type({
              enabled: type('boolean').describe(
                'Whether this RADIUS server assignment is configured to use RadSec',
              ),
            }).describe(
              'RadSec settings for this RADIUS server assignment. If omitted, an existing server preserves its current transport and a new server uses RADIUS over UDP',
            ),
          }),
        )
          .array()
          .describe(
            'List of RADIUS servers to require connecting devices to authenticate against before granting network access',
          ),
        'radius?': type({
          'criticalAuth?': type({
            'dataVlanId?': type('number.integer | null').describe(
              'VLAN that clients who use data will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
            ),
            'voiceVlanId?': type('number.integer | null').describe(
              'VLAN that clients who use voice will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
            ),
            'suspendPortBounce?': type('boolean').describe(
              'Disable port bounce when RADIUS servers are unreachable',
            ),
            'dataGroupPolicyId?': type('string | null').describe(
              'Group policy Number for data VLAN',
            ),
            'voiceGroupPolicyId?': type('string | null').describe(
              'Group policy Number for voice VLAN',
            ),
            'dataSgtId?': type('number.integer | null').describe(
              'Security Group Tag ID for data VLAN',
            ),
            'voiceSgtId?': type('number.integer | null').describe(
              'Security Group Tag ID for voice VLAN',
            ),
          }).describe(
            'Critical auth settings for when authentication is rejected by the RADIUS server',
          ),
          'failedAuthVlanId?': type('number.integer | null').describe(
            'VLAN that clients will be placed on when RADIUS authentication fails. Will be null if hostMode is Multi-Auth',
          ),
          'failedAuthGroupPolicyId?': type('string | null').describe(
            'Group policy Number for failed authentication group policy',
          ),
          'failedAuthSgtId?': type('number.integer | null').describe(
            'Security Group Tag ID for failed authentication group policy',
          ),
          'reAuthenticationInterval?': type('number.integer | null').describe(
            'Re-authentication period in seconds. Will be null if hostMode is Multi-Auth',
          ),
          'cache?': type({
            'enabled?': type('boolean').describe(
              'Enable to cache authorization and authentication responses on the RADIUS server',
            ),
            'timeout?': type('number.integer').describe(
              'If RADIUS caching is enabled, this value dictates how long the cache will remain in the RADIUS server, in hours, to allow network access without authentication',
            ),
          }).describe('Object for RADIUS Cache Settings'),
          'authentication?': type({
            'mode?': type("'Closed' | 'Open' | null").describe(
              'Authentication mode of the policy  ( Open | Closed ) ',
            ),
          }).describe('Object for authentication mode settings'),
          'preAuthenticationGroupPolicyId?': type('string | null').describe(
            'Group policy Number for pre-authentication group policy',
          ),
        }).describe('Object for RADIUS Settings'),
        'guestPortBouncing?': type('boolean').describe(
          'If enabled, Meraki devices will periodically send access-request messages to these RADIUS servers',
        ),
        'radiusTestingEnabled?': type('boolean').describe(
          'If enabled, Meraki devices will periodically send access-request messages to these RADIUS servers',
        ),
        'radiusCoaSupportEnabled?': type('boolean').describe(
          'Change of authentication for RADIUS re-authentication and disconnection',
        ),
        'radiusAccountingEnabled?': type('boolean').describe(
          'Enable to send start, interim-update and stop messages to a configured RADIUS accounting server for tracking connected clients',
        ),
        'radiusAccountingServers?': type(
          type({
            'serverId?': type('string').describe(
              'Unique ID of the RADIUS accounting server to update',
            ),
            'organizationRadiusServerId?': type('string').describe(
              'Organization wide RADIUS server ID. Omit host, port and secret when this field is provided. If supplied, host and port must match the organization-wide server; secret is ignored',
            ),
            'host?': type('string').describe(
              'Public IP address or fully-qualified domain name of the RADIUS accounting server',
            ),
            'port?': type('number.integer').describe(
              'Port that the RADIUS Accounting server listens on for access requests',
            ),
            'secret?': type('string').describe('RADIUS client shared secret'),
            'radsec?': type({
              enabled: type('boolean').describe(
                'Whether this RADIUS accounting server assignment is configured to use RadSec',
              ),
            }).describe(
              'RadSec settings for this RADIUS accounting server assignment. If omitted, an existing server preserves its current transport and a new server uses RADIUS over UDP',
            ),
          }),
        )
          .array()
          .describe(
            'List of RADIUS accounting servers to require connecting devices to authenticate against before granting network access',
          ),
        'radiusGroupAttribute?': type('string').describe(
          'Acceptable values are `""` for None, or `"11"` for Group Policies ACL',
        ),
        'hostMode?': type("'Multi-Auth' | 'Multi-Domain' | 'Multi-Host' | 'Single-Host'").describe(
          'Choose the Host Mode for the access policy.',
        ),
        'accessPolicyType?': type(
          "'802.1x' | 'Hybrid authentication' | 'MAC authentication bypass'",
        ).describe(
          "Access Type of the policy. Automatically 'Hybrid authentication' when hostMode is 'Multi-Domain'.",
        ),
        'increaseAccessSpeed?': type('boolean').describe(
          "Enabling this option will make switches execute 802.1X and MAC-bypass authentication simultaneously so that clients authenticate faster. Only required when accessPolicyType is 'Hybrid Authentication.",
        ),
        'guestVlanId?': type('number.integer | null').describe(
          'ID for the guest VLAN allow unauthorized devices access to limited network resources',
        ),
        'dot1x?': type({
          'controlDirection?': type("'both' | 'inbound' | null").describe(
            "Supports either 'both' or 'inbound'. Set to 'inbound' to allow unauthorized egress on the switchport. Set to 'both' to control both traffic directions with authorization. Defaults to 'both'",
          ),
        }).describe('802.1x Settings'),
        'voiceVlanClients?': type('boolean').describe(
          "CDP/LLDP capable voice clients will be able to use this VLAN. Automatically true when hostMode is 'Multi-Domain'.",
        ),
        'urlRedirectWalledGardenEnabled?': type('boolean').describe(
          'Enable to restrict access for clients to a specific set of IP addresses or hostnames prior to authentication',
        ),
        'urlRedirectWalledGardenRanges?': type('string[]').describe(
          'IP address ranges, in CIDR notation, to restrict access for clients to a specific set of IP addresses or hostnames prior to authentication',
        ),
        'guestGroupPolicyId?': type('string | null').describe(
          'Group policy Number for guest group policy',
        ),
        'guestSgtId?': type('number.integer | null').describe(
          'Security Group Tag ID for guest group policy',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    sValidator('param', type({ networkId: 'string', accessPolicyNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/alternateManagementInterface',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/alternateManagementInterface',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'Boolean value to enable or disable AMI configuration. If enabled, VLAN and protocols must be set',
        ),
        'vlanId?': type('number.integer').describe(
          'Alternate management VLAN, must be between 1 and 4094',
        ),
        'protocols?': type("'radius' | 'snmp' | 'syslog'")
          .array()
          .describe("Can be one or more of the following values: 'radius', 'snmp' or 'syslog'"),
        'switches?': type(
          type({
            serial: type('string').describe('Switch serial number'),
            alternateManagementIp: type('string').describe(
              'Switch alternative management IP. To remove a prior IP setting, provide an empty string',
            ),
            'subnetMask?': type('string').describe(
              'Switch subnet mask in IP format. Required for some switch models when configuring a static alternate management IP',
            ),
            'gateway?': type('string').describe(
              'Switch gateway in IP format. Required for some switch models when configuring a static alternate management IP',
            ),
          }),
        )
          .array()
          .describe(
            "Array of switch serial number and IP assignment. If parameter is present, it cannot have empty body. Note: switches parameter is not applicable for template networks, in other words, do not put 'switches' in the body when updating template networks. Also, an empty 'switches' array will remove all previous assignments",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dhcp/v4/servers/seen',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/dhcpServerPolicy',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'alerts?': type({
          'email?': type({
            'enabled?': type('boolean').describe(
              'When enabled, send an email if a new DHCP server is seen. Default value is false.',
            ),
          }).describe('Email alert settings for DHCP servers'),
        }).describe('Alert settings for DHCP servers'),
        'defaultPolicy?': type("'allow' | 'block'").describe(
          "'allow' or 'block' new DHCP servers. Default value is 'allow'.",
        ),
        'allowedServers?': type('string[]').describe(
          'List the MAC addresses of DHCP servers to permit on the network when defaultPolicy is set to block. An empty array will clear the entries.',
        ),
        'blockedServers?': type('string[]').describe(
          'List the MAC addresses of DHCP servers to block on the network when defaultPolicy is set to allow. An empty array will clear the entries.',
        ),
        'arpInspection?': type({
          'enabled?': type('boolean').describe(
            'Enable or disable Dynamic ARP Inspection on the network. Default value is false.',
          ),
        }).describe('Dynamic ARP Inspection settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        mac: type('string').describe('The mac address of the trusted server being added'),
        vlan: type('number.integer').describe(
          'The VLAN of the trusted server being added. It must be between 1 and 4094',
        ),
        ipv4: type({
          address: type('string').describe('The IPv4 address of the trusted server being added'),
        }).describe('The IPv4 attributes of the trusted server being added'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers/:trustedServerId',
    sValidator('param', type({ networkId: 'string', trustedServerId: 'string' })),
    sValidator(
      'json',
      type({
        'mac?': type('string').describe('The updated mac address of the trusted server'),
        'vlan?': type('number.integer').describe(
          'The updated VLAN of the trusted server. It must be between 1 and 4094',
        ),
        'ipv4?': type({
          'address?': type('string').describe('The updated IPv4 address of the trusted server'),
        }).describe('The updated IPv4 attributes of the trusted server'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers/:trustedServerId',
    sValidator('param', type({ networkId: 'string', trustedServerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/warnings/byDevice',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/dscpToCosMappings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/dscpToCosMappings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        mappings: type(
          type({
            dscp: type('number.integer').describe(
              'The Differentiated Services Code Point (DSCP) tag in the IP header that will be mapped to a particular Class-of-Service (CoS) queue. Value can be in the range of 0 to 63 inclusive.',
            ),
            cos: type('number.integer').describe(
              'The actual layer-2 CoS queue the DSCP value is mapped to. These are not bits set on outgoing frames. Value can be in the range of 0 to 5 inclusive.',
            ),
            'title?': type('string').describe('Label for the mapping (optional).'),
          }),
        )
          .array()
          .describe(
            'An array of DSCP to CoS mappings. An empty array will reset the mappings to default.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/linkAggregations',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/linkAggregations',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'switchPorts?': type(
          type({
            serial: type('string').describe('Serial number of the switch.'),
            portId: type('string').describe(
              'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            ),
          }),
        )
          .array()
          .describe(
            'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        'switchProfilePorts?': type(
          type({
            profile: type('string').describe('Profile identifier.'),
            portId: type('string').describe(
              'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            ),
          }),
        )
          .array()
          .describe(
            'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    sValidator('param', type({ networkId: 'string', linkAggregationId: 'string' })),
    sValidator(
      'json',
      type({
        'switchPorts?': type(
          type({
            serial: type('string').describe('Serial number of the switch.'),
            portId: type('string').describe(
              'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            ),
          }),
        )
          .array()
          .describe(
            'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        'switchProfilePorts?': type(
          type({
            profile: type('string').describe('Profile identifier.'),
            portId: type('string').describe(
              'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            ),
          }),
        )
          .array()
          .describe(
            'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    sValidator('param', type({ networkId: 'string', linkAggregationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/mtu',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/mtu',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'defaultMtuSize?': type('number.integer').describe(
          'MTU size for the entire network. Default value is 9578.',
        ),
        'overrides?': type(
          type({
            'switches?': type('string[]').describe(
              'List of switch serials. Applicable only for switch network.',
            ),
            'switchProfiles?': type('string[]').describe(
              'List of switch template IDs. Applicable only for template network.',
            ),
            mtuSize: type('number.integer').describe(
              'MTU size for the switches or switch templates.',
            ),
          }),
        )
          .array()
          .describe(
            'Override MTU size for individual switches or switch templates. An empty array will clear overrides.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/portSchedules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/portSchedules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name for your port schedule. Required'),
        'portSchedule?': type({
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
        }).describe(
          "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    sValidator('param', type({ networkId: 'string', portScheduleId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name for your port schedule.'),
        'portSchedule?': type({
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
        }).describe(
          "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    sValidator('param', type({ networkId: 'string', portScheduleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/qosRules',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/qosRules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        vlan: type('number.integer | null').describe(
          'The VLAN of the incoming packet. A null value will match any VLAN.',
        ),
        'protocol?': type("'ANY' | 'TCP' | 'UDP'").describe(
          'The protocol of the incoming packet. Default value is "ANY"',
        ),
        'srcPort?': type('number.integer | null').describe(
          'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        ),
        'srcPortRange?': type('string').describe(
          'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP.',
        ),
        'dstPort?': type('number.integer | null').describe(
          'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        ),
        'dstPortRange?': type('string').describe(
          'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP.',
        ),
        'dscp?': type('number.integer').describe(
          'DSCP tag for the incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/qosRules/order',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/qosRules/order',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        ruleIds: type('string[]').describe(
          'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    sValidator('param', type({ networkId: 'string', qosRuleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    sValidator('param', type({ networkId: 'string', qosRuleId: 'string' })),
    sValidator(
      'json',
      type({
        'vlan?': type('number.integer | null').describe(
          'The VLAN of the incoming packet. A null value will match any VLAN.',
        ),
        'protocol?': type("'ANY' | 'TCP' | 'UDP'").describe(
          'The protocol of the incoming packet. Default value is "ANY"',
        ),
        'srcPort?': type('number.integer | null').describe(
          'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        ),
        'srcPortRange?': type('string').describe(
          'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP.',
        ),
        'dstPort?': type('number.integer | null').describe(
          'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        ),
        'dstPortRange?': type('string').describe(
          'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP.',
        ),
        'dscp?': type('number.integer').describe(
          'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    sValidator('param', type({ networkId: 'string', qosRuleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/routing/multicast',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/routing/multicast',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'defaultSettings?': type({
          igmpSnoopingEnabled: type('boolean').describe('IGMP snooping setting for entire network'),
          floodUnknownMulticastTrafficEnabled: type('boolean').describe(
            'Flood unknown multicast traffic setting for entire network',
          ),
        }).describe(
          'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
        ),
        'overrides?': type(
          type({
            'switchProfiles?': type('string[]').describe(
              'List of switch templates ids for template network',
            ),
            'switches?': type('string[]').describe(
              'List of switch serials for non-template network',
            ),
            'stacks?': type('string[]').describe(
              'List of switch stack ids for non-template network',
            ),
            igmpSnoopingEnabled: type('boolean').describe(
              'IGMP snooping setting for switches, switch stacks or switch templates',
            ),
            floodUnknownMulticastTrafficEnabled: type('boolean').describe(
              'Flood unknown multicast traffic setting for switches, switch stacks or switch templates',
            ),
          }),
        )
          .array()
          .describe(
            'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        interfaceIp: type('string').describe(
          'The IP address of the interface where the RP needs to be created.',
        ),
        multicastGroup: type('string').describe("'Any', or the IP address of a multicast group"),
        'vrf?': type({ 'name?': type('string').describe('The name of the VRF') }).describe(
          'The VRF with PIM enabled L3 interface',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    sValidator('param', type({ networkId: 'string', rendezvousPointId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    sValidator('param', type({ networkId: 'string', rendezvousPointId: 'string' })),
    sValidator(
      'json',
      type({
        interfaceIp: type('string').describe(
          'The IP address of the interface where the RP needs to be created.',
        ),
        multicastGroup: type('string').describe("'Any', or the IP address of a multicast group"),
        'vrf?': type({ 'name?': type('string').describe('The name of the VRF') }).describe(
          'The VRF with PIM enabled L3 interface',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    sValidator('param', type({ networkId: 'string', rendezvousPointId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/routing/ospf',
    sValidator('param', type({ networkId: 'string' })),
    sValidator('query', type({ 'vrf?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/routing/ospf',
    sValidator('param', type({ networkId: 'string' })),
    sValidator('query', type({ 'vrf?': 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'Boolean value to enable or disable OSPF routing. OSPF routing is disabled by default.',
        ),
        'helloTimerInSeconds?': type('number.integer').describe(
          'Time interval in seconds at which hello packet will be sent to OSPF neighbors to maintain connectivity. Value must be between 1 and 255. Default is 10 seconds.',
        ),
        'deadTimerInSeconds?': type('number.integer').describe(
          'Time interval to determine when the peer will be declared inactive/dead. Value must be between 1 and 65535',
        ),
        'areas?': type(
          type({
            areaId: type('string').describe('OSPF area ID'),
            areaName: type('string').describe('Name of the OSPF area'),
            areaType: type("'normal' | 'nssa' | 'stub'").describe(
              'Area types in OSPF. Must be one of: ["normal", "stub", "nssa"]',
            ),
          }),
        )
          .array()
          .describe('OSPF areas'),
        'v3?': type({
          'enabled?': type('boolean').describe(
            'Boolean value to enable or disable V3 OSPF routing. OSPF V3 routing is disabled by default.',
          ),
          'helloTimerInSeconds?': type('number.integer').describe(
            'Time interval in seconds at which hello packet will be sent to OSPF neighbors to maintain connectivity. Value must be between 1 and 255. Default is 10 seconds.',
          ),
          'deadTimerInSeconds?': type('number.integer').describe(
            'Time interval to determine when the peer will be declared inactive/dead. Value must be between 1 and 65535',
          ),
          'areas?': type(
            type({
              areaId: type('string').describe('OSPF area ID'),
              areaName: type('string').describe('Name of the OSPF area'),
              areaType: type("'normal' | 'nssa' | 'stub'").describe(
                'Area types in OSPF. Must be one of: ["normal", "stub", "nssa"]',
              ),
            }),
          )
            .array()
            .describe('OSPF v3 areas'),
        }).describe('OSPF v3 configuration'),
        'md5AuthenticationEnabled?': type('boolean').describe(
          'Boolean value to enable or disable MD5 authentication. MD5 authentication is disabled by default.',
        ),
        'md5AuthenticationKey?': type({
          'id?': type('number.integer').describe(
            'MD5 authentication key index. Key index must be between 1 to 255',
          ),
          'passphrase?': type('string').describe('MD5 authentication passphrase'),
        }).describe(
          'MD5 authentication credentials. This param is only relevant if md5AuthenticationEnabled is true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/settings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'vlan?': type('number.integer').describe('Management VLAN'),
        'useCombinedPower?': type('boolean').describe(
          'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
        ),
        'powerExceptions?': type(
          type({
            serial: type('string').describe('Serial number of the switch'),
            powerType: type("'combined' | 'redundant' | 'useNetworkSetting'").describe(
              'Per switch exception (combined, redundant, useNetworkSetting)',
            ),
          }),
        )
          .array()
          .describe('Exceptions on a per switch basis to "useCombinedPower"'),
        'uplinkClientSampling?': type({
          enabled: type('boolean').describe('Enable uplink client sampling'),
        }).describe('Uplink client sampling'),
        'macBlocklist?': type({
          enabled: type('boolean').describe('Enable MAC blocklist'),
        }).describe('MAC blocklist'),
        'clientTracking?': type({
          'deviceConfigMode?': type({}).describe('Device Config mode settings.'),
        }).describe('Client tracking settings.'),
        'portChannelFallback?': type('boolean').describe('Port channel fallback'),
        'uplinkSelection?': type({
          failback: type({
            enabled: type('boolean').describe('Enable preferred uplink failback.'),
          }).describe(
            'If a preferred uplink ever goes offline, we will periodically reattempt it.',
          ),
          candidates: type("'all' | 'designated'").describe(
            "'all' lets devices try any potential interface. 'designated' restricts to specified candidates (configured via the Routing & DHCP page).",
          ),
        }).describe('Settings related to uplink selection on IOS-XE switches.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the new stack'),
        serials: type('string[]').describe(
          'An array of switch serials to be added into the new stack',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the switch stack'),
        'members?': type(
          type({
            serial: type('string').describe('Serial number of a switch to include in the stack'),
          }),
        )
          .array()
          .describe(
            'The complete list of switches that should be in the stack. Minimum 2 and maximum 8 members. Omitting this field leaves stack membership unchanged.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/add',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    sValidator(
      'json',
      type({ serial: type('string').describe('The serial of the switch to be added') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/remove',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    sValidator(
      'json',
      type({ serial: type('string').describe('The serial of the switch to be removed') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    sValidator(
      'query',
      type({
        'mode?': "'loopback' | 'oob_management' | 'routed' | 'vlan'",
        'protocol?': "'ipv4' | 'ipv6'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'A friendly name or description for the interface or VLAN (max length 128 characters).',
        ),
        'mode?': type("'loopback' | 'oob_management' | 'routed' | 'vlan'").describe(
          "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
        ),
        'subnet?': type('string | null').describe(
          'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
        ),
        'switchPortId?': type('string | null').describe(
          'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
        ),
        'interfaceIp?': type('string | null').describe(
          'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
        ),
        'mtu?': type('number.integer | null').describe(
          'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
        ),
        'multicastRouting?': type("'IGMP snooping querier' | 'disabled' | 'enabled'").describe(
          "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
        ),
        'vlanId?': type('number.integer | null').describe(
          'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
        ),
        'defaultGateway?': type('string').describe(
          "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
        ),
        'ospfSettings?': type({
          'area?': type('string').describe(
            "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
          ),
          'cost?': type('number.integer').describe(
            'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
          ),
          'isPassiveEnabled?': type('boolean').describe(
            'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
          ),
          'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPF network type'),
        }).describe('The OSPF routing settings of the interface.'),
        'ipv6?': type({
          'assignmentMode?': type('string | null').describe(
            "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
          ),
          'prefix?': type('string | null').describe(
            'The IPv6 prefix of the interface. Required if IPv6 object is included.',
          ),
          'address?': type('string | null').describe(
            "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
          ),
          'gateway?': type('string').describe(
            'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
          ),
        }).describe('The IPv6 settings of the interface.'),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this interface belongs to.'),
        }).describe('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
        'loopback?': type({}).describe('The loopback settings of the interface.'),
        'bidirectionalForwardingDetection?': type({
          'enabled?': type('boolean').describe('Whether BFD is enabled on the L3 interface.'),
          'intervalInterface?': type({
            'msecs?': type('number.integer | null').describe(
              'BFD transmit interval in milliseconds.',
            ),
            'minRx?': type('number.integer | null').describe(
              'Minimum BFD receive interval in milliseconds.',
            ),
            'multiplier?': type('number.integer | null').describe('BFD detection multiplier.'),
          }).describe('BFD interval configuration for the L3 interface.'),
        }).describe('BFD configuration for the L3 interface.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      type({ networkId: 'string', switchStackId: 'string', interfaceId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      type({ networkId: 'string', switchStackId: 'string', interfaceId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          'A friendly name or description for the interface or VLAN (max length 128 characters).',
        ),
        'subnet?': type('string | null').describe(
          'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
        ),
        'switchPortId?': type('string | null').describe(
          'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
        ),
        'interfaceIp?': type('string | null').describe(
          'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
        ),
        'mtu?': type('number.integer | null').describe(
          'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
        ),
        'multicastRouting?': type("'IGMP snooping querier' | 'disabled' | 'enabled'").describe(
          "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
        ),
        'vlanId?': type('number.integer | null').describe(
          'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
        ),
        'defaultGateway?': type('string').describe(
          "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
        ),
        'ospfSettings?': type({
          'area?': type('string').describe(
            "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
          ),
          'cost?': type('number.integer').describe(
            'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
          ),
          'isPassiveEnabled?': type('boolean').describe(
            'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
          ),
          'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPF network type'),
        }).describe('The OSPF routing settings of the interface.'),
        'ipv6?': type({
          'assignmentMode?': type('string | null').describe(
            "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
          ),
          'prefix?': type('string | null').describe(
            'The IPv6 prefix of the interface. Required if IPv6 object is included.',
          ),
          'address?': type('string | null').describe(
            "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
          ),
          'gateway?': type('string').describe(
            'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
          ),
        }).describe('The IPv6 settings of the interface.'),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this interface belongs to.'),
        }).describe('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
        'loopback?': type({}).describe('The loopback settings of the interface.'),
        'bidirectionalForwardingDetection?': type({
          'enabled?': type('boolean').describe('Whether BFD is enabled on the L3 interface.'),
          'intervalInterface?': type({
            'msecs?': type('number.integer | null').describe(
              'BFD transmit interval in milliseconds.',
            ),
            'minRx?': type('number.integer | null').describe(
              'Minimum BFD receive interval in milliseconds.',
            ),
            'multiplier?': type('number.integer | null').describe('BFD detection multiplier.'),
          }).describe('BFD interval configuration for the L3 interface.'),
        }).describe('BFD configuration for the L3 interface.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      type({ networkId: 'string', switchStackId: 'string', interfaceId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId/dhcp',
    sValidator(
      'param',
      type({ networkId: 'string', switchStackId: 'string', interfaceId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId/dhcp',
    sValidator(
      'param',
      type({ networkId: 'string', switchStackId: 'string', interfaceId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'dhcpMode?': type("'dhcpDisabled' | 'dhcpRelay' | 'dhcpServer'").describe(
          "The DHCP mode options for the switch stack interface\n        ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
        ),
        'dhcpRelayServerIps?': type('string[]').describe(
          'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
        ),
        'dhcpLeaseTime?': type(
          "'1 day' | '1 hour' | '1 week' | '12 hours' | '30 minutes' | '4 hours'",
        ).describe(
          "The DHCP lease time config for the dhcp server running on switch stack interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
        ),
        'dnsNameserversOption?': type("'custom' | 'googlePublicDns' | 'openDns'").describe(
          "The DHCP name server option for the dhcp server running on the switch stack interface\n        ('googlePublicDns', 'openDns' or 'custom')",
        ),
        'dnsCustomNameservers?': type('string[]').describe(
          "The DHCP name server IPs when DHCP name server option is '\n        custom'",
        ),
        'bootOptionsEnabled?': type('boolean').describe(
          'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        stack interface',
        ),
        'bootNextServer?': type('string').describe(
          'The PXE boot server IP for the DHCP server running on the switch stack interface',
        ),
        'bootFileName?': type('string').describe(
          'The PXE boot server file name for the DHCP server running on the switch stack interface',
        ),
        'dhcpOptions?': type(
          type({
            code: type('string').describe(
              'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
            ),
            type: type("'hex' | 'integer' | 'ip' | 'text'").describe(
              "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
            ),
            value: type('string').describe('The value of the DHCP option'),
          }),
        )
          .array()
          .describe(
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the\n        switch stack interface',
          ),
        'reservedIpRanges?': type(
          type({
            start: type('string').describe('The starting IP address of the reserved IP range'),
            end: type('string').describe('The ending IP address of the reserved IP range'),
            'comment?': type('string').describe('The comment for the reserved IP range'),
          }),
        )
          .array()
          .describe(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        'fixedIpAssignments?': type(
          type({
            name: type('string').describe('The name of the client which has fixed IP address'),
            mac: type('string').describe(
              'The MAC address of the client which has fixed IP address',
            ),
            ip: type('string').describe(
              'The IP address of the client which has fixed IP address assigned to it',
            ),
          }),
        )
          .array()
          .describe(
            'Array of DHCP fixed IP assignments for the DHCP server running on the switch stack interface',
          ),
        'dhcpDefaultRouterIps?': type('string').describe(
          'The DHCP default router IPs for the DHCP server running on the switch stack interface',
        ),
        'dhcpDomainName?': type('string | null').describe(
          'The DHCP domain name for the DHCP server running on the switch stack interface',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes',
    sValidator('param', type({ networkId: 'string', switchStackId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name or description for layer 3 static route'),
        subnet: type('string').describe(
          'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
        nextHopIp: type('string').describe(
          'IP address of the next hop device to which the device sends its traffic for the subnet',
        ),
        'advertiseViaOspfEnabled?': type('boolean').describe(
          'Option to advertise static route via OSPF',
        ),
        'preferOverOspfRoutesEnabled?': type('boolean').describe(
          'Option to prefer static route over OSPF routes',
        ),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this static route belongs to'),
          'leakRouteToDefaultVrf?': type('boolean').describe(
            'Whether or not next-hop IP is reachable via default VRF',
          ),
        }).describe('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      type({ networkId: 'string', switchStackId: 'string', staticRouteId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      type({ networkId: 'string', switchStackId: 'string', staticRouteId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name or description for layer 3 static route'),
        'subnet?': type('string').describe(
          'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
        'nextHopIp?': type('string').describe(
          'IP address of the next hop device to which the device sends its traffic for the subnet',
        ),
        'managementNextHop?': type('string | null').describe(
          'Optional fallback IP address for management traffic',
        ),
        'advertiseViaOspfEnabled?': type('boolean').describe(
          'Option to advertise static route via OSPF',
        ),
        'preferOverOspfRoutesEnabled?': type('boolean').describe(
          'Option to prefer static route over OSPF routes',
        ),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this static route belongs to'),
          'leakRouteToDefaultVrf?': type('boolean').describe(
            'Whether or not next-hop IP is reachable via default VRF',
          ),
        }).describe('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      type({ networkId: 'string', switchStackId: 'string', staticRouteId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stormControl',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stormControl',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'broadcastThreshold?': type('number.integer').describe(
          'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
        ),
        'multicastThreshold?': type('number.integer').describe(
          'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
        ),
        'unknownUnicastThreshold?': type('number.integer').describe(
          'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
        ),
        'treatTheseTrafficTypesAsOneThreshold?': type('string[]').describe('Grouped traffic types'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/switch/stp',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/switch/stp',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'rstpEnabled?': type('boolean').describe('The spanning tree protocol status in network'),
        'stpBridgePriority?': type(
          type({
            'switchProfiles?': type('string[]').describe('List of switch template IDs'),
            'switches?': type('string[]').describe('List of switch serial numbers'),
            'stacks?': type('string[]').describe('List of stack IDs'),
            stpPriority: type('number.integer').describe(
              'STP priority for switch, stacks, or switch templates',
            ),
          }),
        )
          .array()
          .describe(
            'STP bridge priority for switches/stacks or switch templates. An empty array will clear the STP bridge priority settings.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/syslogServers',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/syslogServers',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        servers: type(
          type({
            host: type('string').describe('The IP address or FQDN of the syslog server'),
            port: type('number.integer').describe('The port of the syslog server'),
            roles: type('string[]').describe(
              "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
            ),
          }),
        )
          .array()
          .describe('A list of the syslog servers for this network'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/topology/linkLayer',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/traffic',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2592000),
          ),
        'deviceType?': "'appliance' | 'combined' | 'switch' | 'wireless'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/trafficAnalysis',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/trafficAnalysis',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'mode?': type("'basic' | 'detailed' | 'disabled'").describe(
          "    The traffic analysis mode for the network. Can be one of 'disabled' (do not collect traffic types),\n    'basic' (collect generic traffic categories), or 'detailed' (collect destination hostnames).\n",
        ),
        'customPieChartItems?': type(
          type({
            name: type('string').describe('The name of the custom pie chart item.'),
            type: type("'host' | 'ipRange' | 'port'").describe(
              "    The signature type for the custom pie chart item. Can be one of 'host', 'port' or 'ipRange'.\n",
            ),
            value: type('string').describe(
              '    The value of the custom pie chart item. Valid syntax depends on the signature type of the chart item\n    (see sample request/response for more details).\n',
            ),
          }),
        )
          .array()
          .describe('The list of items that make up the custom pie chart for traffic reporting.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/trafficShaping/applicationCategories',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/trafficShaping/dscpTaggingOptions',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/unbind',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'retainConfigs?': type('boolean').describe(
          'Optional boolean to retain all the current configs given by the template.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlanProfiles',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/vlanProfiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Name of the profile, string length must be from 1 to 255 characters',
        ),
        'activeVlans?': type('string').describe(
          'The active VLANs for the VLAN profile. Only applicable to trunk ports. The given range must be inclusive of all named VLANs.',
        ),
        vlanNames: type(
          type({
            name: type('string').describe(
              'Name of the VLAN, string length must be from 1 to 32 characters',
            ),
            vlanId: type('string').describe('VLAN ID'),
            'adaptivePolicyGroup?': type({
              'id?': type('string').describe('Adaptive Policy Group ID'),
            }).describe('Adaptive Policy Group assigned to Vlan ID'),
          }),
        )
          .array()
          .describe('An array of named VLANs'),
        vlanGroups: type(
          type({
            name: type('string').describe(
              'Name of the VLAN, string length must be from 1 to 32 characters',
            ),
            vlanIds: type('string').describe('Comma-separated VLAN IDs or ID ranges'),
          }),
        )
          .array()
          .describe('An array of VLAN groups'),
        iname: type('string').describe('IName of the profile'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlanProfiles/assignments/byDevice',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'switch' | 'wireless'").array(),
        ),
        'stackIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/vlanProfiles/assignments/reassign',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'vlanProfile?': type({
          iname: type('string').describe('IName of the VLAN Profile'),
        }).describe('The VLAN Profile'),
        serials: type('string[]').describe('Array of Device Serials'),
        stackIds: type('string[]').describe('Array of Switch Stack IDs'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/vlanProfiles/:iname',
    sValidator('param', type({ networkId: 'string', iname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/vlanProfiles/:iname',
    sValidator('param', type({ networkId: 'string', iname: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Name of the profile, string length must be from 1 to 255 characters',
        ),
        'activeVlans?': type('string').describe(
          'The active VLANs for the VLAN profile. Only applicable to trunk ports. The given range must be inclusive of all named VLANs.',
        ),
        vlanNames: type(
          type({
            name: type('string').describe(
              'Name of the VLAN, string length must be from 1 to 32 characters',
            ),
            vlanId: type('string').describe('VLAN ID'),
            'adaptivePolicyGroup?': type({
              'id?': type('string').describe('Adaptive Policy Group ID'),
            }).describe('Adaptive Policy Group assigned to Vlan ID'),
          }),
        )
          .array()
          .describe('An array of named VLANs'),
        vlanGroups: type(
          type({
            name: type('string').describe(
              'Name of the VLAN, string length must be from 1 to 32 characters',
            ),
            vlanIds: type('string').describe('Comma-separated VLAN IDs or ID ranges'),
          }),
        )
          .array()
          .describe('An array of VLAN groups'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/vlanProfiles/:iname',
    sValidator('param', type({ networkId: 'string', iname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/httpServers',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/webhooks/httpServers',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('A name for easy reference to the HTTP server'),
        url: type('string').describe('The URL of the HTTP server. Once set, cannot be updated.'),
        'sharedSecret?': type('string').describe(
          'A shared secret that will be included in POSTs sent to the HTTP server. This secret can be used to verify that the request was sent by Meraki.',
        ),
        'payloadTemplate?': type({
          'payloadTemplateId?': type('string').describe(
            "The ID of the payload template. Defaults to 'wpt_00001' for the Meraki template. For Meraki-included templates: for the Webex (included) template use 'wpt_00002'; for the Slack (included) template use 'wpt_00003'; for the Microsoft Teams (included) template use 'wpt_00004'; for the ServiceNow (included) template use 'wpt_00006'; for the PagerDuty (included) template use 'wpt_00007'; for the Push (included) template use 'wpt_00008'",
          ),
          'name?': type('string').describe('The name of the payload template.'),
        }).describe('The payload template to use when posting data to the HTTP server.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    sValidator('param', type({ networkId: 'string', httpServerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    sValidator('param', type({ networkId: 'string', httpServerId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('A name for easy reference to the HTTP server'),
        'sharedSecret?': type('string').describe(
          'A shared secret that will be included in POSTs sent to the HTTP server. This secret can be used to verify that the request was sent by Meraki.',
        ),
        'payloadTemplate?': type({
          'payloadTemplateId?': type('string').describe(
            "The ID of the payload template. Defaults to 'wpt_00001' for the Meraki template. For Meraki-included templates: for the Webex (included) template use 'wpt_00002'; for the Slack (included) template use 'wpt_00003'; for the Microsoft Teams (included) template use 'wpt_00004'; for the ServiceNow (included) template use 'wpt_00006'; for the PagerDuty (included) template use 'wpt_00007'; for the Push (included) template use 'wpt_00008'",
          ),
        }).describe('The payload template to use when posting data to the HTTP server.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    sValidator('param', type({ networkId: 'string', httpServerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/payloadTemplates',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/webhooks/payloadTemplates',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the new template'),
        'body?': type('string').describe(
          'The liquid template used for the body of the webhook message. Either `body` or `bodyFile` must be specified.',
        ),
        'headers?': type(
          type(
            type({
              'name?': type('string').describe('The name of the header template'),
              'template?': type('string').describe('The liquid template for the headers'),
            }),
          ).array(),
        )
          .or('null')
          .describe('The liquid template used with the webhook headers.'),
        'bodyFile?': type('string').describe(
          'A Base64 encoded file containing liquid template used for the body of the webhook message. Either `body` or `bodyFile` must be specified.',
        ),
        'headersFile?': type('string').describe(
          'A Base64 encoded file containing the liquid template used with the webhook headers.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    sValidator('param', type({ networkId: 'string', payloadTemplateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    sValidator('param', type({ networkId: 'string', payloadTemplateId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the template'),
        'body?': type('string').describe(
          'The liquid template used for the body of the webhook message.',
        ),
        'headers?': type(
          type(
            type({
              'name?': type('string').describe('The name of the header template'),
              'template?': type('string').describe('The liquid template for the headers'),
            }),
          ).array(),
        )
          .or('null')
          .describe('The liquid template used with the webhook headers.'),
        'bodyFile?': type('string').describe(
          'A file containing liquid template used for the body of the webhook message.',
        ),
        'headersFile?': type('string').describe(
          'A file containing the liquid template used with the webhook headers.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    sValidator('param', type({ networkId: 'string', payloadTemplateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/webhooks/webhookTests',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        url: type('string').describe('The URL where the test webhook will be sent'),
        'sharedSecret?': type('string').describe(
          "The shared secret the test webhook will send. Optional. Defaults to HTTP server's shared secret. Otherwise, defaults to an empty string.",
        ),
        'payloadTemplateId?': type('string').describe(
          "The ID of the payload template of the test webhook. Defaults to the HTTP server's template ID if one exists for the given URL, or Generic template ID otherwise",
        ),
        'payloadTemplateName?': type('string').describe('The name of the payload template.'),
        'alertTypeId?': type('string').describe(
          'The type of alert which the test webhook will send. Optional. Defaults to power_supply_down.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/webhooks/webhookTests/:webhookTestId',
    sValidator('param', type({ networkId: 'string', webhookTestId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/airMarshal',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/airMarshal/rules',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        type: type("'alert' | 'allow' | 'block'").describe(
          'Indicates if this rule will allow, block, or alert.',
        ),
        match: type({
          type: type("'bssid' | 'contains' | 'exact' | 'wildcard'").describe('The type of match.'),
          string: type('string').describe('The string used to match.'),
        }).describe('Object describing the rule specification.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/airMarshal/rules/:ruleId',
    sValidator('param', type({ networkId: 'string', ruleId: 'string' })),
    sValidator(
      'json',
      type({
        'type?': type("'alert' | 'allow' | 'block'").describe(
          'Indicates if this rule will allow, block, or alert.',
        ),
        'match?': type({
          'type?': type("'bssid' | 'contains' | 'exact' | 'wildcard'").describe(
            'The type of match.',
          ),
          'string?': type('string').describe('The string used to match.'),
        }).describe('Object describing the rule specification.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/airMarshal/rules/:ruleId',
    sValidator('param', type({ networkId: 'string', ruleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/airMarshal/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'defaultPolicy?': type("'allow' | 'block'").describe(
          'Allows clients to access rogue networks. Blocked by default.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/alternateManagementInterface',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/alternateManagementInterface',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'Boolean value to enable or disable alternate management interface',
        ),
        'vlanId?': type('number.integer').describe(
          'Alternate management interface VLAN, must be between 1 and 4094',
        ),
        'protocols?': type("'ldap' | 'radius' | 'snmp' | 'syslog'")
          .array()
          .describe(
            "Can be one or more of the following values: 'radius', 'snmp', 'syslog' or 'ldap'",
          ),
        'accessPoints?': type(
          type({
            serial: type('string').describe(
              'Serial number of access point to be configured with alternate management IP',
            ),
            alternateManagementIp: type('string').describe(
              'Wireless alternate management interface device IP. Provide an empty string to remove alternate management IP assignment',
            ),
            'subnetMask?': type('string').describe('Subnet mask must be in IP format'),
            'gateway?': type('string').describe('Gateway must be in IP format'),
            'dns1?': type('string').describe('Primary DNS must be in IP format'),
            'dns2?': type('string').describe('Optional secondary DNS must be in IP format'),
          }),
        )
          .array()
          .describe(
            "Array of access point serial number and IP assignment. Note: accessPoints IP assignment is not applicable for template networks, in other words, do not put 'accessPoints' in the body when updating template networks. Also, an empty 'accessPoints' array will remove all previous static IP assignments",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/billing',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/billing',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'currency?': type('string').describe(
          "The currency code of this node group's billing plans",
        ),
        'plans?': type(
          type({
            'id?': type('string').describe('The id of the pricing plan to update.'),
            price: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The price of the billing plan.'),
            bandwidthLimits: type({
              'limitUp?': type('number.integer | null').describe(
                'The maximum upload limit (integer, in Kbps). null indicates no limit',
              ),
              'limitDown?': type('number.integer | null').describe(
                'The maximum download limit (integer, in Kbps). null indicates no limit',
              ),
            }).describe('The uplink bandwidth settings for the pricing plan.'),
            timeLimit: type("'1 day' | '1 hour' | '1 week' | '30 days'").describe(
              "The time limit of the pricing plan in minutes. Can be '1 hour', '1 day', '1 week', or '30 days'.",
            ),
          }),
        )
          .array()
          .describe('Array of billing plans in the node group. (Can configure a maximum of 5)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/bluetooth/settings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/bluetooth/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'scanningEnabled?': type('boolean').describe(
          'Whether APs will scan for Bluetooth enabled clients.',
        ),
        'advertisingEnabled?': type('boolean').describe('Whether APs will advertise beacons.'),
        'uuid?': type('string').describe('The UUID to be used in the beacon identifier.'),
        'majorMinorAssignmentMode?': type("'Non-unique' | 'Unique'").describe(
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        ),
        'major?': type('number.integer').describe(
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
        'minor?': type('number.integer').describe(
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/channelUtilizationHistory',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoResolution?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clientId?': 'string',
        'deviceSerial?': 'string',
        'apTag?': 'string',
        'band?': "'2.4' | '5' | '6'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clientCountHistory',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoResolution?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clientId?': 'string',
        'deviceSerial?': 'string',
        'apTag?': 'string',
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/connectionStats',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/latencyStats',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/connectionStats',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/connectivityEvents',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assoc' | 'auth' | 'connection' | 'deauth' | 'dhcp' | 'disassoc' | 'dns' | 'roam' | 'sticky'",
          ).array(),
        ),
        'band?': "'2.4' | '5' | '6'",
        'ssidNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'includedSeverities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'bad' | 'good' | 'info' | 'warn'").array(),
        ),
        'deviceSerial?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/latencyHistory',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(68342400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/latencyStats',
    sValidator('param', type({ networkId: 'string', clientId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/connectionStats',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/dataRateHistory',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoResolution?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clientId?': 'string',
        'deviceSerial?': 'string',
        'apTag?': 'string',
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/devices/connectionStats',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/devices/latencyStats',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/electronicShelfLabel',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/electronicShelfLabel',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'hostname?': type('string').describe('Desired ESL hostname of the network'),
        'enabled?': type('boolean').describe('Turn ESL features on and off for this network'),
        'mode?': type("'Bluetooth' | 'high frequency'").describe(
          "Electronic shelf label mode of the network. Valid options are 'Bluetooth', 'high frequency'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/electronicShelfLabel/configuredDevices',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ethernet/ports/profiles',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('AP port profile name'),
        ports: type(
          type({
            name: type('string').describe('AP port name'),
            'enabled?': type('boolean').describe('AP port enabled'),
            'ssid?': type('number.integer | null').describe('AP port ssid number'),
            'pskGroupId?': type('string').describe('AP port PSK Group ID'),
          }),
        )
          .array()
          .describe('AP ports configuration'),
        'usbPorts?': type(
          type({
            name: type('string').describe('AP usb port name'),
            enabled: type('boolean').describe('AP usb port enabled'),
            'ssid?': type('number.integer | null').describe('AP usb port ssid number'),
          }),
        )
          .array()
          .describe('AP usb ports configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles/assign',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        serials: type('string[]').describe('List of AP serials'),
        profileId: type('string | null').describe('AP profile ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles/setDefault',
    sValidator('param', type({ networkId: 'string' })),
    sValidator('json', type({ profileId: type('string | null').describe('AP profile ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    sValidator('param', type({ networkId: 'string', profileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    sValidator('param', type({ networkId: 'string', profileId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('AP port profile name'),
        'ports?': type(
          type({
            name: type('string').describe('AP port name'),
            'enabled?': type('boolean').describe('AP port enabled'),
            'ssid?': type('number.integer | null').describe('AP port ssid number'),
            'pskGroupId?': type('string').describe('AP port PSK Group number'),
          }),
        )
          .array()
          .describe('AP ports configuration'),
        'usbPorts?': type(
          type({
            name: type('string').describe('AP usb port name'),
            enabled: type('boolean').describe('AP usb port enabled'),
            'ssid?': type('number.integer | null').describe('AP usb port ssid number'),
          }),
        )
          .array()
          .describe('AP usb ports configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    sValidator('param', type({ networkId: 'string', profileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/failedConnections',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
        'serial?': 'string',
        'clientId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/latencyHistory',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoResolution?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clientId?': 'string',
        'deviceSerial?': 'string',
        'apTag?': 'string',
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'accessCategory?':
          "'backgroundTraffic' | 'bestEffortTraffic' | 'videoTraffic' | 'voiceTraffic'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/latencyStats',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'apTag?': 'string',
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/location/scanning',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('Collect location and scanning analytics'),
        'api?': type({
          'enabled?': type('boolean').describe(
            'Enable push API for scanning events, analytics must be enabled',
          ),
        }).describe('Enable push API for scanning events, analytics must be enabled'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/meshStatuses',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/radio/rrm',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'busyHour?': type({
          'schedule?': type({
            'mode?': type("'automatic' | 'manual'").describe(
              "The Busy Hour mode applied to the network when minimizeChanges is enabled. Must be one of 'automatic' or 'manual'. Automatic busy hour is only available on firmware versions >= MR 27.0",
            ),
            'manual?': type({
              'start?': type('string').describe(
                'The hour that Manual Busy Hour starts each day, in the network time zone',
              ),
              'end?': type('string').describe(
                'The hour that Manual Busy Hour ends each day, in the network time zone',
              ),
            }).describe('Manual Busy Hour settings'),
          }).describe('Busy hour mode settings'),
          'minimizeChanges?': type({
            'enabled?': type('boolean').describe(
              'Toggle for enabling or disabling Busy Hour in a network',
            ),
          }).describe('Minimize Changes settings'),
        }).describe('Busy Hour settings'),
        'channel?': type({
          'avoidance?': type({
            'enabled?': type('boolean').describe(
              'Toggle for enabling or disabling channel avoidance in a network',
            ),
          }).describe('Avoidance settings'),
          'selection?': type({
            'preferred?': type({
              'mode?': type("'automatic' | 'enforced'").describe(
                "The preferred 6 GHz channel selection mode. 'automatic' lets RRM decide when non-PSC channels are used. 'enforced' restricts 6 GHz channel selection to PSC channels. If omitted on update, the existing mode is preserved.",
              ),
            }).describe('Preferred channel selection settings.'),
          }).describe('Channel selection settings.'),
        }).describe('Channel settings'),
        'fra?': type({
          'enabled?': type('boolean').describe(
            'Toggle to activate or deactivate FRA in a network, contingent on AI-RRM being enabled.',
          ),
        }).describe('FRA settings'),
        'ai?': type({
          'enabled?': type('boolean').describe('Toggle for enabling or disabling AI in a network'),
        }).describe('AI settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        'includeTemplateProfiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/rfProfiles',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'The name of the new profile. Must be unique. This param is required on creation.',
        ),
        'clientBalancingEnabled?': type('boolean').describe(
          'Steers client to best available access point. Can be either true or false. Defaults to true.',
        ),
        'minBitrateType?': type("'band' | 'ssid'").describe(
          "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
        ),
        bandSelectionType: type("'ap' | 'ssid'").describe(
          "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
        ),
        'apBandSettings?': type({
          'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
            "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'. Defaults to dual.",
          ),
          'bands?': type({
            'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
              .array()
              .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
          }).describe('Settings related to all bands'),
          'bandSteeringEnabled?': type('boolean').describe(
            'Steers client to most open band. Can be either true or false. Defaults to true.',
          ),
        }).describe("Settings that will be enabled if selectionType is set to 'ap'."),
        'twoFourGhzSettings?': type({
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
          ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
          ),
          'minBitrate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
            ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
          ),
          'axEnabled?': type('boolean').describe(
            'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 2.4 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. Deprecated; use dot11ax.enabled instead. Defaults to true.',
          ),
          'dot11ax?': type({
            'enabled?': type('boolean').describe(
              'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 2.4 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
            ),
          }).describe('IEEE 802.11ax (Wi-Fi 6) settings.'),
          'rxsop?': type('number.integer | null').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
        }).describe('Settings related to 2.4Ghz band'),
        'fiveGhzSettings?': type({
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
          ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
          ),
          'minBitrate?': type('number.integer').describe(
            "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
          ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'. Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
          ),
          'channelWidth?': type('string').describe(
            "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
          ),
          'dot11ax?': type({
            'enabled?': type('boolean').describe(
              'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 5 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
            ),
          }).describe('IEEE 802.11ax (Wi-Fi 6) settings.'),
          'rxsop?': type('number.integer | null').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
        }).describe('Settings related to 5Ghz band'),
        'sixGhzSettings?': type({
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 6Ghz band. Can be integer between 2 and 30. Defaults to 30.',
          ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 6Ghz band. Can be integer between 2 and 30. Defaults to 8.',
          ),
          'minBitrate?': type('number.integer').describe(
            "Sets min bitrate (Mbps) of 6Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
          ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 6Ghz band. Can be one of '1', '5', '9', '13', '17', '21', '25', '29', '33', '37', '41', '45', '49', '53', '57', '61', '65', '69', '73', '77', '81', '85', '89', '93', '97', '101', '105', '109', '113', '117', '121', '125', '129', '133', '137', '141', '145', '149', '153', '157', '161', '165', '169', '173', '177', '181', '185', '189', '193', '197', '201', '205', '209', '213', '217', '221', '225', '229' or '233'. Defaults to [1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41, 45, 49, 53, 57, 61, 65, 69, 73, 77, 81, 85, 89, 93, 97, 101, 105, 109, 113, 117, 121, 125, 129, 133, 137, 141, 145, 149, 153, 157, 161, 165, 169, 173, 177, 181, 185, 189, 193, 197, 201, 205, 209, 213, 217, 221, 225, 229, 233].",
          ),
          'channelWidth?': type('string').describe(
            "Sets channel width (MHz) for 6Ghz band. Can be one of 'auto', '20', '40', '80', '160' or '320'. Defaults to auto.",
          ),
          'rxsop?': type('number.integer | null').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
        }).describe(
          'Settings related to 6Ghz band. Only applicable to networks with 6Ghz capable APs',
        ),
        'transmission?': type({
          'enabled?': type('boolean').describe(
            'Toggle for radio transmission. When false, radios will not transmit at all.',
          ),
        }).describe('Settings related to radio transmission.'),
        'perSsidSettings?': type({
          '0?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 0'),
          '1?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 1'),
          '2?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 2'),
          '3?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 3'),
          '4?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 4'),
          '5?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 5'),
          '6?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 6'),
          '7?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 7'),
          '8?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 8'),
          '9?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 9'),
          '10?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 10'),
          '11?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 11'),
          '12?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 12'),
          '13?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 13'),
          '14?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 14'),
        }).describe('Per-SSID radio settings by number.'),
        'flexRadios?': type({
          'byModel?': type(
            type({
              'model?': type('string').describe('Model of the AP'),
              'bands?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe(
                  "Band to use for each flex radio. For example, ['6'] will set the AP's first flex radio to 6 GHz",
                ),
            }),
          )
            .array()
            .describe('Flex radios by model.'),
        }).describe('Flex radio settings.'),
        'dot11be?': type({
          'enabled?': type('boolean').describe(
            'Whether 802.11be is enabled on Wi-Fi 7 capable APs',
          ),
          'mode?': type("'all SSIDs' | 'per SSID group'").describe(
            '802.11be is enabled for all SSIDs or per SSID group',
          ),
          'ssids?': type({
            'groups?': type({
              '1?': type({
                'enabled?': type('boolean').describe(
                  'Whether 802.11be is enabled for the SSID group',
                ),
              }).describe('SSID group 1 includes SSIDs number 0-3'),
              '2?': type({
                'enabled?': type('boolean').describe(
                  'Whether 802.11be is enabled for the SSID group',
                ),
              }).describe('SSID group 2 includes SSIDs number 4-7'),
              '3?': type({
                'enabled?': type('boolean').describe(
                  'Whether 802.11be is enabled for the SSID group',
                ),
              }).describe('SSID group 3 includes SSIDs number 8-11'),
              '4?': type({
                'enabled?': type('boolean').describe(
                  'Whether 802.11be is enabled for the SSID group',
                ),
              }).describe('SSID group 4 includes SSIDs number 12-14'),
            }).describe('802.11be settings for SSID groups'),
          }).describe('802.11be settings for SSIDs'),
        }).describe('802.11be settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', type({ networkId: 'string', rfProfileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', type({ networkId: 'string', rfProfileId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the new profile. Must be unique.'),
        'isIndoorDefault?': type('boolean').describe(
          "Set this profile as the default indoor rf profile. If the profile ID is one of 'indoor' or 'outdoor', then a new profile will be created from the respective ID and set as the default",
        ),
        'isOutdoorDefault?': type('boolean').describe(
          "Set this profile as the default outdoor rf profile. If the profile ID is one of 'indoor' or 'outdoor', then a new profile will be created from the respective ID and set as the default",
        ),
        'clientBalancingEnabled?': type('boolean').describe(
          'Steers client to best available access point. Can be either true or false.',
        ),
        'minBitrateType?': type("'band' | 'ssid'").describe(
          "Minimum bitrate can be set to either 'band' or 'ssid'.",
        ),
        'bandSelectionType?': type("'ap' | 'ssid'").describe(
          "Band selection can be set to either 'ssid' or 'ap'.",
        ),
        'apBandSettings?': type({
          'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
            "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
          ),
          'bands?': type({
            'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
              .array()
              .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
          }).describe('Settings related to all bands'),
          'bandSteeringEnabled?': type('boolean').describe(
            'Steers client to most open band. Can be either true or false.',
          ),
        }).describe("Settings that will be enabled if selectionType is set to 'ap'."),
        'twoFourGhzSettings?': type({
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
          ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
          ),
          'minBitrate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
            ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
          ),
          'axEnabled?': type('boolean').describe(
            'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 2.4 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. Deprecated; use dot11ax.enabled instead.',
          ),
          'dot11ax?': type({
            'enabled?': type('boolean').describe(
              'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 2.4 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. If omitted, the existing 2.4 GHz IEEE 802.11ax setting is preserved.',
            ),
          }).describe('IEEE 802.11ax (Wi-Fi 6) settings.'),
          'rxsop?': type('number.integer | null').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
        }).describe('Settings related to 2.4Ghz band'),
        'fiveGhzSettings?': type({
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
          ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
          ),
          'minBitrate?': type('number.integer').describe(
            "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
          ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
          ),
          'channelWidth?': type('string').describe(
            "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
          ),
          'dot11ax?': type({
            'enabled?': type('boolean').describe(
              'Determines whether IEEE 802.11ax (Wi-Fi 6) on the 5 GHz band is enabled. Can be either true or false. If false, we highly recommend disabling band steering. If omitted, the existing 5 GHz IEEE 802.11ax setting is preserved.',
            ),
          }).describe('IEEE 802.11ax (Wi-Fi 6) settings.'),
          'rxsop?': type('number.integer | null').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
        }).describe('Settings related to 5Ghz band'),
        'sixGhzSettings?': type({
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 6Ghz band. Can be integer between 2 and 30.',
          ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 6Ghz band. Can be integer between 2 and 30.',
          ),
          'minBitrate?': type('number.integer').describe(
            "Sets min bitrate (Mbps) of 6Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
          ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 6Ghz band. Can be one of '1', '5', '9', '13', '17', '21', '25', '29', '33', '37', '41', '45', '49', '53', '57', '61', '65', '69', '73', '77', '81', '85', '89', '93', '97', '101', '105', '109', '113', '117', '121', '125', '129', '133', '137', '141', '145', '149', '153', '157', '161', '165', '169', '173', '177', '181', '185', '189', '193', '197', '201', '205', '209', '213', '217', '221', '225', '229' or '233'.",
          ),
          'channelWidth?': type('string').describe(
            "Sets channel width (MHz) for 6Ghz band. Can be one of 'auto', '20', '40', '80', '160' or '320'.",
          ),
          'rxsop?': type('number.integer | null').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
        }).describe(
          'Settings related to 6Ghz band. Only applicable to networks with 6Ghz capable APs',
        ),
        'transmission?': type({
          'enabled?': type('boolean').describe(
            'Toggle for radio transmission. When false, radios will not transmit at all.',
          ),
        }).describe('Settings related to radio transmission.'),
        'perSsidSettings?': type({
          '0?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 0'),
          '1?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 1'),
          '2?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 2'),
          '3?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 3'),
          '4?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 4'),
          '5?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 5'),
          '6?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 6'),
          '7?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 7'),
          '8?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 8'),
          '9?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 9'),
          '10?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 10'),
          '11?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 11'),
          '12?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 12'),
          '13?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 13'),
          '14?': type({
            'minBitrate?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                "Sets min bitrate (Mbps) of this SSID. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              ),
            'bandOperationMode?': type("'2.4ghz' | '5ghz' | '6ghz' | 'dual' | 'multi'").describe(
              "Choice between 'dual', '2.4ghz', '5ghz', '6ghz' or 'multi'.",
            ),
            'bands?': type({
              'enabled?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe('List of enabled bands. Can include ["2.4", "5", "6", "disabled"]'),
            }).describe('Settings related to all bands'),
            'bandSteeringEnabled?': type('boolean').describe(
              'Steers client to most open band between 2.4 GHz and 5 GHz. Can be either true or false.',
            ),
          }).describe('Settings for SSID 14'),
        }).describe('Per-SSID radio settings by number.'),
        'flexRadios?': type({
          'byModel?': type(
            type({
              'model?': type('string').describe('Model of the AP'),
              'bands?': type("'2.4' | '5' | '6' | 'disabled'")
                .array()
                .describe(
                  "Band to use for each flex radio. For example, ['6'] will set the AP's first flex radio to 6 GHz",
                ),
            }),
          )
            .array()
            .describe('Flex radios by model.'),
        }).describe('Flex radio settings.'),
        'dot11be?': type({
          'enabled?': type('boolean').describe(
            'Whether 802.11be is enabled on Wi-Fi 7 capable APs',
          ),
          'mode?': type("'all SSIDs' | 'per SSID group'").describe(
            '802.11be is enabled for all SSIDs or per SSID group',
          ),
          'ssids?': type({
            'groups?': type({
              '1?': type({
                'enabled?': type('boolean').describe(
                  'Whether 802.11be is enabled for the SSID group',
                ),
              }).describe('SSID group 1 includes SSIDs number 0-3'),
              '2?': type({
                'enabled?': type('boolean').describe(
                  'Whether 802.11be is enabled for the SSID group',
                ),
              }).describe('SSID group 2 includes SSIDs number 4-7'),
              '3?': type({
                'enabled?': type('boolean').describe(
                  'Whether 802.11be is enabled for the SSID group',
                ),
              }).describe('SSID group 3 includes SSIDs number 8-11'),
              '4?': type({
                'enabled?': type('boolean').describe(
                  'Whether 802.11be is enabled for the SSID group',
                ),
              }).describe('SSID group 4 includes SSIDs number 12-14'),
            }).describe('802.11be settings for SSID groups'),
          }).describe('802.11be settings for SSIDs'),
        }).describe('802.11be settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    sValidator('param', type({ networkId: 'string', rfProfileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/settings',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/settings',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'meshingEnabled?': type('boolean').describe(
          'Toggle for enabling or disabling meshing in a network',
        ),
        'ipv6BridgeEnabled?': type('boolean').describe(
          'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
        ),
        'locationAnalyticsEnabled?': type('boolean').describe(
          'Toggle for enabling or disabling location analytics for your network',
        ),
        'upgradeStrategy?': type("'minimizeClientDowntime' | 'minimizeUpgradeTime'").describe(
          'The default strategy that network devices will use to perform an upgrade. Requires firmware version MR 26.8 or higher.',
        ),
        'upgrade?': type({
          'predownload?': type({
            'enabled?': type('boolean').describe(
              'The default setting for upgrade firmware predownload. Only applies to devices running MR 32 or higher.',
            ),
          }).describe('Predownload settings for firmware upgrades'),
        }).describe('Upgrade settings for the network'),
        'ledLightsOn?': type('boolean').describe(
          'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
        ),
        'multicastToUnicastConversion?': type({
          'enabled?': type('boolean').describe(
            'Toggle for enabling or disabling multicast-to-unicast conversion across the network',
          ),
        }).describe('Multicast-to-unicast conversion settings across the network'),
        'namedVlans?': type({
          'poolDhcpMonitoring?': type({
            'enabled?': type('boolean').describe(
              'Whether or not devices using named VLAN pools should remove dirty VLANs from the pool, thereby preventing clients from being assigned to VLANs where they would be unable to obtain an IP address via DHCP.',
            ),
            'duration?': type('number.integer').describe(
              'The duration in minutes that devices will refrain from using dirty VLANs before adding them back to the pool.',
            ),
          }).describe('Named VLAN Pool DHCP Monitoring settings.'),
        }).describe('Named VLAN settings for wireless networks.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/signalQualityHistory',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoResolution?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clientId?': 'string',
        'deviceSerial?': 'string',
        'apTag?': 'string',
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids',
    sValidator('param', type({ networkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/owe',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        transitions: type(
          type({
            ssids: type({
              'legacy?': type({
                number: type('number.integer').describe('SSID number (0-14)'),
              }).describe('The legacy (Open) SSID. Omit to remove pairing'),
              encrypted: type({
                number: type('number.integer').describe('SSID number (0-14)'),
              }).describe('The encrypted (OWE) SSID'),
            }).describe('The paired SSIDs in this transition'),
          }),
        )
          .array()
          .describe('Array of OWE transition pairs'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the SSID'),
        'enabled?': type('boolean').describe('Whether or not the SSID is enabled'),
        'authMode?': type(
          "'8021x-entra' | '8021x-google' | '8021x-localradius' | '8021x-meraki' | '8021x-nac' | '8021x-radius' | 'ipsk-with-nac' | 'ipsk-with-radius' | 'ipsk-with-radius-easy-psk' | 'ipsk-without-radius' | 'open' | 'open-enhanced' | 'open-enhanced-with-radius' | 'open-with-nac' | 'open-with-radius' | 'psk'",
        ).describe(
          "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-enhanced-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-entra', '8021x-localradius', 'ipsk-with-radius', 'ipsk-without-radius', 'ipsk-with-nac' or 'ipsk-with-radius-easy-psk')",
        ),
        'enterpriseAdminAccess?': type("'access disabled' | 'access enabled'").describe(
          "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
        ),
        'ssidAdminAccessible?': type('boolean').describe('SSID Administrator access status'),
        'encryptionMode?': type("'open' | 'wep' | 'wpa' | 'wpa-eap'").describe(
          "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
        ),
        'psk?': type('string').describe(
          "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
        ),
        'wpaEncryptionMode?': type(
          "'WPA1 and WPA2' | 'WPA1 only' | 'WPA2 only' | 'WPA3 192-bit Security' | 'WPA3 Transition Mode' | 'WPA3 only'",
        ).describe(
          "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode', 'WPA3 only' or 'WPA3 192-bit Security')",
        ),
        'dot11w?': type({
          enabled: type('boolean').describe('Whether 802.11w is enabled or not.'),
          'required?': type('boolean').describe('(Optional) Whether 802.11w is required or not.'),
        }).describe('The current setting for Protected Management Frames (802.11w).'),
        'dot11r?': type({
          enabled: type('boolean').describe('Whether 802.11r is enabled or not.'),
          'adaptive?': type('boolean').describe('(Optional) Whether 802.11r is adaptive or not.'),
        }).describe('The current setting for 802.11r'),
        'dot11k?': type({
          enabled: type('boolean').describe('Whether 802.11k is enabled or not.'),
        }).describe('The current setting for 802.11k'),
        'splashPage?': type(
          "'Billing' | 'Cisco ISE' | 'Click-through splash page' | 'Facebook Wi-Fi' | 'Google OAuth' | 'Microsoft Entra ID' | 'None' | 'Password-protected with Active Directory' | 'Password-protected with LDAP' | 'Password-protected with Meraki RADIUS' | 'Password-protected with custom RADIUS' | 'SMS authentication' | 'Sponsored guest' | 'Systems Manager Sentry'",
        ).describe(
          "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Microsoft Entra ID', 'Sponsored guest' or 'Cisco ISE').This attribute is not supported for template children.",
        ),
        'splashGuestSponsorDomains?': type('string[]').describe(
          'Array of valid sponsor email domains for sponsored guest splash type.',
        ),
        'oauth?': type({
          'allowedDomains?': type('string[]').describe(
            '(Optional) The list of domains allowed access to the network.',
          ),
        }).describe("The OAuth settings of this SSID. Only valid if splashPage is 'Google OAuth'."),
        'localRadius?': type({
          'cacheTimeout?': type('number.integer').describe(
            'The duration (in seconds) for which LDAP and OCSP lookups are cached.',
          ),
          'passwordAuthentication?': type({
            'enabled?': type('boolean').describe(
              'Whether or not to use EAP-TTLS/PAP or PEAP-GTC password-based authentication via LDAP lookup.',
            ),
          }).describe('The current setting for password-based authentication.'),
          'certificateAuthentication?': type({
            'enabled?': type('boolean').describe(
              'Whether or not to use EAP-TLS certificate-based authentication to validate wireless clients.',
            ),
            'useLdap?': type('boolean').describe(
              'Whether or not to verify the certificate with LDAP.',
            ),
            'useOcsp?': type('boolean').describe(
              'Whether or not to verify the certificate with OCSP.',
            ),
            'ocspResponderUrl?': type('string | null').describe(
              '(Optional) The URL of the OCSP responder to verify client certificate status.',
            ),
            'clientRootCaCertificate?': type({
              'contents?': type('string | null').describe(
                'The contents of the Client CA Certificate. Must be in PEM or DER format.',
              ),
            }).describe('The Client CA Certificate used to sign the client certificate.'),
          }).describe('The current setting for certificate verification.'),
        }).describe(
          "The current setting for Local Authentication, a built-in RADIUS server on the access point. Only valid if authMode is '8021x-localradius'.",
        ),
        'ldap?': type({
          'servers?': type(
            type({
              host: type('string').describe('IP address (or FQDN) of your LDAP server.'),
              port: type('number.integer').describe('UDP port the LDAP server listens on.'),
            }),
          )
            .array()
            .describe('The LDAP servers to be used for authentication.'),
          'credentials?': type({
            'distinguishedName?': type('string | null').describe(
              'The distinguished name of the LDAP user account (example: cn=user,dc=meraki,dc=com).',
            ),
            'password?': type('string | null').describe('The password of the LDAP user account.'),
          }).describe(
            '(Optional) The credentials of the user account to be used by the AP to bind to your LDAP server. The LDAP account should have permissions on all your LDAP servers.',
          ),
          'baseDistinguishedName?': type('string | null').describe(
            'The base distinguished name of users on the LDAP server.',
          ),
          'serverCaCertificate?': type({
            'contents?': type('string | null').describe(
              'The contents of the CA certificate. Must be in PEM or DER format.',
            ),
          }).describe("The CA certificate used to sign the LDAP server's key."),
        }).describe(
          "The current setting for LDAP. Only valid if splashPage is 'Password-protected with LDAP'.",
        ),
        'activeDirectory?': type({
          'servers?': type(
            type({
              host: type('string').describe(
                'IP address (or FQDN) of your Active Directory server.',
              ),
              'port?': type('number.integer').describe(
                '(Optional) UDP port the Active Directory server listens on. By default, uses port 3268.',
              ),
            }),
          )
            .array()
            .describe('The Active Directory servers to be used for authentication.'),
          'credentials?': type({
            'logonName?': type('string | null').describe(
              'The logon name of the Active Directory account.',
            ),
            'password?': type('string | null').describe(
              'The password to the Active Directory user account.',
            ),
          }).describe(
            "(Optional) The credentials of the user account to be used by the AP to bind to your Active Directory server. The Active Directory account should have permissions on all your Active Directory servers. Only valid if the splashPage is 'Password-protected with Active Directory'.",
          ),
        }).describe(
          "The current setting for Active Directory. Only valid if splashPage is 'Password-protected with Active Directory'",
        ),
        'radiusServers?': type(
          type({
            host: type('string').describe('IP address (or FQDN) of your RADIUS server'),
            'port?': type('number.integer').describe(
              'UDP port the RADIUS server listens on for Access-requests',
            ),
            'secret?': type('string').describe('RADIUS client shared secret'),
            'radsecEnabled?': type('boolean').describe(
              'Use RadSec (TLS over TCP) to connect to this RADIUS server. Requires radiusProxyEnabled.',
            ),
            'openRoamingCertificateId?': type('number.integer | null').describe(
              'The ID of the Openroaming Certificate attached to radius server.',
            ),
            'caCertificate?': type('string | null').describe(
              'Certificate used for authorization for the RadSec Server',
            ),
          }),
        )
          .array()
          .describe(
            "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          ),
        'radiusProxyEnabled?': type('boolean').describe(
          'If true, Meraki devices will proxy RADIUS messages through the Meraki cloud to the configured RADIUS auth and accounting servers.',
        ),
        'radiusTestingEnabled?': type('boolean').describe(
          "If true, Meraki devices will periodically send Access-Request messages to configured RADIUS servers using identity 'meraki_8021x_test' to ensure that the RADIUS servers are reachable.",
        ),
        'radiusCalledStationId?': type('string').describe(
          'The template of the called station identifier to be used for RADIUS (ex. $NODE_MAC$:$VAP_NUM$).',
        ),
        'radiusAuthenticationNasId?': type('string').describe(
          'The NAS identifier to use for RADIUS authentication. With 802.11r enabled or adaptive, use $NODE_MAC$, $VAP_NUM$, $VAP_NAME$, and/or custom text. The complete rendered NAS identifier must be 1–48 bytes.',
        ),
        'radiusServerTimeout?': type('number.integer').describe(
          'The amount of time for which a RADIUS client waits for a reply from the RADIUS server (must be between 1-10 seconds).',
        ),
        'radiusServerAttemptsLimit?': type('number.integer').describe(
          'The maximum number of transmit attempts after which a RADIUS server is failed over (must be between 1-5).',
        ),
        'radiusFallbackEnabled?': type('boolean').describe(
          'Whether or not higher priority RADIUS servers should be retried after 60 seconds.',
        ),
        'radiusRadsec?': type({
          'tlsTunnel?': type({
            'timeout?': type('number.integer').describe(
              'The interval (in seconds) to determines how long a TLS session can remain idle for a RadSec server before it is automatically terminated',
            ),
          }).describe('RadSec TLS tunnel settings'),
        }).describe('The current settings for RADIUS RadSec'),
        'radiusCoaEnabled?': type('boolean').describe(
          'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
        ),
        'radiusFailoverPolicy?': type("'Allow access' | 'Deny access'").describe(
          "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
        ),
        'radiusLoadBalancingPolicy?': type("'Round robin' | 'Strict priority order'").describe(
          "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
        ),
        'radiusAccountingEnabled?': type('boolean').describe(
          "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
        ),
        'radiusAccountingServers?': type(
          type({
            host: type('string').describe(
              'IP address (or FQDN) to which the APs will send RADIUS accounting messages',
            ),
            'port?': type('number.integer').describe(
              'Port on the RADIUS server that is listening for accounting messages',
            ),
            'secret?': type('string').describe(
              'Shared key used to authenticate messages between the APs and RADIUS server',
            ),
            'radsecEnabled?': type('boolean').describe(
              'Use RadSec (TLS over TCP) to connect to this RADIUS accounting server. Requires radiusProxyEnabled.',
            ),
            'caCertificate?': type('string | null').describe(
              'Certificate used for authorization for the RadSec Server',
            ),
          }),
        )
          .array()
          .describe(
            "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
          ),
        'radiusAccountingInterimInterval?': type('number.integer').describe(
          'The interval (in seconds) in which accounting information is updated and sent to the RADIUS accounting server.',
        ),
        'radiusAttributeForGroupPolicies?': type(
          "'Airespace-ACL-Name' | 'Aruba-User-Role' | 'Filter-Id' | 'Reply-Message'",
        ).describe(
          "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
        ),
        'ipAssignmentMode?': type('string').describe(
          "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator', 'VPN' or 'Campus Gateway')",
        ),
        'campusGateway?': type({
          'cluster?': type({
            'id?': type('string').describe(
              "The campus gateway cluster ID to use when the ipAssignmentMode is 'Campus Gateway'. This param is only valid when ipAssignmentMode is 'Campus Gateway'.",
            ),
          }).describe('Cluster configuration'),
        }).describe('Campus gateway settings'),
        'useVlanTagging?': type('boolean').describe(
          "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        ),
        'concentratorNetworkId?': type('string').describe(
          "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
        ),
        'secondaryConcentratorNetworkId?': type('string').describe(
          "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
        ),
        'disassociateClientsOnVpnFailover?': type('boolean').describe(
          "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
        ),
        'vlanId?': type('number.integer').describe(
          "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
        ),
        'defaultVlanId?': type('number.integer').describe(
          "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        ),
        'apTagsAndVlanIds?': type(
          type({
            'tags?': type('string[]').describe('Array of AP tags'),
            'vlanId?': type('number.integer').describe(
              'Numerical identifier that is assigned to the VLAN',
            ),
          }),
        )
          .array()
          .describe(
            "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          ),
        'walledGardenEnabled?': type('boolean').describe(
          'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
        ),
        'walledGardenRanges?': type('string[]').describe(
          "Specify your walled garden by entering an array of addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. '192.168.1.1/24', '192.168.37.10/32', 'www.yahoo.com', '*.google.com']). Meraki's splash page is automatically included in your walled garden.",
        ),
        'gre?': type({
          'concentrator?': type({
            host: type('string').describe(
              "The EoGRE concentrator's IP or FQDN. This param is required when ipAssignmentMode is 'Ethernet over GRE'.",
            ),
          }).describe("The EoGRE concentrator's settings"),
          'key?': type('number.integer | null').describe(
            'Optional numerical identifier that will add the GRE key field to the GRE header. Used to identify an individual traffic flow within a tunnel.',
          ),
        }).describe('Ethernet over GRE settings'),
        'radiusOverride?': type('boolean').describe(
          "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
        ),
        'radiusGuestVlanEnabled?': type('boolean').describe(
          "Whether or not RADIUS Guest VLAN is enabled. This param is only valid if the authMode is 'open-with-radius' and addressing mode is not set to 'isolated' or 'nat' mode",
        ),
        'radiusGuestVlanId?': type('number.integer').describe(
          "VLAN ID of the RADIUS Guest VLAN. This param is only valid if the authMode is 'open-with-radius' and addressing mode is not set to 'isolated' or 'nat' mode",
        ),
        'minBitrate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
          ),
        'bandSelection?': type('string').describe(
          "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
        ),
        'perClientBandwidthLimitUp?': type('number.integer').describe(
          'The upload bandwidth limit in Kbps. (0 represents no limit.)',
        ),
        'perClientBandwidthLimitDown?': type('number.integer').describe(
          'The download bandwidth limit in Kbps. (0 represents no limit.)',
        ),
        'perSsidBandwidthLimitUp?': type('number.integer').describe(
          'The total upload bandwidth limit in Kbps. (0 represents no limit.)',
        ),
        'perSsidBandwidthLimitDown?': type('number.integer').describe(
          'The total download bandwidth limit in Kbps. (0 represents no limit.)',
        ),
        'lanIsolationEnabled?': type('boolean').describe(
          "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
        ),
        'visible?': type('boolean').describe(
          'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
        ),
        'availableOnAllAps?': type('boolean').describe(
          'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
        ),
        'availabilityTags?': type('string[]').describe(
          'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
        ),
        'adaptivePolicyGroupId?': type('string').describe(
          'Adaptive policy group ID this SSID is assigned to.',
        ),
        'mandatoryDhcpEnabled?': type('boolean').describe(
          "If true, Mandatory DHCP will enforce that clients connecting to this SSID must use the IP address assigned by the DHCP server. Clients who use a static IP address won't be able to associate.",
        ),
        'adultContentFilteringEnabled?': type('boolean').describe(
          'Boolean indicating whether or not adult content will be blocked',
        ),
        'dnsRewrite?': type({
          'enabled?': type('boolean').describe(
            'Boolean indicating whether or not DNS server rewrite is enabled. If disabled, upstream DNS will be used',
          ),
          'dnsCustomNameservers?': type('string[]').describe(
            'User specified DNS servers (up to two servers)',
          ),
        }).describe('DNS servers rewrite settings'),
        'speedBurst?': type({
          enabled: type('boolean').describe(
            'Boolean indicating whether or not to allow users to temporarily exceed the bandwidth limit for short periods while still keeping them under the bandwidth limit over time.',
          ),
        }).describe("The SpeedBurst setting for this SSID'"),
        'namedVlans?': type({
          'tagging?': type({
            'enabled?': type('boolean').describe(
              'Whether or not traffic should be directed to use specific VLAN names.',
            ),
            'defaultVlanName?': type('string').describe(
              'The default VLAN name used to tag traffic in the absence of a matching AP tag.',
            ),
            'byApTags?': type(
              type({
                'tags?': type('string[]').describe('List of AP tags.'),
                'vlanName?': type('string').describe('VLAN name that will be used to tag traffic.'),
              }),
            )
              .array()
              .describe(
                'The list of AP tags and VLAN names used for named VLAN tagging. If an AP has a tag matching one in the list, then traffic on this SSID will be directed to use the VLAN name associated to the tag.',
              ),
          }).describe(
            "VLAN tagging settings. This param is only valid when ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'.",
          ),
          'radius?': type({
            'guestVlan?': type({
              'enabled?': type('boolean').describe(
                'Whether or not RADIUS guest named VLAN is enabled.',
              ),
              'name?': type('string').describe('RADIUS guest VLAN name.'),
            }).describe(
              'Guest VLAN settings. Used to direct traffic to a guest VLAN when none of the RADIUS servers are reachable or a client receives access-reject from the RADIUS server.',
            ),
          }).describe(
            "RADIUS settings. This param is only valid when authMode is 'open-with-radius' and ipAssignmentMode is not 'NAT mode'.",
          ),
        }).describe('Named VLAN settings.'),
        'security?': type({
          'encryption?': type({
            'ciphers?': type("'CCMP 128' | 'GCMP 256'")
              .array()
              .describe(
                'Encryption ciphers used by the SSID. CCMP 128 is required and cannot be removed.',
              ),
            'akms?': type("'SAE' | 'SAE-EXT'")
              .array()
              .describe('Authentication key management systems used by the SSID'),
          }).describe('Encryption settings for WPA3 modes'),
        }).describe('Security settings for the SSID'),
        'localAuthFallback?': type({
          'cacheTimeout?': type('number.integer').describe(
            "The duration (in seconds) for which auths are cached. The timeout is measured from the user's most recent non-cached authentication to the network. Between 3600 (1 hour) and 86400 (1 day)",
          ),
          'enabled?': type('boolean').describe(
            'If true, MR devices will cache authentication credentials for EAP-TLS or for MAC based authentication.',
          ),
          'serverCaCertificate?': type({
            'contents?': type('string | null').describe(
              'The contents of the Server CA Certificate. Must be in PEM or DER format.',
            ),
          }).describe('The Server CA Certificate used to sign the client certificate.'),
        }).describe(
          'The current configuration for Local Authentication Fallback. Enables the Access Point (AP) to store client authentication data for a specified duration that can be adjusted as needed.',
        ),
        'radiusAccountingStartDelay?': type('number.integer').describe(
          'The delay (in seconds) before sending the first RADIUS accounting start message. Must be between 0 and 60 seconds.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/bonjourForwarding',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/bonjourForwarding',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'If true, Bonjour forwarding is enabled on this SSID.',
        ),
        'rules?': type(
          type({
            'description?': type('string').describe(
              'A description for your Bonjour forwarding rule. Optional.',
            ),
            vlanId: type('string').describe('The ID of the service VLAN. Required.'),
            services: type(
              "'AFP' | 'AirPlay' | 'All Services' | 'Apple screen share' | 'BitTorrent' | 'Chromecast' | 'FTP' | 'Printers' | 'SSH' | 'Samba' | 'Scanners' | 'Spotify' | 'iChat' | 'iTunes'",
            )
              .array()
              .describe(
                "A list of Bonjour services. At least one service must be specified. Available services are 'All Services', 'AFP', 'AirPlay', 'Apple screen share', 'BitTorrent', 'Chromecast', 'FTP', 'iChat', 'iTunes', 'Printers', 'Samba', 'Scanners', 'Spotify' and 'SSH'",
              ),
          }),
        )
          .array()
          .describe('List of bonjour forwarding rules.'),
        'exception?': type({
          'enabled?': type('boolean').describe(
            'If true, Bonjour forwarding exception is enabled on this SSID. Exception is required to enable L2 isolation and Bonjour forwarding to work together.',
          ),
        }).describe('Bonjour forwarding exception'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/deviceTypeGroupPolicies',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/deviceTypeGroupPolicies',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'If true, the SSID device type group policies are enabled.',
        ),
        'deviceTypePolicies?': type(
          type({
            deviceType: type(
              "'Android' | 'B&N Nook' | 'BlackBerry' | 'Chrome OS' | 'Mac OS X' | 'Other OS' | 'Windows' | 'Windows Phone' | 'iPad' | 'iPhone' | 'iPod'",
            ).describe(
              "The device type. Can be one of 'Android', 'BlackBerry', 'Chrome OS', 'iPad', 'iPhone', 'iPod', 'Mac OS X', 'Windows', 'Windows Phone', 'B&N Nook' or 'Other OS'",
            ),
            devicePolicy: type("'Allowed' | 'Blocked' | 'Group policy'").describe(
              "The device policy. Can be one of 'Allowed', 'Blocked' or 'Group policy'",
            ),
            'groupPolicyId?': type('number.integer').describe('ID of the group policy object.'),
          }),
        )
          .array()
          .describe('List of device type policies.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/eapOverride',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/eapOverride',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'timeout?': type('number.integer').describe('General EAP timeout in seconds.'),
        'identity?': type({
          'retries?': type('number.integer').describe('Maximum number of EAP retries.'),
          'timeout?': type('number.integer').describe('EAP timeout in seconds.'),
        }).describe('EAP settings for identity requests.'),
        'maxRetries?': type('number.integer').describe('Maximum number of general EAP retries.'),
        'eapolKey?': type({
          'retries?': type('number.integer').describe('Maximum number of EAPOL key retries.'),
          'timeoutInMs?': type('number.integer').describe('EAPOL Key timeout in milliseconds.'),
        }).describe('EAPOL Key settings.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/firewall/l3FirewallRules',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/firewall/l3FirewallRules',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            'ipVer?': type("'both' | 'ipv4' | 'ipv6'").describe(
              "IP version to which this rule applies (must be one of 'both', 'ipv4' or 'ipv6'). Defaults to 'both' if not specified.",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            ),
          }),
        )
          .array()
          .describe('An ordered array of the firewall rules for this SSID.'),
        'allowLanAccess?': type('boolean').describe(
          'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/firewall/l7FirewallRules',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/firewall/l7FirewallRules',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'policy?': type("'deny'").describe("'Deny' traffic specified by this rule"),
            'type?': type(
              "'application' | 'applicationCategory' | 'host' | 'ipRange' | 'port'",
            ).describe(
              "Type of the L7 firewall rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
            ),
            'value?': type('string').describe(
              'The value of what needs to get blocked. Format of the value varies depending on type of the firewall rule selected.',
            ),
          }),
        )
          .array()
          .describe(
            'An array of L7 firewall rules for this SSID. Rules will get applied in the same order user has specified in request. Empty array will clear the L7 firewall rule configuration.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/hotspot20',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/hotspot20',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('Whether or not Hotspot 2.0 for this SSID is enabled'),
        'operator?': type({ 'name?': type('string').describe('Operator name') }).describe(
          'Operator settings for this SSID',
        ),
        'venue?': type({
          'name?': type('string').describe('Venue name'),
          'type?': type
            .enumerated(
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
            )
            .describe(
              "Venue type ('Unspecified', 'Unspecified Assembly', 'Arena', 'Stadium', 'Passenger Terminal', 'Amphitheater', 'Amusement Park', 'Place of Worship', 'Convention Center', 'Library', 'Museum', 'Restaurant', 'Theater', 'Bar', 'Coffee Shop', 'Zoo or Aquarium', 'Emergency Coordination Center', 'Unspecified Business', 'Doctor or Dentist office', 'Bank', 'Fire Station', 'Police Station', 'Post Office', 'Professional Office', 'Research and Development Facility', 'Attorney Office', 'Unspecified Educational', 'School, Primary', 'School, Secondary', 'University or College', 'Unspecified Factory and Industrial', 'Factory', 'Unspecified Institutional', 'Hospital', 'Long-Term Care Facility', 'Alcohol and Drug Rehabilitation Center', 'Group Home', 'Prison or Jail', 'Unspecified Mercantile', 'Retail Store', 'Grocery Market', 'Automotive Service Station', 'Shopping Mall', 'Gas Station', 'Unspecified Residential', 'Private Residence', 'Hotel or Motel', 'Dormitory', 'Boarding House', 'Unspecified Storage', 'Unspecified Utility and Miscellaneous', 'Unspecified Vehicular', 'Automobile or Truck', 'Airplane', 'Bus', 'Ferry', 'Ship or Boat', 'Train', 'Motor Bike', 'Unspecified Outdoor', 'Muni-mesh Network', 'City Park', 'Rest Area', 'Traffic Control', 'Bus Stop', 'Kiosk')",
            ),
        }).describe('Venue settings for this SSID'),
        'networkAccessType?': type(
          "'Chargeable public network' | 'Emergency services only network' | 'Free public network' | 'Personal device network' | 'Private network' | 'Private network with guest access' | 'Test or experimental' | 'Wildcard'",
        ).describe(
          "The network type of this SSID ('Private network', 'Private network with guest access', 'Chargeable public network', 'Free public network', 'Personal device network', 'Emergency services only network', 'Test or experimental', 'Wildcard')",
        ),
        'domains?': type('string[]').describe('An array of domain names'),
        'roamConsortOis?': type('string[]').describe(
          'An array of roaming consortium OIs (hexadecimal number 3-5 octets in length)',
        ),
        'mccMncs?': type(
          type({
            'mcc?': type('string').describe('MCC value'),
            'mnc?': type('string').describe('MNC value'),
          }),
        )
          .array()
          .describe('An array of MCC/MNC pairs'),
        'naiRealms?': type(
          type({
            'format?': type("'0' | '1'").describe("The format for the realm ('1' or '0')"),
            'realm?': type('string').describe('The name of the realm'),
            'methods?': type(
              type({
                'id?': type('string').describe('ID of method'),
                'authenticationTypes?': type({
                  'nonEapInnerAuthentication?': type('string[]').describe(
                    'An array of non-EAP inner authentication types',
                  ),
                  'eapInnerAuthentication?': type('string[]').describe(
                    'An array of EAP inner authentication types',
                  ),
                  'credentials?': type('string[]').describe('An array of credentials'),
                  'tunneledEapMethodCredentials?': type('string[]').describe(
                    'An array of tunneled EAP method credentials',
                  ),
                }).describe(
                  'The authentication types for the method. These should be formatted as an object with the EAP method category in camelcase as the key and the list of types as the value (nonEapInnerAuthentication: Reserved, PAP, CHAP, MSCHAP, MSCHAPV2; eapInnerAuthentication: EAP-TLS, EAP-SIM, EAP-AKA, EAP-TTLS with MSCHAPv2; credentials: SIM, USIM, NFC Secure Element, Hardware Token, Softoken, Certificate, username/password, none, Reserved, Vendor Specific; tunneledEapMethodCredentials: SIM, USIM, NFC Secure Element, Hardware Token, Softoken, Certificate, username/password, Reserved, Anonymous, Vendor Specific)',
                ),
              }),
            )
              .array()
              .describe('An array of EAP methods for the realm.'),
          }),
        )
          .array()
          .describe('An array of NAI realms'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/identityPsks',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/wireless/ssids/:number/identityPsks',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the Identity PSK'),
        'passphrase?': type('string').describe(
          'The passphrase for client authentication. If left blank, one will be auto-generated.',
        ),
        groupPolicyId: type('string').describe('The group policy to be applied to clients'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp for when the Identity PSK expires. Will not expire if left blank.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    sValidator('param', type({ networkId: 'string', number: 'string', identityPskId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    sValidator('param', type({ networkId: 'string', number: 'string', identityPskId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the Identity PSK'),
        'passphrase?': type('string').describe('The passphrase for client authentication'),
        'groupPolicyId?': type('string').describe('The group policy to be applied to clients'),
        'expiresAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe("Timestamp for when the Identity PSK expires, or 'null' to never expire"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    sValidator('param', type({ networkId: 'string', number: 'string', identityPskId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/openRoaming',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('If true, OpenRoaming is enabled on this SSID.'),
        'tenantId?': type('string').describe('The OpenRoaming DNA Spaces tenant ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/overrides',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/overrides',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'ccxNameIeEnabled?': type('boolean').describe(
          'When true, enables CCX name IE, which allows the AP to broadcast its device name as part of its beacon (as defined by the network admin in the Dashboard).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/schedules',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/schedules',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('If true, the SSID outage schedule is enabled.'),
        'ranges?': type(
          type({
            startDay: type('string').describe(
              'Day of when the outage starts. Can be either full day name, or three letter abbreviation.',
            ),
            startTime: type('string').describe('24 hour time when the outage starts.'),
            endDay: type('string').describe(
              'Day of when the outage ends. Can be either full day name, or three letter abbreviation',
            ),
            endTime: type('string').describe('24 hour time when the outage ends.'),
          }),
        )
          .array()
          .describe(
            'List of outage ranges. Has a start date and time, and end date and time. If this parameter is passed in along with rangesInSeconds parameter, this will take precedence.',
          ),
        'rangesInSeconds?': type(
          type({
            start: type('number.integer').describe(
              'Seconds since Sunday at midnight when the outage range starts.',
            ),
            end: type('number.integer').describe(
              'Seconds since Sunday at midnight when that outage range ends.',
            ),
          }),
        )
          .array()
          .describe(
            'List of outage ranges in seconds since Sunday at Midnight. Has a start and end. If this parameter is passed in along with the ranges parameter, ranges will take precedence.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/splash/settings',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/splash/settings',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'splashUrl?': type('string').describe(
          "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
        ),
        'useSplashUrl?': type('boolean').describe(
          "[optional] Boolean indicating whether the users will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
        ),
        'splashTimeout?': type
          .enumerated(
            30,
            60,
            120,
            240,
            480,
            720,
            1080,
            1440,
            2880,
            5760,
            7200,
            10080,
            20160,
            43200,
            86400,
            129600,
          )
          .describe(
            'Splash timeout in minutes. This will determine how often users will see the splash page.',
          ),
        'redirectUrl?': type('string').describe(
          'The custom redirect URL where the users will go after the splash page.',
        ),
        'useRedirectUrl?': type('boolean').describe(
          'The Boolean indicating whether the the user will be redirected to the custom redirect URL after the splash page. A custom redirect URL must be set if this is true.',
        ),
        'welcomeMessage?': type('string').describe(
          'The welcome message for the users on the splash page.',
        ),
        'userConsent?': type({
          'required?': type('boolean').describe('Whether users must provide consent'),
          'message?': type('string').describe('Consent message displayed to users'),
        }).describe('User consent settings'),
        'themeId?': type('string').describe('The id of the selected splash theme.'),
        'splashLogo?': type({
          'md5?': type('string | null').describe(
            'The MD5 value of the logo file. Setting this to null will remove the logo from the splash page.',
          ),
          'extension?': type('string').describe('The extension of the logo file.'),
          'image?': type({
            'format?': type("'gif' | 'jpg' | 'png'").describe(
              "The format of the encoded contents. Supported formats are 'png', 'gif', and jpg'.",
            ),
            'contents?': type('string').describe(
              'The file contents (a base 64 encoded string) of your new logo.',
            ),
          }).describe('Properties for setting a new image.'),
        }).describe('The logo used in the splash page.'),
        'splashImage?': type({
          'md5?': type('string | null').describe(
            'The MD5 value of the image file. Setting this to null will remove the image from the splash page.',
          ),
          'extension?': type('string').describe('The extension of the image file.'),
          'image?': type({
            'format?': type("'gif' | 'jpg' | 'png'").describe(
              "The format of the encoded contents. Supported formats are 'png', 'gif', and jpg'.",
            ),
            'contents?': type('string').describe(
              'The file contents (a base 64 encoded string) of your new image.',
            ),
          }).describe('Properties for setting a new image.'),
        }).describe('The image used in the splash page.'),
        'splashPrepaidFront?': type({
          'md5?': type('string | null').describe(
            'The MD5 value of the prepaid front image file. Setting this to null will remove the prepaid front from the splash page.',
          ),
          'extension?': type('string').describe('The extension of the prepaid front image file.'),
          'image?': type({
            'format?': type("'gif' | 'jpg' | 'png'").describe(
              "The format of the encoded contents. Supported formats are 'png', 'gif', and jpg'.",
            ),
            'contents?': type('string').describe(
              'The file contents (a base 64 encoded string) of your new prepaid front.',
            ),
          }).describe('Properties for setting a new image.'),
        }).describe('The prepaid front image used in the splash page.'),
        'blockAllTrafficBeforeSignOn?': type('boolean').describe(
          'How restricted allowing traffic should be. If true, all traffic types are blocked until the splash page is acknowledged. If false, all non-HTTP traffic is allowed before the splash page is acknowledged.',
        ),
        'controllerDisconnectionBehavior?': type("'default' | 'open' | 'restricted'").describe(
          "How login attempts should be handled when the controller is unreachable. Can be either 'open', 'restricted', or 'default'.",
        ),
        'allowSimultaneousLogins?': type('boolean').describe(
          'Whether or not to allow simultaneous logins from different devices.',
        ),
        'guestSponsorship?': type({
          'durationInMinutes?': type('number.integer').describe(
            'Duration in minutes of sponsored guest authorization. Must be between 1 and 60480 (6 weeks)',
          ),
          'guestCanRequestTimeframe?': type('boolean').describe(
            'Whether or not guests can specify how much time they are requesting.',
          ),
        }).describe('Details associated with guest sponsored splash.'),
        'billing?': type({
          'freeAccess?': type({
            'enabled?': type('boolean').describe('Whether or not free access is enabled.'),
            'durationInMinutes?': type('number.integer').describe(
              'How long a device can use a network for free.',
            ),
          }).describe('Details associated with a free access plan with limits.'),
          'prepaidAccessFastLoginEnabled?': type('boolean').describe(
            'Whether or not billing uses the fast login prepaid access option.',
          ),
          'replyToEmailAddress?': type('string').describe(
            'The email address that receives replies from clients.',
          ),
        }).describe('Details associated with billing splash.'),
        'sentryEnrollment?': type({
          'systemsManagerNetwork?': type({
            id: type('string').describe('The network ID of the Systems Manager network.'),
          }).describe('Systems Manager network targeted for sentry enrollment.'),
          'strength?': type("'click-through' | 'focused' | 'strict'").describe(
            "The strength of the enforcement of selected system types. Must be one of: 'focused', 'click-through', and 'strict'.",
          ),
          'enforcedSystems?': type('string[]').describe(
            "The system types that the Sentry enforces. Must be included in: 'iOS, 'Android', 'macOS', and 'Windows'.",
          ),
        }).describe('Systems Manager sentry enrollment splash settings.'),
        'selfRegistration?': type({
          'enabled?': type('boolean').describe(
            'Whether or not to allow users to create their own account on the network.',
          ),
          'authorizationType?': type("'admin' | 'auto' | 'self_email'").describe(
            'How created user accounts should be authorized. Must be included in: [admin, auto, self_email]',
          ),
        }).describe('Self-registration settings for splash with Meraki authentication.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/trafficShaping/rules',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/trafficShaping/rules',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'trafficShapingEnabled?': type('boolean').describe(
          'Whether traffic shaping rules are applied to clients on your SSID.',
        ),
        'defaultRulesEnabled?': type('boolean').describe(
          "Whether default traffic shaping rules are enabled (true) or disabled (false). There are 4 default rules, which can be seen on your network's traffic shaping page. Note that default rules count against the rule limit of 8.",
        ),
        'rules?': type(
          type({
            definitions: type(
              type({
                type: type(
                  "'application' | 'applicationCategory' | 'host' | 'ipRange' | 'localNet' | 'port'",
                ).describe(
                  "The type of definition. Can be one of 'application', 'applicationCategory', 'host', 'port', 'ipRange' or 'localNet'.",
                ),
                value: type('string').describe(
                  '    If "type" is \'host\', \'port\', \'ipRange\' or \'localNet\', then "value" must be a string, matching either\n    a hostname (e.g. "somesite.com"), a port (e.g. 8080), or an IP range ("192.1.0.0",\n    "192.1.0.0/16", or "10.1.0.0/16:80"). \'localNet\' also supports CIDR notation, excluding\n    custom ports.\n     If "type" is \'application\' or \'applicationCategory\', then "value" must be an object\n    with the structure { "id": "meraki:layer7/..." }, where "id" is the application category or\n    application ID (for a list of IDs for your network, use the trafficShaping/applicationCategories\n    endpoint).\n',
                ),
              }),
            )
              .array()
              .describe(
                '    A list of objects describing the definitions of your traffic shaping rule. At least one definition is required.\n',
              ),
            'perClientBandwidthLimits?': type({
              'settings?': type('string').describe(
                "How bandwidth limits are applied by your rule. Can be one of 'network default', 'ignore' or 'custom'.",
              ),
              'bandwidthLimits?': type({
                'limitUp?': type('number.integer').describe(
                  'The maximum upload limit (integer, in Kbps).',
                ),
                'limitDown?': type('number.integer').describe(
                  'The maximum download limit (integer, in Kbps).',
                ),
              }).describe(
                "The bandwidth limits object, specifying the upload ('limitUp') and download ('limitDown') speed in Kbps. These are only enforced if 'settings' is set to 'custom'.",
              ),
            }).describe('    An object describing the bandwidth settings for your rule.\n'),
            'dscpTagValue?': type('number.integer | null').describe(
              "    The DSCP tag applied by your rule. null means 'Do not change DSCP tag'.\n    For a list of possible tag values, use the trafficShaping/dscpTaggingOptions endpoint.\n",
            ),
            'pcpTagValue?': type('number.integer | null').describe(
              "    The PCP tag applied by your rule. Can be 0 (lowest priority) through 7 (highest priority).\n    null means 'Do not set PCP tag'.\n",
            ),
          }),
        )
          .array()
          .describe(
            '    An array of traffic shaping rules. Rules are applied in the order that\n    they are specified in. An empty list (or null) means no rules. Note that\n    you are allowed a maximum of 8 rules.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/vpn',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/vpn',
    sValidator('param', type({ networkId: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'concentrator?': type({
          'networkId?': type('string').describe(
            'The network ID of the concentrator that should be set.',
          ),
          'vlanId?': type('number.integer').describe(
            'The VLAN that should be tagged for the concentrator.',
          ),
        }).describe('The VPN concentrator settings for this SSID.'),
        'splitTunnel?': type({
          'enabled?': type('boolean').describe('If true, VPN split tunnel is enabled.'),
          'rules?': type(
            type({
              'protocol?': type("'Any' | 'TCP' | 'UDP'").describe(
                'Protocol for this split tunnel rule.',
              ),
              destCidr: type('string').describe(
                "Destination for this split tunnel rule. IP address, fully-qualified domain names (FQDN) or 'any'.",
              ),
              'destPort?': type('string').describe(
                "Destination port for this split tunnel rule, (integer in the range 1-65535), or 'any'.",
              ),
              policy: type('string').describe(
                "Traffic policy specified for this split tunnel rule, 'allow' or 'deny'.",
              ),
              'comment?': type('string').describe(
                'Description for this split tunnel rule (optional).',
              ),
            }),
          )
            .array()
            .describe('List of VPN split tunnel rules.'),
        }).describe('The VPN split tunnel settings for this SSID.'),
        'failover?': type({
          'requestIp?': type('string').describe(
            'IP addressed reserved on DHCP server where SSID will terminate.',
          ),
          'heartbeatInterval?': type('number.integer').describe('Idle timer interval in seconds.'),
          'idleTimeout?': type('number.integer').describe('Idle timer timeout in seconds.'),
        }).describe(
          'Secondary VPN concentrator settings. This is only used when two VPN concentrators are configured on the SSID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/wireless/usageHistory',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoResolution?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clientId?': 'string',
        'deviceSerial?': 'string',
        'apTag?': 'string',
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/networks/:networkId/wireless/zigbee',
    sValidator('param', type({ networkId: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('To enable/disable Zigbee on the network'),
        'iotController?': type({
          'serial?': type('string | null').describe('Device Serial number'),
        }).describe("Zigbee's IoT controller details"),
        'lockManagement?': type({
          'address?': type('string').describe('Valid hostname or IP address'),
          'username?': type('string').describe('Username'),
          'password?': type('string').describe('Password'),
        }).describe('Login Credentials of on-premises lock management'),
        'defaults?': type({
          'transmitPowerLevel?': type('number.integer >= 10 & number.integer <= 20').describe(
            'Transmit Power Level',
          ),
          'channel?': type('string').describe('Channel'),
        }).describe('Default Settings for Zigbee Devices'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
