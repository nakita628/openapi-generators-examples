import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevicesSerial: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'name?': type('string').describe('Name of the device'),
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude of the device'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude of the device'),
        'address?': type('string').describe('Physical address of the device'),
        'notes?': type('string').describe('Notes for the device, limited to 255 characters'),
        'tags?': type('string[]').describe('List of tags assigned to the device'),
        'networkId?': type('string').describe('ID of the network the device belongs to'),
        'serial?': type('string').describe('Serial number of the device'),
        'model?': type('string').describe('Model of the device'),
        'mac?': type('string').describe('MAC address of the device'),
        'lanIp?': type('string').describe('LAN IP address of the device'),
        'firmware?': type('string').describe('Firmware version of the device'),
        'floorPlanId?': type('string | null').describe(
          'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        ),
        'url?': type('string').describe('URL link to the device in the Meraki Dashboard'),
        'details?': type(
          type({
            'name?': type('string').describe('Additional property name'),
            'value?': type('string').describe('Additional property value'),
          }),
        )
          .array()
          .describe('Additional device information'),
        'beaconIdParams?': type({
          'uuid?': type('string').describe('The UUID to be used in the beacon identifier'),
          'major?': type('number.integer').describe(
            'The major number to be used in the beacon identifier',
          ),
          'minor?': type('number.integer').describe(
            'The minor number to be used in the beacon identifier',
          ),
        }).describe('Beacon Id parameters with an identifier and major and minor versions'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerial: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'name?': type('string').describe('Name of the device'),
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Latitude of the device'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Longitude of the device'),
        'address?': type('string').describe('Physical address of the device'),
        'notes?': type('string').describe('Notes for the device, limited to 255 characters'),
        'tags?': type('string[]').describe('List of tags assigned to the device'),
        'networkId?': type('string').describe('ID of the network the device belongs to'),
        'serial?': type('string').describe('Serial number of the device'),
        'model?': type('string').describe('Model of the device'),
        'mac?': type('string').describe('MAC address of the device'),
        'lanIp?': type('string').describe('LAN IP address of the device'),
        'firmware?': type('string').describe('Firmware version of the device'),
        'floorPlanId?': type('string | null').describe(
          'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        ),
        'url?': type('string').describe('URL link to the device in the Meraki Dashboard'),
        'details?': type(
          type({
            'name?': type('string').describe('Additional property name'),
            'value?': type('string').describe('Additional property value'),
          }),
        )
          .array()
          .describe('Additional device information'),
        'beaconIdParams?': type({
          'uuid?': type('string').describe('The UUID to be used in the beacon identifier'),
          'major?': type('number.integer').describe(
            'The major number to be used in the beacon identifier',
          ),
          'minor?': type('number.integer').describe(
            'The minor number to be used in the beacon identifier',
          ),
        }).describe('Beacon Id parameters with an identifier and major and minor versions'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialApplianceDhcpSubnets: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type(
        type({
          'subnet?': type('string').describe('Subnet'),
          'vlanId?': type('number.integer').describe('VLAN ID'),
          'usedCount?': type('number.integer').describe('Count of used IP addresses in subnet'),
          'freeCount?': type('number.integer').describe('Count of free IP addresses in subnet'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialApplianceInterfacesPortsUpdate: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'number?': type('string').describe("A port's identifier as labeled on the device"),
        'interface?': type({
          'name?': type('string').describe('The full interface identifier for this port'),
          'slot?': type('number.integer | null').describe('The slot for this port'),
          'subslot?': type('number.integer | null').describe('The subslot for this port'),
          'number?': type('number.integer').describe('The leaf interface number for this port'),
        }).describe('The structured interface identifier for this port'),
        'enabled?': type('boolean').describe('Indicates whether the port is enabled'),
        'name?': type('string').describe('The name of the interface the port is mapped to'),
        'personality?': type({
          'mode?': type("'lan' | 'wan'").describe(
            "The type of interface, 'wan' or 'lan', the port is configured as",
          ),
          'isFlexible?': type('boolean').describe(
            'Indicates whether the port interface type can convert between WAN and LAN',
          ),
          'layer?': type({
            'mode?': type('2 | 3').describe('The layer at which the port operates'),
            'isFlexible?': type('boolean').describe('Whether the layer mode is mutable'),
          }).describe("Describes the port's layer configurability"),
        }).describe("Describes the port's configurability"),
        'uplink?': type({
          'type?': type("'cellular' | 'ethernet'").describe('Describes the uplink device'),
          'primary?': type('boolean').describe(
            "Indicates whether the uplink has the highest priority among the device's WAN ports",
          ),
        }).describe("The port's settings when in WAN mode"),
        'downlink?': type({
          'mode?': type('string').describe(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialApplianceInterfacesPortsNumber: t.procedure
    .input(
      type({
        serial: 'string',
        number: 'string',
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
    )
    .output(
      type({
        'number?': type('string').describe("A port's identifier as labeled on the device"),
        'interface?': type({
          'name?': type('string').describe('The full interface identifier for this port'),
          'slot?': type('number.integer | null').describe('The slot for this port'),
          'subslot?': type('number.integer | null').describe('The subslot for this port'),
          'number?': type('number.integer').describe('The leaf interface number for this port'),
        }).describe('The structured interface identifier for this port'),
        'enabled?': type('boolean').describe('Indicates whether the port is enabled'),
        'name?': type('string').describe('The name of the interface the port is mapped to'),
        'personality?': type({
          'mode?': type("'lan' | 'wan'").describe(
            "The type of interface, 'wan' or 'lan', the port is configured as",
          ),
          'isFlexible?': type('boolean').describe(
            'Indicates whether the port interface type can convert between WAN and LAN',
          ),
          'layer?': type({
            'mode?': type('2 | 3').describe('The layer at which the port operates'),
            'isFlexible?': type('boolean').describe('Whether the layer mode is mutable'),
          }).describe("Describes the port's layer configurability"),
        }).describe("Describes the port's configurability"),
        'uplink?': type({
          'type?': type("'cellular' | 'ethernet'").describe('Describes the uplink device'),
          'primary?': type('boolean').describe(
            "Indicates whether the uplink has the highest priority among the device's WAN ports",
          ),
        }).describe("The port's settings when in WAN mode"),
        'downlink?': type({
          'mode?': type('string').describe(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialAppliancePerformance: t.procedure
    .input(
      type({
        serial: 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(1800)
          .atMost(1209600),
      }),
    )
    .output(
      type({
        'perfScore?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Utilization for the device'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialAppliancePrefixesDelegated: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type(
        type({
          'origin?': type({
            interface: type('string').describe('Uplink interface for this delegated prefix.'),
          }).describe('Origin details for the delegated prefix.'),
          prefix: type('string').describe('Delegated IPv6 prefix in CIDR notation.'),
          'counts?': type({
            assigned: type('number.integer').describe('Number of assigned VLAN prefixes.'),
            available: type('number.integer').describe('Number of available VLAN prefixes.'),
          }).describe('Usage counters for the delegated prefix.'),
          method: type("'auto' | 'manual'").describe('Delegation method.'),
          'staticDelegatedPrefixId?': type('string').describe(
            'Static delegated prefix id. Present when method is manual.',
          ),
          'description?': type('string').describe('Description for a manual delegated prefix.'),
          isPreferred: type('boolean').describe('Whether this delegated prefix is preferred.'),
          'expiresAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Expiration time of the delegated prefix.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialAppliancePrefixesDelegatedVlanAssignments: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type(
        type({
          'vlan?': type({
            id: type('number.integer').describe('VLAN id.'),
            name: type('string').describe('VLAN name.'),
          }).describe('VLAN details for the prefix assignment.'),
          'origin?': type({
            interface: type('string').describe('Uplink interface origin.'),
            'prefix?': type('string | null').describe('Delegated origin prefix.'),
          }).describe('Delegated prefix origin for this VLAN assignment.'),
          status: type("'Active' | 'Expiring soon' | 'Not assigned'").describe(
            'Current assignment status.',
          ),
          'ipv6?': type({
            'prefix?': type('string | null').describe('Assigned IPv6 subnet prefix.'),
            address: type('string').describe('IPv6 address assigned to the MX on the VLAN.'),
            'linkLocal?': type({
              'address?': type('string | null').describe('Link-local address.'),
            }).describe('IPv6 link-local address.'),
            'solicitedNodeMulticast?': type({
              'address?': type('string | null').describe('Solicited-node multicast address.'),
            }).describe('IPv6 solicited-node multicast address.'),
          }).describe('IPv6 assignment details for the VLAN.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialApplianceRadioSettings: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'serial?': type('string').describe('The device serial'),
        'rfProfileId?': type('string').describe('RF Profile ID'),
        'twoFourGhzSettings?': type({
          'channel?': type
            .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)
            .describe('Manual channel for 2.4 GHz'),
          'targetPower?': type('number.integer').describe('Manual target power for 2.4 GHz'),
        }).describe('Manual radio settings for 2.4 GHz'),
        'fiveGhzSettings?': type({
          'channel?': type
            .enumerated(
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
            )
            .describe('Manual channel for 5 GHz'),
          'channelWidth?': type('0 | 20 | 40 | 80 | 160').describe(
            'Manual channel width for 5 GHz',
          ),
          'targetPower?': type('number.integer').describe('Manual target power for 5 GHz'),
        }).describe('Manual radio settings for 5 GHz'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialApplianceRadioSettings: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'serial?': type('string').describe('The device serial'),
        'rfProfileId?': type('string').describe('RF Profile ID'),
        'twoFourGhzSettings?': type({
          'channel?': type
            .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)
            .describe('Manual channel for 2.4 GHz'),
          'targetPower?': type('number.integer').describe('Manual target power for 2.4 GHz'),
        }).describe('Manual radio settings for 2.4 GHz'),
        'fiveGhzSettings?': type({
          'channel?': type
            .enumerated(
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
            )
            .describe('Manual channel for 5 GHz'),
          'channelWidth?': type('0 | 20 | 40 | 80 | 160').describe(
            'Manual channel width for 5 GHz',
          ),
          'targetPower?': type('number.integer').describe('Manual target power for 5 GHz'),
        }).describe('Manual radio settings for 5 GHz'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialApplianceUplinksSettings: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'interfaces?': type({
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
                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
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
                'username?': type('string').describe(
                  'Username for IPoE transition authentication.',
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
                'name?': type('string').describe('ISP name for the IPoE transition.'),
              }).describe('ISP selection for the  IPoE transition.'),
              'map?': type({
                'rules?': type({
                  'source?': type("'DHCPv6' | 'HTTPS' | 'manual' | null").describe(
                    'How MAP rules are obtained.',
                  ),
                  'entries?': type(
                    type(
                      type({
                        'ipv6?': type({
                          'prefix?': type({
                            'address?': type('string').describe(
                              'IPv6 network address used by the MAP rule, without the prefix length.',
                            ),
                            'length?': type('number.integer >= 0 & number.integer <= 128').describe(
                              'IPv6 prefix length (0-128).',
                            ),
                          }).describe('IPv6 prefix used by the MAP rule.'),
                        }).describe('IPv6 settings used by the MAP rule.'),
                        'ipv4?': type({
                          'prefix?': type({
                            'address?': type('string').describe(
                              'IPv4 network address used by the MAP rule, without the prefix length.',
                            ),
                            'length?': type('number.integer >= 0 & number.integer <= 32').describe(
                              'IPv4 prefix length (0-32).',
                            ),
                          }).describe('IPv4 prefix used by the MAP rule.'),
                        }).describe('IPv4 settings used by the MAP rule.'),
                        'borderRelay?': type({
                          'address?': type('string | null').describe(
                            'IPv6 border relay address for MAP-E.',
                          ),
                          'prefix?': type('string | null').describe(
                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                          ),
                        }).describe('MAP border relay address or prefix.'),
                        'eaBitLength?': type('number.integer >= 0 & number.integer <= 48').describe(
                          'Embedded address bit length (0-48).',
                        ),
                        'psIdOffset?': type('number.integer >= 0 & number.integer <= 15').describe(
                          'PSID offset (0-15).',
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] <= 1'))
                    .describe('Manual MAP rules.'),
                }).describe('MAP rule source and manual rule entries.'),
                'draft?': type({
                  'enabled?': type('boolean | null').describe(
                    'Whether MAP-E draft mode is enabled.',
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
                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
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
                'username?': type('string').describe(
                  'Username for IPoE transition authentication.',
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
                'name?': type('string').describe('ISP name for the IPoE transition.'),
              }).describe('ISP selection for the  IPoE transition.'),
              'map?': type({
                'rules?': type({
                  'source?': type("'DHCPv6' | 'HTTPS' | 'manual' | null").describe(
                    'How MAP rules are obtained.',
                  ),
                  'entries?': type(
                    type(
                      type({
                        'ipv6?': type({
                          'prefix?': type({
                            'address?': type('string').describe(
                              'IPv6 network address used by the MAP rule, without the prefix length.',
                            ),
                            'length?': type('number.integer >= 0 & number.integer <= 128').describe(
                              'IPv6 prefix length (0-128).',
                            ),
                          }).describe('IPv6 prefix used by the MAP rule.'),
                        }).describe('IPv6 settings used by the MAP rule.'),
                        'ipv4?': type({
                          'prefix?': type({
                            'address?': type('string').describe(
                              'IPv4 network address used by the MAP rule, without the prefix length.',
                            ),
                            'length?': type('number.integer >= 0 & number.integer <= 32').describe(
                              'IPv4 prefix length (0-32).',
                            ),
                          }).describe('IPv4 prefix used by the MAP rule.'),
                        }).describe('IPv4 settings used by the MAP rule.'),
                        'borderRelay?': type({
                          'address?': type('string | null').describe(
                            'IPv6 border relay address for MAP-E.',
                          ),
                          'prefix?': type('string | null').describe(
                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                          ),
                        }).describe('MAP border relay address or prefix.'),
                        'eaBitLength?': type('number.integer >= 0 & number.integer <= 48').describe(
                          'Embedded address bit length (0-48).',
                        ),
                        'psIdOffset?': type('number.integer >= 0 & number.integer <= 15').describe(
                          'PSID offset (0-15).',
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] <= 1'))
                    .describe('Manual MAP rules.'),
                }).describe('MAP rule source and manual rule entries.'),
                'draft?': type({
                  'enabled?': type('boolean | null').describe(
                    'Whether MAP-E draft mode is enabled.',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialApplianceUplinksSettings: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'interfaces?': type({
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
                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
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
                'username?': type('string').describe(
                  'Username for IPoE transition authentication.',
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
                'name?': type('string').describe('ISP name for the IPoE transition.'),
              }).describe('ISP selection for the  IPoE transition.'),
              'map?': type({
                'rules?': type({
                  'source?': type("'DHCPv6' | 'HTTPS' | 'manual' | null").describe(
                    'How MAP rules are obtained.',
                  ),
                  'entries?': type(
                    type(
                      type({
                        'ipv6?': type({
                          'prefix?': type({
                            'address?': type('string').describe(
                              'IPv6 network address used by the MAP rule, without the prefix length.',
                            ),
                            'length?': type('number.integer >= 0 & number.integer <= 128').describe(
                              'IPv6 prefix length (0-128).',
                            ),
                          }).describe('IPv6 prefix used by the MAP rule.'),
                        }).describe('IPv6 settings used by the MAP rule.'),
                        'ipv4?': type({
                          'prefix?': type({
                            'address?': type('string').describe(
                              'IPv4 network address used by the MAP rule, without the prefix length.',
                            ),
                            'length?': type('number.integer >= 0 & number.integer <= 32').describe(
                              'IPv4 prefix length (0-32).',
                            ),
                          }).describe('IPv4 prefix used by the MAP rule.'),
                        }).describe('IPv4 settings used by the MAP rule.'),
                        'borderRelay?': type({
                          'address?': type('string | null').describe(
                            'IPv6 border relay address for MAP-E.',
                          ),
                          'prefix?': type('string | null').describe(
                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                          ),
                        }).describe('MAP border relay address or prefix.'),
                        'eaBitLength?': type('number.integer >= 0 & number.integer <= 48').describe(
                          'Embedded address bit length (0-48).',
                        ),
                        'psIdOffset?': type('number.integer >= 0 & number.integer <= 15').describe(
                          'PSID offset (0-15).',
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] <= 1'))
                    .describe('Manual MAP rules.'),
                }).describe('MAP rule source and manual rule entries.'),
                'draft?': type({
                  'enabled?': type('boolean | null').describe(
                    'Whether MAP-E draft mode is enabled.',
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
                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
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
                'username?': type('string').describe(
                  'Username for IPoE transition authentication.',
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
                'name?': type('string').describe('ISP name for the IPoE transition.'),
              }).describe('ISP selection for the  IPoE transition.'),
              'map?': type({
                'rules?': type({
                  'source?': type("'DHCPv6' | 'HTTPS' | 'manual' | null").describe(
                    'How MAP rules are obtained.',
                  ),
                  'entries?': type(
                    type(
                      type({
                        'ipv6?': type({
                          'prefix?': type({
                            'address?': type('string').describe(
                              'IPv6 network address used by the MAP rule, without the prefix length.',
                            ),
                            'length?': type('number.integer >= 0 & number.integer <= 128').describe(
                              'IPv6 prefix length (0-128).',
                            ),
                          }).describe('IPv6 prefix used by the MAP rule.'),
                        }).describe('IPv6 settings used by the MAP rule.'),
                        'ipv4?': type({
                          'prefix?': type({
                            'address?': type('string').describe(
                              'IPv4 network address used by the MAP rule, without the prefix length.',
                            ),
                            'length?': type('number.integer >= 0 & number.integer <= 32').describe(
                              'IPv4 prefix length (0-32).',
                            ),
                          }).describe('IPv4 prefix used by the MAP rule.'),
                        }).describe('IPv4 settings used by the MAP rule.'),
                        'borderRelay?': type({
                          'address?': type('string | null').describe(
                            'IPv6 border relay address for MAP-E.',
                          ),
                          'prefix?': type('string | null').describe(
                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                          ),
                        }).describe('MAP border relay address or prefix.'),
                        'eaBitLength?': type('number.integer >= 0 & number.integer <= 48').describe(
                          'Embedded address bit length (0-48).',
                        ),
                        'psIdOffset?': type('number.integer >= 0 & number.integer <= 15').describe(
                          'PSID offset (0-15).',
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] <= 1'))
                    .describe('Manual MAP rules.'),
                }).describe('MAP rule source and manual rule entries.'),
                'draft?': type({
                  'enabled?': type('boolean | null').describe(
                    'Whether MAP-E draft mode is enabled.',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialApplianceVmxAuthenticationToken: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'token?': type('string').describe(
          'The newly generated authentication token for the vMX instance',
        ),
        'expiresAt?': type('string').describe(
          'The expiration time for the token, in ISO 8601 format',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialBlinkLeds: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'duration?': type('number.integer').describe(
          'The duration in seconds. Will be between 5 and 120. Default is 20 seconds',
        ),
        'period?': type('number.integer').describe(
          'The period in milliseconds. Will be between 100 and 1000. Default is 160 milliseconds',
        ),
        'duty?': type('number.integer').describe(
          'The duty cycle as the percent active. Will be between 10 and 90. Default is 50',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsLive: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'ts?': type('string').describe('The current time'),
        'zones?': type({
          'zoneId?': type({
            'person?': type('number.integer').describe('The count per type, dynamic'),
          }).describe('The zone state, dynamic'),
        }).describe('The zones state'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsOverview: t.procedure
    .input(
      type({
        serial: 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(604800),
        'objectType?': "'person' | 'vehicle'",
      }),
    )
    .output(
      type(
        type({
          'startTs?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The start time'),
          'endTs?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The end time'),
          'zoneId?': type('number.integer').describe('The zone id'),
          'entrances?': type('number.integer').describe('The number of sentrances'),
          'averageCount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The average count'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsRecent: t.procedure
    .input(type({ serial: 'string', 'objectType?': "'person' | 'vehicle'" }))
    .output(
      type(
        type({
          'startTs?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The start time'),
          'endTs?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The end time'),
          'zoneId?': type('number.integer').describe('The zone id'),
          'entrances?': type('number.integer').describe('The number of entrances'),
          'averageCount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The average count'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsZones: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type(
        type({
          'id?': type('string').describe('The zone ID'),
          'type?': type('string').describe('The zone type'),
          'label?': type('string').describe('The zone label'),
          'regionOfInterest?': type({
            'x0?': type('string').describe('The x0 coordinate'),
            'y0?': type('string').describe('The y0 coordinate'),
            'x1?': type('string').describe('The x1 coordinate'),
            'y1?': type('string').describe('The y1 coordinate'),
          }).describe('The region of interest'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsZonesZoneIdHistory: t.procedure
    .input(
      type({
        serial: 'string',
        zoneId: 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(50400),
        'resolution?': 'number.integer',
        'objectType?': "'person' | 'vehicle'",
      }),
    )
    .output(
      type(
        type({
          'startTs?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The start time'),
          'endTs?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The end time'),
          'entrances?': type('number.integer').describe('The number of entrances'),
          'averageCount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The average count'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraClip: t.procedure
    .input(
      type({
        serial: 'string',
        startTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'imagerId?': 'number.integer',
      }),
    )
    .output(
      type({
        'url?': type('string').describe('Url for the snapshot'),
        'expiry?': type('string').describe('Expiration details for snapshot image access'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraCustomAnalytics: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'enabled?': type('boolean').describe('Whether custom analytics is enabled'),
        'artifactId?': type('string').describe('Custom analytics artifact ID'),
        'parameters?': type(
          type({
            'name?': type('string').describe('Name of the parameter'),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Value of the parameter'),
          }),
        )
          .array()
          .describe('Parameters for the custom analytics workload'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraCustomAnalytics: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'enabled?': type('boolean').describe('Whether custom analytics is enabled'),
        'artifactId?': type('string').describe('Custom analytics artifact ID'),
        'parameters?': type(
          type({
            'name?': type('string').describe('Name of the parameter'),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Value of the parameter'),
          }),
        )
          .array()
          .describe('Parameters for the custom analytics workload'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialCameraGenerateSnapshot: t.procedure
    .input(
      type({
        serial: 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
        ),
        'fullframe?': type('boolean').describe(
          '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
        ),
      }),
    )
    .output(
      type({
        'url?': type('string').describe('Url for the snapshot'),
        'expiry?': type('string').describe('Expiration details for snapshot image access'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraQualityAndRetention: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'profileId?': type('string | null').describe(
          'Quality and retention profile ID; null if not using a profile',
        ),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Whether motion-based retention is enabled',
        ),
        'audioRecordingEnabled?': type('boolean').describe('Whether audio recording is enabled'),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Whether restricted bandwidth mode is enabled',
        ),
        'quality?': type('string | null').describe(
          "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
        ),
        'resolution?': type('string | null').describe(
          "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
        ),
        'motionDetectorVersion?': type('number.integer').describe('Motion detector version'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraQualityAndRetention: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'profileId?': type('string | null').describe(
          'Quality and retention profile ID; null if not using a profile',
        ),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Whether motion-based retention is enabled',
        ),
        'audioRecordingEnabled?': type('boolean').describe('Whether audio recording is enabled'),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Whether restricted bandwidth mode is enabled',
        ),
        'quality?': type('string | null').describe(
          "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
        ),
        'resolution?': type('string | null').describe(
          "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
        ),
        'motionDetectorVersion?': type('number.integer').describe('Motion detector version'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraSense: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'senseEnabled?': type('boolean').describe('Whether MV Sense is enabled on the camera'),
        'mqttBrokerId?': type('string | null').describe(
          'ID of the MQTT broker; null if MQTT is disabled',
        ),
        'mqttTopics?': type('string[]').describe('MQTT topics the camera publishes to'),
        'audioDetection?': type({
          'enabled?': type('boolean').describe('Whether audio detection is enabled'),
        }).describe('Audio detection configuration'),
        'detectionModelId?': type('string | null').describe('ID of the object detection model'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraSense: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'senseEnabled?': type('boolean').describe('Whether MV Sense is enabled on the camera'),
        'mqttBrokerId?': type('string | null').describe(
          'ID of the MQTT broker; null if MQTT is disabled',
        ),
        'mqttTopics?': type('string[]').describe('MQTT topics the camera publishes to'),
        'audioDetection?': type({
          'enabled?': type('boolean').describe('Whether audio detection is enabled'),
        }).describe('Audio detection configuration'),
        'detectionModelId?': type('string | null').describe('ID of the object detection model'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraSenseObjectDetectionModels: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type(
        type({
          'id?': type('string').describe('Model ID'),
          'description?': type('string').describe('Model description'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraVideoSettings: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'externalRtspEnabled?': type('boolean').describe(
          'Boolean indicating if external rtsp stream is exposed',
        ),
        'rtspUrl?': type('string').describe(
          'External rstp url. Will only be returned if external rtsp stream is exposed',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraVideoSettings: t.procedure
    .input(
      type({
        serial: 'string',
        'externalRtspEnabled?': type('boolean').describe(
          'Boolean indicating if external rtsp stream is exposed',
        ),
      }),
    )
    .output(
      type({
        'externalRtspEnabled?': type('boolean').describe(
          'Boolean indicating if external rtsp stream is exposed',
        ),
        'rtspUrl?': type('string').describe(
          'External rstp url. Will only be returned if external rtsp stream is exposed',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraVideoLink: t.procedure
    .input(
      type({
        serial: 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        'url?': type('string').describe('URL to the camera video stream'),
        'visionUrl?': type('string').describe('URL to the Meraki Vision camera view'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraWirelessProfiles: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'ids?': type({
          'primary?': type('string').describe('Primary wireless profile ID'),
          'secondary?': type('string').describe('Secondary wireless profile ID'),
          'backup?': type('string').describe('Backup wireless profile ID'),
        }).describe('IDs of assigned wireless profiles'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraWirelessProfiles: t.procedure
    .input(
      type({
        serial: 'string',
        ids: type({
          primary: type('string | null').describe('The id of the primary wireless profile'),
          secondary: type('string | null').describe('The id of the secondary wireless profile'),
          'backup?': type('string | null').describe('The id of the backup wireless profile'),
        }).describe('The ids of the wireless profile to assign to the given camera'),
      }),
    )
    .output(
      type({
        'ids?': type({
          'primary?': type('string').describe('Primary wireless profile ID'),
          'secondary?': type('string').describe('Secondary wireless profile ID'),
          'backup?': type('string').describe('Backup wireless profile ID'),
        }).describe('IDs of assigned wireless profiles'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularGeolocations: t.procedure
    .input(
      type({
        serial: 'string',
        enabled: type('boolean').describe(
          'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
        ),
      }),
    )
    .output(
      type({
        'enabled?': type('boolean').describe(
          'Indicates whether geolocation is enabled for the device',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCellularSims: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'sims?': type(
          type({
            'slot?': type('string').describe(
              "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
            ),
            'iccid?': type('string').describe('Integrated Circuit Card Identification Number'),
            'imsi?': type('string').describe('International Mobile Subscriber Identity'),
            'msisdn?': type('string').describe(
              'Mobile Station Integrated Services Digital Network',
            ),
            'isPrimary?': type('boolean').describe(
              "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
            ),
            'status?': type(
              "'PIN required' | 'PUK required' | 'active' | 'inserted' | 'not inserted' | 'standby' | 'unknown'",
            ).describe('Status of the SIM card.'),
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
            'ips?': type(
              type({
                'translation?': type({
                  'type?': type("'464XLAT'").describe(
                    "IP translation mechanism. Only '464XLAT' is currently supported.",
                  ),
                  'status?': type("'active' | 'inactive' | 'unknown'").describe(
                    'Observed runtime 464XLAT state for this cellular data connection.',
                  ),
                }).describe('IP translation state for this cellular data connection.'),
              }),
            )
              .array()
              .describe('IP configurations for each cellular data connection.'),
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
          'enabled?': type('boolean').describe('Failover to secondary SIM'),
          'timeout?': type('number.integer').describe('Failover timeout in seconds'),
        }).describe('SIM Failover settings.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularSims: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'sims?': type(
          type({
            'slot?': type('string').describe(
              "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
            ),
            'iccid?': type('string').describe('Integrated Circuit Card Identification Number'),
            'imsi?': type('string').describe('International Mobile Subscriber Identity'),
            'msisdn?': type('string').describe(
              'Mobile Station Integrated Services Digital Network',
            ),
            'isPrimary?': type('boolean').describe(
              "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
            ),
            'status?': type(
              "'PIN required' | 'PUK required' | 'active' | 'inserted' | 'not inserted' | 'standby' | 'unknown'",
            ).describe('Status of the SIM card.'),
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
            'ips?': type(
              type({
                'translation?': type({
                  'type?': type("'464XLAT'").describe(
                    "IP translation mechanism. Only '464XLAT' is currently supported.",
                  ),
                  'status?': type("'active' | 'inactive' | 'unknown'").describe(
                    'Observed runtime 464XLAT state for this cellular data connection.',
                  ),
                }).describe('IP translation state for this cellular data connection.'),
              }),
            )
              .array()
              .describe('IP configurations for each cellular data connection.'),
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
          'enabled?': type('boolean').describe('Failover to secondary SIM'),
          'timeout?': type('number.integer').describe('Failover timeout in seconds'),
        }).describe('SIM Failover settings.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialCellularUplinksBandsMasksUpdate: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'bySlot?': type(
          type({
            'slot?': type("'sim1' | 'sim2' | 'sim3'").describe('SIM slot identifier'),
            'bySignalType?': type(
              type({
                'type?': type("'5GNSA' | '5GSA' | 'LTE'").describe('Cellular connection type'),
                'masked?': type('string[]').describe(
                  "List of masked band identifiers. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or 'all' when all bands are masked. Maximum 256 bands per signal type.",
                ),
                'enabled?': type('string[]').describe(
                  "List of enabled band identifiers.  For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                ),
                'supported?': type('string[]').describe(
                  "List of supported band identifiers. For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                ),
              }),
            )
              .array()
              .describe('Signal settings for the SIM. Maximum 3 signal types per SIM slot.'),
          }),
        )
          .array()
          .describe('SIMs associated with the device. Maximum 3 SIM slots per device.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCellularGatewayLan: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'deviceName?': type('string').describe('Name of the MG.'),
        'deviceLanIp?': type('string').describe('Lan IP of the MG'),
        'deviceSubnet?': type('string').describe('Subnet configuration of the MG.'),
        'fixedIpAssignments?': type(
          type({
            'name?': type('string').describe('A descriptive name of the assignment'),
            'ip?': type('string').describe(
              'The IP address you want to assign to a specific server or device',
            ),
            'mac?': type('string').describe(
              'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            ),
          }),
        )
          .array()
          .describe('list of all fixed IP assignments for a single MG'),
        'reservedIpRanges?': type(
          type({
            'start?': type('string').describe('Starting IP included in the reserved range of IPs'),
            'end?': type('string').describe('Ending IP included in the reserved range of IPs'),
            'comment?': type('string').describe('Comment explaining the reserved IP range'),
          }),
        )
          .array()
          .describe('list of all reserved IP ranges for a single MG'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularGatewayLan: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'deviceName?': type('string').describe('Name of the MG.'),
        'deviceLanIp?': type('string').describe('Lan IP of the MG'),
        'deviceSubnet?': type('string').describe('Subnet configuration of the MG.'),
        'fixedIpAssignments?': type(
          type({
            'name?': type('string').describe('A descriptive name of the assignment'),
            'ip?': type('string').describe(
              'The IP address you want to assign to a specific server or device',
            ),
            'mac?': type('string').describe(
              'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            ),
          }),
        )
          .array()
          .describe('list of all fixed IP assignments for a single MG'),
        'reservedIpRanges?': type(
          type({
            'start?': type('string').describe('Starting IP included in the reserved range of IPs'),
            'end?': type('string').describe('Ending IP included in the reserved range of IPs'),
            'comment?': type('string').describe('Comment explaining the reserved IP range'),
          }),
        )
          .array()
          .describe('list of all reserved IP ranges for a single MG'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCellularGatewayPortForwardingRules: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'rules?': type(
          type({
            'name?': type('string').describe('A descriptive name for the rule'),
            'lanIp?': type('string').describe(
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            ),
            'publicPort?': type('string').describe(
              'A port or port ranges that will be forwarded to the host on the LAN',
            ),
            'localPort?': type('string').describe(
              'A port or port ranges that will receive the forwarded traffic from the WAN',
            ),
            'allowedIps?': type('string[]').describe(
              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
            ),
            'protocol?': type('string').describe('TCP or UDP'),
            'access?': type('string').describe(
              '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            ),
          }),
        )
          .array()
          .describe('An array of port forwarding params'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularGatewayPortForwardingRules: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'rules?': type(
          type({
            'name?': type('string').describe('A descriptive name for the rule'),
            'lanIp?': type('string').describe(
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            ),
            'publicPort?': type('string').describe(
              'A port or port ranges that will be forwarded to the host on the LAN',
            ),
            'localPort?': type('string').describe(
              'A port or port ranges that will receive the forwarded traffic from the WAN',
            ),
            'allowedIps?': type('string[]').describe(
              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
            ),
            'protocol?': type('string').describe('TCP or UDP'),
            'access?': type('string').describe(
              '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            ),
          }),
        )
          .array()
          .describe('An array of port forwarding params'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialCertificatesCertificateSerialRevoke: t.procedure
    .input(
      type({
        serial: 'string',
        certificateSerial: 'string',
        'reason?': type(
          "'aACompromise' | 'affiliationChanged' | 'cACompromise' | 'certificateHold' | 'cessationOfOperation' | 'keyCompromise' | 'privilegeWithdrawn' | 'removeFromCRL' | 'superseded' | 'unspecified'",
        ).describe('Revocation reason per RFC 5280; omit to use `unspecified`'),
      }),
    )
    .output(
      type({
        'message?': type('string').describe('Human-readable outcome'),
        result: type({
          'certificate?': type({ 'id?': type('string').describe('Certificate ID') }).describe(
            'Certificate reference',
          ),
          'serial?': type('string').describe('Device serial number'),
          'feature?': type({
            'type?': type("'openroaming' | 'radsec' | 'zigbee'").describe('Feature type'),
          }).describe('Feature this certificate served'),
        }).describe('Revoked certificate details'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialClients: t.procedure
    .input(
      type({
        serial: 'string',
        't0?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(2678400),
      }),
    )
    .output(
      type(
        type({
          'id?': type('string').describe('The ID of the client'),
          'mac?': type('string').describe('The MAC address of the client'),
          'description?': type('string').describe('Short description of the client'),
          'mdnsName?': type('string').describe("The client's MDNS name"),
          'dhcpHostname?': type('string').describe("The client's DHCP hostname"),
          'user?': type('string').describe("The client user's name"),
          'ip?': type('string').describe('The IP address of the client'),
          'vlan?': type('string').describe(
            'The client-assigned name of the VLAN the client is connected to',
          ),
          'namedVlan?': type('string').describe(
            'The owner-assigned name of the VLAN the client is connected to',
          ),
          'switchport?': type('string').describe(
            'The name of the switchport with clients on it, if the device is a switch',
          ),
          'adaptivePolicyGroup?': type('string').describe(
            'A description of the adaptive policy group',
          ),
          'usage?': type({
            'sent?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Usage sent by the client'),
            'recv?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Usage received by the client'),
          }).describe('Client usage data for sent and received'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsArpTable: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'arpTableId?': type('string').describe(
          'Id of the ARP table request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your ARP table request.',
        ),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'ARP table request parameters',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the ARP table request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsArpTableArpTableId: t.procedure
    .input(type({ serial: 'string', arpTableId: 'string' }))
    .output(
      type({
        'arpTableId?': type('string').describe(
          'Id of the ARP table request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your ARP table request.',
        ),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'ARP table request parameters',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the ARP table request.'),
        'entries?': type(
          type({
            'ip?': type('string').describe('The IP address of the ARP table entry'),
            'mac?': type('string').describe('The MAC address of the ARP table entry'),
            'vlanId?': type('number.integer | null').describe(
              'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
            ),
            'interface?': type('string | null').describe(
              'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
            ),
            'lastUpdatedAt?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
              ),
          }),
        )
          .array()
          .describe('The ARP table entries'),
        'error?': type('string | null').describe('An error message for a failed execution'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsCableTest: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'cableTestId?': type('string').describe(
          'Id of the cable test request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your cable test request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'ports?': type('string[]').describe(
            'A list of ports for which to perform the cable test.',
          ),
        }).describe('Cable test request parameters'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the cable test request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsCableTestId: t.procedure
    .input(type({ serial: 'string', id: 'string' }))
    .output(
      type({
        'cableTestId?': type('string').describe(
          'Id of the cable test request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your cable test request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'ports?': type('string[]').describe(
            'A list of ports for which to perform the cable test.',
          ),
        }).describe('Cable test request parameters'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the cable test request.'),
        'results?': type(
          type({
            'port?': type('string').describe('The port for which the test was performed.'),
            'status?': type("'down' | 'error' | 'in-progress' | 'up'").describe(
              'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
            ),
            'speedMbps?': type('number.integer').describe(
              'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
            ),
            'error?': type('string').describe(
              'If an error occurred during the cable test, the error message will be populated here.',
            ),
            'pairs?': type(
              type({
                'index?': type('0 | 1 | 2 | 3').describe('The index of the twisted pair tested.'),
                'status?': type(
                  "'abnormal' | 'couplex' | 'fail' | 'forced' | 'in-progress' | 'invalid' | 'not-supported' | 'ok' | 'open' | 'open or short' | 'short' | 'short or abnormal' | 'short or couplex' | 'unknown'",
                ).describe('The test result of the twisted pair tested.'),
                'lengthMeters?': type('number.integer').describe(
                  'The detected length of the twisted pair.',
                ),
              }),
            )
              .array()
              .describe('Results for each twisted pair within the cable.'),
          }),
        )
          .array()
          .describe('Results of the cable test request, one for each requested port.'),
        'error?': type('string').describe('An error message for a failed execution'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsLedsBlink: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'ledsBlinkId?': type('string').describe('ID of led blink job'),
        'url?': type('string').describe(
          'GET this url to check the status of your leds blink request',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the leds blink request'),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'duration?': type('number.integer').describe('The duration to blink leds in seconds'),
        }).describe('The parameters of the leds blink request'),
        'error?': type('string').describe(
          'An error message for a failed Blink LEDs execution, if present',
        ),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsLedsBlinkLedsBlinkId: t.procedure
    .input(type({ serial: 'string', ledsBlinkId: 'string' }))
    .output(
      type({
        'ledsBlinkId?': type('string').describe('ID of led blink job'),
        'url?': type('string').describe(
          'GET this url to check the status of your leds blink request',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the leds blink request'),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'duration?': type('number.integer').describe('The duration to blink leds in seconds'),
        }).describe('The parameters of the leds blink request'),
        'error?': type('string').describe(
          'An error message for a failed Blink LEDs execution, if present',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsMacTable: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'macTableId?': type('string').describe(
          'ID of the MAC table request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your MAC table request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'mac?': type('string').describe(
            "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
          ),
        }).describe('MAC table request parameters'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the MAC table request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsMacTableMacTableId: t.procedure
    .input(type({ serial: 'string', macTableId: 'string' }))
    .output(
      type({
        'macTableId?': type('string').describe(
          'ID of the MAC table request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your MAC table request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'mac?': type('string').describe(
            "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
          ),
        }).describe('MAC table request parameters'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the MAC table request.'),
        'entries?': type(
          type({
            'mac?': type('string').describe('The MAC address of the MAC entry'),
            'port?': type('string').describe('The name of the interface of the MAC entry'),
            'vlanId?': type('number.integer').describe('The vlan id of the MAC entry'),
          }),
        )
          .array()
          .describe('MAC address table entries'),
        'error?': type('string').describe('An error message for a failed execution'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsMulticastRouting: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'multicastRoutingId?': type('string').describe(
          'ID of the Multicast routing request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this URL to check the status of your Multicast routing request.',
        ),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'Multicast routing request parameters',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the Multicast routing request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsMulticastRoutingMulticastRoutingId: t.procedure
    .input(type({ serial: 'string', multicastRoutingId: 'string' }))
    .output(
      type({
        'multicastRoutingId?': type('string').describe(
          'ID of the Multicast routing request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this URL to check the status of your Multicast routing request.',
        ),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'Multicast routing request parameters',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the Multicast routing request.'),
        'interfaces?': type(
          type({
            'ip?': type('string').describe('Interface IP address'),
            'name?': type('string').describe('Interface name'),
            'vrf?': type('string').describe(
              'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
            ),
            'vrfType?': type('string').describe(
              'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
            ),
            'ipVersion?': type('string').describe(
              'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
            ),
            'subnet?': type('string').describe('Subnet containing the interface'),
            'flags?': type("'DISABLED' | 'DOWN' | 'DR' | 'DVMRP' | 'NO-NBR' | 'PIM'")
              .array()
              .describe('List of flags (unordered)'),
            'neighbors?': type('string[]').describe('Array of PIM Neighbor IP Addresses'),
          }),
        )
          .array()
          .describe('The interfaces that have PIM enabled'),
        'routes?': type(
          type({
            'source?': type('string').describe('Source IP or "Any"'),
            'group?': type('string').describe('Group IP address'),
            'vrf?': type('string').describe(
              'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
            ),
            'ipVersion?': type('string').describe(
              'IP version for the route. Included on networks with IOS XE 17.18 or higher',
            ),
            'rendezvousPoint?': type('string').describe('IP address of the rendezvous point'),
            'incomingInterfaceName?': type('string').describe(
              'Name of the Virtual Interface traffic is arriving on',
            ),
            'outgoingInterfaceNames?': type('string[]').describe(
              'Array of outgoing Virtual Interface names',
            ),
            'flags?': type(
              "'ASSERTED' | 'CACHE' | 'IIF_REG' | 'NULL_OIF' | 'PMBR' | 'REG' | 'REG_SUPP' | 'RP' | 'SG' | 'SPT' | 'WC'",
            )
              .array()
              .describe('List of flags (unordered)'),
          }),
        )
          .array()
          .describe('The multicast routes'),
        'error?': type('string').describe('Description of the error.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPing: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'pingId?': type('string').describe('Id to check the status of your ping request.'),
        'url?': type('string').describe('GET this url to check the status of your ping request.'),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'target?': type('string').describe('IP address or FQDN to ping'),
          'count?': type('number.integer').describe('Number of pings to send. [1..5], default 5'),
        }).describe('Ping request parameters'),
        'status?': type('string').describe('Status of the ping request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPingId: t.procedure
    .input(type({ serial: 'string', id: 'string' }))
    .output(
      type({
        'pingId?': type('string').describe('Id to check the status of your ping request.'),
        'url?': type('string').describe('GET this url to check the status of your ping request.'),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'target?': type('string').describe('IP address or FQDN to ping'),
          'count?': type('number.integer').describe('Number of pings to send. [1..5], default 5'),
        }).describe('Ping request parameters'),
        'status?': type('string').describe('Status of the ping request.'),
        'results?': type({
          'sent?': type('number.integer').describe('Number of packets sent'),
          'received?': type('number.integer').describe('Number of packets received'),
          'loss?': type({
            'percentage?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Percentage of packets lost'),
          }).describe('Lost packets'),
          'latencies?': type({
            'minimum?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Minimum latency'),
            'average?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Average latency'),
            'maximum?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Maximum latency'),
          }).describe('Packet latency stats'),
          'replies?': type(
            type({
              'sequenceId?': type('number.integer').describe('Sequence ID of the packet'),
              'size?': type('number.integer').describe('Size of the packet in bytes'),
              'latency?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Latency of the packet in milliseconds'),
            }),
          )
            .array()
            .describe('Received packets'),
        }).describe('Results of the ping request.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPingDevice: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'pingId?': type('string').describe('Id to check the status of your ping request.'),
        'url?': type('string').describe('GET this url to check the status of your ping request.'),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'count?': type('number.integer').describe('Number of pings to send. [1..5], default 5'),
        }).describe('Ping request parameters'),
        'status?': type('string').describe('Status of the ping request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPingDeviceId: t.procedure
    .input(type({ serial: 'string', id: 'string' }))
    .output(
      type({
        'pingId?': type('string').describe('Id to check the status of your ping request.'),
        'url?': type('string').describe('GET this url to check the status of your ping request.'),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'count?': type('number.integer').describe('Number of pings to send. [1..5], default 5'),
        }).describe('Ping request parameters'),
        'status?': type('string').describe('Status of the ping request.'),
        'results?': type({
          'sent?': type('number.integer').describe('Number of packets sent'),
          'received?': type('number.integer').describe('Number of packets received'),
          'loss?': type({
            'percentage?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Percentage of packets lost'),
          }).describe('Lost packets'),
          'latencies?': type({
            'minimum?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Minimum latency'),
            'average?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Average latency'),
            'maximum?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Maximum latency'),
          }).describe('Packet latency stats'),
          'replies?': type(
            type({
              'sequenceId?': type('number.integer').describe('Sequence ID of the packet'),
              'size?': type('number.integer').describe('Size of the packet in bytes'),
              'latency?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Latency of the packet in milliseconds'),
            }),
          )
            .array()
            .describe('Received packets'),
        }).describe('Results of the ping request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPortsCycle: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'cyclePortId?': type('string').describe('ID of the cycle port request'),
        'url?': type('string').describe(
          'GET this URL to check the status of your cycle port request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'ports?': type('string[]').describe('A list of ports to cycle'),
        }).describe('Cycle port request parameters'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the cycle port request'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPortsCycleId: t.procedure
    .input(type({ serial: 'string', id: 'string' }))
    .output(
      type({
        'cyclePortId?': type('string').describe('ID of the cycle port request'),
        'url?': type('string').describe(
          'GET this URL to check the status of your cycle port request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'ports?': type('string[]').describe('A list of ports to cycle'),
        }).describe('Cycle port request parameters'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the cycle port request'),
        'error?': type('string').describe(
          'An error message for a failed cycle port execution, if present',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPortsStatus: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'jobId?': type('string').describe(
          'Id of the port status request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your port status request.',
        ),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'Port status request parameters',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the port status request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPortsStatusJobId: t.procedure
    .input(type({ serial: 'string', jobId: 'string' }))
    .output(
      type({
        'jobId?': type('string').describe(
          'Id of the port status request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your port status request.',
        ),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'Port status request parameters',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the port status request.'),
        'results?': type(
          type({
            'portId?': type('number.integer').describe('The identifier for the port'),
            'interface?': type({
              'name?': type('string').describe('The full interface identifier for this port'),
              'slot?': type('number.integer').describe('The slot for this port'),
              'subslot?': type('number.integer').describe('The subslot for this port'),
              'number?': type('number.integer').describe('The leaf interface number for this port'),
            }).describe('The structured interface identifier for this port'),
            'speed?': type('string').describe('The negotiated port speed'),
            'status?': type("'connected' | 'disconnected'").describe(
              'The current link status of the port',
            ),
            'duplex?': type('boolean').describe('Whether the port is in full-duplex mode'),
            'enabled?': type('boolean').describe('Whether the port is administratively enabled'),
            'power?': type({
              'isDrawing?': type('boolean').describe('Whether the port is drawing power'),
            }).describe('Power state of the port'),
          }),
        )
          .array()
          .describe('Port status results'),
        'errors?': type('string[]').describe('Any errors encountered while retrieving port status'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPowerUsage: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'jobId?': type('string').describe(
          'Id of the power usage request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your power usage request.',
        ),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'Power usage request parameters',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the power usage request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPowerUsageJobId: t.procedure
    .input(type({ serial: 'string', jobId: 'string' }))
    .output(
      type({
        'jobId?': type('string').describe(
          'Id of the power usage request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your power usage request.',
        ),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'Power usage request parameters',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the power usage request.'),
        'results?': type({
          'instant?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Instantaneous device power usage measured when this job result was generated.',
            ),
          'peak?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Highest device power usage observed since the last reboot.'),
          'budget?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Total power reserved for the device, defined by hardware and system specifications.',
            ),
        }).describe('Power values, in watts, reported by the device for this job result.'),
        'errors?': type('string[]').describe(
          'Any errors encountered while retrieving power usage details',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsRouteDetails: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'jobId?': type('string').describe(
          'ID of the route details request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this URL to check the status of your route details request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number.'),
          'type?': type("'BGP'").describe(
            "The route type to inspect. The only supported value is 'BGP'.",
          ),
          'vrf?': type({ 'name?': type('string').describe('The name of the route VRF.') }).describe(
            'The route VRF to inspect.',
          ),
          'destination?': type({
            'subnet?': type('string').describe('The destination subnet in CIDR format.'),
          }).describe('The route destination to inspect.'),
          'nextHop?': type({
            'address?': type('string').describe('The IP address of the next hop.'),
          }).describe('The next hop to inspect.'),
        }).describe('Route details request parameters.'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the route details request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsRouteDetailsJobId: t.procedure
    .input(type({ serial: 'string', jobId: 'string' }))
    .output(
      type({
        'jobId?': type('string').describe(
          'ID of the route details request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this URL to check the status of your route details request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number.'),
          'type?': type("'BGP'").describe(
            "The route type to inspect. The only supported value is 'BGP'.",
          ),
          'vrf?': type({ 'name?': type('string').describe('The name of the route VRF.') }).describe(
            'The route VRF to inspect.',
          ),
          'destination?': type({
            'subnet?': type('string').describe('The destination subnet in CIDR format.'),
          }).describe('The route destination to inspect.'),
          'nextHop?': type({
            'address?': type('string').describe('The IP address of the next hop.'),
          }).describe('The next hop to inspect.'),
        }).describe('Route details request parameters.'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the route details request.'),
        'results?': type({
          'isActive?': type('boolean').describe('Whether the device reports the route as active.'),
          'bgp?': type({
            'type?': type("'EBGP' | 'IBGP'").describe('The BGP route type reported by the device.'),
            'metrics?': type({
              'localPreference?': type('number.integer').describe(
                'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
              ),
              'multiExitDiscriminator?': type('number.integer').describe(
                'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
              ),
              'weight?': type('number.integer').describe(
                'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
              ),
            }).describe('BGP route metrics reported by the device.'),
            'autonomousSystem?': type({
              'path?': type('number.integer[]').describe(
                'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
              ),
            }).describe('BGP autonomous system details reported by the device.'),
            'communities?': type({
              'extended?': type('string[]').describe(
                'Extended BGP community values reported by the device.',
              ),
            }).describe('BGP community details reported by the device.'),
          }).describe('BGP route details returned by the device.'),
        }).describe('Route details returned by the device for this job result.'),
        'errors?': type('string[]').describe(
          'Any errors encountered while retrieving route details.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsRoutingTableLookups: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'lookupId?': type('string').describe(
          'Id of the route table lookup request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your routing table lookup request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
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
          }).describe('The destination details to lookup'),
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
        }).describe('Routing table lookup request parameters'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the routing table lookup request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsRoutingTableLookupsId: t.procedure
    .input(type({ serial: 'string', id: 'string' }))
    .output(
      type({
        'lookupId?': type('string').describe(
          'Id of the route table lookup request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your routing table lookup request.',
        ),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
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
          }).describe('The destination details to lookup'),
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
        }).describe('Routing table lookup request parameters'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the routing table lookup request.'),
        'entries?': type(
          type({
            'type?': type(
              "'BGP' | 'EIGRP' | 'HSRP' | 'IGRP' | 'ISIS' | 'LISP' | 'NAT' | 'ND' | 'NHRP' | 'OMP' | 'OSPF' | 'RIP' | 'default WAN' | 'direct' | 'static'",
            ).describe('The type of route defined'),
            'subnet?': type('string').describe('The subnet of the route in CIDR format'),
            'nextHops?': type(
              type({
                'number?': type('number.integer').describe(
                  'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                ),
                'address?': type('string').describe('The IP address of the next hop'),
                'vlan?': type({
                  'id?': type('string').describe('VLAN ID'),
                  'name?': type('string').describe('VLAN name'),
                }).describe('The VLAN associated with this next hop'),
                'vpn?': type({
                  'peer?': type({
                    'id?': type('string').describe('The Network ID of the VPN peer'),
                    'name?': type('string').describe('The name of the VPN peer'),
                  }).describe('The VPN peer details'),
                }).describe('The VPN peer details, if the next hop is a VPN peer'),
              }),
            )
              .array()
              .describe(
                'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
              ),
            'ipVersion?': type("'ipv4' | 'ipv6'").describe("The IP version of the route'"),
            'vrf?': type({ 'name?': type('string').describe('VRF name') }).describe(
              'The VRF details for the route',
            ),
          }),
        )
          .array()
          .describe('Routing table entries that match the search criteria'),
        'errors?': type('string[]').describe('An error message for a failed execution'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsRoutingTableSummaries: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'summaryId?': type('string').describe(
          'Id of the route table summary request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your routing table summary request.',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the routing table summary request.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsRoutingTableSummariesId: t.procedure
    .input(type({ serial: 'string', id: 'string' }))
    .output(
      type({
        'summaryId?': type('string').describe(
          'Id of the route table summary request. Used to check the status of the request.',
        ),
        'url?': type('string').describe(
          'GET this url to check the status of your routing table summary request.',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the routing table summary request.'),
        'counts?': type({
          'total?': type('number.integer').describe('Total number of routes in the routing table'),
          'byVrf?': type(
            type({
              'name?': type('string').describe('Name of the VRF'),
              'byProtocol?': type({
                'ipv4?': type({
                  'total?': type('number.integer').describe(
                    'The total IPv4 route count in the VRF',
                  ),
                }).describe('The IPv4 counts in the VRF'),
                'ipv6?': type({
                  'total?': type('number.integer').describe(
                    'The total IPv6 route count in the VRF',
                  ),
                }).describe('The IPv6 counts in the VRF'),
              }).describe('Routing table counts by protocol'),
            }),
          )
            .array()
            .describe('Routing table counts by VRF'),
        }).describe('Routing table summary counts'),
        'errors?': type('string[]').describe('An error message for a failed execution'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsThroughputTest: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'throughputTestId?': type('string').describe('ID of throughput test job'),
        'url?': type('string').describe(
          'GET this url to check the status of your throughput test request',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the throughput test request'),
        'result?': type({
          'speeds?': type({
            'downstream?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Shows the download speed from shard (Mbps)'),
          }).describe('Shows the speeds (Mbps)'),
        }).describe('Result of the throughput test request'),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'The parameters of the throughput test request',
        ),
        'error?': type('string').describe('Description of the error.'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsThroughputTestThroughputTestId: t.procedure
    .input(type({ serial: 'string', throughputTestId: 'string' }))
    .output(
      type({
        'throughputTestId?': type('string').describe('ID of throughput test job'),
        'url?': type('string').describe(
          'GET this url to check the status of your throughput test request',
        ),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the throughput test request'),
        'result?': type({
          'speeds?': type({
            'downstream?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Shows the download speed from shard (Mbps)'),
          }).describe('Shows the speeds (Mbps)'),
        }).describe('Result of the throughput test request'),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'The parameters of the throughput test request',
        ),
        'error?': type('string').describe('Description of the error.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsWakeOnLan: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'wakeOnLanId?': type('string').describe('ID of the Wake-on-LAN job'),
        'url?': type('string').describe('GET this url to check the status of your ping request'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the Wake-on-LAN request'),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'vlanId?': type('number.integer').describe("The target's VLAN (1 to 4094)"),
          'mac?': type('string').describe("The target's MAC address"),
        }).describe('The parameters of the Wake-on-LAN request'),
        'error?': type('string').describe('An error message for a failed execution'),
        'callback?': type({
          'id?': type('string').describe(
            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
          ),
          'url?': type('string').describe(
            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
          ),
          'status?': type('string').describe('The status of the callback'),
        }).describe('Information for callback used to send back results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsWakeOnLanWakeOnLanId: t.procedure
    .input(type({ serial: 'string', wakeOnLanId: 'string' }))
    .output(
      type({
        'wakeOnLanId?': type('string').describe('ID of the Wake-on-LAN job'),
        'url?': type('string').describe('GET this url to check the status of your ping request'),
        'status?': type(
          "'complete' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
        ).describe('Status of the Wake-on-LAN request'),
        'request?': type({
          'serial?': type('string').describe('Device serial number'),
          'vlanId?': type('number.integer').describe("The target's VLAN (1 to 4094)"),
          'mac?': type('string').describe("The target's MAC address"),
        }).describe('The parameters of the Wake-on-LAN request'),
        'error?': type('string').describe('An error message for a failed execution'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLldpCdp: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'sourceMac?': type('string').describe('Source MAC address'),
        'ports?': type({
          '[string]': type({
            'lldp?': type({
              'systemName?': type('string').describe('Device system name'),
              'systemDescription?': type('string').describe('Device system description'),
              'portId?': type('string').describe('ID for the port'),
              'chassisId?': type('string').describe('Chassis ID'),
              'managementVlan?': type('number.integer').describe('Management VLAN'),
              'portVlan?': type('number.integer').describe('Port VLAN'),
              'managementAddress?': type('string').describe('Management IP address'),
              'portDescription?': type('string').describe('Port description'),
              'systemCapabilities?': type('string').describe('System capabilities'),
              'sourcePort?': type('string').describe('Source port'),
            }).describe('lldp information'),
            'cdp?': type({
              'platform?': type('string').describe('Platform'),
              'deviceId?': type('string').describe('ID for the device'),
              'model?': type('string').describe('Model for the device'),
              'version?': type('string').describe('Version for the device'),
              'portId?': type('string').describe('ID for the port'),
              'nativeVlan?': type('number.integer').describe('Native VLAN'),
              'vtpManagementDomain?': type('string').describe('VTP management domain'),
              'capabilities?': type('string').describe('Capabilities'),
              'address?': type('string').describe('Management IP address'),
              'sourcePort?': type('string').describe('Source port'),
            }).describe('cdp information'),
            'deviceMac?': type('string').describe('MAC address for the device'),
            'device?': type({
              'url?': type('string').describe('Dashboard Url for the device'),
            }).describe('Associated device information'),
          }).describe('lldp and/or cdp information, keyed by port'),
        }).describe('Mapping of ports to lldp and/or cdp information'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLossAndLatencyHistory: t.procedure
    .input(
      type({
        serial: 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(2678400),
        'resolution?': 'number.integer',
        'uplink?': "'cellular' | 'wan1' | 'wan2' | 'wan3' | 'wan4'",
        ip: 'string',
      }),
    )
    .output(
      type(
        type({
          'startTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Start time of the sample'),
          'endTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('End time of the sample'),
          'lossPercent?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Percentage of packets lost'),
          'latencyMs?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latency in milliseconds'),
          'goodput?': type('number.integer').describe(
            'Number of useful information bits delivered',
          ),
          'jitter?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Jitter, in milliseconds'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialManagementInterface: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'ddnsHostnames?': type({
          'activeDdnsHostname?': type('string').describe('Active dynamic DNS hostname.'),
          'ddnsHostnameWan1?': type('string').describe('WAN 1 dynamic DNS hostname.'),
          'ddnsHostnameWan2?': type('string').describe('WAN 2 dynamic DNS hostname.'),
        }).describe('Dynamic DNS hostnames.'),
        'wan1?': type({
          'wanEnabled?': type('string').describe(
            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
          ),
          'usingStaticIp?': type('boolean').describe(
            'Configure the interface to have static IP settings or use DHCP.',
          ),
          'staticIp?': type('string').describe('The IP the device should use on the WAN.'),
          'staticSubnetMask?': type('string').describe('The subnet mask for the WAN.'),
          'staticGatewayIp?': type('string').describe('The IP of the gateway on the WAN.'),
          'staticDns?': type('string[]').describe('Up to two DNS IPs.'),
          'vlan?': type('number.integer').describe(
            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
          ),
          'vrf?': type(type({ 'name?': type('string | null').describe('The name of the VRF.') }))
            .or('null')
            .describe(
              'VRF associated with the management interface. If not provided, the default VRF is used.',
            ),
        }).describe('WAN 1 settings'),
        'wan2?': type({
          'wanEnabled?': type('string').describe(
            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
          ),
          'usingStaticIp?': type('boolean').describe(
            'Configure the interface to have static IP settings or use DHCP.',
          ),
          'staticIp?': type('string').describe('The IP the device should use on the WAN.'),
          'staticSubnetMask?': type('string').describe('The subnet mask for the WAN.'),
          'staticGatewayIp?': type('string').describe('The IP of the gateway on the WAN.'),
          'staticDns?': type('string[]').describe('Up to two DNS IPs.'),
          'vlan?': type('number.integer').describe(
            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
          ),
          'vrf?': type(type({ 'name?': type('string | null').describe('The name of the VRF.') }))
            .or('null')
            .describe(
              'VRF associated with the management interface. If not provided, the default VRF is used.',
            ),
        }).describe('WAN 2 settings (only for MX devices)'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialManagementInterface: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'ddnsHostnames?': type({
          'activeDdnsHostname?': type('string').describe('Active dynamic DNS hostname.'),
          'ddnsHostnameWan1?': type('string').describe('WAN 1 dynamic DNS hostname.'),
          'ddnsHostnameWan2?': type('string').describe('WAN 2 dynamic DNS hostname.'),
        }).describe('Dynamic DNS hostnames.'),
        'wan1?': type({
          'wanEnabled?': type('string').describe(
            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
          ),
          'usingStaticIp?': type('boolean').describe(
            'Configure the interface to have static IP settings or use DHCP.',
          ),
          'staticIp?': type('string').describe('The IP the device should use on the WAN.'),
          'staticSubnetMask?': type('string').describe('The subnet mask for the WAN.'),
          'staticGatewayIp?': type('string').describe('The IP of the gateway on the WAN.'),
          'staticDns?': type('string[]').describe('Up to two DNS IPs.'),
          'vlan?': type('number.integer').describe(
            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
          ),
          'vrf?': type(type({ 'name?': type('string | null').describe('The name of the VRF.') }))
            .or('null')
            .describe(
              'VRF associated with the management interface. If not provided, the default VRF is used.',
            ),
        }).describe('WAN 1 settings'),
        'wan2?': type({
          'wanEnabled?': type('string').describe(
            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
          ),
          'usingStaticIp?': type('boolean').describe(
            'Configure the interface to have static IP settings or use DHCP.',
          ),
          'staticIp?': type('string').describe('The IP the device should use on the WAN.'),
          'staticSubnetMask?': type('string').describe('The subnet mask for the WAN.'),
          'staticGatewayIp?': type('string').describe('The IP of the gateway on the WAN.'),
          'staticDns?': type('string[]').describe('Up to two DNS IPs.'),
          'vlan?': type('number.integer').describe(
            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
          ),
          'vrf?': type(type({ 'name?': type('string | null').describe('The name of the VRF.') }))
            .or('null')
            .describe(
              'VRF associated with the management interface. If not provided, the default VRF is used.',
            ),
        }).describe('WAN 2 settings (only for MX devices)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialReboot: t.procedure
    .input(type({ serial: 'string' }))
    .output(type({ 'success?': type('boolean').describe('Shows the success of the reboot') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSensorCommands: t.procedure
    .input(
      type({
        serial: 'string',
        'operations?': 'string[]',
        'perPage?': 'number.integer',
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(2592000),
      }),
    )
    .output(
      type(
        type({
          'commandId?': type('string').describe('ID to check the status of the command request'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time when the command was triggered'),
          'completedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time when the command was completed'),
          'createdBy?': type({
            'adminId?': type('string').describe('ID of the admin'),
            'name?': type('string').describe('Name of the admin'),
            'email?': type('string').describe('Email of the admin'),
          }).describe('Information about the admin who triggered the command'),
          'operation?': type(
            "'cycleDownstreamPower' | 'disableDownstreamPower' | 'enableDownstreamPower' | 'refreshData'",
          ).describe('Operation run on the sensor'),
          'status?': type("'completed' | 'failed' | 'in_progress' | 'pending'").describe(
            'Status of the command request',
          ),
          'errors?': type('string[]').describe('Array of errors if failed'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialSensorCommands: t.procedure
    .input(
      type({
        serial: 'string',
        operation: type(
          "'cycleDownstreamPower' | 'disableDownstreamPower' | 'enableDownstreamPower' | 'refreshData'",
        ).describe(
          "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
        ),
      }),
    )
    .output(
      type({
        'commandId?': type('string').describe('ID to check the status of the command request'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time when the command was triggered'),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time when the command was completed'),
        'createdBy?': type({
          'adminId?': type('string').describe('ID of the admin'),
          'name?': type('string').describe('Name of the admin'),
          'email?': type('string').describe('Email of the admin'),
        }).describe('Information about the admin who triggered the command'),
        'operation?': type(
          "'cycleDownstreamPower' | 'disableDownstreamPower' | 'enableDownstreamPower' | 'refreshData'",
        ).describe('Operation run on the sensor'),
        'status?': type("'completed' | 'failed' | 'in_progress' | 'pending'").describe(
          'Status of the command request',
        ),
        'errors?': type('string[]').describe('Array of errors if failed'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSensorCommandsCommandId: t.procedure
    .input(type({ serial: 'string', commandId: 'string' }))
    .output(
      type({
        'commandId?': type('string').describe('ID to check the status of the command request'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time when the command was triggered'),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time when the command was completed'),
        'createdBy?': type({
          'adminId?': type('string').describe('ID of the admin'),
          'name?': type('string').describe('Name of the admin'),
          'email?': type('string').describe('Email of the admin'),
        }).describe('Information about the admin who triggered the command'),
        'operation?': type(
          "'cycleDownstreamPower' | 'disableDownstreamPower' | 'enableDownstreamPower' | 'refreshData'",
        ).describe('Operation run on the sensor'),
        'status?': type("'completed' | 'failed' | 'in_progress' | 'pending'").describe(
          'Status of the command request',
        ),
        'errors?': type('string[]').describe('Array of errors if failed'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSensorRelationships: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'livestream?': type({
          'relatedDevices?': type(
            type({
              'serial?': type('string').describe('The serial of the related device'),
              'productType?': type("'camera' | 'sensor'").describe(
                'The product type of the related device',
              ),
            }),
          )
            .array()
            .describe('An array of the related devices for the role'),
        }).describe(
          "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSensorRelationships: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'livestream?': type({
          'relatedDevices?': type(
            type({
              'serial?': type('string').describe('The serial of the related device'),
              'productType?': type("'camera' | 'sensor'").describe(
                'The product type of the related device',
              ),
            }),
          )
            .array()
            .describe('An array of the related devices for the role'),
        }).describe(
          "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPorts: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type(
        type({
          'portId?': type('string').describe('The identifier of the switch port.'),
          'name?': type('string').describe(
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
          'vlan?': type('number.integer').describe(
            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
          ),
          'voiceVlan?': type('number.integer').describe(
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
          'linkNegotiationCapabilities?': type('string[]').describe(
            'Available link speeds for the switch port.',
          ),
          'portScheduleId?': type('string').describe(
            'The ID of the port schedule. A value of null will clear the port schedule.',
          ),
          'schedule?': type({
            'id?': type('string').describe('The ID of the port schedule.'),
            'name?': type('string').describe('The name of the port schedule.'),
          }).describe('The port schedule data.'),
          'udld?': type("'Alert only' | 'Disabled' | 'Enforce' | 'N/A'").describe(
            'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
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
          'macWhitelistLimit?': type('number.integer').describe(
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
          'adaptivePolicyGroupId?': type('string').describe(
            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
          ),
          'adaptivePolicyGroup?': type({
            'id?': type('string').describe('The ID of the adaptive policy group.'),
            'name?': type('string').describe('The name of the adaptive policy group.'),
          }).describe('The adaptive policy group data of the port.'),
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
            'id?': type('string').describe(
              "When enabled, the ID of the port profile used to override the port's configuration.",
            ),
            'iname?': type('string').describe('When enabled, the IName of the profile.'),
          }).describe('Profile attributes'),
          'module?': type({
            'model?': type('string').describe('The model of the expansion module.'),
            'serial?': type('string').describe('The serial of the module.'),
            'slot?': type('number.integer').describe('The slot number of the module.'),
          }).describe('Expansion module'),
          'mirror?': type({
            'mode?': type("'Destination port' | 'Not mirroring traffic' | 'Source port'").describe(
              "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
            ),
          }).describe('Port mirror'),
          'dot3az?': type({
            'enabled?': type('boolean').describe(
              'The Energy Efficient Ethernet status of the switch port.',
            ),
          }).describe('dot3az settings for the port'),
          'highSpeed?': type({
            'enabled?': type('boolean').describe('Whether the high-speed logical port is enabled.'),
          }).describe('High speed port enablement settings for a high-speed logical port.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialSwitchPortsCycle: t.procedure
    .input(type({ serial: 'string', ports: type('string[]').describe('List of switch ports') }))
    .output(type({ 'ports?': type('string[]').describe('List of switch ports') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPortsStatuses: t.procedure
    .input(
      type({
        serial: 'string',
        't0?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(2678400),
      }),
    )
    .output(
      type(
        type({
          'portId?': type('string').describe(
            'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
          ),
          'enabled?': type('boolean').describe('Whether the port is configured to be enabled.'),
          'status?': type("'Connected' | 'Disabled' | 'Disconnected'").describe(
            'The current connection status of the port.',
          ),
          'isUplink?': type('boolean').describe("Whether the port is the switch's uplink."),
          'errors?': type('string[]').describe('All errors present on the port.'),
          'warnings?': type('string[]').describe('All warnings present on the port.'),
          'speed?': type(
            "'' | '1 Gbps' | '10 Gbps' | '10 Mbps' | '100 Gbps' | '100 Mbps' | '2.5 Gbps' | '20 Gbps' | '25 Gbps' | '40 Gbps' | '400 Gbps' | '5 Gbps' | '50 Gbps'",
          ).describe('The current data transfer rate which the port is operating at.'),
          'duplex?': type("'' | 'full' | 'half'").describe(
            'The current duplex of a connected port.',
          ),
          'spanningTree?': type({
            'statuses?': type('string[]').describe(
              'The current Spanning Tree Protocol statuses of the port.',
            ),
          }).describe('The Spanning Tree Protocol (STP) information of the connected device.'),
          'poe?': type({
            'isAllocated?': type('boolean').describe('Whether the port is drawing power'),
          }).describe('PoE status of the port.'),
          'usageInKb?': type({
            'total?': type('number.integer').describe(
              'The total amount of data sent and received (in kilobytes).',
            ),
            'sent?': type('number.integer').describe('The amount of data sent (in kilobytes).'),
            'recv?': type('number.integer').describe('The amount of data received (in kilobytes).'),
          }).describe(
            'A breakdown of how many kilobytes have passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          ),
          'cdp?': type({
            'systemName?': type('string').describe('The system name.'),
            'platform?': type('string').describe('Identifies the hardware platform of the device.'),
            'deviceId?': type('string').describe('Identifies the device name.'),
            'portId?': type('string').describe(
              'Identifies the port from which the CDP packet was sent.',
            ),
            'nativeVlan?': type('number.integer').describe(
              'Indicates, per interface, the assumed VLAN for untagged packets on the interface.',
            ),
            'address?': type('string').describe(
              'Contains network addresses of both receiving and sending devices.',
            ),
            'managementAddress?': type('string').describe("The device's management IP."),
            'version?': type('string').describe(
              'Contains the device software release information.',
            ),
            'vtpManagementDomain?': type('string').describe(
              'Advertises the configured VLAN Trunking Protocl (VTP)-management-domain name of the system.',
            ),
            'capabilities?': type('string').describe(
              'Identifies the device type, which indicates the functional capabilities of the device.',
            ),
          }).describe('The Cisco Discovery Protocol (CDP) information of the connected device.'),
          'lldp?': type({
            'systemName?': type('string').describe("The device's system name."),
            'systemDescription?': type('string').describe("The device's system description."),
            'chassisId?': type('string').describe("The device's chassis ID."),
            'portId?': type('string').describe(
              'Identifies the port from which the LLDP packet was sent',
            ),
            'managementVlan?': type('number.integer').describe("The device's management VLAN."),
            'portVlan?': type('number.integer').describe("The port's VLAN."),
            'managementAddress?': type('string').describe("The device's management IP."),
            'portDescription?': type('string').describe(
              'Description of the port from which the LLDP packet was sent.',
            ),
            'systemCapabilities?': type('string').describe(
              'Identifies the device type, which indicates the functional capabilities of the device.',
            ),
          }).describe(
            'The Link Layer Discovery Protocol (LLDP) information of the connected device.',
          ),
          'clientCount?': type('number.integer').describe(
            'The number of clients connected through this port.',
          ),
          'powerUsageInWh?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'How much power (in watt-hours) has been delivered by this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
            ),
          'trafficInKbps?': type({
            'total?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The average speed of the data sent and received (in kilobits-per-second).',
              ),
            'sent?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The average speed of the data sent (in kilobits-per-second).'),
            'recv?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The average speed of the data received (in kilobits-per-second).'),
          }).describe(
            'A breakdown of the average speed of data that has passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          ),
          'securePort?': type({
            'enabled?': type('boolean').describe('Whether Secure Port is turned on for this port.'),
            'active?': type('boolean').describe(
              'Whether Secure Port is currently active for this port.',
            ),
            'authenticationStatus?': type(
              "'Authentication failure' | 'Authentication in progress' | 'Authentication successful' | 'Authentication timed out' | 'Disabled' | 'Enabled'",
            ).describe('The current Secure Port status.'),
            'configOverrides?': type({
              'type?': type("'access' | 'dad' | 'routed' | 'stack' | 'svl' | 'trunk'").describe(
                "The type of the  ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
              ),
              'vlan?': type('number.integer').describe(
                'The VLAN of the . For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
              ),
              'voiceVlan?': type('number.integer').describe(
                'The voice VLAN of the . Only applicable to access ports.',
              ),
              'allowedVlans?': type('string').describe(
                'The VLANs allowed on the . Only applicable to trunk ports.',
              ),
            }).describe(
              'The configuration overrides applied to this port when Secure Port is active.',
            ),
          }).describe('The Secure Port status of the port.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPortsStatusesPackets: t.procedure
    .input(
      type({
        serial: 'string',
        't0?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(86400),
      }),
    )
    .output(
      type(
        type({
          'portId?': type('string').describe(
            'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
          ),
          'packets?': type(
            type({
              'desc?': type('string').describe('The type of packets being counted.'),
              'total?': type('number.integer').describe(
                'The total count of sent and received packets.',
              ),
              'sent?': type('number.integer').describe(
                'The total count of packets sent by the switch during the timespan.',
              ),
              'recv?': type('number.integer').describe(
                'The total count of packets received by the switch during the timespan.',
              ),
              'ratePerSec?': type({
                'total?': type('number.integer').describe(
                  'The rate of all packets sent and received during the timespan',
                ),
                'sent?': type('number.integer').describe(
                  'The rate of packets sent during the timespan',
                ),
                'recv?': type('number.integer').describe(
                  'The rate of packets received during the timespan',
                ),
              }).describe('Packet rates measured in packets per second.'),
            }),
          )
            .array()
            .describe(
              'The packet counts on the switch. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
            ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPortsPortId: t.procedure
    .input(type({ serial: 'string', portId: 'string' }))
    .output(
      type({
        'portId?': type('string').describe('The identifier of the switch port.'),
        'name?': type('string').describe(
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
        'vlan?': type('number.integer').describe(
          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
        ),
        'voiceVlan?': type('number.integer').describe(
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
        'linkNegotiationCapabilities?': type('string[]').describe(
          'Available link speeds for the switch port.',
        ),
        'portScheduleId?': type('string').describe(
          'The ID of the port schedule. A value of null will clear the port schedule.',
        ),
        'schedule?': type({
          'id?': type('string').describe('The ID of the port schedule.'),
          'name?': type('string').describe('The name of the port schedule.'),
        }).describe('The port schedule data.'),
        'udld?': type("'Alert only' | 'Disabled' | 'Enforce' | 'N/A'").describe(
          'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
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
        'macWhitelistLimit?': type('number.integer').describe(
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
        'adaptivePolicyGroupId?': type('string').describe(
          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
        ),
        'adaptivePolicyGroup?': type({
          'id?': type('string').describe('The ID of the adaptive policy group.'),
          'name?': type('string').describe('The name of the adaptive policy group.'),
        }).describe('The adaptive policy group data of the port.'),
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
          'id?': type('string').describe(
            "When enabled, the ID of the port profile used to override the port's configuration.",
          ),
          'iname?': type('string').describe('When enabled, the IName of the profile.'),
        }).describe('Profile attributes'),
        'module?': type({
          'model?': type('string').describe('The model of the expansion module.'),
          'serial?': type('string').describe('The serial of the module.'),
          'slot?': type('number.integer').describe('The slot number of the module.'),
        }).describe('Expansion module'),
        'mirror?': type({
          'mode?': type("'Destination port' | 'Not mirroring traffic' | 'Source port'").describe(
            "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
          ),
        }).describe('Port mirror'),
        'dot3az?': type({
          'enabled?': type('boolean').describe(
            'The Energy Efficient Ethernet status of the switch port.',
          ),
        }).describe('dot3az settings for the port'),
        'highSpeed?': type({
          'enabled?': type('boolean').describe('Whether the high-speed logical port is enabled.'),
        }).describe('High speed port enablement settings for a high-speed logical port.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchPortsPortId: t.procedure
    .input(
      type({
        serial: 'string',
        portId: 'string',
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
    )
    .output(
      type({
        'portId?': type('string').describe('The identifier of the switch port.'),
        'name?': type('string').describe(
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
        'vlan?': type('number.integer').describe(
          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
        ),
        'voiceVlan?': type('number.integer').describe(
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
        'linkNegotiationCapabilities?': type('string[]').describe(
          'Available link speeds for the switch port.',
        ),
        'portScheduleId?': type('string').describe(
          'The ID of the port schedule. A value of null will clear the port schedule.',
        ),
        'schedule?': type({
          'id?': type('string').describe('The ID of the port schedule.'),
          'name?': type('string').describe('The name of the port schedule.'),
        }).describe('The port schedule data.'),
        'udld?': type("'Alert only' | 'Disabled' | 'Enforce' | 'N/A'").describe(
          'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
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
        'macWhitelistLimit?': type('number.integer').describe(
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
        'adaptivePolicyGroupId?': type('string').describe(
          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
        ),
        'adaptivePolicyGroup?': type({
          'id?': type('string').describe('The ID of the adaptive policy group.'),
          'name?': type('string').describe('The name of the adaptive policy group.'),
        }).describe('The adaptive policy group data of the port.'),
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
          'id?': type('string').describe(
            "When enabled, the ID of the port profile used to override the port's configuration.",
          ),
          'iname?': type('string').describe('When enabled, the IName of the profile.'),
        }).describe('Profile attributes'),
        'module?': type({
          'model?': type('string').describe('The model of the expansion module.'),
          'serial?': type('string').describe('The serial of the module.'),
          'slot?': type('number.integer').describe('The slot number of the module.'),
        }).describe('Expansion module'),
        'mirror?': type({
          'mode?': type("'Destination port' | 'Not mirroring traffic' | 'Source port'").describe(
            "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
          ),
        }).describe('Port mirror'),
        'dot3az?': type({
          'enabled?': type('boolean').describe(
            'The Energy Efficient Ethernet status of the switch port.',
          ),
        }).describe('dot3az settings for the port'),
        'highSpeed?': type({
          'enabled?': type('boolean').describe('Whether the high-speed logical port is enabled.'),
        }).describe('High speed port enablement settings for a high-speed logical port.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingInterfaces: t.procedure
    .input(
      type({
        serial: 'string',
        'mode?': "'loopback' | 'oob_management' | 'routed' | 'vlan'",
        'protocol?': "'ipv4' | 'ipv6'",
      }),
    )
    .output(
      type(
        type({
          'interfaceId?': type('string').describe('The ID'),
          'name?': type('string').describe('The name'),
          'mode?': type("'loopback' | 'oob_management' | 'routed' | 'vlan'").describe('The mode'),
          'subnet?': type('string').describe('IPv4 subnet'),
          'interfaceIp?': type('string').describe('IPv4 address'),
          'mtu?': type('number.integer').describe('Interface MTU'),
          'serial?': type('string').describe('Device serial'),
          'switchPortId?': type('string').describe('Switch Port ID when in Routed mode'),
          'multicastRouting?': type('string').describe('Multicast routing status'),
          'vlanId?': type('number.integer').describe('VLAN ID'),
          'uplinkV4?': type('boolean').describe(
            'When true, this interface is used as static IPv4 uplink',
          ),
          'uplinkV6?': type('boolean').describe(
            'When true, this interface is used as static IPv6 uplink',
          ),
          'ospfSettings?': type({
            'area?': type('string').describe('Area ID'),
            'cost?': type('number.integer').describe('OSPF Cost'),
            'isPassiveEnabled?': type('boolean').describe(
              "Disable sending Hello packets on this interface's IPv4 area",
            ),
            'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPF network type'),
          }).describe('IPv4 OSPF Settings'),
          'ospfV3?': type({
            'area?': type('string').describe('Area ID'),
            'cost?': type('number.integer').describe('OSPF Cost'),
            'isPassiveEnabled?': type('boolean').describe(
              "Disable sending Hello packets on this interface's IPv6 area",
            ),
            'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPFv3 network type'),
          }).describe('IPv6 OSPF Settings'),
          'ipv6?': type({
            'assignmentMode?': type('string').describe('Assignment mode'),
            'address?': type('string').describe('IPv6 address'),
            'prefix?': type('string').describe('IPv6 subnet'),
            'gateway?': type('string').describe('IPv6 gateway'),
          }).describe('IPv6 addressing'),
          'vrf?': type({
            'name?': type('string').describe('The name of the VRF this interface belongs to'),
          }).describe('VRF settings. Included on networks with IOS XE 17.18 or higher'),
          'loopback?': type({}).describe('Loopback Interface settings'),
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
          'defaultGateway?': type('string').describe('IPv4 default gateway'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialSwitchRoutingInterfaces: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'interfaceId?': type('string').describe('The ID'),
        'name?': type('string').describe('The name'),
        'mode?': type("'loopback' | 'oob_management' | 'routed' | 'vlan'").describe('The mode'),
        'subnet?': type('string').describe('IPv4 subnet'),
        'interfaceIp?': type('string').describe('IPv4 address'),
        'mtu?': type('number.integer').describe('Interface MTU'),
        'serial?': type('string').describe('Device serial'),
        'switchPortId?': type('string').describe('Switch Port ID when in Routed mode'),
        'multicastRouting?': type('string').describe('Multicast routing status'),
        'vlanId?': type('number.integer').describe('VLAN ID'),
        'uplinkV4?': type('boolean').describe(
          'When true, this interface is used as static IPv4 uplink',
        ),
        'uplinkV6?': type('boolean').describe(
          'When true, this interface is used as static IPv6 uplink',
        ),
        'ospfSettings?': type({
          'area?': type('string').describe('Area ID'),
          'cost?': type('number.integer').describe('OSPF Cost'),
          'isPassiveEnabled?': type('boolean').describe(
            "Disable sending Hello packets on this interface's IPv4 area",
          ),
          'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPF network type'),
        }).describe('IPv4 OSPF Settings'),
        'ospfV3?': type({
          'area?': type('string').describe('Area ID'),
          'cost?': type('number.integer').describe('OSPF Cost'),
          'isPassiveEnabled?': type('boolean').describe(
            "Disable sending Hello packets on this interface's IPv6 area",
          ),
          'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPFv3 network type'),
        }).describe('IPv6 OSPF Settings'),
        'ipv6?': type({
          'assignmentMode?': type('string').describe('Assignment mode'),
          'address?': type('string').describe('IPv6 address'),
          'prefix?': type('string').describe('IPv6 subnet'),
          'gateway?': type('string').describe('IPv6 gateway'),
        }).describe('IPv6 addressing'),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this interface belongs to'),
        }).describe('VRF settings. Included on networks with IOS XE 17.18 or higher'),
        'loopback?': type({}).describe('Loopback Interface settings'),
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
        'defaultGateway?': type('string').describe('IPv4 default gateway'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingInterfacesInterfaceId: t.procedure
    .input(type({ serial: 'string', interfaceId: 'string' }))
    .output(
      type({
        'interfaceId?': type('string').describe('The ID'),
        'name?': type('string').describe('The name'),
        'mode?': type("'loopback' | 'oob_management' | 'routed' | 'vlan'").describe('The mode'),
        'subnet?': type('string').describe('IPv4 subnet'),
        'interfaceIp?': type('string').describe('IPv4 address'),
        'mtu?': type('number.integer').describe('Interface MTU'),
        'serial?': type('string').describe('Device serial'),
        'switchPortId?': type('string').describe('Switch Port ID when in Routed mode'),
        'multicastRouting?': type('string').describe('Multicast routing status'),
        'vlanId?': type('number.integer').describe('VLAN ID'),
        'uplinkV4?': type('boolean').describe(
          'When true, this interface is used as static IPv4 uplink',
        ),
        'uplinkV6?': type('boolean').describe(
          'When true, this interface is used as static IPv6 uplink',
        ),
        'ospfSettings?': type({
          'area?': type('string').describe('Area ID'),
          'cost?': type('number.integer').describe('OSPF Cost'),
          'isPassiveEnabled?': type('boolean').describe(
            "Disable sending Hello packets on this interface's IPv4 area",
          ),
          'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPF network type'),
        }).describe('IPv4 OSPF Settings'),
        'ospfV3?': type({
          'area?': type('string').describe('Area ID'),
          'cost?': type('number.integer').describe('OSPF Cost'),
          'isPassiveEnabled?': type('boolean').describe(
            "Disable sending Hello packets on this interface's IPv6 area",
          ),
          'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPFv3 network type'),
        }).describe('IPv6 OSPF Settings'),
        'ipv6?': type({
          'assignmentMode?': type('string').describe('Assignment mode'),
          'address?': type('string').describe('IPv6 address'),
          'prefix?': type('string').describe('IPv6 subnet'),
          'gateway?': type('string').describe('IPv6 gateway'),
        }).describe('IPv6 addressing'),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this interface belongs to'),
        }).describe('VRF settings. Included on networks with IOS XE 17.18 or higher'),
        'loopback?': type({}).describe('Loopback Interface settings'),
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
        'defaultGateway?': type('string').describe('IPv4 default gateway'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchRoutingInterfacesInterfaceId: t.procedure
    .input(
      type({
        serial: 'string',
        interfaceId: 'string',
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
    )
    .output(
      type({
        'interfaceId?': type('string').describe('The ID'),
        'name?': type('string').describe('The name'),
        'mode?': type("'loopback' | 'oob_management' | 'routed' | 'vlan'").describe('The mode'),
        'subnet?': type('string').describe('IPv4 subnet'),
        'interfaceIp?': type('string').describe('IPv4 address'),
        'mtu?': type('number.integer').describe('Interface MTU'),
        'serial?': type('string').describe('Device serial'),
        'switchPortId?': type('string').describe('Switch Port ID when in Routed mode'),
        'multicastRouting?': type('string').describe('Multicast routing status'),
        'vlanId?': type('number.integer').describe('VLAN ID'),
        'uplinkV4?': type('boolean').describe(
          'When true, this interface is used as static IPv4 uplink',
        ),
        'uplinkV6?': type('boolean').describe(
          'When true, this interface is used as static IPv6 uplink',
        ),
        'ospfSettings?': type({
          'area?': type('string').describe('Area ID'),
          'cost?': type('number.integer').describe('OSPF Cost'),
          'isPassiveEnabled?': type('boolean').describe(
            "Disable sending Hello packets on this interface's IPv4 area",
          ),
          'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPF network type'),
        }).describe('IPv4 OSPF Settings'),
        'ospfV3?': type({
          'area?': type('string').describe('Area ID'),
          'cost?': type('number.integer').describe('OSPF Cost'),
          'isPassiveEnabled?': type('boolean').describe(
            "Disable sending Hello packets on this interface's IPv6 area",
          ),
          'networkType?': type("'broadcast' | 'point-to-point'").describe('OSPFv3 network type'),
        }).describe('IPv6 OSPF Settings'),
        'ipv6?': type({
          'assignmentMode?': type('string').describe('Assignment mode'),
          'address?': type('string').describe('IPv6 address'),
          'prefix?': type('string').describe('IPv6 subnet'),
          'gateway?': type('string').describe('IPv6 gateway'),
        }).describe('IPv6 addressing'),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this interface belongs to'),
        }).describe('VRF settings. Included on networks with IOS XE 17.18 or higher'),
        'loopback?': type({}).describe('Loopback Interface settings'),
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
        'defaultGateway?': type('string').describe('IPv4 default gateway'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesSerialSwitchRoutingInterfacesInterfaceId: t.procedure
    .input(type({ serial: 'string', interfaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcp: t.procedure
    .input(type({ serial: 'string', interfaceId: 'string' }))
    .output(
      type({
        'dhcpMode?': type('string').describe(
          "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
        ),
        'dhcpRelayServerIps?': type('string[]').describe(
          'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
        ),
        'dhcpLeaseTime?': type('string').describe(
          "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
        ),
        'dnsNameserversOption?': type('string').describe(
          "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
        ),
        'dnsCustomNameservers?': type('string[]').describe(
          "The DHCP name server IPs when DHCP name server option is 'custom'",
        ),
        'bootOptionsEnabled?': type('boolean').describe(
          'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
        ),
        'bootNextServer?': type('string').describe(
          'The PXE boot server IP for the DHCP server running on the switch stack interface',
        ),
        'bootFileName?': type('string').describe(
          'The PXE boot server file name for the DHCP server running on the switch stack interface',
        ),
        'dhcpOptions?': type(
          type({
            'code?': type('string').describe(
              'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
            ),
            'type?': type('string').describe(
              "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
            ),
            'value?': type('string').describe('The value of the DHCP option'),
          }),
        )
          .array()
          .describe(
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
          ),
        'reservedIpRanges?': type(
          type({
            'start?': type('string').describe('The starting IP address of the reserved IP range'),
            'end?': type('string').describe('The ending IP address of the reserved IP range'),
            'comment?': type('string').describe('The comment for the reserved IP range'),
          }),
        )
          .array()
          .describe(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        'fixedIpAssignments?': type(
          type({
            'name?': type('string').describe('The name of the client which has fixed IP address'),
            'mac?': type('string').describe(
              'The MAC address of the client which has fixed IP address',
            ),
            'ip?': type('string').describe(
              'The IP address of the client which has fixed IP address assigned to it',
            ),
          }),
        )
          .array()
          .describe(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        'dhcpDefaultRouterIps?': type('string').describe(
          'The DHCP default router IPs for the DHCP server running on the switch stack interface',
        ),
        'dhcpDomainName?': type('string | null').describe(
          'The DHCP domain name for the DHCP server running on the switch stack interface',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcp: t.procedure
    .input(
      type({
        serial: 'string',
        interfaceId: 'string',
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
    )
    .output(
      type({
        'dhcpMode?': type('string').describe(
          "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
        ),
        'dhcpRelayServerIps?': type('string[]').describe(
          'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
        ),
        'dhcpLeaseTime?': type('string').describe(
          "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
        ),
        'dnsNameserversOption?': type('string').describe(
          "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
        ),
        'dnsCustomNameservers?': type('string[]').describe(
          "The DHCP name server IPs when DHCP name server option is 'custom'",
        ),
        'bootOptionsEnabled?': type('boolean').describe(
          'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
        ),
        'bootNextServer?': type('string').describe(
          'The PXE boot server IP for the DHCP server running on the switch stack interface',
        ),
        'bootFileName?': type('string').describe(
          'The PXE boot server file name for the DHCP server running on the switch stack interface',
        ),
        'dhcpOptions?': type(
          type({
            'code?': type('string').describe(
              'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
            ),
            'type?': type('string').describe(
              "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
            ),
            'value?': type('string').describe('The value of the DHCP option'),
          }),
        )
          .array()
          .describe(
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
          ),
        'reservedIpRanges?': type(
          type({
            'start?': type('string').describe('The starting IP address of the reserved IP range'),
            'end?': type('string').describe('The ending IP address of the reserved IP range'),
            'comment?': type('string').describe('The comment for the reserved IP range'),
          }),
        )
          .array()
          .describe(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        'fixedIpAssignments?': type(
          type({
            'name?': type('string').describe('The name of the client which has fixed IP address'),
            'mac?': type('string').describe(
              'The MAC address of the client which has fixed IP address',
            ),
            'ip?': type('string').describe(
              'The IP address of the client which has fixed IP address assigned to it',
            ),
          }),
        )
          .array()
          .describe(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        'dhcpDefaultRouterIps?': type('string').describe(
          'The DHCP default router IPs for the DHCP server running on the switch stack interface',
        ),
        'dhcpDomainName?': type('string | null').describe(
          'The DHCP domain name for the DHCP server running on the switch stack interface',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingStaticRoutes: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type(
        type({
          staticRouteId: type('string').describe('The identifier of a layer 3 static route'),
          'name?': type('string').describe('The name or description of the layer 3 static route'),
          subnet: type('string').describe(
            'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
          ),
          nextHopIp: type('string').describe(
            'The IP address of the router to which traffic for this destination network should be sent',
          ),
          'managementNextHop?': type('string | null').describe(
            'Optional fallback next-hop IP address for management traffic',
          ),
          'vrf?': type({
            'name?': type('string').describe('The name of the VRF this static route belongs to'),
            'leakRouteToDefaultVrf?': type('boolean').describe(
              'Whether or not next-hop IP is reachable via default VRF',
            ),
          }).describe('VRF settings of the static route. Requires IOS XE 17.18 or higher.'),
          'advertiseViaOspfEnabled?': type('boolean').describe(
            'Option to advertise static routes via OSPF',
          ),
          'preferOverOspfRoutesEnabled?': type('boolean').describe(
            'Option to prefer static routes over OSPF routes',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialSwitchRoutingStaticRoutes: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        staticRouteId: type('string').describe('The identifier of a layer 3 static route'),
        'name?': type('string').describe('The name or description of the layer 3 static route'),
        subnet: type('string').describe(
          'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
        nextHopIp: type('string').describe(
          'The IP address of the router to which traffic for this destination network should be sent',
        ),
        'managementNextHop?': type('string | null').describe(
          'Optional fallback next-hop IP address for management traffic',
        ),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this static route belongs to'),
          'leakRouteToDefaultVrf?': type('boolean').describe(
            'Whether or not next-hop IP is reachable via default VRF',
          ),
        }).describe('VRF settings of the static route. Requires IOS XE 17.18 or higher.'),
        'advertiseViaOspfEnabled?': type('boolean').describe(
          'Option to advertise static routes via OSPF',
        ),
        'preferOverOspfRoutesEnabled?': type('boolean').describe(
          'Option to prefer static routes over OSPF routes',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingStaticRoutesStaticRouteId: t.procedure
    .input(type({ serial: 'string', staticRouteId: 'string' }))
    .output(
      type({
        staticRouteId: type('string').describe('The identifier of a layer 3 static route'),
        'name?': type('string').describe('The name or description of the layer 3 static route'),
        subnet: type('string').describe(
          'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
        nextHopIp: type('string').describe(
          'The IP address of the router to which traffic for this destination network should be sent',
        ),
        'managementNextHop?': type('string | null').describe(
          'Optional fallback next-hop IP address for management traffic',
        ),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this static route belongs to'),
          'leakRouteToDefaultVrf?': type('boolean').describe(
            'Whether or not next-hop IP is reachable via default VRF',
          ),
        }).describe('VRF settings of the static route. Requires IOS XE 17.18 or higher.'),
        'advertiseViaOspfEnabled?': type('boolean').describe(
          'Option to advertise static routes via OSPF',
        ),
        'preferOverOspfRoutesEnabled?': type('boolean').describe(
          'Option to prefer static routes over OSPF routes',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchRoutingStaticRoutesStaticRouteId: t.procedure
    .input(
      type({
        serial: 'string',
        staticRouteId: 'string',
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
    )
    .output(
      type({
        staticRouteId: type('string').describe('The identifier of a layer 3 static route'),
        'name?': type('string').describe('The name or description of the layer 3 static route'),
        subnet: type('string').describe(
          'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
        nextHopIp: type('string').describe(
          'The IP address of the router to which traffic for this destination network should be sent',
        ),
        'managementNextHop?': type('string | null').describe(
          'Optional fallback next-hop IP address for management traffic',
        ),
        'vrf?': type({
          'name?': type('string').describe('The name of the VRF this static route belongs to'),
          'leakRouteToDefaultVrf?': type('boolean').describe(
            'Whether or not next-hop IP is reachable via default VRF',
          ),
        }).describe('VRF settings of the static route. Requires IOS XE 17.18 or higher.'),
        'advertiseViaOspfEnabled?': type('boolean').describe(
          'Option to advertise static routes via OSPF',
        ),
        'preferOverOspfRoutesEnabled?': type('boolean').describe(
          'Option to prefer static routes over OSPF routes',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesSerialSwitchRoutingStaticRoutesStaticRouteId: t.procedure
    .input(type({ serial: 'string', staticRouteId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchWarmSpare: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'enabled?': type('boolean').describe('Enable or disable warm spare for a switch'),
        'primarySerial?': type('string').describe('Serial number of the primary switch'),
        'spareSerial?': type('string').describe('Serial number of the warm spare switch'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchWarmSpare: t.procedure
    .input(
      type({
        serial: 'string',
        enabled: type('boolean').describe('Enable or disable warm spare for a switch'),
        'spareSerial?': type('string').describe('Serial number of the warm spare switch'),
      }),
    )
    .output(
      type({
        'enabled?': type('boolean').describe('Enable or disable warm spare for a switch'),
        'primarySerial?': type('string').describe('Serial number of the primary switch'),
        'spareSerial?': type('string').describe('Serial number of the warm spare switch'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessAlternateManagementInterfaceIpv6: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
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
              'The IPv6 prefix of the interface. Required if IPv6 object is included.',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessBluetoothSettings: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'uuid?': type('string').describe(
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
        ),
        'major?': type('number.integer').describe(
          "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        ),
        'minor?': type('number.integer').describe(
          "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessBluetoothSettings: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'uuid?': type('string').describe(
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
        ),
        'major?': type('number.integer').describe(
          "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        ),
        'minor?': type('number.integer').describe(
          "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessConnectionStats: t.procedure
    .input(
      type({
        serial: 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(604800),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14),
        'apTag?': 'string',
      }),
    )
    .output(
      type({
        'serial?': type('string').describe('The serial number for the device'),
        'connectionStats?': type({
          'assoc?': type('number.integer').describe('The number of failed association attempts'),
          'auth?': type('number.integer').describe('The number of failed authentication attempts'),
          'dhcp?': type('number.integer').describe('The number of failed DHCP attempts'),
          'dns?': type('number.integer').describe('The number of failed DNS attempts'),
          'success?': type('number.integer').describe(
            'The number of successful connection attempts',
          ),
        }).describe('The connection stats of the device'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessElectronicShelfLabel: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'apEslId?': type('number.integer').describe(
          'An identifier for the device used by the ESL system',
        ),
        'serial?': type('string').describe('The serial number of the device'),
        'channel?': type('string').describe(
          "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
        ),
        'enabled?': type('boolean').describe('Turn ESL features on and off for this device'),
        'networkId?': type('string').describe("The identifier for the device's network"),
        'hostname?': type('string').describe('Hostname of the ESL management service'),
        'provider?': type('string').describe('The service providing ESL functionality'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessElectronicShelfLabel: t.procedure
    .input(
      type({
        serial: 'string',
        'channel?': type('string').describe(
          "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
        ),
        'enabled?': type('boolean').describe('Turn ESL features on and off for this device'),
      }),
    )
    .output(
      type({
        'apEslId?': type('number.integer').describe(
          'An identifier for the device used by the ESL system',
        ),
        'serial?': type('string').describe('The serial number of the device'),
        'channel?': type('string').describe(
          "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
        ),
        'enabled?': type('boolean').describe('Turn ESL features on and off for this device'),
        'networkId?': type('string').describe("The identifier for the device's network"),
        'hostname?': type('string').describe('Hostname of the ESL management service'),
        'provider?': type('string').describe('The service providing ESL functionality'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessLatencyStats: t.procedure
    .input(
      type({
        serial: 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atMost(604800),
        'band?': "'2.4' | '5' | '6'",
        'ssid?': type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14),
        'apTag?': 'string',
        'vlan?': 'number.integer',
        'fields?': 'string',
      }),
    )
    .output(
      type({
        'serial?': type('string').describe('The serial number for the device'),
        'latencyStats?': type({
          'backgroundTraffic?': type({
            'rawDistribution?': type('unknown').describe(
              'Raw distribution of latency buckets in milliseconds to sample counts',
            ),
            'avg?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Average latency in milliseconds'),
          }).describe('Background traffic latency stats'),
          'bestEffortTraffic?': type({
            'rawDistribution?': type('unknown').describe(
              'Raw distribution of latency buckets in milliseconds to sample counts',
            ),
            'avg?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Average latency in milliseconds'),
          }).describe('Best effort traffic latency stats'),
          'videoTraffic?': type({
            'rawDistribution?': type('unknown').describe(
              'Raw distribution of latency buckets in milliseconds to sample counts',
            ),
            'avg?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Average latency in milliseconds'),
          }).describe('Video traffic latency stats'),
          'voiceTraffic?': type({
            'rawDistribution?': type('unknown').describe(
              'Raw distribution of latency buckets in milliseconds to sample counts',
            ),
            'avg?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Average latency in milliseconds'),
          }).describe('Voice traffic latency stats'),
        }).describe('Latency stats for the device'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessRadioOverrides: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'serial?': type('string').describe('The device serial'),
        'network?': type({ 'id?': type('string').describe('The network identifier') }).describe(
          "The device's network",
        ),
        'rfProfile?': type({ 'id?': type('string').describe('RF Profile ID') }).describe(
          "The device's RF profile",
        ),
        'radios?': type(
          type({
            'enabled?': type('boolean').describe('Radio enabled'),
            'index?': type('string').describe('Radio identifier for the device'),
            'band?': type("'2.4' | '5' | '6'").describe("Radio band: one of '2.4', '5' or '6'"),
            'channel?': type('number.integer').describe(
              'Radio channel: Valid channels depend on the radio band.',
            ),
            'channelWidth?': type('number.integer').describe(
              'Radio channel width: Valid widths depend on the radio band.',
            ),
            'targetPower?': type('number.integer').describe(
              'Radio target power: Valid target power depends on the radio band.',
            ),
          }),
        )
          .array()
          .describe('Individual radios on the device'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessRadioOverrides: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'serial?': type('string').describe('The device serial'),
        'network?': type({ 'id?': type('string').describe('The network identifier') }).describe(
          "The device's network",
        ),
        'rfProfile?': type({ 'id?': type('string').describe('RF Profile ID') }).describe(
          "The device's RF profile",
        ),
        'radios?': type(
          type({
            'enabled?': type('boolean').describe('Radio enabled'),
            'index?': type('string').describe('Radio identifier for the device'),
            'band?': type("'2.4' | '5' | '6'").describe("Radio band: one of '2.4', '5' or '6'"),
            'channel?': type('number.integer').describe(
              'Radio channel: Valid channels depend on the radio band.',
            ),
            'channelWidth?': type('number.integer').describe(
              'Radio channel width: Valid widths depend on the radio band.',
            ),
            'targetPower?': type('number.integer').describe(
              'Radio target power: Valid target power depends on the radio band.',
            ),
          }),
        )
          .array()
          .describe('Individual radios on the device'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessRadioSettings: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'serial?': type('string').describe('The device serial'),
        'rfProfileId?': type('string').describe('RF Profile ID'),
        'twoFourGhzSettings?': type({
          'channel?': type
            .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)
            .describe('Manual channel for 2.4 GHz'),
          'targetPower?': type('number.integer').describe('Manual target power for 2.4 GHz'),
        }).describe('Manual radio settings for 2.4 GHz'),
        'fiveGhzSettings?': type({
          'channel?': type
            .enumerated(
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
            )
            .describe('Manual channel for 5 GHz'),
          'channelWidth?': type('0 | 20 | 40 | 80 | 160').describe(
            'Manual channel width for 5 GHz',
          ),
          'targetPower?': type('number.integer').describe('Manual target power for 5 GHz'),
        }).describe('Manual radio settings for 5 GHz'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessRadioSettings: t.procedure
    .input(
      type({
        serial: 'string',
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
    )
    .output(
      type({
        'serial?': type('string').describe('The device serial'),
        'rfProfileId?': type('string').describe('RF Profile ID'),
        'twoFourGhzSettings?': type({
          'channel?': type
            .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)
            .describe('Manual channel for 2.4 GHz'),
          'targetPower?': type('number.integer').describe('Manual target power for 2.4 GHz'),
        }).describe('Manual radio settings for 2.4 GHz'),
        'fiveGhzSettings?': type({
          'channel?': type
            .enumerated(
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
            )
            .describe('Manual channel for 5 GHz'),
          'channelWidth?': type('0 | 20 | 40 | 80 | 160').describe(
            'Manual channel width for 5 GHz',
          ),
          'targetPower?': type('number.integer').describe('Manual target power for 5 GHz'),
        }).describe('Manual radio settings for 5 GHz'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessStatus: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'basicServiceSets?': type(
          type({
            'ssidName?': type('string').describe('Name of wireless network'),
            'ssidNumber?': type('number.integer').describe('Unique identifier of wireless network'),
            'enabled?': type('boolean').describe('Status of wireless network'),
            'band?': type('string').describe('Frequency range used by wireless network'),
            'bssid?': type('string').describe('Unique identifier of wireless access point'),
            'channel?': type('number.integer').describe(
              'Frequency channel used by wireless network',
            ),
            'channelWidth?': type('string').describe(
              'Width of frequency channel used by wireless network',
            ),
            'power?': type('string').describe('Strength of wireless signal'),
            'visible?': type('boolean').describe('Whether the SSID is advertised or hidden'),
            'broadcasting?': type('boolean').describe(
              'Whether the SSID is broadcasting based on an availability schedule',
            ),
          }),
        )
          .array()
          .describe('SSID status list'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialWirelessZigbeeEnrollments: t.procedure
    .input(type({ serial: 'string' }))
    .output(
      type({
        'enrollmentId?': type('string').describe('Id to check the status of your enrollment'),
        'url?': type('string').describe('Url to check the status of your enrollment'),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'Enrollment parameters',
        ),
        'status?': type('string').describe('Status of the enrollment'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessZigbeeEnrollmentsEnrollmentId: t.procedure
    .input(type({ serial: 'string', enrollmentId: 'string' }))
    .output(
      type({
        'enrollmentId?': type('string').describe('Id to check the status of your enrollment'),
        'url?': type('string').describe('Url to check the status of your enrollment'),
        'request?': type({ 'serial?': type('string').describe('Device serial number') }).describe(
          'Enrollment parameters',
        ),
        'status?': type('string').describe('Status of the enrollment'),
        'enrollmentStartedAt?': type('string').describe('Enrollment started at'),
        'doorLocks?': type(
          type({
            'doorLockId?': type('string').describe('The Door Lock ID'),
            'name?': type('string').describe('The Door lock name'),
            'shortId?': type('string').describe('The Door lock short ID'),
            'lqi?': type('string').describe('The Door lock L quality index'),
            'rssi?': type('string').describe('The Door lock received signal strength indicator'),
            'status?': type("'offline' | 'online'").describe(
              'The Door lock status, either online or offline.',
            ),
            'eui64?': type('string').describe('The Door lock unique identifier per network'),
            'enrolledAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time the door lock was enrolled'),
            'lastSeenAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time the door lock last send any messages'),
            'network?': type({
              'id?': type('string').describe('Network ID'),
              'name?': type('string').describe('Network name'),
            }).describe('Network this door lock is connected to'),
            'gateway?': type({
              'name?': type('string').describe('MR Device Name'),
              'serial?': type('string').describe('Gateway serial'),
            }).describe('Gateway this door lock is connected to'),
          }),
        )
          .array()
          .describe('Door locks'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
