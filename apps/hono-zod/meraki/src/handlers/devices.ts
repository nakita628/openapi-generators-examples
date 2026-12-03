import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const devicesHandler = new Hono()
  .get('/devices/:serial', sValidator('param', z.object({ serial: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/devices/:serial',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().nullable().meta({ description: 'The name of a device' }).exactOptional(),
          tags: z
            .array(z.string())
            .meta({ description: 'The list of tags of a device' })
            .exactOptional(),
          lat: z.float32().meta({ description: 'The latitude of a device' }).exactOptional(),
          lng: z.float32().meta({ description: 'The longitude of a device' }).exactOptional(),
          address: z
            .string()
            .nullable()
            .meta({ description: 'The address of a device' })
            .exactOptional(),
          notes: z
            .string()
            .nullable()
            .meta({ description: 'The notes for the device. String. Limited to 255 characters.' })
            .exactOptional(),
          moveMapMarker: z
            .boolean()
            .meta({
              description:
                'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
            })
            .exactOptional(),
          switchProfileId: z
            .string()
            .nullable()
            .meta({
              description:
                "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
            })
            .exactOptional(),
          floorPlanId: z
            .string()
            .nullable()
            .meta({
              description:
                'The floor plan to associate to this device. null disassociates the device from the floorplan.',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/dhcp/subnets',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/interfaces/ports/update',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          interface: z
            .object({
              slot: z
                .int()
                .nullable()
                .meta({ description: 'The slot number for the port' })
                .exactOptional(),
              subslot: z
                .int()
                .nullable()
                .meta({ description: 'The subslot number for the port' })
                .exactOptional(),
              number: z.int().meta({ description: 'The leaf port number' }).exactOptional(),
            })
            .meta({ description: 'The interface tuple used to identify the port' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Indicates whether the port is enabled' })
            .exactOptional(),
          personality: z
            .object({
              mode: z
                .enum(['lan', 'wan'])
                .meta({
                  description: "The type of interface, 'wan' or 'lan', the port is configured as",
                }),
              layer: z
                .object({
                  mode: z
                    .union([z.literal(2), z.literal(3)])
                    .meta({ description: 'The layer at which the port operates' })
                    .exactOptional(),
                })
                .meta({ description: "Describes the port's layer configurability" })
                .exactOptional(),
            })
            .meta({ description: "Describes the port's configurability" })
            .exactOptional(),
          uplink: z
            .object({
              type: z
                .enum(['cellular', 'ethernet'])
                .nullable()
                .meta({ description: 'Describes the uplink device' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in WAN mode" })
            .exactOptional(),
          downlink: z
            .object({
              mode: z
                .enum(['access', 'trunk'])
                .meta({ description: "Indicates whether the port is in 'trunk' or 'access' mode" })
                .exactOptional(),
              sgt: z
                .object({
                  id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Security Group Tag settings for this port' })
                .exactOptional(),
              access: z
                .object({
                  vlan: z
                    .string()
                    .meta({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    })
                    .exactOptional(),
                  policy: z
                    .object({
                      type: z
                        .enum(['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'])
                        .nullable()
                        .meta({
                          description:
                            "The access policy that will be enforced by the 'access' VLAN",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The access policy settings for this port' })
                    .exactOptional(),
                })
                .meta({ description: "The port's settings when in 'access' mode" })
                .exactOptional(),
              trunk: z
                .object({
                  nativeVlan: z
                    .string()
                    .meta({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    })
                    .exactOptional(),
                  allowedVlans: z
                    .array(z.string())
                    .meta({
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    })
                    .exactOptional(),
                  sgt: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Indicates whether the trunk port is Peer SGT capable',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Security Group Tag settings for this trunk port' })
                    .exactOptional(),
                })
                .meta({ description: "The port's settings when in 'trunk' mode" })
                .exactOptional(),
            })
            .meta({ description: "The port's VLAN settings when in LAN mode" })
            .exactOptional(),
          profile: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                })
                .exactOptional(),
            })
            .meta({ description: "The optional LAN port's profile which it inherits from" })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/interfaces/ports/:number',
    sValidator('param', z.object({ serial: z.string(), number: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Indicates whether the port is enabled' })
            .exactOptional(),
          personality: z
            .object({
              mode: z
                .enum(['lan', 'wan'])
                .meta({
                  description: "The type of interface, 'wan' or 'lan', the port is configured as",
                }),
              layer: z
                .object({
                  mode: z
                    .union([z.literal(2), z.literal(3)])
                    .meta({ description: 'The layer at which the port operates' })
                    .exactOptional(),
                })
                .meta({ description: "Describes the port's layer configurability" })
                .exactOptional(),
            })
            .meta({ description: "Describes the port's configurability" })
            .exactOptional(),
          uplink: z
            .object({
              type: z
                .enum(['cellular', 'ethernet'])
                .nullable()
                .meta({ description: 'Describes the uplink device' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in WAN mode" })
            .exactOptional(),
          downlink: z
            .object({
              mode: z
                .enum(['access', 'trunk'])
                .meta({ description: "Indicates whether the port is in 'trunk' or 'access' mode" })
                .exactOptional(),
              sgt: z
                .object({
                  id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Security Group Tag settings for this port' })
                .exactOptional(),
              access: z
                .object({
                  vlan: z
                    .string()
                    .meta({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    })
                    .exactOptional(),
                  policy: z
                    .object({
                      type: z
                        .enum(['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'])
                        .nullable()
                        .meta({
                          description:
                            "The access policy that will be enforced by the 'access' VLAN",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The access policy settings for this port' })
                    .exactOptional(),
                })
                .meta({ description: "The port's settings when in 'access' mode" })
                .exactOptional(),
              trunk: z
                .object({
                  nativeVlan: z
                    .string()
                    .meta({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    })
                    .exactOptional(),
                  allowedVlans: z
                    .array(z.string())
                    .meta({
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    })
                    .exactOptional(),
                  sgt: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Indicates whether the trunk port is Peer SGT capable',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Security Group Tag settings for this trunk port' })
                    .exactOptional(),
                })
                .meta({ description: "The port's settings when in 'trunk' mode" })
                .exactOptional(),
            })
            .meta({ description: "The port's VLAN settings when in LAN mode" })
            .exactOptional(),
          profile: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                })
                .exactOptional(),
            })
            .meta({ description: "The optional LAN port's profile which it inherits from" })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/performance',
    sValidator('param', z.object({ serial: z.string() })),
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
            z.float32().min(1800).max(1209600),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated/vlanAssignments',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/radio/settings',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/radio/settings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rfProfileId: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
            })
            .exactOptional(),
          twoFourGhzSettings: z
            .object({
              channel: z
                .union([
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
                ])
                .nullable()
                .meta({
                  description:
                    "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                })
                .exactOptional(),
              targetPower: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Manual radio settings for 2.4 GHz.' })
            .exactOptional(),
          fiveGhzSettings: z
            .object({
              channel: z
                .union([
                  z.literal(36),
                  z.literal(40),
                  z.literal(44),
                  z.literal(48),
                  z.literal(52),
                  z.literal(56),
                  z.literal(60),
                  z.literal(64),
                  z.literal(100),
                  z.literal(104),
                  z.literal(108),
                  z.literal(112),
                  z.literal(116),
                  z.literal(120),
                  z.literal(124),
                  z.literal(128),
                  z.literal(132),
                  z.literal(136),
                  z.literal(140),
                  z.literal(144),
                  z.literal(149),
                  z.literal(153),
                  z.literal(157),
                  z.literal(161),
                  z.literal(165),
                  z.literal(169),
                  z.literal(173),
                  z.literal(177),
                ])
                .nullable()
                .meta({
                  description:
                    "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                })
                .exactOptional(),
              channelWidth: z
                .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
                .nullable()
                .meta({
                  description:
                    "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                })
                .exactOptional(),
              targetPower: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Manual radio settings for 5 GHz.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              rfProfileId: '1234',
              twoFourGhzSettings: { channel: 11, targetPower: 21 },
              fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/uplinks/settings',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/uplinks/settings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          interfaces: z
            .looseObject({
              wan1: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Enable or disable the interface.' })
                    .exactOptional(),
                  vlanTagging: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether VLAN tagging is enabled.' })
                        .exactOptional(),
                      vlanId: z
                        .int()
                        .meta({ description: 'The ID of the VLAN to use for VLAN tagging.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'VLAN tagging settings.' })
                    .exactOptional(),
                  svis: z
                    .object({
                      ipv4: z
                        .object({
                          assignmentMode: z
                            .enum(['dynamic', 'static'])
                            .meta({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .meta({
                              description: 'IP address and subnet mask when in static mode.',
                            })
                            .exactOptional(),
                          gateway: z
                            .string()
                            .meta({ description: 'Gateway IP address when in static mode.' })
                            .exactOptional(),
                          nameservers: z
                            .object({
                              addresses: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'The nameserver settings for this SVI.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'IPv4 settings for static/dynamic mode.' })
                        .exactOptional(),
                      ipv6: z
                        .object({
                          assignmentMode: z
                            .enum(['dynamic', 'static'])
                            .meta({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .meta({
                              description:
                                'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                            })
                            .exactOptional(),
                          gateway: z
                            .string()
                            .meta({
                              description:
                                'Static gateway that will override the one received by autoconf.',
                            })
                            .exactOptional(),
                          nameservers: z
                            .object({
                              addresses: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'The nameserver settings for this SVI.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'IPv6 settings for static/dynamic mode.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'SVI settings by protocol.' })
                    .exactOptional(),
                  pppoe: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether PPPoE is enabled.' })
                        .exactOptional(),
                      authentication: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether PPPoE authentication is enabled.' })
                            .exactOptional(),
                          username: z
                            .string()
                            .meta({ description: 'Username for PPPoE authentication.' })
                            .exactOptional(),
                          password: z
                            .string()
                            .meta({
                              description:
                                'Password for PPPoE authentication. This parameter is not returned.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Settings for PPPoE Authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Configuration options for PPPoE.' })
                    .exactOptional(),
                  transition: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        })
                        .exactOptional(),
                      mode: z
                        .enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
                        .meta({
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                        })
                        .exactOptional(),
                      authentication: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description: 'Whether IPoE transition  authentication is enabled.',
                            })
                            .exactOptional(),
                          username: z
                            .string()
                            .nullable()
                            .meta({ description: 'Username for IPoE transition authentication.' })
                            .exactOptional(),
                          password: z
                            .string()
                            .meta({
                              description:
                                'Password for IPoE transition authentication. This parameter is not returned.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Settings for IPoE transition Authentication.' })
                        .exactOptional(),
                      ipv4: z
                        .object({
                          local: z
                            .object({
                              address: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    'Static IPv4 information used for host origination and NAT44 translation',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Static IPv4 settings for the IPoE transition.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'IPv4 specific settings for the IPoE transition.' })
                        .exactOptional(),
                      ipv6: z
                        .object({
                          borderRelay: z
                            .object({
                              mode: z
                                .string()
                                .meta({
                                  description:
                                    'Mode selection for the border relay for the IPoE transition.',
                                })
                                .exactOptional(),
                              address: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    'CIDR for the border relay for the IPoE transition authentication.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Settings for the border relay for the  IPoE transition Authentication.',
                            })
                            .exactOptional(),
                          interfaceId: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'IPv6 specific settings for the IPoE transition.' })
                        .exactOptional(),
                      isp: z
                        .object({
                          name: z
                            .string()
                            .nullable()
                            .meta({ description: 'ISP name for the IPoE transition.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'ISP selection for the  IPoE transition.' })
                        .exactOptional(),
                      map: z
                        .object({
                          rules: z
                            .object({
                              source: z
                                .enum(['DHCPv6', 'HTTPS', 'manual'])
                                .nullable()
                                .meta({
                                  description:
                                    'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                })
                                .exactOptional(),
                              entries: z
                                .array(
                                  z.object({
                                    ipv6: z
                                      .object({
                                        prefix: z
                                          .object({
                                            address: z
                                              .string()
                                              .meta({
                                                description:
                                                  'IPv6 network address used by the MAP rule, without the prefix length.',
                                              }),
                                            length: z
                                              .int()
                                              .min(0)
                                              .max(128)
                                              .meta({ description: 'IPv6 prefix length (0-128).' }),
                                          })
                                          .meta({
                                            description: 'IPv6 prefix used by the MAP rule.',
                                          }),
                                      })
                                      .meta({ description: 'IPv6 settings used by the MAP rule.' }),
                                    ipv4: z
                                      .object({
                                        prefix: z
                                          .object({
                                            address: z
                                              .string()
                                              .meta({
                                                description:
                                                  'IPv4 network address used by the MAP rule, without the prefix length.',
                                              }),
                                            length: z
                                              .int()
                                              .min(0)
                                              .max(32)
                                              .meta({ description: 'IPv4 prefix length (0-32).' }),
                                          })
                                          .meta({
                                            description: 'IPv4 prefix used by the MAP rule.',
                                          }),
                                      })
                                      .meta({ description: 'IPv4 settings used by the MAP rule.' }),
                                    borderRelay: z
                                      .object({
                                        address: z
                                          .string()
                                          .nullable()
                                          .meta({
                                            description: 'IPv6 border relay address for MAP-E.',
                                          })
                                          .exactOptional(),
                                        prefix: z
                                          .string()
                                          .nullable()
                                          .meta({
                                            description:
                                              'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'MAP border relay address or prefix.' }),
                                    eaBitLength: z
                                      .int()
                                      .min(0)
                                      .max(48)
                                      .meta({ description: 'Embedded address bit length (0-48).' }),
                                    psIdOffset: z
                                      .int()
                                      .min(0)
                                      .max(15)
                                      .meta({ description: 'PSID offset (0-15).' }),
                                  }),
                                )
                                .max(1)
                                .meta({
                                  description: 'Manual MAP rules. At most one entry is supported.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'MAP rule source and manual rule entries.' })
                            .exactOptional(),
                          draft: z
                            .object({
                              enabled: z
                                .boolean()
                                .nullable()
                                .meta({
                                  description:
                                    'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'MAP-E draft mode.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP-E/MAP-T settings for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'WAN 1 settings.' })
                .exactOptional(),
              wan2: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Enable or disable the interface.' })
                    .exactOptional(),
                  vlanTagging: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether VLAN tagging is enabled.' })
                        .exactOptional(),
                      vlanId: z
                        .int()
                        .meta({ description: 'The ID of the VLAN to use for VLAN tagging.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'VLAN tagging settings.' })
                    .exactOptional(),
                  svis: z
                    .object({
                      ipv4: z
                        .object({
                          assignmentMode: z
                            .enum(['dynamic', 'static'])
                            .meta({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .meta({
                              description: 'IP address and subnet mask when in static mode.',
                            })
                            .exactOptional(),
                          gateway: z
                            .string()
                            .meta({ description: 'Gateway IP address when in static mode.' })
                            .exactOptional(),
                          nameservers: z
                            .object({
                              addresses: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'The nameserver settings for this SVI.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'IPv4 settings for static/dynamic mode.' })
                        .exactOptional(),
                      ipv6: z
                        .object({
                          assignmentMode: z
                            .enum(['dynamic', 'static'])
                            .meta({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .meta({
                              description:
                                'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                            })
                            .exactOptional(),
                          gateway: z
                            .string()
                            .meta({
                              description:
                                'Static gateway that will override the one received by autoconf.',
                            })
                            .exactOptional(),
                          nameservers: z
                            .object({
                              addresses: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'The nameserver settings for this SVI.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'IPv6 settings for static/dynamic mode.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'SVI settings by protocol.' })
                    .exactOptional(),
                  pppoe: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether PPPoE is enabled.' })
                        .exactOptional(),
                      authentication: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether PPPoE authentication is enabled.' })
                            .exactOptional(),
                          username: z
                            .string()
                            .meta({ description: 'Username for PPPoE authentication.' })
                            .exactOptional(),
                          password: z
                            .string()
                            .meta({
                              description:
                                'Password for PPPoE authentication. This parameter is not returned.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Settings for PPPoE Authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Configuration options for PPPoE.' })
                    .exactOptional(),
                  transition: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        })
                        .exactOptional(),
                      mode: z
                        .enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
                        .meta({
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                        })
                        .exactOptional(),
                      authentication: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description: 'Whether IPoE transition  authentication is enabled.',
                            })
                            .exactOptional(),
                          username: z
                            .string()
                            .nullable()
                            .meta({ description: 'Username for IPoE transition authentication.' })
                            .exactOptional(),
                          password: z
                            .string()
                            .meta({
                              description:
                                'Password for IPoE transition authentication. This parameter is not returned.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Settings for IPoE transition Authentication.' })
                        .exactOptional(),
                      ipv4: z
                        .object({
                          local: z
                            .object({
                              address: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    'Static IPv4 information used for host origination and NAT44 translation',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Static IPv4 settings for the IPoE transition.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'IPv4 specific settings for the IPoE transition.' })
                        .exactOptional(),
                      ipv6: z
                        .object({
                          borderRelay: z
                            .object({
                              mode: z
                                .string()
                                .meta({
                                  description:
                                    'Mode selection for the border relay for the IPoE transition.',
                                })
                                .exactOptional(),
                              address: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    'CIDR for the border relay for the IPoE transition authentication.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Settings for the border relay for the  IPoE transition Authentication.',
                            })
                            .exactOptional(),
                          interfaceId: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'IPv6 specific settings for the IPoE transition.' })
                        .exactOptional(),
                      isp: z
                        .object({
                          name: z
                            .string()
                            .nullable()
                            .meta({ description: 'ISP name for the IPoE transition.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'ISP selection for the  IPoE transition.' })
                        .exactOptional(),
                      map: z
                        .object({
                          rules: z
                            .object({
                              source: z
                                .enum(['DHCPv6', 'HTTPS', 'manual'])
                                .nullable()
                                .meta({
                                  description:
                                    'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                })
                                .exactOptional(),
                              entries: z
                                .array(
                                  z.object({
                                    ipv6: z
                                      .object({
                                        prefix: z
                                          .object({
                                            address: z
                                              .string()
                                              .meta({
                                                description:
                                                  'IPv6 network address used by the MAP rule, without the prefix length.',
                                              }),
                                            length: z
                                              .int()
                                              .min(0)
                                              .max(128)
                                              .meta({ description: 'IPv6 prefix length (0-128).' }),
                                          })
                                          .meta({
                                            description: 'IPv6 prefix used by the MAP rule.',
                                          }),
                                      })
                                      .meta({ description: 'IPv6 settings used by the MAP rule.' }),
                                    ipv4: z
                                      .object({
                                        prefix: z
                                          .object({
                                            address: z
                                              .string()
                                              .meta({
                                                description:
                                                  'IPv4 network address used by the MAP rule, without the prefix length.',
                                              }),
                                            length: z
                                              .int()
                                              .min(0)
                                              .max(32)
                                              .meta({ description: 'IPv4 prefix length (0-32).' }),
                                          })
                                          .meta({
                                            description: 'IPv4 prefix used by the MAP rule.',
                                          }),
                                      })
                                      .meta({ description: 'IPv4 settings used by the MAP rule.' }),
                                    borderRelay: z
                                      .object({
                                        address: z
                                          .string()
                                          .nullable()
                                          .meta({
                                            description: 'IPv6 border relay address for MAP-E.',
                                          })
                                          .exactOptional(),
                                        prefix: z
                                          .string()
                                          .nullable()
                                          .meta({
                                            description:
                                              'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'MAP border relay address or prefix.' }),
                                    eaBitLength: z
                                      .int()
                                      .min(0)
                                      .max(48)
                                      .meta({ description: 'Embedded address bit length (0-48).' }),
                                    psIdOffset: z
                                      .int()
                                      .min(0)
                                      .max(15)
                                      .meta({ description: 'PSID offset (0-15).' }),
                                  }),
                                )
                                .max(1)
                                .meta({
                                  description: 'Manual MAP rules. At most one entry is supported.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'MAP rule source and manual rule entries.' })
                            .exactOptional(),
                          draft: z
                            .object({
                              enabled: z
                                .boolean()
                                .nullable()
                                .meta({
                                  description:
                                    'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'MAP-E draft mode.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP-E/MAP-T settings for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'WAN 2 settings.' })
                .exactOptional(),
            })
            .refine((val) =>
              Object.entries(val).every(
                ([key, value]) =>
                  ['wan1', 'wan2'].includes(key) ||
                  z
                    .object({
                      mtu: z
                        .object({
                          limit: z
                            .int()
                            .min(1280)
                            .max(1500)
                            .nullable()
                            .meta({
                              description:
                                'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                            }),
                        })
                        .meta({ description: 'Configuration options for MTU.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for an additional wired WAN interface.' })
                    .safeParse(value).success,
              ),
            )
            .meta({ description: 'Interface settings.' }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/vmx/authenticationToken',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/blinkLeds',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          duration: z
            .int()
            .meta({
              description:
                'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
            })
            .exactOptional(),
          period: z
            .int()
            .meta({
              description:
                'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
            })
            .exactOptional(),
          duty: z
            .int()
            .meta({
              description:
                'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ duration: 20, period: 160, duty: 50 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/live',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    sValidator('param', z.object({ serial: z.string() })),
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
        objectType: z.enum(['person', 'vehicle']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator('query', z.object({ objectType: z.enum(['person', 'vehicle']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    sValidator('param', z.object({ serial: z.string(), zoneId: z.string() })),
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
            z.float32().max(50400),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        objectType: z.enum(['person', 'vehicle']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/clip',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'query',
      z.object({
        startTimestamp: z.iso.datetime({ offset: true }),
        endTimestamp: z.iso.datetime({ offset: true }),
        imagerId: z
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
    '/devices/:serial/camera/customAnalytics',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/customAnalytics',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z.boolean().meta({ description: 'Enable custom analytics' }).exactOptional(),
          artifactId: z
            .string()
            .meta({ description: 'The ID of the custom analytics artifact' })
            .exactOptional(),
          parameters: z
            .array(
              z.object({
                name: z.string().meta({ description: 'Name of the parameter' }),
                value: z.string().meta({ description: 'Value of the parameter' }),
              }),
            )
            .meta({ description: 'Parameters for the custom analytics workload' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              artifactId: '1',
              parameters: [{ name: 'detection_threshold', value: '0.5' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/camera/generateSnapshot',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          timestamp: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
            })
            .exactOptional(),
          fullframe: z
            .boolean()
            .meta({
              description:
                '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ timestamp: '2021-04-30T15:18:08Z', fullframe: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetention',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetention',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          profileId: z
            .string()
            .nullable()
            .meta({
              description:
                "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
            })
            .exactOptional(),
          motionBasedRetentionEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
            })
            .exactOptional(),
          audioRecordingEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
            })
            .exactOptional(),
          restrictedBandwidthModeEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
            })
            .exactOptional(),
          quality: z
            .enum(['Enhanced', 'High', 'Standard', 'Ultra'])
            .meta({
              description:
                "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
            })
            .exactOptional(),
          resolution: z
            .enum([
              '1080x1080',
              '1280x720',
              '1920x1080',
              '2112x2112',
              '2688x1512',
              '2880x2880',
              '3840x2160',
            ])
            .meta({
              description:
                "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
            })
            .exactOptional(),
          motionDetectorVersion: z
            .union([z.literal(1), z.literal(2)])
            .meta({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/sense',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          senseEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
            })
            .exactOptional(),
          mqttBrokerId: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
            })
            .exactOptional(),
          audioDetection: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
                })
                .exactOptional(),
            })
            .meta({ description: 'The details of the audio detection config.' })
            .exactOptional(),
          detectionModelId: z
            .string()
            .meta({ description: 'The ID of the object detection model' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense/objectDetectionModels',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          externalRtspEnabled: z
            .boolean()
            .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
            .exactOptional(),
        })
        .meta({ examples: [{ externalRtspEnabled: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/videoLink',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator('query', z.object({ timestamp: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/wirelessProfiles',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/wirelessProfiles',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ids: z
            .object({
              primary: z
                .string()
                .nullable()
                .meta({ description: 'The id of the primary wireless profile' }),
              secondary: z
                .string()
                .nullable()
                .meta({ description: 'The id of the secondary wireless profile' }),
              backup: z
                .string()
                .nullable()
                .meta({ description: 'The id of the backup wireless profile' })
                .exactOptional(),
            })
            .meta({ description: 'The ids of the wireless profile to assign to the given camera' }),
        })
        .meta({ examples: [{ ids: { primary: '3', secondary: '2', backup: '1' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/geolocations',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
            }),
        })
        .meta({ examples: [{ enabled: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellular/sims',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/sims',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          sims: z
            .array(
              z.object({
                slot: z
                  .string()
                  .meta({
                    description:
                      "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                  })
                  .exactOptional(),
                isPrimary: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                  })
                  .exactOptional(),
                apns: z
                  .array(
                    z.object({
                      name: z.string().meta({ description: 'APN name.' }),
                      allowedIpTypes: z
                        .array(z.string())
                        .meta({
                          description:
                            "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                        }),
                      authentication: z
                        .object({
                          type: z
                            .enum(['chap', 'none', 'pap'])
                            .default('none')
                            .meta({ description: 'APN auth type.' })
                            .exactOptional(),
                          username: z
                            .string()
                            .meta({ description: 'APN username, if type is set.' })
                            .exactOptional(),
                          password: z
                            .string()
                            .meta({
                              description:
                                'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'APN authentication configurations.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description: 'APN configurations. If empty, the default APN will be used.',
                  })
                  .exactOptional(),
                simOrder: z
                  .int()
                  .meta({
                    description:
                      'Priority of SIM slot being configured. Use a value between 1 and total number of SIMs available. The value must be unique for each SIM.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
            })
            .exactOptional(),
          simOrdering: z
            .array(z.string())
            .meta({
              description:
                "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
            })
            .exactOptional(),
          simFailover: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Failover to secondary SIM (optional)' })
                .exactOptional(),
              timeout: z
                .int()
                .nullable()
                .meta({ description: 'Failover timeout in seconds (optional)' })
                .exactOptional(),
            })
            .meta({ description: 'SIM Failover settings.' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/cellular/uplinks/bands/masks/update',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          slot: z
            .enum(['sim1', 'sim2', 'sim3'])
            .meta({
              description:
                'Required parameter for the SIM slot to update the cellular band mask for',
            }),
          type: z
            .enum(['5GNSA', '5GSA', 'LTE'])
            .meta({
              description:
                'Required parameter for the signal type to update the cellular band mask for',
            }),
          masked: z
            .array(z.string())
            .meta({
              description:
                "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
            }),
        })
        .meta({ examples: [{ slot: 'sim1', type: 'LTE', masked: ['2', '12', '30'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/lan',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/lan',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          reservedIpRanges: z
            .array(
              z.object({
                start: z
                  .string()
                  .meta({ description: 'Starting IP included in the reserved range of IPs' }),
                end: z
                  .string()
                  .meta({ description: 'Ending IP included in the reserved range of IPs' }),
                comment: z
                  .string()
                  .meta({ description: 'Comment explaining the reserved IP range' }),
              }),
            )
            .meta({ description: 'list of all reserved IP ranges for a single MG' })
            .exactOptional(),
          fixedIpAssignments: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'A descriptive name of the assignment' })
                  .exactOptional(),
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
              }),
            )
            .meta({ description: 'list of all fixed IP assignments for a single MG' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/portForwardingRules',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/portForwardingRules',
    sValidator('param', z.object({ serial: z.string() })),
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
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  })
                  .exactOptional(),
                protocol: z.string().meta({ description: 'TCP or UDP' }),
                access: z
                  .string()
                  .meta({
                    description:
                      '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/certificates/:certificateSerial/revoke',
    sValidator('param', z.object({ serial: z.string(), certificateSerial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          reason: z
            .enum([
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
            ])
            .meta({ description: 'Revocation reason per RFC 5280; omit to use `unspecified`' })
            .exactOptional(),
        })
        .meta({ examples: [{ reason: 'unspecified' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    sValidator('param', z.object({ serial: z.string() })),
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
    '/devices/:serial/liveTools/arpTable',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/arpTable/:arpTableId',
    sValidator('param', z.object({ serial: z.string(), arpTableId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/cableTest',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ports: z
            .array(z.string())
            .meta({
              description:
                'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
            }),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/cableTest/:id',
    sValidator('param', z.object({ serial: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/leds/blink',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          duration: z.int().meta({ description: 'The duration in seconds to blink LEDs.' }),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/leds/blink/:ledsBlinkId',
    sValidator('param', z.object({ serial: z.string(), ledsBlinkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/macTable',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mac: z
            .string()
            .meta({
              description:
                "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
            })
            .exactOptional(),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/macTable/:macTableId',
    sValidator('param', z.object({ serial: z.string(), macTableId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/multicastRouting',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/multicastRouting/:multicastRoutingId',
    sValidator('param', z.object({ serial: z.string(), multicastRoutingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ping',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          target: z.string().meta({ description: 'FQDN, IPv4 or IPv6 address' }),
          count: z
            .int()
            .meta({ description: 'Count parameter to pass to ping. [1..5], default 5' })
            .exactOptional(),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ping/:id',
    sValidator('param', z.object({ serial: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/pingDevice',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          count: z
            .int()
            .meta({ description: 'Count parameter to pass to ping. [1..5], default 5' })
            .exactOptional(),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/pingDevice/:id',
    sValidator('param', z.object({ serial: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/cycle',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ports: z
            .array(z.string())
            .meta({
              description:
                'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
            }),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/cycle/:id',
    sValidator('param', z.object({ serial: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/status',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/status/:jobId',
    sValidator('param', z.object({ serial: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/power/usage',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/power/usage/:jobId',
    sValidator('param', z.object({ serial: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/route/details',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          type: z
            .literal('BGP')
            .meta({
              description:
                "The type of the route provided. The only supported value for now is 'BGP'.",
            }),
          vrf: z
            .object({ name: z.string().meta({ description: 'The name of the route VRF.' }) })
            .meta({ description: 'The route VRF to inspect.' }),
          destination: z
            .object({
              subnet: z
                .string()
                .meta({ description: 'The route destination subnet, represented in CIDR format.' }),
            })
            .meta({ description: 'The destination of the route provided' }),
          nextHop: z
            .object({
              address: z
                .string()
                .meta({ description: 'The route next-hop represented in regular ip format.' }),
            })
            .meta({ description: 'The next-hop-IP of the route provided.' }),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/route/details/:jobId',
    sValidator('param', z.object({ serial: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/lookups',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          type: z
            .enum([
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
            ])
            .meta({ description: 'The type of route defined' })
            .exactOptional(),
          destination: z
            .object({
              address: z
                .string()
                .meta({
                  description: 'The destination IP address to find a longest prefix match route',
                })
                .exactOptional(),
              subnet: z
                .string()
                .meta({
                  description: 'The destination subnet in CIDR format to find matching routes',
                })
                .exactOptional(),
            })
            .meta({ description: 'The destination IP or subnet to lookup' })
            .exactOptional(),
          nextHop: z
            .object({
              address: z
                .string()
                .meta({ description: 'The IP address of the next hop' })
                .exactOptional(),
            })
            .meta({ description: 'The next hop to lookup' })
            .exactOptional(),
          vpn: z
            .object({
              peer: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'The Network ID of the VPN peer' })
                    .exactOptional(),
                })
                .meta({ description: 'The VPN peer to lookup' })
                .exactOptional(),
            })
            .meta({ description: 'VPN related search criteria' })
            .exactOptional(),
          vrf: z
            .object({
              names: z
                .array(z.string())
                .meta({
                  description:
                    'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Virtual routing and forwarding (VRF) search criteria' })
            .exactOptional(),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/lookups/:id',
    sValidator('param', z.object({ serial: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/summaries',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/summaries/:id',
    sValidator('param', z.object({ serial: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/throughputTest',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/throughputTest/:throughputTestId',
    sValidator('param', z.object({ serial: z.string(), throughputTestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/wakeOnLan',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          vlanId: z.int().meta({ description: "The target's VLAN (1 to 4094)" }),
          mac: z.string().meta({ description: "The target's MAC address" }),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/wakeOnLan/:wakeOnLanId',
    sValidator('param', z.object({ serial: z.string(), wakeOnLanId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:serial/lldpCdp', sValidator('param', z.object({ serial: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:serial/lossAndLatencyHistory',
    sValidator('param', z.object({ serial: z.string() })),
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
        uplink: z.enum(['cellular', 'wan1', 'wan2', 'wan3', 'wan4']).exactOptional(),
        ip: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/managementInterface',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/managementInterface',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          wan1: z
            .object({
              wanEnabled: z
                .enum(['disabled', 'enabled', 'not configured'])
                .meta({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                })
                .exactOptional(),
              usingStaticIp: z
                .boolean()
                .meta({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                })
                .exactOptional(),
              staticIp: z
                .string()
                .meta({ description: 'The IP the device should use on the WAN.' })
                .exactOptional(),
              staticGatewayIp: z
                .string()
                .meta({ description: 'The IP of the gateway on the WAN.' })
                .exactOptional(),
              staticSubnetMask: z
                .string()
                .meta({ description: 'The subnet mask for the WAN.' })
                .exactOptional(),
              staticDns: z
                .array(z.string())
                .meta({ description: 'Up to two DNS IPs.' })
                .exactOptional(),
              vlan: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                })
                .exactOptional(),
            })
            .meta({ description: 'WAN 1 settings' })
            .exactOptional(),
          wan2: z
            .object({
              wanEnabled: z
                .enum(['disabled', 'enabled', 'not configured'])
                .meta({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                })
                .exactOptional(),
              usingStaticIp: z
                .boolean()
                .meta({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                })
                .exactOptional(),
              staticIp: z
                .string()
                .meta({ description: 'The IP the device should use on the WAN.' })
                .exactOptional(),
              staticGatewayIp: z
                .string()
                .meta({ description: 'The IP of the gateway on the WAN.' })
                .exactOptional(),
              staticSubnetMask: z
                .string()
                .meta({ description: 'The subnet mask for the WAN.' })
                .exactOptional(),
              staticDns: z
                .array(z.string())
                .meta({ description: 'Up to two DNS IPs.' })
                .exactOptional(),
              vlan: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                })
                .exactOptional(),
            })
            .meta({ description: 'WAN 2 settings (only for MX devices)' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/devices/:serial/reboot', sValidator('param', z.object({ serial: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:serial/sensor/commands',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'query',
      z.object({
        operations: z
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
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2592000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/sensor/commands',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          operation: z
            .enum([
              'cycleDownstreamPower',
              'disableDownstreamPower',
              'enableDownstreamPower',
              'refreshData',
            ])
            .meta({
              description:
                "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
            }),
        })
        .meta({ examples: [{ operation: 'disableDownstreamPower' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands/:commandId',
    sValidator('param', z.object({ serial: z.string(), commandId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/relationships',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/sensor/relationships',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          livestream: z
            .object({
              relatedDevices: z
                .array(
                  z.object({
                    serial: z.string().meta({ description: 'The serial of the related device' }),
                  }),
                )
                .meta({ description: 'An array of the related devices for the role' }),
            })
            .meta({
              description:
                "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
            })
            .exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({ ports: z.array(z.string()).meta({ description: 'List of switch ports' }) })
        .meta({
          examples: [
            { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses',
    sValidator('param', z.object({ serial: z.string() })),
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
  .get(
    '/devices/:serial/switch/ports/statuses/packets',
    sValidator('param', z.object({ serial: z.string() })),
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
            z.float32().max(86400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/:portId',
    sValidator('param', z.object({ serial: z.string(), portId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/ports/:portId',
    sValidator('param', z.object({ serial: z.string(), portId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .nullable()
            .meta({
              description:
                'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
            })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({ description: 'The list of tags of the switch port.' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'The status of the switch port.' })
            .exactOptional(),
          poeEnabled: z
            .boolean()
            .meta({ description: 'The PoE status of the switch port.' })
            .exactOptional(),
          perpetualPoe: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Perpetual PoE settings for the switch port.' })
            .exactOptional(),
          fastPoe: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Fast PoE settings for the switch port.' })
            .exactOptional(),
          type: z
            .enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
            .meta({
              description:
                "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
            })
            .exactOptional(),
          vlan: z
            .int()
            .nullable()
            .meta({
              description:
                'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
            })
            .exactOptional(),
          voiceVlan: z
            .int()
            .nullable()
            .meta({
              description: 'The voice VLAN of the switch port. Only applicable to access ports.',
            })
            .exactOptional(),
          allowedVlans: z
            .string()
            .meta({
              description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
            })
            .exactOptional(),
          isolationEnabled: z
            .boolean()
            .meta({ description: 'The isolation status of the switch port.' })
            .exactOptional(),
          rstpEnabled: z
            .boolean()
            .meta({ description: 'The rapid spanning tree protocol status.' })
            .exactOptional(),
          stpGuard: z
            .enum(['bpdu guard', 'disabled', 'loop guard', 'root guard'])
            .meta({
              description:
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
            })
            .exactOptional(),
          stpPortFastTrunk: z
            .boolean()
            .meta({ description: 'The state of STP PortFast Trunk on the switch port.' })
            .exactOptional(),
          linkNegotiation: z
            .string()
            .meta({ description: 'The link speed for the switch port.' })
            .exactOptional(),
          portScheduleId: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of the port schedule. A value of null will clear the port schedule.',
            })
            .exactOptional(),
          udld: z
            .enum(['Alert only', 'Enforce'])
            .meta({
              description:
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
            })
            .exactOptional(),
          accessPolicyType: z
            .enum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'])
            .meta({
              description:
                "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
            })
            .exactOptional(),
          accessPolicyNumber: z
            .int()
            .meta({
              description:
                "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            })
            .exactOptional(),
          macAllowList: z
            .array(z.string())
            .meta({
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            })
            .exactOptional(),
          macWhitelistLimit: z
            .int()
            .nullable()
            .meta({
              description:
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
            })
            .exactOptional(),
          stickyMacAllowList: z
            .array(z.string())
            .meta({
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            })
            .exactOptional(),
          stickyMacAllowListLimit: z
            .int()
            .meta({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            })
            .exactOptional(),
          stormControlEnabled: z
            .boolean()
            .meta({ description: 'The storm control status of the switch port.' })
            .exactOptional(),
          adaptivePolicyGroupId: z
            .string()
            .nullable()
            .meta({
              description:
                'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
            })
            .exactOptional(),
          peerSgtCapable: z
            .boolean()
            .meta({
              description:
                'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
            })
            .exactOptional(),
          flexibleStackingEnabled: z
            .boolean()
            .meta({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            })
            .exactOptional(),
          daiTrusted: z
            .boolean()
            .meta({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            })
            .exactOptional(),
          profile: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    "When enabled, override this port's configuration with a port profile.",
                })
                .exactOptional(),
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                })
                .exactOptional(),
              iname: z
                .string()
                .nullable()
                .meta({ description: 'When enabled, the IName of the profile.' })
                .exactOptional(),
            })
            .meta({ description: 'Profile attributes' })
            .exactOptional(),
          dot3az: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'The Energy Efficient Ethernet status of the switch port.' })
                .exactOptional(),
            })
            .meta({ description: 'dot3az settings for the port' })
            .exactOptional(),
          highSpeed: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether the high-speed logical port is enabled.' })
                .exactOptional(),
            })
            .meta({
              description: 'High speed port enablement settings for a high-speed logical port.',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces',
    sValidator('param', z.object({ serial: z.string() })),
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
    '/devices/:serial/switch/routing/interfaces',
    sValidator('param', z.object({ serial: z.string() })),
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
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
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
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    sValidator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    sValidator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          dhcpMode: z
            .enum(['dhcpDisabled', 'dhcpRelay', 'dhcpServer'])
            .meta({
              description:
                "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
            })
            .exactOptional(),
          dhcpRelayServerIps: z
            .array(z.string())
            .meta({
              description:
                'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
            })
            .exactOptional(),
          dhcpLeaseTime: z
            .enum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'])
            .meta({
              description:
                "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
            })
            .exactOptional(),
          dnsNameserversOption: z
            .enum(['custom', 'googlePublicDns', 'openDns'])
            .meta({
              description:
                "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
            })
            .exactOptional(),
          dnsCustomNameservers: z
            .array(z.string())
            .meta({
              description:
                "The DHCP name server IPs when DHCP name server option is\n        'custom'",
            })
            .exactOptional(),
          bootOptionsEnabled: z
            .boolean()
            .meta({
              description:
                'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
            })
            .exactOptional(),
          bootNextServer: z
            .string()
            .meta({
              description:
                'The PXE boot server IP for the DHCP server running on the switch interface',
            })
            .exactOptional(),
          bootFileName: z
            .string()
            .meta({
              description:
                'The PXE boot server filename for the DHCP server running on the switch interface',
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
                'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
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
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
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
                'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
            })
            .exactOptional(),
          dhcpDefaultRouterIps: z
            .string()
            .meta({
              description:
                'The DHCP default router IPs for the DHCP server running on the switch interface',
            })
            .exactOptional(),
          dhcpDomainName: z
            .string()
            .nullable()
            .meta({
              description:
                'The DHCP domain name for the DHCP server running on the switch interface',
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
    '/devices/:serial/switch/routing/staticRoutes',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/staticRoutes',
    sValidator('param', z.object({ serial: z.string() })),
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
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', z.object({ serial: z.string(), staticRouteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', z.object({ serial: z.string(), staticRouteId: z.string() })),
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
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator('param', z.object({ serial: z.string(), staticRouteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/warmSpare',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/warmSpare',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z.boolean().meta({ description: 'Enable or disable warm spare for a switch' }),
          spareSerial: z
            .string()
            .meta({ description: 'Serial number of the warm spare switch' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true, spareSerial: 'Q234-ABCD-0002' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/alternateManagementInterface/ipv6',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          addresses: z
            .array(
              z.object({
                protocol: z
                  .enum(['ipv4', 'ipv6'])
                  .meta({ description: 'The IP protocol used for the address' })
                  .exactOptional(),
                assignmentMode: z
                  .enum(['dynamic', 'static'])
                  .meta({
                    description: 'The type of address assignment. Either static or dynamic.',
                  })
                  .exactOptional(),
                address: z
                  .string()
                  .meta({
                    description: 'The IP address configured for the alternate management interface',
                  })
                  .exactOptional(),
                gateway: z
                  .string()
                  .meta({
                    description:
                      'The gateway address configured for the alternate managment interface',
                  })
                  .exactOptional(),
                prefix: z
                  .string()
                  .meta({
                    description:
                      'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
                  })
                  .exactOptional(),
                nameservers: z
                  .object({
                    addresses: z
                      .array(z.string())
                      .meta({
                        description:
                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The DNS servers settings for this address.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'configured alternate management interface addresses' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          uuid: z
            .string()
            .nullable()
            .meta({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
            })
            .exactOptional(),
          major: z
            .int()
            .nullable()
            .meta({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            })
            .exactOptional(),
          minor: z
            .int()
            .nullable()
            .meta({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ uuid: '00000000-0000-0000-0000-000000000000', major: 13, minor: 125 }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/connectionStats',
    sValidator('param', z.object({ serial: z.string() })),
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
    '/devices/:serial/wireless/electronicShelfLabel',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/electronicShelfLabel',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          channel: z
            .string()
            .meta({
              description:
                "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Turn ESL features on and off for this device' })
            .exactOptional(),
        })
        .meta({ examples: [{ channel: '1', enabled: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/latencyStats',
    sValidator('param', z.object({ serial: z.string() })),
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
    '/devices/:serial/wireless/radio/overrides',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/overrides',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rfProfile: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
            })
            .exactOptional(),
          radios: z
            .array(
              z.object({
                enabled: z
                  .boolean()
                  .meta({ description: 'Enable radio. Setting to false will set tx power to -1.' })
                  .exactOptional(),
                index: z.string().meta({ description: 'Indicates which radio to override' }),
                channel: z
                  .int()
                  .nullable()
                  .meta({
                    description: 'Sets a radio override channel. Can be null to use auto channel.',
                  })
                  .exactOptional(),
                targetPower: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      'Set a radio override target power (dBm). Can be null to use auto power range.',
                  })
                  .exactOptional(),
                channelWidth: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      'Set a radio override channel width. Can be null to use auto channel width.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "Radio overrides. If omitted, existing per-radio override settings remain unchanged. If provided, only the radios included in the array are updated; the array does not replace the device's full existing set of radio overrides. Read-only response fields for each radio, such as 'band', may be included in the request body and are ignored.",
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/settings',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/settings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rfProfileId: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
            })
            .exactOptional(),
          twoFourGhzSettings: z
            .object({
              channel: z
                .union([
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
                ])
                .nullable()
                .meta({
                  description:
                    "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                })
                .exactOptional(),
              targetPower: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Manual radio settings for 2.4 GHz.' })
            .exactOptional(),
          fiveGhzSettings: z
            .object({
              channel: z
                .union([
                  z.literal(36),
                  z.literal(40),
                  z.literal(44),
                  z.literal(48),
                  z.literal(52),
                  z.literal(56),
                  z.literal(60),
                  z.literal(64),
                  z.literal(100),
                  z.literal(104),
                  z.literal(108),
                  z.literal(112),
                  z.literal(116),
                  z.literal(120),
                  z.literal(124),
                  z.literal(128),
                  z.literal(132),
                  z.literal(136),
                  z.literal(140),
                  z.literal(144),
                  z.literal(149),
                  z.literal(153),
                  z.literal(157),
                  z.literal(161),
                  z.literal(165),
                  z.literal(169),
                  z.literal(173),
                  z.literal(177),
                ])
                .nullable()
                .meta({
                  description:
                    "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                })
                .exactOptional(),
              channelWidth: z
                .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
                .nullable()
                .meta({
                  description:
                    "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                })
                .exactOptional(),
              targetPower: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Manual radio settings for 5 GHz.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              rfProfileId: '1234',
              twoFourGhzSettings: { channel: 11, targetPower: 21 },
              fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/status',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/wireless/zigbee/enrollments',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/zigbee/enrollments/:enrollmentId',
    sValidator('param', z.object({ serial: z.string(), enrollmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
