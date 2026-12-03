import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const devicesHandler = new Hono()
  .get('/devices/:serial', sValidator('param', type({ serial: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/devices/:serial',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe('The name of a device'),
        'tags?': type('string[]').describe('The list of tags of a device'),
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The latitude of a device'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The longitude of a device'),
        'address?': type('string | null').describe('The address of a device'),
        'notes?': type('string | null').describe(
          'The notes for the device. String. Limited to 255 characters.',
        ),
        'moveMapMarker?': type('boolean').describe(
          'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
        ),
        'switchProfileId?': type('string | null').describe(
          "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
        ),
        'floorPlanId?': type('string | null').describe(
          'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/dhcp/subnets',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/interfaces/ports/update',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'interface?': type({
          'slot?': type('number.integer | null').describe('The slot number for the port'),
          'subslot?': type('number.integer | null').describe('The subslot number for the port'),
          'number?': type('number.integer').describe('The leaf port number'),
        }).describe('The interface tuple used to identify the port'),
        'enabled?': type('boolean').describe('Indicates whether the port is enabled'),
        'personality?': type({
          mode: type("'lan' | 'wan'").describe(
            "The type of interface, 'wan' or 'lan', the port is configured as",
          ),
          'layer?': type({
            'mode?': type('2 | 3').describe('The layer at which the port operates'),
          }).describe("Describes the port's layer configurability"),
        }).describe("Describes the port's configurability"),
        'uplink?': type({
          'type?': type("'cellular' | 'ethernet' | null").describe('Describes the uplink device'),
        }).describe("The port's settings when in WAN mode"),
        'downlink?': type({
          'mode?': type("'access' | 'trunk'").describe(
            "Indicates whether the port is in 'trunk' or 'access' mode",
          ),
          'sgt?': type({
            'id?': type('string | null').describe(
              'Adaptive policy group ID that all traffic originating from this port is assigned to',
            ),
          }).describe('Security Group Tag settings for this port'),
          'access?': type({
            'vlan?': type('string').describe(
              "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
            ),
            'policy?': type({
              'type?': type(
                "'802.1X' | 'MAC RADIUS' | 'access-manager' | 'hybrid' | 'open' | null",
              ).describe("The access policy that will be enforced by the 'access' VLAN"),
            }).describe('The access policy settings for this port'),
          }).describe("The port's settings when in 'access' mode"),
          'trunk?': type({
            'nativeVlan?': type('string').describe(
              'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
            ),
            'allowedVlans?': type('string[]').describe(
              "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
            ),
            'sgt?': type({
              'enabled?': type('boolean').describe(
                'Indicates whether the trunk port is Peer SGT capable',
              ),
            }).describe('Security Group Tag settings for this trunk port'),
          }).describe("The port's settings when in 'trunk' mode"),
        }).describe("The port's VLAN settings when in LAN mode"),
        'profile?': type({
          'id?': type('string | null').describe(
            'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
          ),
        }).describe("The optional LAN port's profile which it inherits from"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/interfaces/ports/:number',
    sValidator('param', type({ serial: 'string', number: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('Indicates whether the port is enabled'),
        'personality?': type({
          mode: type("'lan' | 'wan'").describe(
            "The type of interface, 'wan' or 'lan', the port is configured as",
          ),
          'layer?': type({
            'mode?': type('2 | 3').describe('The layer at which the port operates'),
          }).describe("Describes the port's layer configurability"),
        }).describe("Describes the port's configurability"),
        'uplink?': type({
          'type?': type("'cellular' | 'ethernet' | null").describe('Describes the uplink device'),
        }).describe("The port's settings when in WAN mode"),
        'downlink?': type({
          'mode?': type("'access' | 'trunk'").describe(
            "Indicates whether the port is in 'trunk' or 'access' mode",
          ),
          'sgt?': type({
            'id?': type('string | null').describe(
              'Adaptive policy group ID that all traffic originating from this port is assigned to',
            ),
          }).describe('Security Group Tag settings for this port'),
          'access?': type({
            'vlan?': type('string').describe(
              "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
            ),
            'policy?': type({
              'type?': type(
                "'802.1X' | 'MAC RADIUS' | 'access-manager' | 'hybrid' | 'open' | null",
              ).describe("The access policy that will be enforced by the 'access' VLAN"),
            }).describe('The access policy settings for this port'),
          }).describe("The port's settings when in 'access' mode"),
          'trunk?': type({
            'nativeVlan?': type('string').describe(
              'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
            ),
            'allowedVlans?': type('string[]').describe(
              "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
            ),
            'sgt?': type({
              'enabled?': type('boolean').describe(
                'Indicates whether the trunk port is Peer SGT capable',
              ),
            }).describe('Security Group Tag settings for this trunk port'),
          }).describe("The port's settings when in 'trunk' mode"),
        }).describe("The port's VLAN settings when in LAN mode"),
        'profile?': type({
          'id?': type('string | null').describe(
            'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
          ),
        }).describe("The optional LAN port's profile which it inherits from"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/performance',
    sValidator('param', type({ serial: 'string' })),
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
              .atLeast(1800)
              .atMost(1209600),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated/vlanAssignments',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/radio/settings',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/radio/settings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'rfProfileId?': type('string | null').describe(
          'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
        ),
        'twoFourGhzSettings?': type({
          'channel?': type(type.enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14))
            .or('null')
            .describe(
              "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
            ),
          'targetPower?': type('number.integer | null').describe(
            'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
          ),
        }).describe('Manual radio settings for 2.4 GHz.'),
        'fiveGhzSettings?': type({
          'channel?': type(
            type.enumerated(
              36,
              40,
              44,
              48,
              52,
              56,
              60,
              64,
              100,
              104,
              108,
              112,
              116,
              120,
              124,
              128,
              132,
              136,
              140,
              144,
              149,
              153,
              157,
              161,
              165,
              169,
              173,
              177,
            ),
          )
            .or('null')
            .describe(
              "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
            ),
          'channelWidth?': type('0 | 20 | 40 | 80 | 160 | null').describe(
            "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
          ),
          'targetPower?': type('number.integer | null').describe(
            'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
          ),
        }).describe('Manual radio settings for 5 GHz.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/uplinks/settings',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/uplinks/settings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        interfaces: type({
          'wan1?': type({
            'enabled?': type('boolean').describe('Enable or disable the interface.'),
            'vlanTagging?': type({
              'enabled?': type('boolean').describe('Whether VLAN tagging is enabled.'),
              'vlanId?': type('number.integer').describe(
                'The ID of the VLAN to use for VLAN tagging.',
              ),
            }).describe('VLAN tagging settings.'),
            'svis?': type({
              'ipv4?': type({
                'assignmentMode?': type("'dynamic' | 'static'").describe(
                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                ),
                'address?': type('string').describe(
                  'IP address and subnet mask when in static mode.',
                ),
                'gateway?': type('string').describe('Gateway IP address when in static mode.'),
                'nameservers?': type({
                  'addresses?': type('string[]').describe(
                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                  ),
                }).describe('The nameserver settings for this SVI.'),
              }).describe('IPv4 settings for static/dynamic mode.'),
              'ipv6?': type({
                'assignmentMode?': type("'dynamic' | 'static'").describe(
                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                ),
                'address?': type('string').describe(
                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                ),
                'gateway?': type('string').describe(
                  'Static gateway that will override the one received by autoconf.',
                ),
                'nameservers?': type({
                  'addresses?': type('string[]').describe(
                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                  ),
                }).describe('The nameserver settings for this SVI.'),
              }).describe('IPv6 settings for static/dynamic mode.'),
            }).describe('SVI settings by protocol.'),
            'pppoe?': type({
              'enabled?': type('boolean').describe('Whether PPPoE is enabled.'),
              'authentication?': type({
                'enabled?': type('boolean').describe('Whether PPPoE authentication is enabled.'),
                'username?': type('string').describe('Username for PPPoE authentication.'),
                'password?': type('string').describe(
                  'Password for PPPoE authentication. This parameter is not returned.',
                ),
              }).describe('Settings for PPPoE Authentication.'),
            }).describe('Configuration options for PPPoE.'),
            'transition?': type({
              'enabled?': type('boolean').describe(
                'Whether the IPoE transition IPv4 to IPv6 is enabled.',
              ),
              'mode?': type("'DS-Lite' | 'IP-in-IP' | 'MAP-E' | 'MAP-T'").describe(
                'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
              ),
              'authentication?': type({
                'enabled?': type('boolean').describe(
                  'Whether IPoE transition  authentication is enabled.',
                ),
                'username?': type('string | null').describe(
                  'Username for IPoE transition authentication.',
                ),
                'password?': type('string').describe(
                  'Password for IPoE transition authentication. This parameter is not returned.',
                ),
              }).describe('Settings for IPoE transition Authentication.'),
              'ipv4?': type({
                'local?': type({
                  'address?': type('string | null').describe(
                    'Static IPv4 information used for host origination and NAT44 translation',
                  ),
                }).describe('Static IPv4 settings for the IPoE transition.'),
              }).describe('IPv4 specific settings for the IPoE transition.'),
              'ipv6?': type({
                'borderRelay?': type({
                  'mode?': type('string').describe(
                    'Mode selection for the border relay for the IPoE transition.',
                  ),
                  'address?': type('string | null').describe(
                    'CIDR for the border relay for the IPoE transition authentication.',
                  ),
                }).describe(
                  'Settings for the border relay for the  IPoE transition Authentication.',
                ),
                'interfaceId?': type('string | null').describe(
                  'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                ),
              }).describe('IPv6 specific settings for the IPoE transition.'),
              'isp?': type({
                'name?': type('string | null').describe('ISP name for the IPoE transition.'),
              }).describe('ISP selection for the  IPoE transition.'),
              'map?': type({
                'rules?': type({
                  'source?': type("'DHCPv6' | 'HTTPS' | 'manual' | null").describe(
                    'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                  ),
                  'entries?': type(
                    type(
                      type({
                        ipv6: type({
                          prefix: type({
                            address: type('string').describe(
                              'IPv6 network address used by the MAP rule, without the prefix length.',
                            ),
                            length: type('number.integer >= 0 & number.integer <= 128').describe(
                              'IPv6 prefix length (0-128).',
                            ),
                          }).describe('IPv6 prefix used by the MAP rule.'),
                        }).describe('IPv6 settings used by the MAP rule.'),
                        ipv4: type({
                          prefix: type({
                            address: type('string').describe(
                              'IPv4 network address used by the MAP rule, without the prefix length.',
                            ),
                            length: type('number.integer >= 0 & number.integer <= 32').describe(
                              'IPv4 prefix length (0-32).',
                            ),
                          }).describe('IPv4 prefix used by the MAP rule.'),
                        }).describe('IPv4 settings used by the MAP rule.'),
                        borderRelay: type({
                          'address?': type('string | null').describe(
                            'IPv6 border relay address for MAP-E.',
                          ),
                          'prefix?': type('string | null').describe(
                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                          ),
                        }).describe('MAP border relay address or prefix.'),
                        eaBitLength: type('number.integer >= 0 & number.integer <= 48').describe(
                          'Embedded address bit length (0-48).',
                        ),
                        psIdOffset: type('number.integer >= 0 & number.integer <= 15').describe(
                          'PSID offset (0-15).',
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] <= 1'))
                    .describe('Manual MAP rules. At most one entry is supported.'),
                }).describe('MAP rule source and manual rule entries.'),
                'draft?': type({
                  'enabled?': type('boolean | null').describe(
                    'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                  ),
                }).describe('MAP-E draft mode.'),
              }).describe('MAP-E/MAP-T settings for the IPoE transition.'),
            }).describe('Configuration options for IPoE transition IPv4 to IPv6.'),
          }).describe('WAN 1 settings.'),
          'wan2?': type({
            'enabled?': type('boolean').describe('Enable or disable the interface.'),
            'vlanTagging?': type({
              'enabled?': type('boolean').describe('Whether VLAN tagging is enabled.'),
              'vlanId?': type('number.integer').describe(
                'The ID of the VLAN to use for VLAN tagging.',
              ),
            }).describe('VLAN tagging settings.'),
            'svis?': type({
              'ipv4?': type({
                'assignmentMode?': type("'dynamic' | 'static'").describe(
                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                ),
                'address?': type('string').describe(
                  'IP address and subnet mask when in static mode.',
                ),
                'gateway?': type('string').describe('Gateway IP address when in static mode.'),
                'nameservers?': type({
                  'addresses?': type('string[]').describe(
                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                  ),
                }).describe('The nameserver settings for this SVI.'),
              }).describe('IPv4 settings for static/dynamic mode.'),
              'ipv6?': type({
                'assignmentMode?': type("'dynamic' | 'static'").describe(
                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                ),
                'address?': type('string').describe(
                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                ),
                'gateway?': type('string').describe(
                  'Static gateway that will override the one received by autoconf.',
                ),
                'nameservers?': type({
                  'addresses?': type('string[]').describe(
                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                  ),
                }).describe('The nameserver settings for this SVI.'),
              }).describe('IPv6 settings for static/dynamic mode.'),
            }).describe('SVI settings by protocol.'),
            'pppoe?': type({
              'enabled?': type('boolean').describe('Whether PPPoE is enabled.'),
              'authentication?': type({
                'enabled?': type('boolean').describe('Whether PPPoE authentication is enabled.'),
                'username?': type('string').describe('Username for PPPoE authentication.'),
                'password?': type('string').describe(
                  'Password for PPPoE authentication. This parameter is not returned.',
                ),
              }).describe('Settings for PPPoE Authentication.'),
            }).describe('Configuration options for PPPoE.'),
            'transition?': type({
              'enabled?': type('boolean').describe(
                'Whether the IPoE transition IPv4 to IPv6 is enabled.',
              ),
              'mode?': type("'DS-Lite' | 'IP-in-IP' | 'MAP-E' | 'MAP-T'").describe(
                'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
              ),
              'authentication?': type({
                'enabled?': type('boolean').describe(
                  'Whether IPoE transition  authentication is enabled.',
                ),
                'username?': type('string | null').describe(
                  'Username for IPoE transition authentication.',
                ),
                'password?': type('string').describe(
                  'Password for IPoE transition authentication. This parameter is not returned.',
                ),
              }).describe('Settings for IPoE transition Authentication.'),
              'ipv4?': type({
                'local?': type({
                  'address?': type('string | null').describe(
                    'Static IPv4 information used for host origination and NAT44 translation',
                  ),
                }).describe('Static IPv4 settings for the IPoE transition.'),
              }).describe('IPv4 specific settings for the IPoE transition.'),
              'ipv6?': type({
                'borderRelay?': type({
                  'mode?': type('string').describe(
                    'Mode selection for the border relay for the IPoE transition.',
                  ),
                  'address?': type('string | null').describe(
                    'CIDR for the border relay for the IPoE transition authentication.',
                  ),
                }).describe(
                  'Settings for the border relay for the  IPoE transition Authentication.',
                ),
                'interfaceId?': type('string | null').describe(
                  'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                ),
              }).describe('IPv6 specific settings for the IPoE transition.'),
              'isp?': type({
                'name?': type('string | null').describe('ISP name for the IPoE transition.'),
              }).describe('ISP selection for the  IPoE transition.'),
              'map?': type({
                'rules?': type({
                  'source?': type("'DHCPv6' | 'HTTPS' | 'manual' | null").describe(
                    'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                  ),
                  'entries?': type(
                    type(
                      type({
                        ipv6: type({
                          prefix: type({
                            address: type('string').describe(
                              'IPv6 network address used by the MAP rule, without the prefix length.',
                            ),
                            length: type('number.integer >= 0 & number.integer <= 128').describe(
                              'IPv6 prefix length (0-128).',
                            ),
                          }).describe('IPv6 prefix used by the MAP rule.'),
                        }).describe('IPv6 settings used by the MAP rule.'),
                        ipv4: type({
                          prefix: type({
                            address: type('string').describe(
                              'IPv4 network address used by the MAP rule, without the prefix length.',
                            ),
                            length: type('number.integer >= 0 & number.integer <= 32').describe(
                              'IPv4 prefix length (0-32).',
                            ),
                          }).describe('IPv4 prefix used by the MAP rule.'),
                        }).describe('IPv4 settings used by the MAP rule.'),
                        borderRelay: type({
                          'address?': type('string | null').describe(
                            'IPv6 border relay address for MAP-E.',
                          ),
                          'prefix?': type('string | null').describe(
                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                          ),
                        }).describe('MAP border relay address or prefix.'),
                        eaBitLength: type('number.integer >= 0 & number.integer <= 48').describe(
                          'Embedded address bit length (0-48).',
                        ),
                        psIdOffset: type('number.integer >= 0 & number.integer <= 15').describe(
                          'PSID offset (0-15).',
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] <= 1'))
                    .describe('Manual MAP rules. At most one entry is supported.'),
                }).describe('MAP rule source and manual rule entries.'),
                'draft?': type({
                  'enabled?': type('boolean | null').describe(
                    'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                  ),
                }).describe('MAP-E draft mode.'),
              }).describe('MAP-E/MAP-T settings for the IPoE transition.'),
            }).describe('Configuration options for IPoE transition IPv4 to IPv6.'),
          }).describe('WAN 2 settings.'),
        })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['wan1', 'wan2'].includes(key) ||
                type({
                  'mtu?': type({
                    limit: type('number.integer >= 1280 & number.integer <= 1500 | null').describe(
                      'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                    ),
                  }).describe('Configuration options for MTU.'),
                })
                  .describe('Settings for an additional wired WAN interface.')
                  .allows(value),
            ),
          )
          .describe('Interface settings.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/vmx/authenticationToken',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/blinkLeds',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'duration?': type('number.integer').describe(
          'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
        ),
        'period?': type('number.integer').describe(
          'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
        ),
        'duty?': type('number.integer').describe(
          'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/live',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    sValidator('param', type({ serial: 'string' })),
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
        'objectType?': "'person' | 'vehicle'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    sValidator('param', type({ serial: 'string' })),
    sValidator('query', type({ 'objectType?': "'person' | 'vehicle'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    sValidator('param', type({ serial: 'string', zoneId: 'string' })),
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
              .atMost(50400),
          ),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'objectType?': "'person' | 'vehicle'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/clip',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'query',
      type({
        startTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'imagerId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/customAnalytics',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/customAnalytics',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('Enable custom analytics'),
        'artifactId?': type('string').describe('The ID of the custom analytics artifact'),
        'parameters?': type(
          type({
            name: type('string').describe('Name of the parameter'),
            value: type('string').describe('Value of the parameter'),
          }),
        )
          .array()
          .describe('Parameters for the custom analytics workload'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/camera/generateSnapshot',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
        ),
        'fullframe?': type('boolean').describe(
          '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetention',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetention',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'profileId?': type('string | null').describe(
          "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
        ),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
        ),
        'audioRecordingEnabled?': type('boolean').describe(
          'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
        ),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
        ),
        'quality?': type("'Enhanced' | 'High' | 'Standard' | 'Ultra'").describe(
          "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
        ),
        'resolution?': type(
          "'1080x1080' | '1280x720' | '1920x1080' | '2112x2112' | '2688x1512' | '2880x2880' | '3840x2160'",
        ).describe(
          "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
        ),
        'motionDetectorVersion?': type('1 | 2').describe(
          'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:serial/camera/sense', sValidator('param', type({ serial: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/devices/:serial/camera/sense',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'senseEnabled?': type('boolean').describe(
          'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
        ),
        'mqttBrokerId?': type('string | null').describe(
          'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
        ),
        'audioDetection?': type({
          'enabled?': type('boolean').describe(
            'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
          ),
        }).describe('The details of the audio detection config.'),
        'detectionModelId?': type('string').describe('The ID of the object detection model'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense/objectDetectionModels',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'externalRtspEnabled?': type('boolean').describe(
          'Boolean indicating if external rtsp stream is exposed',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/videoLink',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/wirelessProfiles',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/wirelessProfiles',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        ids: type({
          primary: type('string | null').describe('The id of the primary wireless profile'),
          secondary: type('string | null').describe('The id of the secondary wireless profile'),
          'backup?': type('string | null').describe('The id of the backup wireless profile'),
        }).describe('The ids of the wireless profile to assign to the given camera'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/geolocations',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe(
          'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:serial/cellular/sims', sValidator('param', type({ serial: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/devices/:serial/cellular/sims',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'sims?': type(
          type({
            'slot?': type('string').describe(
              "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
            ),
            'isPrimary?': type('boolean').describe(
              "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
            ),
            'apns?': type(
              type({
                name: type('string').describe('APN name.'),
                allowedIpTypes: type('string[]').describe(
                  "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                ),
                'authentication?': type({
                  'type?': type("'chap' | 'none' | 'pap'").describe('APN auth type.'),
                  'username?': type('string').describe('APN username, if type is set.'),
                  'password?': type('string').describe(
                    'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                  ),
                }).describe('APN authentication configurations.'),
              }),
            )
              .array()
              .describe('APN configurations. If empty, the default APN will be used.'),
            'simOrder?': type('number.integer').describe(
              'Priority of SIM slot being configured. Use a value between 1 and total number of SIMs available. The value must be unique for each SIM.',
            ),
          }),
        )
          .array()
          .describe(
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
          ),
        'simOrdering?': type('string[]').describe(
          "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
        ),
        'simFailover?': type({
          'enabled?': type('boolean').describe('Failover to secondary SIM (optional)'),
          'timeout?': type('number.integer | null').describe(
            'Failover timeout in seconds (optional)',
          ),
        }).describe('SIM Failover settings.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/cellular/uplinks/bands/masks/update',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        slot: type("'sim1' | 'sim2' | 'sim3'").describe(
          'Required parameter for the SIM slot to update the cellular band mask for',
        ),
        type: type("'5GNSA' | '5GSA' | 'LTE'").describe(
          'Required parameter for the signal type to update the cellular band mask for',
        ),
        masked: type('string[]').describe(
          "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/lan',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/lan',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'reservedIpRanges?': type(
          type({
            start: type('string').describe('Starting IP included in the reserved range of IPs'),
            end: type('string').describe('Ending IP included in the reserved range of IPs'),
            comment: type('string').describe('Comment explaining the reserved IP range'),
          }),
        )
          .array()
          .describe('list of all reserved IP ranges for a single MG'),
        'fixedIpAssignments?': type(
          type({
            'name?': type('string').describe('A descriptive name of the assignment'),
            ip: type('string').describe(
              'The IP address you want to assign to a specific server or device',
            ),
            mac: type('string').describe(
              'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            ),
          }),
        )
          .array()
          .describe('list of all fixed IP assignments for a single MG'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/portForwardingRules',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/portForwardingRules',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'name?': type('string').describe('A descriptive name for the rule'),
            lanIp: type('string').describe(
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            ),
            publicPort: type('string').describe(
              'A port or port ranges that will be forwarded to the host on the LAN',
            ),
            localPort: type('string').describe(
              'A port or port ranges that will receive the forwarded traffic from the WAN',
            ),
            'allowedIps?': type('string[]').describe(
              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
            ),
            protocol: type('string').describe('TCP or UDP'),
            access: type('string').describe(
              '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            ),
          }),
        )
          .array()
          .describe('An array of port forwarding params'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/certificates/:certificateSerial/revoke',
    sValidator('param', type({ serial: 'string', certificateSerial: 'string' })),
    sValidator(
      'json',
      type({
        'reason?': type(
          "'aACompromise' | 'affiliationChanged' | 'cACompromise' | 'certificateHold' | 'cessationOfOperation' | 'keyCompromise' | 'privilegeWithdrawn' | 'removeFromCRL' | 'superseded' | 'unspecified'",
        ).describe('Revocation reason per RFC 5280; omit to use `unspecified`'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    sValidator('param', type({ serial: 'string' })),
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
    '/devices/:serial/liveTools/arpTable',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/arpTable/:arpTableId',
    sValidator('param', type({ serial: 'string', arpTableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/cableTest',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        ports: type('string[]').describe(
          'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
        ),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/cableTest/:id',
    sValidator('param', type({ serial: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/leds/blink',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        duration: type('number.integer').describe('The duration in seconds to blink LEDs.'),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/leds/blink/:ledsBlinkId',
    sValidator('param', type({ serial: 'string', ledsBlinkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/macTable',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'mac?': type('string').describe(
          "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
        ),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/macTable/:macTableId',
    sValidator('param', type({ serial: 'string', macTableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/multicastRouting',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/multicastRouting/:multicastRoutingId',
    sValidator('param', type({ serial: 'string', multicastRoutingId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ping',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        target: type('string').describe('FQDN, IPv4 or IPv6 address'),
        'count?': type('number.integer').describe(
          'Count parameter to pass to ping. [1..5], default 5',
        ),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ping/:id',
    sValidator('param', type({ serial: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/pingDevice',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'count?': type('number.integer').describe(
          'Count parameter to pass to ping. [1..5], default 5',
        ),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/pingDevice/:id',
    sValidator('param', type({ serial: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/cycle',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        ports: type('string[]').describe(
          'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
        ),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/cycle/:id',
    sValidator('param', type({ serial: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/status',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/status/:jobId',
    sValidator('param', type({ serial: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/power/usage',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/power/usage/:jobId',
    sValidator('param', type({ serial: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/route/details',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        type: type("'BGP'").describe(
          "The type of the route provided. The only supported value for now is 'BGP'.",
        ),
        vrf: type({ name: type('string').describe('The name of the route VRF.') }).describe(
          'The route VRF to inspect.',
        ),
        destination: type({
          subnet: type('string').describe(
            'The route destination subnet, represented in CIDR format.',
          ),
        }).describe('The destination of the route provided'),
        nextHop: type({
          address: type('string').describe('The route next-hop represented in regular ip format.'),
        }).describe('The next-hop-IP of the route provided.'),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/route/details/:jobId',
    sValidator('param', type({ serial: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/lookups',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'type?': type(
          "'BGP' | 'EIGRP' | 'HSRP' | 'IGRP' | 'ISIS' | 'LISP' | 'NAT' | 'ND' | 'NHRP' | 'OMP' | 'OSPF' | 'RIP' | 'default WAN' | 'direct' | 'static'",
        ).describe('The type of route defined'),
        'destination?': type({
          'address?': type('string').describe(
            'The destination IP address to find a longest prefix match route',
          ),
          'subnet?': type('string').describe(
            'The destination subnet in CIDR format to find matching routes',
          ),
        }).describe('The destination IP or subnet to lookup'),
        'nextHop?': type({
          'address?': type('string').describe('The IP address of the next hop'),
        }).describe('The next hop to lookup'),
        'vpn?': type({
          'peer?': type({
            'id?': type('string').describe('The Network ID of the VPN peer'),
          }).describe('The VPN peer to lookup'),
        }).describe('VPN related search criteria'),
        'vrf?': type({
          'names?': type('string[]').describe(
            'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
          ),
        }).describe('Virtual routing and forwarding (VRF) search criteria'),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/lookups/:id',
    sValidator('param', type({ serial: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/summaries',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/summaries/:id',
    sValidator('param', type({ serial: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/throughputTest',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/throughputTest/:throughputTestId',
    sValidator('param', type({ serial: 'string', throughputTestId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/wakeOnLan',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        vlanId: type('number.integer').describe("The target's VLAN (1 to 4094)"),
        mac: type('string').describe("The target's MAC address"),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/wakeOnLan/:wakeOnLanId',
    sValidator('param', type({ serial: 'string', wakeOnLanId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:serial/lldpCdp', sValidator('param', type({ serial: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:serial/lossAndLatencyHistory',
    sValidator('param', type({ serial: 'string' })),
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
        'uplink?': "'cellular' | 'wan1' | 'wan2' | 'wan3' | 'wan4'",
        ip: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/managementInterface',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/managementInterface',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'wan1?': type({
          'wanEnabled?': type("'disabled' | 'enabled' | 'not configured'").describe(
            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
          ),
          'usingStaticIp?': type('boolean').describe(
            'Configure the interface to have static IP settings or use DHCP.',
          ),
          'staticIp?': type('string').describe('The IP the device should use on the WAN.'),
          'staticGatewayIp?': type('string').describe('The IP of the gateway on the WAN.'),
          'staticSubnetMask?': type('string').describe('The subnet mask for the WAN.'),
          'staticDns?': type('string[]').describe('Up to two DNS IPs.'),
          'vlan?': type('number.integer | null').describe(
            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
          ),
        }).describe('WAN 1 settings'),
        'wan2?': type({
          'wanEnabled?': type("'disabled' | 'enabled' | 'not configured'").describe(
            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
          ),
          'usingStaticIp?': type('boolean').describe(
            'Configure the interface to have static IP settings or use DHCP.',
          ),
          'staticIp?': type('string').describe('The IP the device should use on the WAN.'),
          'staticGatewayIp?': type('string').describe('The IP of the gateway on the WAN.'),
          'staticSubnetMask?': type('string').describe('The subnet mask for the WAN.'),
          'staticDns?': type('string[]').describe('Up to two DNS IPs.'),
          'vlan?': type('number.integer | null').describe(
            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
          ),
        }).describe('WAN 2 settings (only for MX devices)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/devices/:serial/reboot', sValidator('param', type({ serial: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:serial/sensor/commands',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'query',
      type({
        'operations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
              .atMost(2592000),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/sensor/commands',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        operation: type(
          "'cycleDownstreamPower' | 'disableDownstreamPower' | 'enableDownstreamPower' | 'refreshData'",
        ).describe(
          "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands/:commandId',
    sValidator('param', type({ serial: 'string', commandId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/relationships',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/sensor/relationships',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'livestream?': type({
          relatedDevices: type(
            type({ serial: type('string').describe('The serial of the related device') }),
          )
            .array()
            .describe('An array of the related devices for the role'),
        }).describe(
          "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:serial/switch/ports', sValidator('param', type({ serial: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/devices/:serial/switch/ports/cycle',
    sValidator('param', type({ serial: 'string' })),
    sValidator('json', type({ ports: type('string[]').describe('List of switch ports') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses',
    sValidator('param', type({ serial: 'string' })),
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
  .get(
    '/devices/:serial/switch/ports/statuses/packets',
    sValidator('param', type({ serial: 'string' })),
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
              .atMost(86400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/:portId',
    sValidator('param', type({ serial: 'string', portId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/ports/:portId',
    sValidator('param', type({ serial: 'string', portId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe(
          'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
        ),
        'tags?': type('string[]').describe('The list of tags of the switch port.'),
        'enabled?': type('boolean').describe('The status of the switch port.'),
        'poeEnabled?': type('boolean').describe('The PoE status of the switch port.'),
        'perpetualPoe?': type({
          'enabled?': type('boolean').describe(
            'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
          ),
        }).describe('Perpetual PoE settings for the switch port.'),
        'fastPoe?': type({
          'enabled?': type('boolean').describe(
            'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
          ),
        }).describe('Fast PoE settings for the switch port.'),
        'type?': type("'access' | 'dad' | 'routed' | 'stack' | 'svl' | 'trunk'").describe(
          "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
        ),
        'vlan?': type('number.integer | null').describe(
          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
        ),
        'voiceVlan?': type('number.integer | null').describe(
          'The voice VLAN of the switch port. Only applicable to access ports.',
        ),
        'allowedVlans?': type('string').describe(
          'The VLANs allowed on the switch port. Only applicable to trunk ports.',
        ),
        'isolationEnabled?': type('boolean').describe('The isolation status of the switch port.'),
        'rstpEnabled?': type('boolean').describe('The rapid spanning tree protocol status.'),
        'stpGuard?': type("'bpdu guard' | 'disabled' | 'loop guard' | 'root guard'").describe(
          "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
        ),
        'stpPortFastTrunk?': type('boolean').describe(
          'The state of STP PortFast Trunk on the switch port.',
        ),
        'linkNegotiation?': type('string').describe('The link speed for the switch port.'),
        'portScheduleId?': type('string | null').describe(
          'The ID of the port schedule. A value of null will clear the port schedule.',
        ),
        'udld?': type("'Alert only' | 'Enforce'").describe(
          'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
        ),
        'accessPolicyType?': type(
          "'Custom access policy' | 'MAC allow list' | 'Open' | 'Sticky MAC allow list'",
        ).describe(
          "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
        ),
        'accessPolicyNumber?': type('number.integer').describe(
          "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
        ),
        'macAllowList?': type('string[]').describe(
          "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
        ),
        'macWhitelistLimit?': type('number.integer | null').describe(
          "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
        ),
        'stickyMacAllowList?': type('string[]').describe(
          "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        ),
        'stickyMacAllowListLimit?': type('number.integer').describe(
          "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        ),
        'stormControlEnabled?': type('boolean').describe(
          'The storm control status of the switch port.',
        ),
        'adaptivePolicyGroupId?': type('string | null').describe(
          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
        ),
        'peerSgtCapable?': type('boolean').describe(
          'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
        ),
        'flexibleStackingEnabled?': type('boolean').describe(
          'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
        ),
        'daiTrusted?': type('boolean').describe(
          'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
        ),
        'profile?': type({
          'enabled?': type('boolean').describe(
            "When enabled, override this port's configuration with a port profile.",
          ),
          'id?': type('string | null').describe(
            "When enabled, the ID of the port profile used to override the port's configuration.",
          ),
          'iname?': type('string | null').describe('When enabled, the IName of the profile.'),
        }).describe('Profile attributes'),
        'dot3az?': type({
          'enabled?': type('boolean').describe(
            'The Energy Efficient Ethernet status of the switch port.',
          ),
        }).describe('dot3az settings for the port'),
        'highSpeed?': type({
          'enabled?': type('boolean').describe('Whether the high-speed logical port is enabled.'),
        }).describe('High speed port enablement settings for a high-speed logical port.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces',
    sValidator('param', type({ serial: 'string' })),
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
    '/devices/:serial/switch/routing/interfaces',
    sValidator('param', type({ serial: 'string' })),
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
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', type({ serial: 'string', interfaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', type({ serial: 'string', interfaceId: 'string' })),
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
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', type({ serial: 'string', interfaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    sValidator('param', type({ serial: 'string', interfaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    sValidator('param', type({ serial: 'string', interfaceId: 'string' })),
    sValidator(
      'json',
      type({
        'dhcpMode?': type("'dhcpDisabled' | 'dhcpRelay' | 'dhcpServer'").describe(
          "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
        ),
        'dhcpRelayServerIps?': type('string[]').describe(
          'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
        ),
        'dhcpLeaseTime?': type(
          "'1 day' | '1 hour' | '1 week' | '12 hours' | '30 minutes' | '4 hours'",
        ).describe(
          "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
        ),
        'dnsNameserversOption?': type("'custom' | 'googlePublicDns' | 'openDns'").describe(
          "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
        ),
        'dnsCustomNameservers?': type('string[]').describe(
          "The DHCP name server IPs when DHCP name server option is\n        'custom'",
        ),
        'bootOptionsEnabled?': type('boolean').describe(
          'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
        ),
        'bootNextServer?': type('string').describe(
          'The PXE boot server IP for the DHCP server running on the switch interface',
        ),
        'bootFileName?': type('string').describe(
          'The PXE boot server filename for the DHCP server running on the switch interface',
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
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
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
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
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
            'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
          ),
        'dhcpDefaultRouterIps?': type('string').describe(
          'The DHCP default router IPs for the DHCP server running on the switch interface',
        ),
        'dhcpDomainName?': type('string | null').describe(
          'The DHCP domain name for the DHCP server running on the switch interface',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/staticRoutes',
    sValidator('param', type({ serial: 'string' })),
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
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', type({ serial: 'string', staticRouteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', type({ serial: 'string', staticRouteId: 'string' })),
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
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', type({ serial: 'string', staticRouteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/warmSpare',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/warmSpare',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe('Enable or disable warm spare for a switch'),
        'spareSerial?': type('string').describe('Serial number of the warm spare switch'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/alternateManagementInterface/ipv6',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'addresses?': type(
          type({
            'protocol?': type("'ipv4' | 'ipv6'").describe('The IP protocol used for the address'),
            'assignmentMode?': type("'dynamic' | 'static'").describe(
              'The type of address assignment. Either static or dynamic.',
            ),
            'address?': type('string').describe(
              'The IP address configured for the alternate management interface',
            ),
            'gateway?': type('string').describe(
              'The gateway address configured for the alternate managment interface',
            ),
            'prefix?': type('string').describe(
              'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
            ),
            'nameservers?': type({
              'addresses?': type('string[]').describe(
                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
              ),
            }).describe('The DNS servers settings for this address.'),
          }),
        )
          .array()
          .describe('configured alternate management interface addresses'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'uuid?': type('string | null').describe(
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
        ),
        'major?': type('number.integer | null').describe(
          "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        ),
        'minor?': type('number.integer | null').describe(
          "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/connectionStats',
    sValidator('param', type({ serial: 'string' })),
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
    '/devices/:serial/wireless/electronicShelfLabel',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/electronicShelfLabel',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'channel?': type('string').describe(
          "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
        ),
        'enabled?': type('boolean').describe('Turn ESL features on and off for this device'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/latencyStats',
    sValidator('param', type({ serial: 'string' })),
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
    '/devices/:serial/wireless/radio/overrides',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/overrides',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'rfProfile?': type({
          'id?': type('string | null').describe(
            "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
          ),
        }).describe(
          "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
        ),
        'radios?': type(
          type({
            'enabled?': type('boolean').describe(
              'Enable radio. Setting to false will set tx power to -1.',
            ),
            index: type('string').describe('Indicates which radio to override'),
            'channel?': type('number.integer | null').describe(
              'Sets a radio override channel. Can be null to use auto channel.',
            ),
            'targetPower?': type('number.integer | null').describe(
              'Set a radio override target power (dBm). Can be null to use auto power range.',
            ),
            'channelWidth?': type('number.integer | null').describe(
              'Set a radio override channel width. Can be null to use auto channel width.',
            ),
          }),
        )
          .array()
          .describe(
            "Radio overrides. If omitted, existing per-radio override settings remain unchanged. If provided, only the radios included in the array are updated; the array does not replace the device's full existing set of radio overrides. Read-only response fields for each radio, such as 'band', may be included in the request body and are ignored.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/settings',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/settings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'rfProfileId?': type('string | null').describe(
          'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
        ),
        'twoFourGhzSettings?': type({
          'channel?': type(type.enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14))
            .or('null')
            .describe(
              "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
            ),
          'targetPower?': type('number.integer | null').describe(
            'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
          ),
        }).describe('Manual radio settings for 2.4 GHz.'),
        'fiveGhzSettings?': type({
          'channel?': type(
            type.enumerated(
              36,
              40,
              44,
              48,
              52,
              56,
              60,
              64,
              100,
              104,
              108,
              112,
              116,
              120,
              124,
              128,
              132,
              136,
              140,
              144,
              149,
              153,
              157,
              161,
              165,
              169,
              173,
              177,
            ),
          )
            .or('null')
            .describe(
              "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
            ),
          'channelWidth?': type('0 | 20 | 40 | 80 | 160 | null').describe(
            "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
          ),
          'targetPower?': type('number.integer | null').describe(
            'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
          ),
        }).describe('Manual radio settings for 5 GHz.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/status',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/wireless/zigbee/enrollments',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/zigbee/enrollments/:enrollmentId',
    sValidator('param', type({ serial: 'string', enrollmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
