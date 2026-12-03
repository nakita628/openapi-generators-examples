import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const devicesHandler = new Hono()
  .get('/devices/:serial', sValidator('param', v.object({ serial: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/devices/:serial',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.nullable(v.string()), v.description('The name of a device')),
            tags: v.pipe(v.array(v.string()), v.description('The list of tags of a device')),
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
            address: v.pipe(v.nullable(v.string()), v.description('The address of a device')),
            notes: v.pipe(
              v.nullable(v.string()),
              v.description('The notes for the device. String. Limited to 255 characters.'),
            ),
            moveMapMarker: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
              ),
            ),
            switchProfileId: v.pipe(
              v.nullable(v.string()),
              v.description(
                "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
              ),
            ),
            floorPlanId: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The floor plan to associate to this device. null disassociates the device from the floorplan.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              name: 'My AP',
              tags: [' recently-added '],
              lat: 37.4180951010362,
              lng: -122.098531723022,
              address: '1600 Pennsylvania Ave',
              notes: "My AP's note",
              moveMapMarker: true,
              switchProfileId: '1234',
              floorPlanId: 'g_2176982374',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/dhcp/subnets',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/interfaces/ports/update',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            interface: v.pipe(
              v.partial(
                v.object({
                  slot: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('The slot number for the port'),
                  ),
                  subslot: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('The subslot number for the port'),
                  ),
                  number: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The leaf port number'),
                  ),
                }),
              ),
              v.description('The interface tuple used to identify the port'),
            ),
            enabled: v.pipe(v.boolean(), v.description('Indicates whether the port is enabled')),
            personality: v.pipe(
              v.object({
                mode: v.pipe(
                  v.picklist(['lan', 'wan']),
                  v.description("The type of interface, 'wan' or 'lan', the port is configured as"),
                ),
                layer: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        mode: v.pipe(
                          v.union([v.literal(2), v.literal(3)]),
                          v.description('The layer at which the port operates'),
                        ),
                      }),
                    ),
                    v.description("Describes the port's layer configurability"),
                  ),
                ),
              }),
              v.description("Describes the port's configurability"),
            ),
            uplink: v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.nullable(v.picklist(['cellular', 'ethernet'])),
                    v.description('Describes the uplink device'),
                  ),
                }),
              ),
              v.description("The port's settings when in WAN mode"),
            ),
            downlink: v.pipe(
              v.partial(
                v.object({
                  mode: v.pipe(
                    v.picklist(['access', 'trunk']),
                    v.description("Indicates whether the port is in 'trunk' or 'access' mode"),
                  ),
                  sgt: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Adaptive policy group ID that all traffic originating from this port is assigned to',
                          ),
                        ),
                      }),
                    ),
                    v.description('Security Group Tag settings for this port'),
                  ),
                  access: v.pipe(
                    v.partial(
                      v.object({
                        vlan: v.pipe(
                          v.string(),
                          v.description(
                            "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                          ),
                        ),
                        policy: v.pipe(
                          v.partial(
                            v.object({
                              type: v.pipe(
                                v.nullable(
                                  v.picklist([
                                    '802.1X',
                                    'MAC RADIUS',
                                    'access-manager',
                                    'hybrid',
                                    'open',
                                  ]),
                                ),
                                v.description(
                                  "The access policy that will be enforced by the 'access' VLAN",
                                ),
                              ),
                            }),
                          ),
                          v.description('The access policy settings for this port'),
                        ),
                      }),
                    ),
                    v.description("The port's settings when in 'access' mode"),
                  ),
                  trunk: v.pipe(
                    v.partial(
                      v.object({
                        nativeVlan: v.pipe(
                          v.string(),
                          v.description(
                            'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                          ),
                        ),
                        allowedVlans: v.pipe(
                          v.array(v.string()),
                          v.description(
                            "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                          ),
                        ),
                        sgt: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Indicates whether the trunk port is Peer SGT capable',
                                ),
                              ),
                            }),
                          ),
                          v.description('Security Group Tag settings for this trunk port'),
                        ),
                      }),
                    ),
                    v.description("The port's settings when in 'trunk' mode"),
                  ),
                }),
              ),
              v.description("The port's VLAN settings when in LAN mode"),
            ),
            profile: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                    ),
                  ),
                }),
              ),
              v.description("The optional LAN port's profile which it inherits from"),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              interface: { slot: 1, subslot: 2, number: 3 },
              enabled: true,
              personality: { mode: 'wan', layer: { mode: 3 } },
              uplink: { type: 'ethernet' },
              downlink: {
                mode: 'access',
                sgt: { id: '1234' },
                access: { vlan: '1', policy: { type: '802.1X' } },
                trunk: {
                  nativeVlan: '2',
                  allowedVlans: ['2', '3', '4', '5'],
                  sgt: { enabled: false },
                },
              },
              profile: { id: '99' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/interfaces/ports/:number',
    sValidator('param', v.object({ serial: v.string(), number: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Indicates whether the port is enabled')),
            personality: v.pipe(
              v.object({
                mode: v.pipe(
                  v.picklist(['lan', 'wan']),
                  v.description("The type of interface, 'wan' or 'lan', the port is configured as"),
                ),
                layer: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        mode: v.pipe(
                          v.union([v.literal(2), v.literal(3)]),
                          v.description('The layer at which the port operates'),
                        ),
                      }),
                    ),
                    v.description("Describes the port's layer configurability"),
                  ),
                ),
              }),
              v.description("Describes the port's configurability"),
            ),
            uplink: v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.nullable(v.picklist(['cellular', 'ethernet'])),
                    v.description('Describes the uplink device'),
                  ),
                }),
              ),
              v.description("The port's settings when in WAN mode"),
            ),
            downlink: v.pipe(
              v.partial(
                v.object({
                  mode: v.pipe(
                    v.picklist(['access', 'trunk']),
                    v.description("Indicates whether the port is in 'trunk' or 'access' mode"),
                  ),
                  sgt: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Adaptive policy group ID that all traffic originating from this port is assigned to',
                          ),
                        ),
                      }),
                    ),
                    v.description('Security Group Tag settings for this port'),
                  ),
                  access: v.pipe(
                    v.partial(
                      v.object({
                        vlan: v.pipe(
                          v.string(),
                          v.description(
                            "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                          ),
                        ),
                        policy: v.pipe(
                          v.partial(
                            v.object({
                              type: v.pipe(
                                v.nullable(
                                  v.picklist([
                                    '802.1X',
                                    'MAC RADIUS',
                                    'access-manager',
                                    'hybrid',
                                    'open',
                                  ]),
                                ),
                                v.description(
                                  "The access policy that will be enforced by the 'access' VLAN",
                                ),
                              ),
                            }),
                          ),
                          v.description('The access policy settings for this port'),
                        ),
                      }),
                    ),
                    v.description("The port's settings when in 'access' mode"),
                  ),
                  trunk: v.pipe(
                    v.partial(
                      v.object({
                        nativeVlan: v.pipe(
                          v.string(),
                          v.description(
                            'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                          ),
                        ),
                        allowedVlans: v.pipe(
                          v.array(v.string()),
                          v.description(
                            "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                          ),
                        ),
                        sgt: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Indicates whether the trunk port is Peer SGT capable',
                                ),
                              ),
                            }),
                          ),
                          v.description('Security Group Tag settings for this trunk port'),
                        ),
                      }),
                    ),
                    v.description("The port's settings when in 'trunk' mode"),
                  ),
                }),
              ),
              v.description("The port's VLAN settings when in LAN mode"),
            ),
            profile: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                    ),
                  ),
                }),
              ),
              v.description("The optional LAN port's profile which it inherits from"),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              enabled: true,
              personality: { mode: 'wan', layer: { mode: 3 } },
              uplink: { type: 'ethernet' },
              downlink: {
                mode: 'access',
                sgt: { id: '1234' },
                access: { vlan: '1', policy: { type: '802.1X' } },
                trunk: {
                  nativeVlan: '2',
                  allowedVlans: ['2', '3', '4', '5'],
                  sgt: { enabled: false },
                },
              },
              profile: { id: '99' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/performance',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1800, maximum: 1209600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(1800),
            v.maxValue(1209600),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated/vlanAssignments',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/radio/settings',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/radio/settings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            rfProfileId: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
              ),
            ),
            twoFourGhzSettings: v.pipe(
              v.partial(
                v.object({
                  channel: v.pipe(
                    v.nullable(
                      v.union([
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
                    v.description(
                      "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                    ),
                  ),
                  targetPower: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                    ),
                  ),
                }),
              ),
              v.description('Manual radio settings for 2.4 GHz.'),
            ),
            fiveGhzSettings: v.pipe(
              v.partial(
                v.object({
                  channel: v.pipe(
                    v.nullable(
                      v.union([
                        v.literal(36),
                        v.literal(40),
                        v.literal(44),
                        v.literal(48),
                        v.literal(52),
                        v.literal(56),
                        v.literal(60),
                        v.literal(64),
                        v.literal(100),
                        v.literal(104),
                        v.literal(108),
                        v.literal(112),
                        v.literal(116),
                        v.literal(120),
                        v.literal(124),
                        v.literal(128),
                        v.literal(132),
                        v.literal(136),
                        v.literal(140),
                        v.literal(144),
                        v.literal(149),
                        v.literal(153),
                        v.literal(157),
                        v.literal(161),
                        v.literal(165),
                        v.literal(169),
                        v.literal(173),
                        v.literal(177),
                      ]),
                    ),
                    v.description(
                      "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                    ),
                  ),
                  channelWidth: v.pipe(
                    v.nullable(
                      v.union([
                        v.literal(0),
                        v.literal(20),
                        v.literal(40),
                        v.literal(80),
                        v.literal(160),
                      ]),
                    ),
                    v.description(
                      "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                    ),
                  ),
                  targetPower: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                    ),
                  ),
                }),
              ),
              v.description('Manual radio settings for 5 GHz.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              rfProfileId: '1234',
              twoFourGhzSettings: { channel: 11, targetPower: 21 },
              fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/uplinks/settings',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/uplinks/settings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          interfaces: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  wan1: v.pipe(
                    v.partial(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description('Enable or disable the interface.'),
                        ),
                        vlanTagging: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether VLAN tagging is enabled.'),
                              ),
                              vlanId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The ID of the VLAN to use for VLAN tagging.'),
                              ),
                            }),
                          ),
                          v.description('VLAN tagging settings.'),
                        ),
                        svis: v.pipe(
                          v.partial(
                            v.object({
                              ipv4: v.pipe(
                                v.partial(
                                  v.object({
                                    assignmentMode: v.pipe(
                                      v.picklist(['dynamic', 'static']),
                                      v.description(
                                        'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                      ),
                                    ),
                                    address: v.pipe(
                                      v.string(),
                                      v.description(
                                        'IP address and subnet mask when in static mode.',
                                      ),
                                    ),
                                    gateway: v.pipe(
                                      v.string(),
                                      v.description('Gateway IP address when in static mode.'),
                                    ),
                                    nameservers: v.pipe(
                                      v.partial(
                                        v.object({
                                          addresses: v.pipe(
                                            v.array(v.string()),
                                            v.description(
                                              'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('The nameserver settings for this SVI.'),
                                    ),
                                  }),
                                ),
                                v.description('IPv4 settings for static/dynamic mode.'),
                              ),
                              ipv6: v.pipe(
                                v.partial(
                                  v.object({
                                    assignmentMode: v.pipe(
                                      v.picklist(['dynamic', 'static']),
                                      v.description(
                                        'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                      ),
                                    ),
                                    address: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                      ),
                                    ),
                                    gateway: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Static gateway that will override the one received by autoconf.',
                                      ),
                                    ),
                                    nameservers: v.pipe(
                                      v.partial(
                                        v.object({
                                          addresses: v.pipe(
                                            v.array(v.string()),
                                            v.description(
                                              'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('The nameserver settings for this SVI.'),
                                    ),
                                  }),
                                ),
                                v.description('IPv6 settings for static/dynamic mode.'),
                              ),
                            }),
                          ),
                          v.description('SVI settings by protocol.'),
                        ),
                        pppoe: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether PPPoE is enabled.'),
                              ),
                              authentication: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description('Whether PPPoE authentication is enabled.'),
                                    ),
                                    username: v.pipe(
                                      v.string(),
                                      v.description('Username for PPPoE authentication.'),
                                    ),
                                    password: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Password for PPPoE authentication. This parameter is not returned.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Settings for PPPoE Authentication.'),
                              ),
                            }),
                          ),
                          v.description('Configuration options for PPPoE.'),
                        ),
                        transition: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                                ),
                              ),
                              mode: v.pipe(
                                v.picklist(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']),
                                v.description(
                                  'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                                ),
                              ),
                              authentication: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether IPoE transition  authentication is enabled.',
                                      ),
                                    ),
                                    username: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Username for IPoE transition authentication.'),
                                    ),
                                    password: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Password for IPoE transition authentication. This parameter is not returned.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Settings for IPoE transition Authentication.'),
                              ),
                              ipv4: v.pipe(
                                v.partial(
                                  v.object({
                                    local: v.pipe(
                                      v.partial(
                                        v.object({
                                          address: v.pipe(
                                            v.nullable(v.string()),
                                            v.description(
                                              'Static IPv4 information used for host origination and NAT44 translation',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Static IPv4 settings for the IPoE transition.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('IPv4 specific settings for the IPoE transition.'),
                              ),
                              ipv6: v.pipe(
                                v.partial(
                                  v.object({
                                    borderRelay: v.pipe(
                                      v.partial(
                                        v.object({
                                          mode: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Mode selection for the border relay for the IPoE transition.',
                                            ),
                                          ),
                                          address: v.pipe(
                                            v.nullable(v.string()),
                                            v.description(
                                              'CIDR for the border relay for the IPoE transition authentication.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Settings for the border relay for the  IPoE transition Authentication.',
                                      ),
                                    ),
                                    interfaceId: v.pipe(
                                      v.nullable(v.string()),
                                      v.description(
                                        'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('IPv6 specific settings for the IPoE transition.'),
                              ),
                              isp: v.pipe(
                                v.partial(
                                  v.object({
                                    name: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('ISP name for the IPoE transition.'),
                                    ),
                                  }),
                                ),
                                v.description('ISP selection for the  IPoE transition.'),
                              ),
                              map: v.pipe(
                                v.partial(
                                  v.object({
                                    rules: v.pipe(
                                      v.partial(
                                        v.object({
                                          source: v.pipe(
                                            v.nullable(v.picklist(['DHCPv6', 'HTTPS', 'manual'])),
                                            v.description(
                                              'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                            ),
                                          ),
                                          entries: v.pipe(
                                            v.pipe(
                                              v.array(
                                                v.object({
                                                  ipv6: v.pipe(
                                                    v.object({
                                                      prefix: v.pipe(
                                                        v.object({
                                                          address: v.pipe(
                                                            v.string(),
                                                            v.description(
                                                              'IPv6 network address used by the MAP rule, without the prefix length.',
                                                            ),
                                                          ),
                                                          length: v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.integer(),
                                                              v.minValue(0),
                                                              v.maxValue(128),
                                                            ),
                                                            v.description(
                                                              'IPv6 prefix length (0-128).',
                                                            ),
                                                          ),
                                                        }),
                                                        v.description(
                                                          'IPv6 prefix used by the MAP rule.',
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'IPv6 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  ipv4: v.pipe(
                                                    v.object({
                                                      prefix: v.pipe(
                                                        v.object({
                                                          address: v.pipe(
                                                            v.string(),
                                                            v.description(
                                                              'IPv4 network address used by the MAP rule, without the prefix length.',
                                                            ),
                                                          ),
                                                          length: v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.integer(),
                                                              v.minValue(0),
                                                              v.maxValue(32),
                                                            ),
                                                            v.description(
                                                              'IPv4 prefix length (0-32).',
                                                            ),
                                                          ),
                                                        }),
                                                        v.description(
                                                          'IPv4 prefix used by the MAP rule.',
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'IPv4 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  borderRelay: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        address: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay address for MAP-E.',
                                                          ),
                                                        ),
                                                        prefix: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'MAP border relay address or prefix.',
                                                    ),
                                                  ),
                                                  eaBitLength: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(48),
                                                    ),
                                                    v.description(
                                                      'Embedded address bit length (0-48).',
                                                    ),
                                                  ),
                                                  psIdOffset: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(15),
                                                    ),
                                                    v.description('PSID offset (0-15).'),
                                                  ),
                                                }),
                                              ),
                                              v.maxLength(1),
                                            ),
                                            v.description(
                                              'Manual MAP rules. At most one entry is supported.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('MAP rule source and manual rule entries.'),
                                    ),
                                    draft: v.pipe(
                                      v.partial(
                                        v.object({
                                          enabled: v.pipe(
                                            v.nullable(v.boolean()),
                                            v.description(
                                              'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('MAP-E draft mode.'),
                                    ),
                                  }),
                                ),
                                v.description('MAP-E/MAP-T settings for the IPoE transition.'),
                              ),
                            }),
                          ),
                          v.description('Configuration options for IPoE transition IPv4 to IPv6.'),
                        ),
                      }),
                    ),
                    v.description('WAN 1 settings.'),
                  ),
                  wan2: v.pipe(
                    v.partial(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description('Enable or disable the interface.'),
                        ),
                        vlanTagging: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether VLAN tagging is enabled.'),
                              ),
                              vlanId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The ID of the VLAN to use for VLAN tagging.'),
                              ),
                            }),
                          ),
                          v.description('VLAN tagging settings.'),
                        ),
                        svis: v.pipe(
                          v.partial(
                            v.object({
                              ipv4: v.pipe(
                                v.partial(
                                  v.object({
                                    assignmentMode: v.pipe(
                                      v.picklist(['dynamic', 'static']),
                                      v.description(
                                        'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                      ),
                                    ),
                                    address: v.pipe(
                                      v.string(),
                                      v.description(
                                        'IP address and subnet mask when in static mode.',
                                      ),
                                    ),
                                    gateway: v.pipe(
                                      v.string(),
                                      v.description('Gateway IP address when in static mode.'),
                                    ),
                                    nameservers: v.pipe(
                                      v.partial(
                                        v.object({
                                          addresses: v.pipe(
                                            v.array(v.string()),
                                            v.description(
                                              'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('The nameserver settings for this SVI.'),
                                    ),
                                  }),
                                ),
                                v.description('IPv4 settings for static/dynamic mode.'),
                              ),
                              ipv6: v.pipe(
                                v.partial(
                                  v.object({
                                    assignmentMode: v.pipe(
                                      v.picklist(['dynamic', 'static']),
                                      v.description(
                                        'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                      ),
                                    ),
                                    address: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                      ),
                                    ),
                                    gateway: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Static gateway that will override the one received by autoconf.',
                                      ),
                                    ),
                                    nameservers: v.pipe(
                                      v.partial(
                                        v.object({
                                          addresses: v.pipe(
                                            v.array(v.string()),
                                            v.description(
                                              'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('The nameserver settings for this SVI.'),
                                    ),
                                  }),
                                ),
                                v.description('IPv6 settings for static/dynamic mode.'),
                              ),
                            }),
                          ),
                          v.description('SVI settings by protocol.'),
                        ),
                        pppoe: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether PPPoE is enabled.'),
                              ),
                              authentication: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description('Whether PPPoE authentication is enabled.'),
                                    ),
                                    username: v.pipe(
                                      v.string(),
                                      v.description('Username for PPPoE authentication.'),
                                    ),
                                    password: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Password for PPPoE authentication. This parameter is not returned.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Settings for PPPoE Authentication.'),
                              ),
                            }),
                          ),
                          v.description('Configuration options for PPPoE.'),
                        ),
                        transition: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                                ),
                              ),
                              mode: v.pipe(
                                v.picklist(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']),
                                v.description(
                                  'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                                ),
                              ),
                              authentication: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether IPoE transition  authentication is enabled.',
                                      ),
                                    ),
                                    username: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Username for IPoE transition authentication.'),
                                    ),
                                    password: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Password for IPoE transition authentication. This parameter is not returned.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Settings for IPoE transition Authentication.'),
                              ),
                              ipv4: v.pipe(
                                v.partial(
                                  v.object({
                                    local: v.pipe(
                                      v.partial(
                                        v.object({
                                          address: v.pipe(
                                            v.nullable(v.string()),
                                            v.description(
                                              'Static IPv4 information used for host origination and NAT44 translation',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Static IPv4 settings for the IPoE transition.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('IPv4 specific settings for the IPoE transition.'),
                              ),
                              ipv6: v.pipe(
                                v.partial(
                                  v.object({
                                    borderRelay: v.pipe(
                                      v.partial(
                                        v.object({
                                          mode: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Mode selection for the border relay for the IPoE transition.',
                                            ),
                                          ),
                                          address: v.pipe(
                                            v.nullable(v.string()),
                                            v.description(
                                              'CIDR for the border relay for the IPoE transition authentication.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Settings for the border relay for the  IPoE transition Authentication.',
                                      ),
                                    ),
                                    interfaceId: v.pipe(
                                      v.nullable(v.string()),
                                      v.description(
                                        'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('IPv6 specific settings for the IPoE transition.'),
                              ),
                              isp: v.pipe(
                                v.partial(
                                  v.object({
                                    name: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('ISP name for the IPoE transition.'),
                                    ),
                                  }),
                                ),
                                v.description('ISP selection for the  IPoE transition.'),
                              ),
                              map: v.pipe(
                                v.partial(
                                  v.object({
                                    rules: v.pipe(
                                      v.partial(
                                        v.object({
                                          source: v.pipe(
                                            v.nullable(v.picklist(['DHCPv6', 'HTTPS', 'manual'])),
                                            v.description(
                                              'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                            ),
                                          ),
                                          entries: v.pipe(
                                            v.pipe(
                                              v.array(
                                                v.object({
                                                  ipv6: v.pipe(
                                                    v.object({
                                                      prefix: v.pipe(
                                                        v.object({
                                                          address: v.pipe(
                                                            v.string(),
                                                            v.description(
                                                              'IPv6 network address used by the MAP rule, without the prefix length.',
                                                            ),
                                                          ),
                                                          length: v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.integer(),
                                                              v.minValue(0),
                                                              v.maxValue(128),
                                                            ),
                                                            v.description(
                                                              'IPv6 prefix length (0-128).',
                                                            ),
                                                          ),
                                                        }),
                                                        v.description(
                                                          'IPv6 prefix used by the MAP rule.',
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'IPv6 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  ipv4: v.pipe(
                                                    v.object({
                                                      prefix: v.pipe(
                                                        v.object({
                                                          address: v.pipe(
                                                            v.string(),
                                                            v.description(
                                                              'IPv4 network address used by the MAP rule, without the prefix length.',
                                                            ),
                                                          ),
                                                          length: v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.integer(),
                                                              v.minValue(0),
                                                              v.maxValue(32),
                                                            ),
                                                            v.description(
                                                              'IPv4 prefix length (0-32).',
                                                            ),
                                                          ),
                                                        }),
                                                        v.description(
                                                          'IPv4 prefix used by the MAP rule.',
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'IPv4 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  borderRelay: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        address: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay address for MAP-E.',
                                                          ),
                                                        ),
                                                        prefix: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'MAP border relay address or prefix.',
                                                    ),
                                                  ),
                                                  eaBitLength: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(48),
                                                    ),
                                                    v.description(
                                                      'Embedded address bit length (0-48).',
                                                    ),
                                                  ),
                                                  psIdOffset: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(15),
                                                    ),
                                                    v.description('PSID offset (0-15).'),
                                                  ),
                                                }),
                                              ),
                                              v.maxLength(1),
                                            ),
                                            v.description(
                                              'Manual MAP rules. At most one entry is supported.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('MAP rule source and manual rule entries.'),
                                    ),
                                    draft: v.pipe(
                                      v.partial(
                                        v.object({
                                          enabled: v.pipe(
                                            v.nullable(v.boolean()),
                                            v.description(
                                              'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('MAP-E draft mode.'),
                                    ),
                                  }),
                                ),
                                v.description('MAP-E/MAP-T settings for the IPoE transition.'),
                              ),
                            }),
                          ),
                          v.description('Configuration options for IPoE transition IPv4 to IPv6.'),
                        ),
                      }),
                    ),
                    v.description('WAN 2 settings.'),
                  ),
                }),
              ),
              v.check((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['wan1', 'wan2'].includes(key) ||
                    v.safeParse(
                      v.pipe(
                        v.partial(
                          v.object({
                            mtu: v.pipe(
                              v.object({
                                limit: v.pipe(
                                  v.nullable(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(1280),
                                      v.maxValue(1500),
                                    ),
                                  ),
                                  v.description(
                                    'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                                  ),
                                ),
                              }),
                              v.description('Configuration options for MTU.'),
                            ),
                          }),
                        ),
                        v.description('Settings for an additional wired WAN interface.'),
                      ),
                      value,
                    ).success,
                ),
              ),
            ),
            v.description('Interface settings.'),
          ),
        }),
        v.metadata({
          examples: [
            {
              interfaces: {
                wan1: {
                  enabled: true,
                  vlanTagging: { enabled: true, vlanId: 1 },
                  svis: {
                    ipv4: {
                      assignmentMode: 'static',
                      address: '9.10.11.10/16',
                      gateway: '13.14.15.16',
                      nameservers: { addresses: ['1.2.3.4'] },
                    },
                    ipv6: {
                      assignmentMode: 'static',
                      address: '1:2:3::4/64',
                      gateway: '1:2:3::5',
                      nameservers: { addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'] },
                    },
                  },
                  pppoe: {
                    enabled: true,
                    authentication: { enabled: true, username: 'username', password: 'password' },
                  },
                  transition: {
                    enabled: true,
                    mode: 'MAP-E',
                    authentication: { enabled: true, username: '4o6ddns', password: 'password' },
                    ipv4: { local: { address: null } },
                    ipv6: { borderRelay: { mode: 'auto', address: null }, interfaceId: null },
                    isp: { name: 'OCN IPoE' },
                    map: {
                      rules: {
                        source: 'manual',
                        entries: [
                          {
                            ipv6: { prefix: { address: '2001:db8:100::', length: 36 } },
                            ipv4: { prefix: { address: '192.0.2.0', length: 18 } },
                            borderRelay: { address: '2001:db8:ffff::1', prefix: null },
                            eaBitLength: 20,
                            psIdOffset: 6,
                          },
                        ],
                      },
                      draft: { enabled: false },
                    },
                  },
                },
                wan2: {
                  enabled: true,
                  vlanTagging: { enabled: true, vlanId: 1 },
                  svis: {
                    ipv4: {
                      assignmentMode: 'static',
                      address: '9.10.11.10/16',
                      gateway: '13.14.15.16',
                      nameservers: { addresses: ['1.2.3.4'] },
                    },
                    ipv6: {
                      assignmentMode: 'static',
                      address: '1:2:3::4/64',
                      gateway: '1:2:3::5',
                      nameservers: { addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'] },
                    },
                  },
                  pppoe: {
                    enabled: true,
                    authentication: { enabled: true, username: 'username', password: 'password' },
                  },
                  transition: {
                    enabled: true,
                    mode: 'MAP-E',
                    authentication: { enabled: true, username: '4o6ddns', password: 'password' },
                    ipv4: { local: { address: null } },
                    ipv6: { borderRelay: { mode: 'auto', address: null }, interfaceId: null },
                    isp: { name: 'OCN IPoE' },
                    map: {
                      rules: {
                        source: 'manual',
                        entries: [
                          {
                            ipv6: { prefix: { address: '2001:db8:100::', length: 36 } },
                            ipv4: { prefix: { address: '192.0.2.0', length: 18 } },
                            borderRelay: { address: '2001:db8:ffff::1', prefix: null },
                            eaBitLength: 20,
                            psIdOffset: 6,
                          },
                        ],
                      },
                      draft: { enabled: false },
                    },
                  },
                },
                wan3: { mtu: { limit: 1500 } },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/vmx/authenticationToken',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/blinkLeds',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            duration: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
              ),
            ),
            period: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
              ),
            ),
            duty: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ duration: 20, period: 160, duty: 50 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/live',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(604800),
          ),
          objectType: v.picklist(['person', 'vehicle']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator('query', v.partial(v.object({ objectType: v.picklist(['person', 'vehicle']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    sValidator('param', v.object({ serial: v.string(), zoneId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 50400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(50400),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/clip',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.object({
        startTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        imagerId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/customAnalytics',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/customAnalytics',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Enable custom analytics')),
            artifactId: v.pipe(
              v.string(),
              v.description('The ID of the custom analytics artifact'),
            ),
            parameters: v.pipe(
              v.array(
                v.object({
                  name: v.pipe(v.string(), v.description('Name of the parameter')),
                  value: v.pipe(v.string(), v.description('Value of the parameter')),
                }),
              ),
              v.description('Parameters for the custom analytics workload'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              enabled: true,
              artifactId: '1',
              parameters: [{ name: 'detection_threshold', value: '0.5' }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/camera/generateSnapshot',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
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
            fullframe: v.pipe(
              v.boolean(),
              v.description(
                '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ timestamp: '2021-04-30T15:18:08Z', fullframe: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetention',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetention',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            profileId: v.pipe(
              v.nullable(v.string()),
              v.description(
                "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
              ),
            ),
            motionBasedRetentionEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
              ),
            ),
            audioRecordingEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
              ),
            ),
            restrictedBandwidthModeEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
              ),
            ),
            quality: v.pipe(
              v.picklist(['Enhanced', 'High', 'Standard', 'Ultra']),
              v.description(
                "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
              ),
            ),
            resolution: v.pipe(
              v.picklist([
                '1080x1080',
                '1280x720',
                '1920x1080',
                '2112x2112',
                '2688x1512',
                '2880x2880',
                '3840x2160',
              ]),
              v.description(
                "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
              ),
            ),
            motionDetectorVersion: v.pipe(
              v.union([v.literal(1), v.literal(2)]),
              v.description(
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              profileId: '1234',
              motionBasedRetentionEnabled: false,
              audioRecordingEnabled: false,
              restrictedBandwidthModeEnabled: false,
              quality: 'Standard',
              resolution: '1280x720',
              motionDetectorVersion: 2,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/sense',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            senseEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
              ),
            ),
            mqttBrokerId: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
              ),
            ),
            audioDetection: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
                    ),
                  ),
                }),
              ),
              v.description('The details of the audio detection config.'),
            ),
            detectionModelId: v.pipe(
              v.string(),
              v.description('The ID of the object detection model'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              senseEnabled: true,
              mqttBrokerId: '1234',
              audioDetection: { enabled: false },
              detectionModelId: '1234',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense/objectDetectionModels',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/videoLink',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/wirelessProfiles',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/wirelessProfiles',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ids: v.pipe(
            v.object({
              primary: v.pipe(
                v.nullable(v.string()),
                v.description('The id of the primary wireless profile'),
              ),
              secondary: v.pipe(
                v.nullable(v.string()),
                v.description('The id of the secondary wireless profile'),
              ),
              backup: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The id of the backup wireless profile'),
                ),
              ),
            }),
            v.description('The ids of the wireless profile to assign to the given camera'),
          ),
        }),
        v.metadata({ examples: [{ ids: { primary: '3', secondary: '2', backup: '1' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/geolocations',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
            ),
          ),
        }),
        v.metadata({ examples: [{ enabled: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellular/sims',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/sims',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            sims: v.pipe(
              v.array(
                v.object({
                  slot: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                      ),
                    ),
                  ),
                  isPrimary: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description(
                      "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                    ),
                  ),
                  apns: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          name: v.pipe(v.string(), v.description('APN name.')),
                          allowedIpTypes: v.pipe(
                            v.array(v.string()),
                            v.description(
                              "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                            ),
                          ),
                          authentication: v.optional(
                            v.pipe(
                              v.object({
                                type: v.pipe(
                                  v.optional(v.picklist(['chap', 'none', 'pap']), 'none'),
                                  v.description('APN auth type.'),
                                ),
                                username: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description('APN username, if type is set.'),
                                  ),
                                ),
                                password: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                                    ),
                                  ),
                                ),
                              }),
                              v.description('APN authentication configurations.'),
                            ),
                          ),
                        }),
                      ),
                      v.description('APN configurations. If empty, the default APN will be used.'),
                    ),
                  ),
                  simOrder: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Priority of SIM slot being configured. Use a value between 1 and total number of SIMs available. The value must be unique for each SIM.',
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
              ),
            ),
            simOrdering: v.pipe(
              v.array(v.string()),
              v.description(
                "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
              ),
            ),
            simFailover: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Failover to secondary SIM (optional)'),
                  ),
                  timeout: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('Failover timeout in seconds (optional)'),
                  ),
                }),
              ),
              v.description('SIM Failover settings.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              sims: [
                {
                  slot: 'sim1',
                  isPrimary: false,
                  apns: [
                    {
                      name: 'internet',
                      allowedIpTypes: ['ipv4', 'ipv6'],
                      authentication: { type: 'pap', username: 'milesmeraki', password: 'secret' },
                    },
                  ],
                  simOrder: 3,
                },
              ],
              simOrdering: ['sim1', 'sim2', 'sim3'],
              simFailover: { enabled: true, timeout: 300 },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/cellular/uplinks/bands/masks/update',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          slot: v.pipe(
            v.picklist(['sim1', 'sim2', 'sim3']),
            v.description(
              'Required parameter for the SIM slot to update the cellular band mask for',
            ),
          ),
          type: v.pipe(
            v.picklist(['5GNSA', '5GSA', 'LTE']),
            v.description(
              'Required parameter for the signal type to update the cellular band mask for',
            ),
          ),
          masked: v.pipe(
            v.array(v.string()),
            v.description(
              "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
            ),
          ),
        }),
        v.metadata({ examples: [{ slot: 'sim1', type: 'LTE', masked: ['2', '12', '30'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/lan',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/lan',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            reservedIpRanges: v.pipe(
              v.array(
                v.object({
                  start: v.pipe(
                    v.string(),
                    v.description('Starting IP included in the reserved range of IPs'),
                  ),
                  end: v.pipe(
                    v.string(),
                    v.description('Ending IP included in the reserved range of IPs'),
                  ),
                  comment: v.pipe(
                    v.string(),
                    v.description('Comment explaining the reserved IP range'),
                  ),
                }),
              ),
              v.description('list of all reserved IP ranges for a single MG'),
            ),
            fixedIpAssignments: v.pipe(
              v.array(
                v.object({
                  name: v.optional(
                    v.pipe(v.string(), v.description('A descriptive name of the assignment')),
                  ),
                  ip: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address you want to assign to a specific server or device',
                    ),
                  ),
                  mac: v.pipe(
                    v.string(),
                    v.description(
                      'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                    ),
                  ),
                }),
              ),
              v.description('list of all fixed IP assignments for a single MG'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              reservedIpRanges: [
                { start: '192.168.1.0', end: '192.168.1.1', comment: 'A reserved IP range' },
              ],
              fixedIpAssignments: [
                { name: 'server 1', ip: '192.168.0.10', mac: '0b:00:00:00:00:ac' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/portForwardingRules',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/portForwardingRules',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            rules: v.pipe(
              v.array(
                v.object({
                  name: v.optional(
                    v.pipe(v.string(), v.description('A descriptive name for the rule')),
                  ),
                  lanIp: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                    ),
                  ),
                  publicPort: v.pipe(
                    v.string(),
                    v.description(
                      'A port or port ranges that will be forwarded to the host on the LAN',
                    ),
                  ),
                  localPort: v.pipe(
                    v.string(),
                    v.description(
                      'A port or port ranges that will receive the forwarded traffic from the WAN',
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
                  protocol: v.pipe(v.string(), v.description('TCP or UDP')),
                  access: v.pipe(
                    v.string(),
                    v.description(
                      '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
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
                  name: 'test',
                  lanIp: '172.31.128.5',
                  publicPort: '11-12',
                  localPort: '4',
                  allowedIps: ['10.10.10.10', '10.10.10.11'],
                  protocol: 'tcp',
                  access: 'any',
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/certificates/:certificateSerial/revoke',
    sValidator('param', v.object({ serial: v.string(), certificateSerial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            reason: v.pipe(
              v.picklist([
                'aACompromise',
                'affiliationChanged',
                'cACompromise',
                'certificateHold',
                'cessationOfOperation',
                'keyCompromise',
                'privilegeWithdrawn',
                'removeFromCRL',
                'superseded',
                'unspecified',
              ]),
              v.description('Revocation reason per RFC 5280; omit to use `unspecified`'),
            ),
          }),
        ),
        v.metadata({ examples: [{ reason: 'unspecified' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/arpTable',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/arpTable/:arpTableId',
    sValidator('param', v.object({ serial: v.string(), arpTableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/cableTest',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ports: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
            ),
          ),
          callback: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              ports: ['2', '8'],
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/cableTest/:id',
    sValidator('param', v.object({ serial: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/leds/blink',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          duration: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The duration in seconds to blink LEDs.'),
          ),
          callback: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              duration: 30,
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/leds/blink/:ledsBlinkId',
    sValidator('param', v.object({ serial: v.string(), ledsBlinkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/macTable',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            mac: v.pipe(
              v.string(),
              v.description(
                "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
              ),
            ),
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              mac: '00:11:22:a0:b1:c2',
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/macTable/:macTableId',
    sValidator('param', v.object({ serial: v.string(), macTableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/multicastRouting',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/multicastRouting/:multicastRoutingId',
    sValidator('param', v.object({ serial: v.string(), multicastRoutingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ping',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          target: v.pipe(v.string(), v.description('FQDN, IPv4 or IPv6 address')),
          count: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Count parameter to pass to ping. [1..5], default 5'),
            ),
          ),
          callback: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              target: '75.75.75.75',
              count: 2,
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ping/:id',
    sValidator('param', v.object({ serial: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/pingDevice',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Count parameter to pass to ping. [1..5], default 5'),
            ),
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              count: 3,
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/pingDevice/:id',
    sValidator('param', v.object({ serial: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/cycle',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ports: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
            ),
          ),
          callback: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              ports: ['2', '8'],
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/cycle/:id',
    sValidator('param', v.object({ serial: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/status',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/status/:jobId',
    sValidator('param', v.object({ serial: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/power/usage',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/power/usage/:jobId',
    sValidator('param', v.object({ serial: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/route/details',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          type: v.pipe(
            v.literal('BGP'),
            v.description(
              "The type of the route provided. The only supported value for now is 'BGP'.",
            ),
          ),
          vrf: v.pipe(
            v.object({ name: v.pipe(v.string(), v.description('The name of the route VRF.')) }),
            v.description('The route VRF to inspect.'),
          ),
          destination: v.pipe(
            v.object({
              subnet: v.pipe(
                v.string(),
                v.description('The route destination subnet, represented in CIDR format.'),
              ),
            }),
            v.description('The destination of the route provided'),
          ),
          nextHop: v.pipe(
            v.object({
              address: v.pipe(
                v.string(),
                v.description('The route next-hop represented in regular ip format.'),
              ),
            }),
            v.description('The next-hop-IP of the route provided.'),
          ),
          callback: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              type: 'BGP',
              vrf: { name: 'vrf1' },
              destination: { subnet: '10.130.0.0/24' },
              nextHop: { address: '136.1.1.1' },
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/route/details/:jobId',
    sValidator('param', v.object({ serial: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/lookups',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.picklist([
                'BGP',
                'EIGRP',
                'HSRP',
                'IGRP',
                'ISIS',
                'LISP',
                'NAT',
                'ND',
                'NHRP',
                'OMP',
                'OSPF',
                'RIP',
                'default WAN',
                'direct',
                'static',
              ]),
              v.description('The type of route defined'),
            ),
            destination: v.pipe(
              v.partial(
                v.object({
                  address: v.pipe(
                    v.string(),
                    v.description(
                      'The destination IP address to find a longest prefix match route',
                    ),
                  ),
                  subnet: v.pipe(
                    v.string(),
                    v.description('The destination subnet in CIDR format to find matching routes'),
                  ),
                }),
              ),
              v.description('The destination IP or subnet to lookup'),
            ),
            nextHop: v.pipe(
              v.partial(
                v.object({
                  address: v.pipe(v.string(), v.description('The IP address of the next hop')),
                }),
              ),
              v.description('The next hop to lookup'),
            ),
            vpn: v.pipe(
              v.partial(
                v.object({
                  peer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('The Network ID of the VPN peer')),
                      }),
                    ),
                    v.description('The VPN peer to lookup'),
                  ),
                }),
              ),
              v.description('VPN related search criteria'),
            ),
            vrf: v.pipe(
              v.partial(
                v.object({
                  names: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                    ),
                  ),
                }),
              ),
              v.description('Virtual routing and forwarding (VRF) search criteria'),
            ),
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              type: 'static',
              destination: { address: '192.168.0.10', subnet: '192.168.0.0/24' },
              nextHop: { address: '10.10.0.1' },
              vpn: { peer: { id: 'N_12345678' } },
              vrf: { names: ['default'] },
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/lookups/:id',
    sValidator('param', v.object({ serial: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/summaries',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/summaries/:id',
    sValidator('param', v.object({ serial: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/throughputTest',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            callback: v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/throughputTest/:throughputTestId',
    sValidator('param', v.object({ serial: v.string(), throughputTestId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/wakeOnLan',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          vlanId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("The target's VLAN (1 to 4094)"),
          ),
          mac: v.pipe(v.string(), v.description("The target's MAC address")),
          callback: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              vlanId: 12,
              mac: '00:11:22:33:44:55',
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/wakeOnLan/:wakeOnLanId',
    sValidator('param', v.object({ serial: v.string(), wakeOnLanId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:serial/lldpCdp', sValidator('param', v.object({ serial: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:serial/lossAndLatencyHistory',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.object({
        t0: v.optional(v.string()),
        t1: v.optional(v.string()),
        timespan: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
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
        uplink: v.optional(v.picklist(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'])),
        ip: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/managementInterface',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/managementInterface',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            wan1: v.pipe(
              v.partial(
                v.object({
                  wanEnabled: v.pipe(
                    v.picklist(['disabled', 'enabled', 'not configured']),
                    v.description(
                      "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                    ),
                  ),
                  usingStaticIp: v.pipe(
                    v.boolean(),
                    v.description(
                      'Configure the interface to have static IP settings or use DHCP.',
                    ),
                  ),
                  staticIp: v.pipe(
                    v.string(),
                    v.description('The IP the device should use on the WAN.'),
                  ),
                  staticGatewayIp: v.pipe(
                    v.string(),
                    v.description('The IP of the gateway on the WAN.'),
                  ),
                  staticSubnetMask: v.pipe(
                    v.string(),
                    v.description('The subnet mask for the WAN.'),
                  ),
                  staticDns: v.pipe(v.array(v.string()), v.description('Up to two DNS IPs.')),
                  vlan: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                    ),
                  ),
                }),
              ),
              v.description('WAN 1 settings'),
            ),
            wan2: v.pipe(
              v.partial(
                v.object({
                  wanEnabled: v.pipe(
                    v.picklist(['disabled', 'enabled', 'not configured']),
                    v.description(
                      "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                    ),
                  ),
                  usingStaticIp: v.pipe(
                    v.boolean(),
                    v.description(
                      'Configure the interface to have static IP settings or use DHCP.',
                    ),
                  ),
                  staticIp: v.pipe(
                    v.string(),
                    v.description('The IP the device should use on the WAN.'),
                  ),
                  staticGatewayIp: v.pipe(
                    v.string(),
                    v.description('The IP of the gateway on the WAN.'),
                  ),
                  staticSubnetMask: v.pipe(
                    v.string(),
                    v.description('The subnet mask for the WAN.'),
                  ),
                  staticDns: v.pipe(v.array(v.string()), v.description('Up to two DNS IPs.')),
                  vlan: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                    ),
                  ),
                }),
              ),
              v.description('WAN 2 settings (only for MX devices)'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              wan1: {
                wanEnabled: 'not configured',
                usingStaticIp: true,
                staticIp: '1.2.3.4',
                staticGatewayIp: '1.2.3.1',
                staticSubnetMask: '255.255.255.0',
                staticDns: ['1.2.3.2', '1.2.3.3'],
                vlan: 7,
              },
              wan2: {
                wanEnabled: 'enabled',
                usingStaticIp: false,
                staticIp: '1.2.3.4',
                staticGatewayIp: '1.2.3.1',
                staticSubnetMask: '255.255.255.0',
                staticDns: ['1.2.3.2', '1.2.3.3'],
                vlan: 2,
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/devices/:serial/reboot', sValidator('param', v.object({ serial: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:serial/sensor/commands',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          operations: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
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
          sortOrder: v.picklist(['ascending', 'descending']),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2592000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2592000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/sensor/commands',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          operation: v.pipe(
            v.picklist([
              'cycleDownstreamPower',
              'disableDownstreamPower',
              'enableDownstreamPower',
              'refreshData',
            ]),
            v.description(
              "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
            ),
          ),
        }),
        v.metadata({ examples: [{ operation: 'disableDownstreamPower' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands/:commandId',
    sValidator('param', v.object({ serial: v.string(), commandId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/relationships',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/sensor/relationships',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            livestream: v.pipe(
              v.object({
                relatedDevices: v.pipe(
                  v.array(
                    v.object({
                      serial: v.pipe(v.string(), v.description('The serial of the related device')),
                    }),
                  ),
                  v.description('An array of the related devices for the role'),
                ),
              }),
              v.description(
                "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ ports: v.pipe(v.array(v.string()), v.description('List of switch ports')) }),
        v.metadata({
          examples: [
            { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses/packets',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 86400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(86400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/:portId',
    sValidator('param', v.object({ serial: v.string(), portId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/ports/:portId',
    sValidator('param', v.object({ serial: v.string(), portId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
              ),
            ),
            tags: v.pipe(
              v.array(v.string()),
              v.description('The list of tags of the switch port.'),
            ),
            enabled: v.pipe(v.boolean(), v.description('The status of the switch port.')),
            poeEnabled: v.pipe(v.boolean(), v.description('The PoE status of the switch port.')),
            perpetualPoe: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                    ),
                  ),
                }),
              ),
              v.description('Perpetual PoE settings for the switch port.'),
            ),
            fastPoe: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                    ),
                  ),
                }),
              ),
              v.description('Fast PoE settings for the switch port.'),
            ),
            type: v.pipe(
              v.picklist(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']),
              v.description(
                "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
              ),
            ),
            vlan: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
              ),
            ),
            voiceVlan: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The voice VLAN of the switch port. Only applicable to access ports.'),
            ),
            allowedVlans: v.pipe(
              v.string(),
              v.description(
                'The VLANs allowed on the switch port. Only applicable to trunk ports.',
              ),
            ),
            isolationEnabled: v.pipe(
              v.boolean(),
              v.description('The isolation status of the switch port.'),
            ),
            rstpEnabled: v.pipe(
              v.boolean(),
              v.description('The rapid spanning tree protocol status.'),
            ),
            stpGuard: v.pipe(
              v.picklist(['bpdu guard', 'disabled', 'loop guard', 'root guard']),
              v.description(
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
              ),
            ),
            stpPortFastTrunk: v.pipe(
              v.boolean(),
              v.description('The state of STP PortFast Trunk on the switch port.'),
            ),
            linkNegotiation: v.pipe(
              v.string(),
              v.description('The link speed for the switch port.'),
            ),
            portScheduleId: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The ID of the port schedule. A value of null will clear the port schedule.',
              ),
            ),
            udld: v.pipe(
              v.picklist(['Alert only', 'Enforce']),
              v.description(
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
              ),
            ),
            accessPolicyType: v.pipe(
              v.picklist([
                'Custom access policy',
                'MAC allow list',
                'Open',
                'Sticky MAC allow list',
              ]),
              v.description(
                "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
              ),
            ),
            accessPolicyNumber: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
              ),
            ),
            macAllowList: v.pipe(
              v.array(v.string()),
              v.description(
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
              ),
            ),
            macWhitelistLimit: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
              ),
            ),
            stickyMacAllowList: v.pipe(
              v.array(v.string()),
              v.description(
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
              ),
            ),
            stickyMacAllowListLimit: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
              ),
            ),
            stormControlEnabled: v.pipe(
              v.boolean(),
              v.description('The storm control status of the switch port.'),
            ),
            adaptivePolicyGroupId: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
              ),
            ),
            peerSgtCapable: v.pipe(
              v.boolean(),
              v.description(
                'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
              ),
            ),
            flexibleStackingEnabled: v.pipe(
              v.boolean(),
              v.description(
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
              ),
            ),
            daiTrusted: v.pipe(
              v.boolean(),
              v.description(
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
              ),
            ),
            profile: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      "When enabled, override this port's configuration with a port profile.",
                    ),
                  ),
                  id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "When enabled, the ID of the port profile used to override the port's configuration.",
                    ),
                  ),
                  iname: v.pipe(
                    v.nullable(v.string()),
                    v.description('When enabled, the IName of the profile.'),
                  ),
                }),
              ),
              v.description('Profile attributes'),
            ),
            dot3az: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('The Energy Efficient Ethernet status of the switch port.'),
                  ),
                }),
              ),
              v.description('dot3az settings for the port'),
            ),
            highSpeed: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether the high-speed logical port is enabled.'),
                  ),
                }),
              ),
              v.description('High speed port enablement settings for a high-speed logical port.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              name: 'My switch port',
              tags: ['tag1', 'tag2'],
              enabled: true,
              poeEnabled: true,
              perpetualPoe: { enabled: true },
              fastPoe: { enabled: true },
              type: 'access',
              vlan: 10,
              voiceVlan: 20,
              allowedVlans: '1,3,5-10',
              isolationEnabled: false,
              rstpEnabled: true,
              stpGuard: 'disabled',
              stpPortFastTrunk: false,
              linkNegotiation: 'Auto negotiate',
              portScheduleId: '1234',
              udld: 'Alert only',
              accessPolicyType: 'Sticky MAC allow list',
              accessPolicyNumber: 2,
              macAllowList: ['34:56:fe:ce:8e:a0', '34:56:fe:ce:8e:a1'],
              macWhitelistLimit: 10,
              stickyMacAllowList: ['34:56:fe:ce:8e:b0', '34:56:fe:ce:8e:b1'],
              stickyMacAllowListLimit: 5,
              stormControlEnabled: true,
              adaptivePolicyGroupId: '123',
              peerSgtCapable: false,
              flexibleStackingEnabled: true,
              daiTrusted: false,
              profile: { enabled: false, id: '1284392014819', iname: 'iname' },
              dot3az: { enabled: false },
              highSpeed: { enabled: false },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          mode: v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
          protocol: v.picklist(['ipv4', 'ipv6']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/interfaces',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'A friendly name or description for the interface or VLAN (max length 128 characters).',
            ),
          ),
          mode: v.optional(
            v.pipe(
              v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
              v.description(
                "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
              ),
            ),
          ),
          subnet: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
              ),
            ),
          ),
          switchPortId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
              ),
            ),
          ),
          interfaceIp: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
              ),
            ),
          ),
          mtu: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
              ),
            ),
          ),
          multicastRouting: v.optional(
            v.pipe(
              v.picklist(['IGMP snooping querier', 'disabled', 'enabled']),
              v.description(
                "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
              ),
            ),
          ),
          vlanId: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The VLAN this L3 interface is on. VLAN must be between 1 and 4094.'),
            ),
          ),
          defaultGateway: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
              ),
            ),
          ),
          ospfSettings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  area: v.pipe(
                    v.string(),
                    v.description(
                      "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                    ),
                  ),
                  cost: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                    ),
                  ),
                  isPassiveEnabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                    ),
                  ),
                  networkType: v.pipe(
                    v.picklist(['broadcast', 'point-to-point']),
                    v.description('OSPF network type'),
                  ),
                }),
              ),
              v.description('The OSPF routing settings of the interface.'),
            ),
          ),
          ipv6: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  assignmentMode: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                    ),
                  ),
                  prefix: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                    ),
                  ),
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                    ),
                  ),
                  gateway: v.pipe(
                    v.string(),
                    v.description(
                      'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                    ),
                  ),
                }),
              ),
              v.description('The IPv6 settings of the interface.'),
            ),
          ),
          vrf: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the VRF this interface belongs to.'),
                  ),
                }),
              ),
              v.description('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
            ),
          ),
          loopback: v.optional(
            v.pipe(v.object({}), v.description('The loopback settings of the interface.')),
          ),
          bidirectionalForwardingDetection: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether BFD is enabled on the L3 interface.'),
                  ),
                  intervalInterface: v.pipe(
                    v.partial(
                      v.object({
                        msecs: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description('BFD transmit interval in milliseconds.'),
                        ),
                        minRx: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description('Minimum BFD receive interval in milliseconds.'),
                        ),
                        multiplier: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description('BFD detection multiplier.'),
                        ),
                      }),
                    ),
                    v.description('BFD interval configuration for the L3 interface.'),
                  ),
                }),
              ),
              v.description('BFD configuration for the L3 interface.'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'A friendly name or description for the interface or VLAN (max length 128 characters).',
              ),
            ),
            subnet: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
              ),
            ),
            switchPortId: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
              ),
            ),
            interfaceIp: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
              ),
            ),
            mtu: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
              ),
            ),
            multicastRouting: v.pipe(
              v.picklist(['IGMP snooping querier', 'disabled', 'enabled']),
              v.description(
                "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
              ),
            ),
            vlanId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The VLAN this L3 interface is on. VLAN must be between 1 and 4094.'),
            ),
            defaultGateway: v.pipe(
              v.string(),
              v.description(
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
              ),
            ),
            ospfSettings: v.pipe(
              v.partial(
                v.object({
                  area: v.pipe(
                    v.string(),
                    v.description(
                      "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                    ),
                  ),
                  cost: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                    ),
                  ),
                  isPassiveEnabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                    ),
                  ),
                  networkType: v.pipe(
                    v.picklist(['broadcast', 'point-to-point']),
                    v.description('OSPF network type'),
                  ),
                }),
              ),
              v.description('The OSPF routing settings of the interface.'),
            ),
            ipv6: v.pipe(
              v.partial(
                v.object({
                  assignmentMode: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                    ),
                  ),
                  prefix: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                    ),
                  ),
                  address: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                    ),
                  ),
                  gateway: v.pipe(
                    v.string(),
                    v.description(
                      'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                    ),
                  ),
                }),
              ),
              v.description('The IPv6 settings of the interface.'),
            ),
            vrf: v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the VRF this interface belongs to.'),
                  ),
                }),
              ),
              v.description('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
            ),
            loopback: v.pipe(
              v.object({}),
              v.description('The loopback settings of the interface.'),
            ),
            bidirectionalForwardingDetection: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether BFD is enabled on the L3 interface.'),
                  ),
                  intervalInterface: v.pipe(
                    v.partial(
                      v.object({
                        msecs: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description('BFD transmit interval in milliseconds.'),
                        ),
                        minRx: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description('Minimum BFD receive interval in milliseconds.'),
                        ),
                        multiplier: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description('BFD detection multiplier.'),
                        ),
                      }),
                    ),
                    v.description('BFD interval configuration for the L3 interface.'),
                  ),
                }),
              ),
              v.description('BFD configuration for the L3 interface.'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    sValidator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    sValidator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            dhcpMode: v.pipe(
              v.picklist(['dhcpDisabled', 'dhcpRelay', 'dhcpServer']),
              v.description(
                "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
              ),
            ),
            dhcpRelayServerIps: v.pipe(
              v.array(v.string()),
              v.description(
                'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
              ),
            ),
            dhcpLeaseTime: v.pipe(
              v.picklist(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours']),
              v.description(
                "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
              ),
            ),
            dnsNameserversOption: v.pipe(
              v.picklist(['custom', 'googlePublicDns', 'openDns']),
              v.description(
                "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
              ),
            ),
            dnsCustomNameservers: v.pipe(
              v.array(v.string()),
              v.description(
                "The DHCP name server IPs when DHCP name server option is\n        'custom'",
              ),
            ),
            bootOptionsEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
              ),
            ),
            bootNextServer: v.pipe(
              v.string(),
              v.description(
                'The PXE boot server IP for the DHCP server running on the switch interface',
              ),
            ),
            bootFileName: v.pipe(
              v.string(),
              v.description(
                'The PXE boot server filename for the DHCP server running on the switch interface',
              ),
            ),
            dhcpOptions: v.pipe(
              v.array(
                v.object({
                  code: v.pipe(
                    v.string(),
                    v.description(
                      'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['hex', 'integer', 'ip', 'text']),
                    v.description(
                      "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
                    ),
                  ),
                  value: v.pipe(v.string(), v.description('The value of the DHCP option')),
                }),
              ),
              v.description(
                'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
              ),
            ),
            reservedIpRanges: v.pipe(
              v.array(
                v.object({
                  start: v.pipe(
                    v.string(),
                    v.description('The starting IP address of the reserved IP range'),
                  ),
                  end: v.pipe(
                    v.string(),
                    v.description('The ending IP address of the reserved IP range'),
                  ),
                  comment: v.optional(
                    v.pipe(v.string(), v.description('The comment for the reserved IP range')),
                  ),
                }),
              ),
              v.description(
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
              ),
            ),
            fixedIpAssignments: v.pipe(
              v.array(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the client which has fixed IP address'),
                  ),
                  mac: v.pipe(
                    v.string(),
                    v.description('The MAC address of the client which has fixed IP address'),
                  ),
                  ip: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the client which has fixed IP address assigned to it',
                    ),
                  ),
                }),
              ),
              v.description(
                'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
              ),
            ),
            dhcpDefaultRouterIps: v.pipe(
              v.string(),
              v.description(
                'The DHCP default router IPs for the DHCP server running on the switch interface',
              ),
            ),
            dhcpDomainName: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The DHCP domain name for the DHCP server running on the switch interface',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/staticRoutes',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.optional(
            v.pipe(v.string(), v.description('Name or description for layer 3 static route')),
          ),
          subnet: v.pipe(
            v.string(),
            v.description(
              'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
            ),
          ),
          nextHopIp: v.pipe(
            v.string(),
            v.description(
              'IP address of the next hop device to which the device sends its traffic for the subnet',
            ),
          ),
          advertiseViaOspfEnabled: v.optional(
            v.pipe(v.boolean(), v.description('Option to advertise static route via OSPF')),
          ),
          preferOverOspfRoutesEnabled: v.optional(
            v.pipe(v.boolean(), v.description('Option to prefer static route over OSPF routes')),
          ),
          vrf: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the VRF this static route belongs to'),
                  ),
                  leakRouteToDefaultVrf: v.pipe(
                    v.boolean(),
                    v.description('Whether or not next-hop IP is reachable via default VRF'),
                  ),
                }),
              ),
              v.description('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', v.object({ serial: v.string(), staticRouteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', v.object({ serial: v.string(), staticRouteId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Name or description for layer 3 static route')),
            subnet: v.pipe(
              v.string(),
              v.description(
                'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
              ),
            ),
            nextHopIp: v.pipe(
              v.string(),
              v.description(
                'IP address of the next hop device to which the device sends its traffic for the subnet',
              ),
            ),
            managementNextHop: v.pipe(
              v.nullable(v.string()),
              v.description('Optional fallback IP address for management traffic'),
            ),
            advertiseViaOspfEnabled: v.pipe(
              v.boolean(),
              v.description('Option to advertise static route via OSPF'),
            ),
            preferOverOspfRoutesEnabled: v.pipe(
              v.boolean(),
              v.description('Option to prefer static route over OSPF routes'),
            ),
            vrf: v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the VRF this static route belongs to'),
                  ),
                  leakRouteToDefaultVrf: v.pipe(
                    v.boolean(),
                    v.description('Whether or not next-hop IP is reachable via default VRF'),
                  ),
                }),
              ),
              v.description('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', v.object({ serial: v.string(), staticRouteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/warmSpare',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/warmSpare',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          enabled: v.pipe(v.boolean(), v.description('Enable or disable warm spare for a switch')),
          spareSerial: v.optional(
            v.pipe(v.string(), v.description('Serial number of the warm spare switch')),
          ),
        }),
        v.metadata({ examples: [{ enabled: true, spareSerial: 'Q234-ABCD-0002' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/alternateManagementInterface/ipv6',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            addresses: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    protocol: v.pipe(
                      v.picklist(['ipv4', 'ipv6']),
                      v.description('The IP protocol used for the address'),
                    ),
                    assignmentMode: v.pipe(
                      v.picklist(['dynamic', 'static']),
                      v.description('The type of address assignment. Either static or dynamic.'),
                    ),
                    address: v.pipe(
                      v.string(),
                      v.description(
                        'The IP address configured for the alternate management interface',
                      ),
                    ),
                    gateway: v.pipe(
                      v.string(),
                      v.description(
                        'The gateway address configured for the alternate managment interface',
                      ),
                    ),
                    prefix: v.pipe(
                      v.string(),
                      v.description(
                        'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
                      ),
                    ),
                    nameservers: v.pipe(
                      v.partial(
                        v.object({
                          addresses: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            ),
                          ),
                        }),
                      ),
                      v.description('The DNS servers settings for this address.'),
                    ),
                  }),
                ),
              ),
              v.description('configured alternate management interface addresses'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              addresses: [
                {
                  protocol: 'ipv6',
                  assignmentMode: 'static',
                  address: '2001:db8:3c4d:15::1',
                  gateway: 'fe80:db8:c15:c0:d0c::10ca:1d02',
                  prefix: '2001:db8:3c4d:15::/64',
                  nameservers: { addresses: ['2001:db8:3c4d:15::1', '2001:db8:3c4d:15::1'] },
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
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            uuid: v.pipe(
              v.nullable(v.string()),
              v.description(
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
              ),
            ),
            major: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
              ),
            ),
            minor: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [{ uuid: '00000000-0000-0000-0000-000000000000', major: 13, minor: 125 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/connectionStats',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(604800),
          ),
          band: v.picklist(['2.4', '5', '6']),
          ssid: v.pipe(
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
          apTag: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/electronicShelfLabel',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/electronicShelfLabel',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            channel: v.pipe(
              v.string(),
              v.description(
                "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
              ),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Turn ESL features on and off for this device'),
            ),
          }),
        ),
        v.metadata({ examples: [{ channel: '1', enabled: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/latencyStats',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(604800),
          ),
          band: v.picklist(['2.4', '5', '6']),
          ssid: v.pipe(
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
          apTag: v.string(),
          vlan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          fields: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/overrides',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/overrides',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            rfProfile: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
                    ),
                  ),
                }),
              ),
              v.description(
                "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
              ),
            ),
            radios: v.pipe(
              v.array(
                v.object({
                  enabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Enable radio. Setting to false will set tx power to -1.'),
                    ),
                  ),
                  index: v.pipe(v.string(), v.description('Indicates which radio to override')),
                  channel: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Sets a radio override channel. Can be null to use auto channel.',
                      ),
                    ),
                  ),
                  targetPower: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Set a radio override target power (dBm). Can be null to use auto power range.',
                      ),
                    ),
                  ),
                  channelWidth: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Set a radio override channel width. Can be null to use auto channel width.',
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                "Radio overrides. If omitted, existing per-radio override settings remain unchanged. If provided, only the radios included in the array are updated; the array does not replace the device's full existing set of radio overrides. Read-only response fields for each radio, such as 'band', may be included in the request body and are ignored.",
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              rfProfile: { id: '1234' },
              radios: [
                { enabled: true, index: '1', channel: 149, targetPower: 15, channelWidth: 20 },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/settings',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/settings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            rfProfileId: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
              ),
            ),
            twoFourGhzSettings: v.pipe(
              v.partial(
                v.object({
                  channel: v.pipe(
                    v.nullable(
                      v.union([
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
                    v.description(
                      "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                    ),
                  ),
                  targetPower: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                    ),
                  ),
                }),
              ),
              v.description('Manual radio settings for 2.4 GHz.'),
            ),
            fiveGhzSettings: v.pipe(
              v.partial(
                v.object({
                  channel: v.pipe(
                    v.nullable(
                      v.union([
                        v.literal(36),
                        v.literal(40),
                        v.literal(44),
                        v.literal(48),
                        v.literal(52),
                        v.literal(56),
                        v.literal(60),
                        v.literal(64),
                        v.literal(100),
                        v.literal(104),
                        v.literal(108),
                        v.literal(112),
                        v.literal(116),
                        v.literal(120),
                        v.literal(124),
                        v.literal(128),
                        v.literal(132),
                        v.literal(136),
                        v.literal(140),
                        v.literal(144),
                        v.literal(149),
                        v.literal(153),
                        v.literal(157),
                        v.literal(161),
                        v.literal(165),
                        v.literal(169),
                        v.literal(173),
                        v.literal(177),
                      ]),
                    ),
                    v.description(
                      "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                    ),
                  ),
                  channelWidth: v.pipe(
                    v.nullable(
                      v.union([
                        v.literal(0),
                        v.literal(20),
                        v.literal(40),
                        v.literal(80),
                        v.literal(160),
                      ]),
                    ),
                    v.description(
                      "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                    ),
                  ),
                  targetPower: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                    ),
                  ),
                }),
              ),
              v.description('Manual radio settings for 5 GHz.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              rfProfileId: '1234',
              twoFourGhzSettings: { channel: 11, targetPower: 21 },
              fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/status',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/wireless/zigbee/enrollments',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/zigbee/enrollments/:enrollmentId',
    sValidator('param', v.object({ serial: v.string(), enrollmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
