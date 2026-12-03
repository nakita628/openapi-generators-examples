import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const devicesHandler = new Hono()
  .get('/devices/:serial', tbValidator('param', Type.Object({ serial: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/devices/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.Union([Type.String({ description: 'The name of a device' }), Type.Null()]),
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), { description: 'The list of tags of a device' }),
          ),
          lat: Type.Optional(Type.Number({ description: 'The latitude of a device' })),
          lng: Type.Optional(Type.Number({ description: 'The longitude of a device' })),
          address: Type.Optional(
            Type.Union([Type.String({ description: 'The address of a device' }), Type.Null()]),
          ),
          notes: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The notes for the device. String. Limited to 255 characters.',
              }),
              Type.Null(),
            ]),
          ),
          moveMapMarker: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
            }),
          ),
          switchProfileId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
              }),
              Type.Null(),
            ]),
          ),
          floorPlanId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The floor plan to associate to this device. null disassociates the device from the floorplan.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/dhcp/subnets',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/interfaces/ports/update',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          interface: Type.Optional(
            Type.Object(
              {
                slot: Type.Optional(
                  Type.Union([
                    Type.Integer({ description: 'The slot number for the port' }),
                    Type.Null(),
                  ]),
                ),
                subslot: Type.Optional(
                  Type.Union([
                    Type.Integer({ description: 'The subslot number for the port' }),
                    Type.Null(),
                  ]),
                ),
                number: Type.Optional(Type.Integer({ description: 'The leaf port number' })),
              },
              { description: 'The interface tuple used to identify the port' },
            ),
          ),
          enabled: Type.Optional(
            Type.Boolean({ description: 'Indicates whether the port is enabled' }),
          ),
          personality: Type.Optional(
            Type.Object(
              {
                mode: Type.Union([Type.Literal('lan'), Type.Literal('wan')], {
                  description: "The type of interface, 'wan' or 'lan', the port is configured as",
                }),
                layer: Type.Optional(
                  Type.Object(
                    {
                      mode: Type.Optional(
                        Type.Union([Type.Literal(2), Type.Literal(3)], {
                          description: 'The layer at which the port operates',
                        }),
                      ),
                    },
                    { description: "Describes the port's layer configurability" },
                  ),
                ),
              },
              { description: "Describes the port's configurability" },
            ),
          ),
          uplink: Type.Optional(
            Type.Object(
              {
                type: Type.Optional(
                  Type.Union([
                    Type.Union([Type.Literal('cellular'), Type.Literal('ethernet')], {
                      description: 'Describes the uplink device',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: "The port's settings when in WAN mode" },
            ),
          ),
          downlink: Type.Optional(
            Type.Object(
              {
                mode: Type.Optional(
                  Type.Union([Type.Literal('access'), Type.Literal('trunk')], {
                    description: "Indicates whether the port is in 'trunk' or 'access' mode",
                  }),
                ),
                sgt: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'Adaptive policy group ID that all traffic originating from this port is assigned to',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { description: 'Security Group Tag settings for this port' },
                  ),
                ),
                access: Type.Optional(
                  Type.Object(
                    {
                      vlan: Type.Optional(
                        Type.String({
                          description:
                            "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                        }),
                      ),
                      policy: Type.Optional(
                        Type.Object(
                          {
                            type: Type.Optional(
                              Type.Union([
                                Type.Union(
                                  [
                                    Type.Literal('802.1X'),
                                    Type.Literal('MAC RADIUS'),
                                    Type.Literal('access-manager'),
                                    Type.Literal('hybrid'),
                                    Type.Literal('open'),
                                  ],
                                  {
                                    description:
                                      "The access policy that will be enforced by the 'access' VLAN",
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { description: 'The access policy settings for this port' },
                        ),
                      ),
                    },
                    { description: "The port's settings when in 'access' mode" },
                  ),
                ),
                trunk: Type.Optional(
                  Type.Object(
                    {
                      nativeVlan: Type.Optional(
                        Type.String({
                          description:
                            'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                        }),
                      ),
                      allowedVlans: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                        }),
                      ),
                      sgt: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({
                                description: 'Indicates whether the trunk port is Peer SGT capable',
                              }),
                            ),
                          },
                          { description: 'Security Group Tag settings for this trunk port' },
                        ),
                      ),
                    },
                    { description: "The port's settings when in 'trunk' mode" },
                  ),
                ),
              },
              { description: "The port's VLAN settings when in LAN mode" },
            ),
          ),
          profile: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: "The optional LAN port's profile which it inherits from" },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/interfaces/ports/:number',
    tbValidator('param', Type.Object({ serial: Type.String(), number: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'Indicates whether the port is enabled' }),
          ),
          personality: Type.Optional(
            Type.Object(
              {
                mode: Type.Union([Type.Literal('lan'), Type.Literal('wan')], {
                  description: "The type of interface, 'wan' or 'lan', the port is configured as",
                }),
                layer: Type.Optional(
                  Type.Object(
                    {
                      mode: Type.Optional(
                        Type.Union([Type.Literal(2), Type.Literal(3)], {
                          description: 'The layer at which the port operates',
                        }),
                      ),
                    },
                    { description: "Describes the port's layer configurability" },
                  ),
                ),
              },
              { description: "Describes the port's configurability" },
            ),
          ),
          uplink: Type.Optional(
            Type.Object(
              {
                type: Type.Optional(
                  Type.Union([
                    Type.Union([Type.Literal('cellular'), Type.Literal('ethernet')], {
                      description: 'Describes the uplink device',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: "The port's settings when in WAN mode" },
            ),
          ),
          downlink: Type.Optional(
            Type.Object(
              {
                mode: Type.Optional(
                  Type.Union([Type.Literal('access'), Type.Literal('trunk')], {
                    description: "Indicates whether the port is in 'trunk' or 'access' mode",
                  }),
                ),
                sgt: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'Adaptive policy group ID that all traffic originating from this port is assigned to',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { description: 'Security Group Tag settings for this port' },
                  ),
                ),
                access: Type.Optional(
                  Type.Object(
                    {
                      vlan: Type.Optional(
                        Type.String({
                          description:
                            "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                        }),
                      ),
                      policy: Type.Optional(
                        Type.Object(
                          {
                            type: Type.Optional(
                              Type.Union([
                                Type.Union(
                                  [
                                    Type.Literal('802.1X'),
                                    Type.Literal('MAC RADIUS'),
                                    Type.Literal('access-manager'),
                                    Type.Literal('hybrid'),
                                    Type.Literal('open'),
                                  ],
                                  {
                                    description:
                                      "The access policy that will be enforced by the 'access' VLAN",
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { description: 'The access policy settings for this port' },
                        ),
                      ),
                    },
                    { description: "The port's settings when in 'access' mode" },
                  ),
                ),
                trunk: Type.Optional(
                  Type.Object(
                    {
                      nativeVlan: Type.Optional(
                        Type.String({
                          description:
                            'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                        }),
                      ),
                      allowedVlans: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                        }),
                      ),
                      sgt: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({
                                description: 'Indicates whether the trunk port is Peer SGT capable',
                              }),
                            ),
                          },
                          { description: 'Security Group Tag settings for this trunk port' },
                        ),
                      ),
                    },
                    { description: "The port's settings when in 'trunk' mode" },
                  ),
                ),
              },
              { description: "The port's VLAN settings when in LAN mode" },
            ),
          ),
          profile: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: "The optional LAN port's profile which it inherits from" },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/performance',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1800,
                () => 'must be >= 1800',
              ),
              (value) => Number(value) <= 1209600,
              () => 'must be <= 1209600',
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
    '/devices/:serial/appliance/prefixes/delegated',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated/vlanAssignments',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/radio/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/radio/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rfProfileId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
              }),
              Type.Null(),
            ]),
          ),
          twoFourGhzSettings: Type.Optional(
            Type.Object(
              {
                channel: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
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
                      ],
                      {
                        description:
                          "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                targetPower: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Manual radio settings for 2.4 GHz.' },
            ),
          ),
          fiveGhzSettings: Type.Optional(
            Type.Object(
              {
                channel: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal(36),
                        Type.Literal(40),
                        Type.Literal(44),
                        Type.Literal(48),
                        Type.Literal(52),
                        Type.Literal(56),
                        Type.Literal(60),
                        Type.Literal(64),
                        Type.Literal(100),
                        Type.Literal(104),
                        Type.Literal(108),
                        Type.Literal(112),
                        Type.Literal(116),
                        Type.Literal(120),
                        Type.Literal(124),
                        Type.Literal(128),
                        Type.Literal(132),
                        Type.Literal(136),
                        Type.Literal(140),
                        Type.Literal(144),
                        Type.Literal(149),
                        Type.Literal(153),
                        Type.Literal(157),
                        Type.Literal(161),
                        Type.Literal(165),
                        Type.Literal(169),
                        Type.Literal(173),
                        Type.Literal(177),
                      ],
                      {
                        description:
                          "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                channelWidth: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal(0),
                        Type.Literal(20),
                        Type.Literal(40),
                        Type.Literal(80),
                        Type.Literal(160),
                      ],
                      {
                        description:
                          "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                targetPower: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Manual radio settings for 5 GHz.' },
            ),
          ),
        },
        {
          examples: [
            {
              rfProfileId: '1234',
              twoFourGhzSettings: { channel: 11, targetPower: 21 },
              fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/uplinks/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/uplinks/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          interfaces: Type.Object(
            {
              wan1: Type.Optional(
                Type.Object(
                  {
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Enable or disable the interface.' }),
                    ),
                    vlanTagging: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether VLAN tagging is enabled.' }),
                          ),
                          vlanId: Type.Optional(
                            Type.Integer({
                              description: 'The ID of the VLAN to use for VLAN tagging.',
                            }),
                          ),
                        },
                        { description: 'VLAN tagging settings.' },
                      ),
                    ),
                    svis: Type.Optional(
                      Type.Object(
                        {
                          ipv4: Type.Optional(
                            Type.Object(
                              {
                                assignmentMode: Type.Optional(
                                  Type.Union([Type.Literal('dynamic'), Type.Literal('static')], {
                                    description:
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                  }),
                                ),
                                address: Type.Optional(
                                  Type.String({
                                    description: 'IP address and subnet mask when in static mode.',
                                  }),
                                ),
                                gateway: Type.Optional(
                                  Type.String({
                                    description: 'Gateway IP address when in static mode.',
                                  }),
                                ),
                                nameservers: Type.Optional(
                                  Type.Object(
                                    {
                                      addresses: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                        }),
                                      ),
                                    },
                                    { description: 'The nameserver settings for this SVI.' },
                                  ),
                                ),
                              },
                              { description: 'IPv4 settings for static/dynamic mode.' },
                            ),
                          ),
                          ipv6: Type.Optional(
                            Type.Object(
                              {
                                assignmentMode: Type.Optional(
                                  Type.Union([Type.Literal('dynamic'), Type.Literal('static')], {
                                    description:
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                  }),
                                ),
                                address: Type.Optional(
                                  Type.String({
                                    description:
                                      'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                  }),
                                ),
                                gateway: Type.Optional(
                                  Type.String({
                                    description:
                                      'Static gateway that will override the one received by autoconf.',
                                  }),
                                ),
                                nameservers: Type.Optional(
                                  Type.Object(
                                    {
                                      addresses: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                        }),
                                      ),
                                    },
                                    { description: 'The nameserver settings for this SVI.' },
                                  ),
                                ),
                              },
                              { description: 'IPv6 settings for static/dynamic mode.' },
                            ),
                          ),
                        },
                        { description: 'SVI settings by protocol.' },
                      ),
                    ),
                    pppoe: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether PPPoE is enabled.' }),
                          ),
                          authentication: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description: 'Whether PPPoE authentication is enabled.',
                                  }),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: 'Username for PPPoE authentication.',
                                  }),
                                ),
                                password: Type.Optional(
                                  Type.String({
                                    description:
                                      'Password for PPPoE authentication. This parameter is not returned.',
                                  }),
                                ),
                              },
                              { description: 'Settings for PPPoE Authentication.' },
                            ),
                          ),
                        },
                        { description: 'Configuration options for PPPoE.' },
                      ),
                    ),
                    transition: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                            }),
                          ),
                          mode: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('DS-Lite'),
                                Type.Literal('IP-in-IP'),
                                Type.Literal('MAP-E'),
                                Type.Literal('MAP-T'),
                              ],
                              {
                                description:
                                  'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                              },
                            ),
                          ),
                          authentication: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Whether IPoE transition  authentication is enabled.',
                                  }),
                                ),
                                username: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Username for IPoE transition authentication.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                password: Type.Optional(
                                  Type.String({
                                    description:
                                      'Password for IPoE transition authentication. This parameter is not returned.',
                                  }),
                                ),
                              },
                              { description: 'Settings for IPoE transition Authentication.' },
                            ),
                          ),
                          ipv4: Type.Optional(
                            Type.Object(
                              {
                                local: Type.Optional(
                                  Type.Object(
                                    {
                                      address: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'Static IPv4 information used for host origination and NAT44 translation',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    {
                                      description: 'Static IPv4 settings for the IPoE transition.',
                                    },
                                  ),
                                ),
                              },
                              { description: 'IPv4 specific settings for the IPoE transition.' },
                            ),
                          ),
                          ipv6: Type.Optional(
                            Type.Object(
                              {
                                borderRelay: Type.Optional(
                                  Type.Object(
                                    {
                                      mode: Type.Optional(
                                        Type.String({
                                          description:
                                            'Mode selection for the border relay for the IPoE transition.',
                                        }),
                                      ),
                                      address: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'CIDR for the border relay for the IPoE transition authentication.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    {
                                      description:
                                        'Settings for the border relay for the  IPoE transition Authentication.',
                                    },
                                  ),
                                ),
                                interfaceId: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'IPv6 specific settings for the IPoE transition.' },
                            ),
                          ),
                          isp: Type.Optional(
                            Type.Object(
                              {
                                name: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'ISP name for the IPoE transition.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'ISP selection for the  IPoE transition.' },
                            ),
                          ),
                          map: Type.Optional(
                            Type.Object(
                              {
                                rules: Type.Optional(
                                  Type.Object(
                                    {
                                      source: Type.Optional(
                                        Type.Union([
                                          Type.Union(
                                            [
                                              Type.Literal('DHCPv6'),
                                              Type.Literal('HTTPS'),
                                              Type.Literal('manual'),
                                            ],
                                            {
                                              description:
                                                'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                            },
                                          ),
                                          Type.Null(),
                                        ]),
                                      ),
                                      entries: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            ipv6: Type.Object(
                                              {
                                                prefix: Type.Object(
                                                  {
                                                    address: Type.String({
                                                      description:
                                                        'IPv6 network address used by the MAP rule, without the prefix length.',
                                                    }),
                                                    length: Type.Integer({
                                                      minimum: 0,
                                                      maximum: 128,
                                                      description: 'IPv6 prefix length (0-128).',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              },
                                              {
                                                description: 'IPv6 settings used by the MAP rule.',
                                              },
                                            ),
                                            ipv4: Type.Object(
                                              {
                                                prefix: Type.Object(
                                                  {
                                                    address: Type.String({
                                                      description:
                                                        'IPv4 network address used by the MAP rule, without the prefix length.',
                                                    }),
                                                    length: Type.Integer({
                                                      minimum: 0,
                                                      maximum: 32,
                                                      description: 'IPv4 prefix length (0-32).',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              },
                                              {
                                                description: 'IPv4 settings used by the MAP rule.',
                                              },
                                            ),
                                            borderRelay: Type.Object(
                                              {
                                                address: Type.Optional(
                                                  Type.Union([
                                                    Type.String({
                                                      description:
                                                        'IPv6 border relay address for MAP-E.',
                                                    }),
                                                    Type.Null(),
                                                  ]),
                                                ),
                                                prefix: Type.Optional(
                                                  Type.Union([
                                                    Type.String({
                                                      description:
                                                        'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                    }),
                                                    Type.Null(),
                                                  ]),
                                                ),
                                              },
                                              {
                                                description: 'MAP border relay address or prefix.',
                                              },
                                            ),
                                            eaBitLength: Type.Integer({
                                              minimum: 0,
                                              maximum: 48,
                                              description: 'Embedded address bit length (0-48).',
                                            }),
                                            psIdOffset: Type.Integer({
                                              minimum: 0,
                                              maximum: 15,
                                              description: 'PSID offset (0-15).',
                                            }),
                                          }),
                                          {
                                            maxItems: 1,
                                            description:
                                              'Manual MAP rules. At most one entry is supported.',
                                          },
                                        ),
                                      ),
                                    },
                                    { description: 'MAP rule source and manual rule entries.' },
                                  ),
                                ),
                                draft: Type.Optional(
                                  Type.Object(
                                    {
                                      enabled: Type.Optional(
                                        Type.Union([
                                          Type.Boolean({
                                            description:
                                              'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    { description: 'MAP-E draft mode.' },
                                  ),
                                ),
                              },
                              { description: 'MAP-E/MAP-T settings for the IPoE transition.' },
                            ),
                          ),
                        },
                        { description: 'Configuration options for IPoE transition IPv4 to IPv6.' },
                      ),
                    ),
                  },
                  { description: 'WAN 1 settings.' },
                ),
              ),
              wan2: Type.Optional(
                Type.Object(
                  {
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Enable or disable the interface.' }),
                    ),
                    vlanTagging: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether VLAN tagging is enabled.' }),
                          ),
                          vlanId: Type.Optional(
                            Type.Integer({
                              description: 'The ID of the VLAN to use for VLAN tagging.',
                            }),
                          ),
                        },
                        { description: 'VLAN tagging settings.' },
                      ),
                    ),
                    svis: Type.Optional(
                      Type.Object(
                        {
                          ipv4: Type.Optional(
                            Type.Object(
                              {
                                assignmentMode: Type.Optional(
                                  Type.Union([Type.Literal('dynamic'), Type.Literal('static')], {
                                    description:
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                  }),
                                ),
                                address: Type.Optional(
                                  Type.String({
                                    description: 'IP address and subnet mask when in static mode.',
                                  }),
                                ),
                                gateway: Type.Optional(
                                  Type.String({
                                    description: 'Gateway IP address when in static mode.',
                                  }),
                                ),
                                nameservers: Type.Optional(
                                  Type.Object(
                                    {
                                      addresses: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                        }),
                                      ),
                                    },
                                    { description: 'The nameserver settings for this SVI.' },
                                  ),
                                ),
                              },
                              { description: 'IPv4 settings for static/dynamic mode.' },
                            ),
                          ),
                          ipv6: Type.Optional(
                            Type.Object(
                              {
                                assignmentMode: Type.Optional(
                                  Type.Union([Type.Literal('dynamic'), Type.Literal('static')], {
                                    description:
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                  }),
                                ),
                                address: Type.Optional(
                                  Type.String({
                                    description:
                                      'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                  }),
                                ),
                                gateway: Type.Optional(
                                  Type.String({
                                    description:
                                      'Static gateway that will override the one received by autoconf.',
                                  }),
                                ),
                                nameservers: Type.Optional(
                                  Type.Object(
                                    {
                                      addresses: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                        }),
                                      ),
                                    },
                                    { description: 'The nameserver settings for this SVI.' },
                                  ),
                                ),
                              },
                              { description: 'IPv6 settings for static/dynamic mode.' },
                            ),
                          ),
                        },
                        { description: 'SVI settings by protocol.' },
                      ),
                    ),
                    pppoe: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether PPPoE is enabled.' }),
                          ),
                          authentication: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description: 'Whether PPPoE authentication is enabled.',
                                  }),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: 'Username for PPPoE authentication.',
                                  }),
                                ),
                                password: Type.Optional(
                                  Type.String({
                                    description:
                                      'Password for PPPoE authentication. This parameter is not returned.',
                                  }),
                                ),
                              },
                              { description: 'Settings for PPPoE Authentication.' },
                            ),
                          ),
                        },
                        { description: 'Configuration options for PPPoE.' },
                      ),
                    ),
                    transition: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                            }),
                          ),
                          mode: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('DS-Lite'),
                                Type.Literal('IP-in-IP'),
                                Type.Literal('MAP-E'),
                                Type.Literal('MAP-T'),
                              ],
                              {
                                description:
                                  'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                              },
                            ),
                          ),
                          authentication: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Whether IPoE transition  authentication is enabled.',
                                  }),
                                ),
                                username: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Username for IPoE transition authentication.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                password: Type.Optional(
                                  Type.String({
                                    description:
                                      'Password for IPoE transition authentication. This parameter is not returned.',
                                  }),
                                ),
                              },
                              { description: 'Settings for IPoE transition Authentication.' },
                            ),
                          ),
                          ipv4: Type.Optional(
                            Type.Object(
                              {
                                local: Type.Optional(
                                  Type.Object(
                                    {
                                      address: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'Static IPv4 information used for host origination and NAT44 translation',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    {
                                      description: 'Static IPv4 settings for the IPoE transition.',
                                    },
                                  ),
                                ),
                              },
                              { description: 'IPv4 specific settings for the IPoE transition.' },
                            ),
                          ),
                          ipv6: Type.Optional(
                            Type.Object(
                              {
                                borderRelay: Type.Optional(
                                  Type.Object(
                                    {
                                      mode: Type.Optional(
                                        Type.String({
                                          description:
                                            'Mode selection for the border relay for the IPoE transition.',
                                        }),
                                      ),
                                      address: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'CIDR for the border relay for the IPoE transition authentication.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    {
                                      description:
                                        'Settings for the border relay for the  IPoE transition Authentication.',
                                    },
                                  ),
                                ),
                                interfaceId: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'IPv6 specific settings for the IPoE transition.' },
                            ),
                          ),
                          isp: Type.Optional(
                            Type.Object(
                              {
                                name: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'ISP name for the IPoE transition.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'ISP selection for the  IPoE transition.' },
                            ),
                          ),
                          map: Type.Optional(
                            Type.Object(
                              {
                                rules: Type.Optional(
                                  Type.Object(
                                    {
                                      source: Type.Optional(
                                        Type.Union([
                                          Type.Union(
                                            [
                                              Type.Literal('DHCPv6'),
                                              Type.Literal('HTTPS'),
                                              Type.Literal('manual'),
                                            ],
                                            {
                                              description:
                                                'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                            },
                                          ),
                                          Type.Null(),
                                        ]),
                                      ),
                                      entries: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            ipv6: Type.Object(
                                              {
                                                prefix: Type.Object(
                                                  {
                                                    address: Type.String({
                                                      description:
                                                        'IPv6 network address used by the MAP rule, without the prefix length.',
                                                    }),
                                                    length: Type.Integer({
                                                      minimum: 0,
                                                      maximum: 128,
                                                      description: 'IPv6 prefix length (0-128).',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              },
                                              {
                                                description: 'IPv6 settings used by the MAP rule.',
                                              },
                                            ),
                                            ipv4: Type.Object(
                                              {
                                                prefix: Type.Object(
                                                  {
                                                    address: Type.String({
                                                      description:
                                                        'IPv4 network address used by the MAP rule, without the prefix length.',
                                                    }),
                                                    length: Type.Integer({
                                                      minimum: 0,
                                                      maximum: 32,
                                                      description: 'IPv4 prefix length (0-32).',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              },
                                              {
                                                description: 'IPv4 settings used by the MAP rule.',
                                              },
                                            ),
                                            borderRelay: Type.Object(
                                              {
                                                address: Type.Optional(
                                                  Type.Union([
                                                    Type.String({
                                                      description:
                                                        'IPv6 border relay address for MAP-E.',
                                                    }),
                                                    Type.Null(),
                                                  ]),
                                                ),
                                                prefix: Type.Optional(
                                                  Type.Union([
                                                    Type.String({
                                                      description:
                                                        'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                    }),
                                                    Type.Null(),
                                                  ]),
                                                ),
                                              },
                                              {
                                                description: 'MAP border relay address or prefix.',
                                              },
                                            ),
                                            eaBitLength: Type.Integer({
                                              minimum: 0,
                                              maximum: 48,
                                              description: 'Embedded address bit length (0-48).',
                                            }),
                                            psIdOffset: Type.Integer({
                                              minimum: 0,
                                              maximum: 15,
                                              description: 'PSID offset (0-15).',
                                            }),
                                          }),
                                          {
                                            maxItems: 1,
                                            description:
                                              'Manual MAP rules. At most one entry is supported.',
                                          },
                                        ),
                                      ),
                                    },
                                    { description: 'MAP rule source and manual rule entries.' },
                                  ),
                                ),
                                draft: Type.Optional(
                                  Type.Object(
                                    {
                                      enabled: Type.Optional(
                                        Type.Union([
                                          Type.Boolean({
                                            description:
                                              'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    { description: 'MAP-E draft mode.' },
                                  ),
                                ),
                              },
                              { description: 'MAP-E/MAP-T settings for the IPoE transition.' },
                            ),
                          ),
                        },
                        { description: 'Configuration options for IPoE transition IPv4 to IPv6.' },
                      ),
                    ),
                  },
                  { description: 'WAN 2 settings.' },
                ),
              ),
            },
            {
              additionalProperties: Type.Object(
                {
                  mtu: Type.Optional(
                    Type.Object(
                      {
                        limit: Type.Union([
                          Type.Integer({
                            minimum: 1280,
                            maximum: 1500,
                            description:
                              'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                          }),
                          Type.Null(),
                        ]),
                      },
                      { description: 'Configuration options for MTU.' },
                    ),
                  ),
                },
                { description: 'Settings for an additional wired WAN interface.' },
              ),
              description: 'Interface settings.',
            },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/vmx/authenticationToken',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/blinkLeds',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          duration: Type.Optional(
            Type.Integer({
              description:
                'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
            }),
          ),
          period: Type.Optional(
            Type.Integer({
              description:
                'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
            }),
          ),
          duty: Type.Optional(
            Type.Integer({
              description:
                'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
            }),
          ),
        },
        { examples: [{ duration: 20, period: 160, duty: 50 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/live',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        objectType: Type.Optional(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        objectType: Type.Optional(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    tbValidator('param', Type.Object({ serial: Type.String(), zoneId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 50400,
              () => 'must be <= 50400',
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
        objectType: Type.Optional(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/clip',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startTimestamp: Type.String({ format: 'date-time' }),
        endTimestamp: Type.String({ format: 'date-time' }),
        imagerId: Type.Optional(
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
    '/devices/:serial/camera/customAnalytics',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/customAnalytics',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Optional(Type.Boolean({ description: 'Enable custom analytics' })),
          artifactId: Type.Optional(
            Type.String({ description: 'The ID of the custom analytics artifact' }),
          ),
          parameters: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ description: 'Name of the parameter' }),
                value: Type.String({ description: 'Value of the parameter' }),
              }),
              { description: 'Parameters for the custom analytics workload' },
            ),
          ),
        },
        {
          examples: [
            {
              enabled: true,
              artifactId: '1',
              parameters: [{ name: 'detection_threshold', value: '0.5' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/camera/generateSnapshot',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          timestamp: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
            }),
          ),
          fullframe: Type.Optional(
            Type.Boolean({
              description:
                '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
            }),
          ),
        },
        { examples: [{ timestamp: '2021-04-30T15:18:08Z', fullframe: false }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetention',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetention',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          profileId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
              }),
              Type.Null(),
            ]),
          ),
          motionBasedRetentionEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
            }),
          ),
          audioRecordingEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
            }),
          ),
          restrictedBandwidthModeEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
            }),
          ),
          quality: Type.Optional(
            Type.Union(
              [
                Type.Literal('Enhanced'),
                Type.Literal('High'),
                Type.Literal('Standard'),
                Type.Literal('Ultra'),
              ],
              {
                description:
                  "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
              },
            ),
          ),
          resolution: Type.Optional(
            Type.Union(
              [
                Type.Literal('1080x1080'),
                Type.Literal('1280x720'),
                Type.Literal('1920x1080'),
                Type.Literal('2112x2112'),
                Type.Literal('2688x1512'),
                Type.Literal('2880x2880'),
                Type.Literal('3840x2160'),
              ],
              {
                description:
                  "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
              },
            ),
          ),
          motionDetectorVersion: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2)], {
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/sense',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          senseEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
            }),
          ),
          mqttBrokerId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
              }),
              Type.Null(),
            ]),
          ),
          audioDetection: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
                  }),
                ),
              },
              { description: 'The details of the audio detection config.' },
            ),
          ),
          detectionModelId: Type.Optional(
            Type.String({ description: 'The ID of the object detection model' }),
          ),
        },
        {
          examples: [
            {
              senseEnabled: true,
              mqttBrokerId: '1234',
              audioDetection: { enabled: false },
              detectionModelId: '1234',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense/objectDetectionModels',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          externalRtspEnabled: Type.Optional(
            Type.Boolean({ description: 'Boolean indicating if external rtsp stream is exposed' }),
          ),
        },
        { examples: [{ externalRtspEnabled: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/videoLink',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ timestamp: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/wirelessProfiles',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/wirelessProfiles',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ids: Type.Object(
            {
              primary: Type.Union([
                Type.String({ description: 'The id of the primary wireless profile' }),
                Type.Null(),
              ]),
              secondary: Type.Union([
                Type.String({ description: 'The id of the secondary wireless profile' }),
                Type.Null(),
              ]),
              backup: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The id of the backup wireless profile' }),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'The ids of the wireless profile to assign to the given camera' },
          ),
        },
        { examples: [{ ids: { primary: '3', secondary: '2', backup: '1' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/geolocations',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Boolean({
            description:
              'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
          }),
        },
        { examples: [{ enabled: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellular/sims',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/sims',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          sims: Type.Optional(
            Type.Array(
              Type.Object({
                slot: Type.Optional(
                  Type.String({
                    description:
                      "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                  }),
                ),
                isPrimary: Type.Optional(
                  Type.Boolean({
                    description:
                      "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                    default: false,
                  }),
                ),
                apns: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.String({ description: 'APN name.' }),
                      allowedIpTypes: Type.Array(Type.String(), {
                        description:
                          "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                      }),
                      authentication: Type.Optional(
                        Type.Object(
                          {
                            type: Type.Optional(
                              Type.Union(
                                [Type.Literal('chap'), Type.Literal('none'), Type.Literal('pap')],
                                { description: 'APN auth type.', default: 'none' },
                              ),
                            ),
                            username: Type.Optional(
                              Type.String({ description: 'APN username, if type is set.' }),
                            ),
                            password: Type.Optional(
                              Type.String({
                                description:
                                  'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                              }),
                            ),
                          },
                          { description: 'APN authentication configurations.' },
                        ),
                      ),
                    }),
                    { description: 'APN configurations. If empty, the default APN will be used.' },
                  ),
                ),
                simOrder: Type.Optional(
                  Type.Integer({
                    description:
                      'Priority of SIM slot being configured. Use a value between 1 and total number of SIMs available. The value must be unique for each SIM.',
                  }),
                ),
              }),
              {
                description:
                  'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
              },
            ),
          ),
          simOrdering: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
            }),
          ),
          simFailover: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({ description: 'Failover to secondary SIM (optional)' }),
                ),
                timeout: Type.Optional(
                  Type.Union([
                    Type.Integer({ description: 'Failover timeout in seconds (optional)' }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'SIM Failover settings.' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/cellular/uplinks/bands/masks/update',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          slot: Type.Union([Type.Literal('sim1'), Type.Literal('sim2'), Type.Literal('sim3')], {
            description: 'Required parameter for the SIM slot to update the cellular band mask for',
          }),
          type: Type.Union([Type.Literal('5GNSA'), Type.Literal('5GSA'), Type.Literal('LTE')], {
            description:
              'Required parameter for the signal type to update the cellular band mask for',
          }),
          masked: Type.Array(Type.String(), {
            description:
              "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
          }),
        },
        { examples: [{ slot: 'sim1', type: 'LTE', masked: ['2', '12', '30'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/lan',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/lan',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          reservedIpRanges: Type.Optional(
            Type.Array(
              Type.Object({
                start: Type.String({
                  description: 'Starting IP included in the reserved range of IPs',
                }),
                end: Type.String({
                  description: 'Ending IP included in the reserved range of IPs',
                }),
                comment: Type.String({ description: 'Comment explaining the reserved IP range' }),
              }),
              { description: 'list of all reserved IP ranges for a single MG' },
            ),
          ),
          fixedIpAssignments: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(
                  Type.String({ description: 'A descriptive name of the assignment' }),
                ),
                ip: Type.String({
                  description: 'The IP address you want to assign to a specific server or device',
                }),
                mac: Type.String({
                  description:
                    'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                }),
              }),
              { description: 'list of all fixed IP assignments for a single MG' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/portForwardingRules',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/portForwardingRules',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(
                  Type.String({ description: 'A descriptive name for the rule' }),
                ),
                lanIp: Type.String({
                  description:
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                }),
                publicPort: Type.String({
                  description:
                    'A port or port ranges that will be forwarded to the host on the LAN',
                }),
                localPort: Type.String({
                  description:
                    'A port or port ranges that will receive the forwarded traffic from the WAN',
                }),
                allowedIps: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  }),
                ),
                protocol: Type.String({ description: 'TCP or UDP' }),
                access: Type.String({
                  description:
                    '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                }),
              }),
              { description: 'An array of port forwarding params' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/certificates/:certificateSerial/revoke',
    tbValidator('param', Type.Object({ serial: Type.String(), certificateSerial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          reason: Type.Optional(
            Type.Union(
              [
                Type.Literal('aACompromise'),
                Type.Literal('affiliationChanged'),
                Type.Literal('cACompromise'),
                Type.Literal('certificateHold'),
                Type.Literal('cessationOfOperation'),
                Type.Literal('keyCompromise'),
                Type.Literal('privilegeWithdrawn'),
                Type.Literal('removeFromCRL'),
                Type.Literal('superseded'),
                Type.Literal('unspecified'),
              ],
              { description: 'Revocation reason per RFC 5280; omit to use `unspecified`' },
            ),
          ),
        },
        { examples: [{ reason: 'unspecified' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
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
    '/devices/:serial/liveTools/arpTable',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/arpTable/:arpTableId',
    tbValidator('param', Type.Object({ serial: Type.String(), arpTableId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/cableTest',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ports: Type.Array(Type.String(), {
            description:
              'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
          }),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/cableTest/:id',
    tbValidator('param', Type.Object({ serial: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/leds/blink',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          duration: Type.Integer({ description: 'The duration in seconds to blink LEDs.' }),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/leds/blink/:ledsBlinkId',
    tbValidator('param', Type.Object({ serial: Type.String(), ledsBlinkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/macTable',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          mac: Type.Optional(
            Type.String({
              description:
                "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
            }),
          ),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/macTable/:macTableId',
    tbValidator('param', Type.Object({ serial: Type.String(), macTableId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/multicastRouting',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/multicastRouting/:multicastRoutingId',
    tbValidator('param', Type.Object({ serial: Type.String(), multicastRoutingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ping',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          target: Type.String({ description: 'FQDN, IPv4 or IPv6 address' }),
          count: Type.Optional(
            Type.Integer({ description: 'Count parameter to pass to ping. [1..5], default 5' }),
          ),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ping/:id',
    tbValidator('param', Type.Object({ serial: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/pingDevice',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          count: Type.Optional(
            Type.Integer({ description: 'Count parameter to pass to ping. [1..5], default 5' }),
          ),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/pingDevice/:id',
    tbValidator('param', Type.Object({ serial: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/cycle',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ports: Type.Array(Type.String(), {
            description:
              'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
          }),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/cycle/:id',
    tbValidator('param', Type.Object({ serial: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/status',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/status/:jobId',
    tbValidator('param', Type.Object({ serial: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/power/usage',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/power/usage/:jobId',
    tbValidator('param', Type.Object({ serial: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/route/details',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          type: Type.Literal('BGP', {
            description:
              "The type of the route provided. The only supported value for now is 'BGP'.",
          }),
          vrf: Type.Object(
            { name: Type.String({ description: 'The name of the route VRF.' }) },
            { description: 'The route VRF to inspect.' },
          ),
          destination: Type.Object(
            {
              subnet: Type.String({
                description: 'The route destination subnet, represented in CIDR format.',
              }),
            },
            { description: 'The destination of the route provided' },
          ),
          nextHop: Type.Object(
            {
              address: Type.String({
                description: 'The route next-hop represented in regular ip format.',
              }),
            },
            { description: 'The next-hop-IP of the route provided.' },
          ),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/route/details/:jobId',
    tbValidator('param', Type.Object({ serial: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/lookups',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('BGP'),
                Type.Literal('EIGRP'),
                Type.Literal('HSRP'),
                Type.Literal('IGRP'),
                Type.Literal('ISIS'),
                Type.Literal('LISP'),
                Type.Literal('NAT'),
                Type.Literal('ND'),
                Type.Literal('NHRP'),
                Type.Literal('OMP'),
                Type.Literal('OSPF'),
                Type.Literal('RIP'),
                Type.Literal('default WAN'),
                Type.Literal('direct'),
                Type.Literal('static'),
              ],
              { description: 'The type of route defined' },
            ),
          ),
          destination: Type.Optional(
            Type.Object(
              {
                address: Type.Optional(
                  Type.String({
                    description: 'The destination IP address to find a longest prefix match route',
                  }),
                ),
                subnet: Type.Optional(
                  Type.String({
                    description: 'The destination subnet in CIDR format to find matching routes',
                  }),
                ),
              },
              { description: 'The destination IP or subnet to lookup' },
            ),
          ),
          nextHop: Type.Optional(
            Type.Object(
              {
                address: Type.Optional(
                  Type.String({ description: 'The IP address of the next hop' }),
                ),
              },
              { description: 'The next hop to lookup' },
            ),
          ),
          vpn: Type.Optional(
            Type.Object(
              {
                peer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({ description: 'The Network ID of the VPN peer' }),
                      ),
                    },
                    { description: 'The VPN peer to lookup' },
                  ),
                ),
              },
              { description: 'VPN related search criteria' },
            ),
          ),
          vrf: Type.Optional(
            Type.Object(
              {
                names: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                  }),
                ),
              },
              { description: 'Virtual routing and forwarding (VRF) search criteria' },
            ),
          ),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/lookups/:id',
    tbValidator('param', Type.Object({ serial: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/summaries',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/summaries/:id',
    tbValidator('param', Type.Object({ serial: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/throughputTest',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/throughputTest/:throughputTestId',
    tbValidator('param', Type.Object({ serial: Type.String(), throughputTestId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/wakeOnLan',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          vlanId: Type.Integer({ description: "The target's VLAN (1 to 4094)" }),
          mac: Type.String({ description: "The target's MAC address" }),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/wakeOnLan/:wakeOnLanId',
    tbValidator('param', Type.Object({ serial: Type.String(), wakeOnLanId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/lldpCdp',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/lossAndLatencyHistory',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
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
          Type.Union([
            Type.Literal('cellular'),
            Type.Literal('wan1'),
            Type.Literal('wan2'),
            Type.Literal('wan3'),
            Type.Literal('wan4'),
          ]),
        ),
        ip: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/managementInterface',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/managementInterface',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          wan1: Type.Optional(
            Type.Object(
              {
                wanEnabled: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('disabled'),
                      Type.Literal('enabled'),
                      Type.Literal('not configured'),
                    ],
                    {
                      description:
                        "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                    },
                  ),
                ),
                usingStaticIp: Type.Optional(
                  Type.Boolean({
                    description: 'Configure the interface to have static IP settings or use DHCP.',
                  }),
                ),
                staticIp: Type.Optional(
                  Type.String({ description: 'The IP the device should use on the WAN.' }),
                ),
                staticGatewayIp: Type.Optional(
                  Type.String({ description: 'The IP of the gateway on the WAN.' }),
                ),
                staticSubnetMask: Type.Optional(
                  Type.String({ description: 'The subnet mask for the WAN.' }),
                ),
                staticDns: Type.Optional(
                  Type.Array(Type.String(), { description: 'Up to two DNS IPs.' }),
                ),
                vlan: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'WAN 1 settings' },
            ),
          ),
          wan2: Type.Optional(
            Type.Object(
              {
                wanEnabled: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('disabled'),
                      Type.Literal('enabled'),
                      Type.Literal('not configured'),
                    ],
                    {
                      description:
                        "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                    },
                  ),
                ),
                usingStaticIp: Type.Optional(
                  Type.Boolean({
                    description: 'Configure the interface to have static IP settings or use DHCP.',
                  }),
                ),
                staticIp: Type.Optional(
                  Type.String({ description: 'The IP the device should use on the WAN.' }),
                ),
                staticGatewayIp: Type.Optional(
                  Type.String({ description: 'The IP of the gateway on the WAN.' }),
                ),
                staticSubnetMask: Type.Optional(
                  Type.String({ description: 'The subnet mask for the WAN.' }),
                ),
                staticDns: Type.Optional(
                  Type.Array(Type.String(), { description: 'Up to two DNS IPs.' }),
                ),
                vlan: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'WAN 2 settings (only for MX devices)' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/reboot',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        operations: Type.Optional(Type.Array(Type.String())),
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
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2592000,
              () => 'must be <= 2592000',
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
    '/devices/:serial/sensor/commands',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          operation: Type.Union(
            [
              Type.Literal('cycleDownstreamPower'),
              Type.Literal('disableDownstreamPower'),
              Type.Literal('enableDownstreamPower'),
              Type.Literal('refreshData'),
            ],
            {
              description:
                "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
            },
          ),
        },
        { examples: [{ operation: 'disableDownstreamPower' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands/:commandId',
    tbValidator('param', Type.Object({ serial: Type.String(), commandId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/relationships',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/sensor/relationships',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          livestream: Type.Optional(
            Type.Object(
              {
                relatedDevices: Type.Array(
                  Type.Object({
                    serial: Type.String({ description: 'The serial of the related device' }),
                  }),
                  { description: 'An array of the related devices for the role' },
                ),
              },
              {
                description:
                  "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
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
    '/devices/:serial/switch/ports',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { ports: Type.Array(Type.String(), { description: 'List of switch ports' }) },
        {
          examples: [
            { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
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
    '/devices/:serial/switch/ports/statuses/packets',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 86400,
              () => 'must be <= 86400',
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
    '/devices/:serial/switch/ports/:portId',
    tbValidator('param', Type.Object({ serial: Type.String(), portId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/ports/:portId',
    tbValidator('param', Type.Object({ serial: Type.String(), portId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
              }),
              Type.Null(),
            ]),
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), { description: 'The list of tags of the switch port.' }),
          ),
          enabled: Type.Optional(Type.Boolean({ description: 'The status of the switch port.' })),
          poeEnabled: Type.Optional(
            Type.Boolean({ description: 'The PoE status of the switch port.' }),
          ),
          perpetualPoe: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                  }),
                ),
              },
              { description: 'Perpetual PoE settings for the switch port.' },
            ),
          ),
          fastPoe: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                  }),
                ),
              },
              { description: 'Fast PoE settings for the switch port.' },
            ),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('access'),
                Type.Literal('dad'),
                Type.Literal('routed'),
                Type.Literal('stack'),
                Type.Literal('svl'),
                Type.Literal('trunk'),
              ],
              {
                description:
                  "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
              },
            ),
          ),
          vlan: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
              }),
              Type.Null(),
            ]),
          ),
          voiceVlan: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The voice VLAN of the switch port. Only applicable to access ports.',
              }),
              Type.Null(),
            ]),
          ),
          allowedVlans: Type.Optional(
            Type.String({
              description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
            }),
          ),
          isolationEnabled: Type.Optional(
            Type.Boolean({ description: 'The isolation status of the switch port.' }),
          ),
          rstpEnabled: Type.Optional(
            Type.Boolean({ description: 'The rapid spanning tree protocol status.' }),
          ),
          stpGuard: Type.Optional(
            Type.Union(
              [
                Type.Literal('bpdu guard'),
                Type.Literal('disabled'),
                Type.Literal('loop guard'),
                Type.Literal('root guard'),
              ],
              {
                description:
                  "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
              },
            ),
          ),
          stpPortFastTrunk: Type.Optional(
            Type.Boolean({ description: 'The state of STP PortFast Trunk on the switch port.' }),
          ),
          linkNegotiation: Type.Optional(
            Type.String({ description: 'The link speed for the switch port.' }),
          ),
          portScheduleId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the port schedule. A value of null will clear the port schedule.',
              }),
              Type.Null(),
            ]),
          ),
          udld: Type.Optional(
            Type.Union([Type.Literal('Alert only'), Type.Literal('Enforce')], {
              description:
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
            }),
          ),
          accessPolicyType: Type.Optional(
            Type.Union(
              [
                Type.Literal('Custom access policy'),
                Type.Literal('MAC allow list'),
                Type.Literal('Open'),
                Type.Literal('Sticky MAC allow list'),
              ],
              {
                description:
                  "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
              },
            ),
          ),
          accessPolicyNumber: Type.Optional(
            Type.Integer({
              description:
                "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            }),
          ),
          macAllowList: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            }),
          ),
          macWhitelistLimit: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
              }),
              Type.Null(),
            ]),
          ),
          stickyMacAllowList: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stickyMacAllowListLimit: Type.Optional(
            Type.Integer({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stormControlEnabled: Type.Optional(
            Type.Boolean({ description: 'The storm control status of the switch port.' }),
          ),
          adaptivePolicyGroupId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
              }),
              Type.Null(),
            ]),
          ),
          peerSgtCapable: Type.Optional(
            Type.Boolean({
              description:
                'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          flexibleStackingEnabled: Type.Optional(
            Type.Boolean({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            }),
          ),
          daiTrusted: Type.Optional(
            Type.Boolean({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            }),
          ),
          profile: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      "When enabled, override this port's configuration with a port profile.",
                  }),
                ),
                id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "When enabled, the ID of the port profile used to override the port's configuration.",
                    }),
                    Type.Null(),
                  ]),
                ),
                iname: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'When enabled, the IName of the profile.' }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Profile attributes' },
            ),
          ),
          dot3az: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'The Energy Efficient Ethernet status of the switch port.',
                  }),
                ),
              },
              { description: 'dot3az settings for the port' },
            ),
          ),
          highSpeed: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({ description: 'Whether the high-speed logical port is enabled.' }),
                ),
              },
              { description: 'High speed port enablement settings for a high-speed logical port.' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(
          Type.Union([
            Type.Literal('loopback'),
            Type.Literal('oob_management'),
            Type.Literal('routed'),
            Type.Literal('vlan'),
          ]),
        ),
        protocol: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/interfaces',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            description:
              'A friendly name or description for the interface or VLAN (max length 128 characters).',
          }),
          mode: Type.Optional(
            Type.Union(
              [
                Type.Literal('loopback'),
                Type.Literal('oob_management'),
                Type.Literal('routed'),
                Type.Literal('vlan'),
              ],
              {
                description:
                  "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
              },
            ),
          ),
          subnet: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
              }),
              Type.Null(),
            ]),
          ),
          switchPortId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
              }),
              Type.Null(),
            ]),
          ),
          interfaceIp: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
              }),
              Type.Null(),
            ]),
          ),
          mtu: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
              }),
              Type.Null(),
            ]),
          ),
          multicastRouting: Type.Optional(
            Type.Union(
              [
                Type.Literal('IGMP snooping querier'),
                Type.Literal('disabled'),
                Type.Literal('enabled'),
              ],
              {
                description:
                  "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
              },
            ),
          ),
          vlanId: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
              }),
              Type.Null(),
            ]),
          ),
          defaultGateway: Type.Optional(
            Type.String({
              description:
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
            }),
          ),
          ospfSettings: Type.Optional(
            Type.Object(
              {
                area: Type.Optional(
                  Type.String({
                    description:
                      "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                  }),
                ),
                cost: Type.Optional(
                  Type.Integer({
                    description:
                      'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                  }),
                ),
                isPassiveEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                  }),
                ),
                networkType: Type.Optional(
                  Type.Union([Type.Literal('broadcast'), Type.Literal('point-to-point')], {
                    description: 'OSPF network type',
                  }),
                ),
              },
              { description: 'The OSPF routing settings of the interface.' },
            ),
          ),
          ipv6: Type.Optional(
            Type.Object(
              {
                assignmentMode: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                    }),
                    Type.Null(),
                  ]),
                ),
                prefix: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                    }),
                    Type.Null(),
                  ]),
                ),
                address: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                    }),
                    Type.Null(),
                  ]),
                ),
                gateway: Type.Optional(
                  Type.String({
                    description:
                      'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                  }),
                ),
              },
              { description: 'The IPv6 settings of the interface.' },
            ),
          ),
          vrf: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(
                  Type.String({ description: 'The name of the VRF this interface belongs to.' }),
                ),
              },
              { description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' },
            ),
          ),
          loopback: Type.Optional(
            Type.Object({}, { description: 'The loopback settings of the interface.' }),
          ),
          bidirectionalForwardingDetection: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({ description: 'Whether BFD is enabled on the L3 interface.' }),
                ),
                intervalInterface: Type.Optional(
                  Type.Object(
                    {
                      msecs: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'BFD transmit interval in milliseconds.' }),
                          Type.Null(),
                        ]),
                      ),
                      minRx: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description: 'Minimum BFD receive interval in milliseconds.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      multiplier: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'BFD detection multiplier.' }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { description: 'BFD interval configuration for the L3 interface.' },
                  ),
                ),
              },
              { description: 'BFD configuration for the L3 interface.' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    tbValidator('param', Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    tbValidator('param', Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              description:
                'A friendly name or description for the interface or VLAN (max length 128 characters).',
            }),
          ),
          subnet: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
              }),
              Type.Null(),
            ]),
          ),
          switchPortId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
              }),
              Type.Null(),
            ]),
          ),
          interfaceIp: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
              }),
              Type.Null(),
            ]),
          ),
          mtu: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
              }),
              Type.Null(),
            ]),
          ),
          multicastRouting: Type.Optional(
            Type.Union(
              [
                Type.Literal('IGMP snooping querier'),
                Type.Literal('disabled'),
                Type.Literal('enabled'),
              ],
              {
                description:
                  "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
              },
            ),
          ),
          vlanId: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
              }),
              Type.Null(),
            ]),
          ),
          defaultGateway: Type.Optional(
            Type.String({
              description:
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
            }),
          ),
          ospfSettings: Type.Optional(
            Type.Object(
              {
                area: Type.Optional(
                  Type.String({
                    description:
                      "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                  }),
                ),
                cost: Type.Optional(
                  Type.Integer({
                    description:
                      'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                  }),
                ),
                isPassiveEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                  }),
                ),
                networkType: Type.Optional(
                  Type.Union([Type.Literal('broadcast'), Type.Literal('point-to-point')], {
                    description: 'OSPF network type',
                  }),
                ),
              },
              { description: 'The OSPF routing settings of the interface.' },
            ),
          ),
          ipv6: Type.Optional(
            Type.Object(
              {
                assignmentMode: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                    }),
                    Type.Null(),
                  ]),
                ),
                prefix: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                    }),
                    Type.Null(),
                  ]),
                ),
                address: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                    }),
                    Type.Null(),
                  ]),
                ),
                gateway: Type.Optional(
                  Type.String({
                    description:
                      'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                  }),
                ),
              },
              { description: 'The IPv6 settings of the interface.' },
            ),
          ),
          vrf: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(
                  Type.String({ description: 'The name of the VRF this interface belongs to.' }),
                ),
              },
              { description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' },
            ),
          ),
          loopback: Type.Optional(
            Type.Object({}, { description: 'The loopback settings of the interface.' }),
          ),
          bidirectionalForwardingDetection: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({ description: 'Whether BFD is enabled on the L3 interface.' }),
                ),
                intervalInterface: Type.Optional(
                  Type.Object(
                    {
                      msecs: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'BFD transmit interval in milliseconds.' }),
                          Type.Null(),
                        ]),
                      ),
                      minRx: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description: 'Minimum BFD receive interval in milliseconds.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      multiplier: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'BFD detection multiplier.' }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { description: 'BFD interval configuration for the L3 interface.' },
                  ),
                ),
              },
              { description: 'BFD configuration for the L3 interface.' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    tbValidator('param', Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    tbValidator('param', Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    tbValidator('param', Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          dhcpMode: Type.Optional(
            Type.Union(
              [Type.Literal('dhcpDisabled'), Type.Literal('dhcpRelay'), Type.Literal('dhcpServer')],
              {
                description:
                  "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
              },
            ),
          ),
          dhcpRelayServerIps: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
            }),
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
                  "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
              },
            ),
          ),
          dnsNameserversOption: Type.Optional(
            Type.Union(
              [Type.Literal('custom'), Type.Literal('googlePublicDns'), Type.Literal('openDns')],
              {
                description:
                  "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
              },
            ),
          ),
          dnsCustomNameservers: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "The DHCP name server IPs when DHCP name server option is\n        'custom'",
            }),
          ),
          bootOptionsEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
            }),
          ),
          bootNextServer: Type.Optional(
            Type.String({
              description:
                'The PXE boot server IP for the DHCP server running on the switch interface',
            }),
          ),
          bootFileName: Type.Optional(
            Type.String({
              description:
                'The PXE boot server filename for the DHCP server running on the switch interface',
            }),
          ),
          dhcpOptions: Type.Optional(
            Type.Array(
              Type.Object({
                code: Type.String({
                  description:
                    'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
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
                      "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
                  },
                ),
                value: Type.String({ description: 'The value of the DHCP option' }),
              }),
              {
                description:
                  'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
              },
            ),
          ),
          reservedIpRanges: Type.Optional(
            Type.Array(
              Type.Object({
                start: Type.String({
                  description: 'The starting IP address of the reserved IP range',
                }),
                end: Type.String({ description: 'The ending IP address of the reserved IP range' }),
                comment: Type.Optional(
                  Type.String({ description: 'The comment for the reserved IP range' }),
                ),
              }),
              {
                description:
                  'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
              },
            ),
          ),
          fixedIpAssignments: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({
                  description: 'The name of the client which has fixed IP address',
                }),
                mac: Type.String({
                  description: 'The MAC address of the client which has fixed IP address',
                }),
                ip: Type.String({
                  description:
                    'The IP address of the client which has fixed IP address assigned to it',
                }),
              }),
              {
                description:
                  'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
              },
            ),
          ),
          dhcpDefaultRouterIps: Type.Optional(
            Type.String({
              description:
                'The DHCP default router IPs for the DHCP server running on the switch interface',
            }),
          ),
          dhcpDomainName: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The DHCP domain name for the DHCP server running on the switch interface',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/staticRoutes',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'Name or description for layer 3 static route' }),
          ),
          subnet: Type.String({
            description:
              'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
          }),
          nextHopIp: Type.String({
            description:
              'IP address of the next hop device to which the device sends its traffic for the subnet',
          }),
          advertiseViaOspfEnabled: Type.Optional(
            Type.Boolean({ description: 'Option to advertise static route via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Type.Optional(
            Type.Boolean({ description: 'Option to prefer static route over OSPF routes' }),
          ),
          vrf: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(
                  Type.String({ description: 'The name of the VRF this static route belongs to' }),
                ),
                leakRouteToDefaultVrf: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not next-hop IP is reachable via default VRF',
                  }),
                ),
              },
              { description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    tbValidator('param', Type.Object({ serial: Type.String(), staticRouteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    tbValidator('param', Type.Object({ serial: Type.String(), staticRouteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'Name or description for layer 3 static route' }),
          ),
          subnet: Type.Optional(
            Type.String({
              description:
                'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
            }),
          ),
          nextHopIp: Type.Optional(
            Type.String({
              description:
                'IP address of the next hop device to which the device sends its traffic for the subnet',
            }),
          ),
          managementNextHop: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional fallback IP address for management traffic' }),
              Type.Null(),
            ]),
          ),
          advertiseViaOspfEnabled: Type.Optional(
            Type.Boolean({ description: 'Option to advertise static route via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Type.Optional(
            Type.Boolean({ description: 'Option to prefer static route over OSPF routes' }),
          ),
          vrf: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(
                  Type.String({ description: 'The name of the VRF this static route belongs to' }),
                ),
                leakRouteToDefaultVrf: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not next-hop IP is reachable via default VRF',
                  }),
                ),
              },
              { description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    tbValidator('param', Type.Object({ serial: Type.String(), staticRouteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/warmSpare',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/warmSpare',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Boolean({ description: 'Enable or disable warm spare for a switch' }),
          spareSerial: Type.Optional(
            Type.String({ description: 'Serial number of the warm spare switch' }),
          ),
        },
        { examples: [{ enabled: true, spareSerial: 'Q234-ABCD-0002' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/alternateManagementInterface/ipv6',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          addresses: Type.Optional(
            Type.Array(
              Type.Object({
                protocol: Type.Optional(
                  Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')], {
                    description: 'The IP protocol used for the address',
                  }),
                ),
                assignmentMode: Type.Optional(
                  Type.Union([Type.Literal('dynamic'), Type.Literal('static')], {
                    description: 'The type of address assignment. Either static or dynamic.',
                  }),
                ),
                address: Type.Optional(
                  Type.String({
                    description: 'The IP address configured for the alternate management interface',
                  }),
                ),
                gateway: Type.Optional(
                  Type.String({
                    description:
                      'The gateway address configured for the alternate managment interface',
                  }),
                ),
                prefix: Type.Optional(
                  Type.String({
                    description:
                      'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
                  }),
                ),
                nameservers: Type.Optional(
                  Type.Object(
                    {
                      addresses: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                        }),
                      ),
                    },
                    { description: 'The DNS servers settings for this address.' },
                  ),
                ),
              }),
              { description: 'configured alternate management interface addresses' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/bluetooth/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          uuid: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
              }),
              Type.Null(),
            ]),
          ),
          major: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
              }),
              Type.Null(),
            ]),
          ),
          minor: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
              }),
              Type.Null(),
            ]),
          ),
        },
        { examples: [{ uuid: '00000000-0000-0000-0000-000000000000', major: 13, minor: 125 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/connectionStats',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(
          Type.Union([Type.Literal('2.4'), Type.Literal('5'), Type.Literal('6')]),
        ),
        ssid: Type.Optional(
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
        apTag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/electronicShelfLabel',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/electronicShelfLabel',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          channel: Type.Optional(
            Type.String({
              description:
                "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
            }),
          ),
          enabled: Type.Optional(
            Type.Boolean({ description: 'Turn ESL features on and off for this device' }),
          ),
        },
        { examples: [{ channel: '1', enabled: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/latencyStats',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band: Type.Optional(
          Type.Union([Type.Literal('2.4'), Type.Literal('5'), Type.Literal('6')]),
        ),
        ssid: Type.Optional(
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
        apTag: Type.Optional(Type.String()),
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
        fields: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/overrides',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/overrides',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rfProfile: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
              },
            ),
          ),
          radios: Type.Optional(
            Type.Array(
              Type.Object({
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'Enable radio. Setting to false will set tx power to -1.',
                  }),
                ),
                index: Type.String({ description: 'Indicates which radio to override' }),
                channel: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Sets a radio override channel. Can be null to use auto channel.',
                    }),
                    Type.Null(),
                  ]),
                ),
                targetPower: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Set a radio override target power (dBm). Can be null to use auto power range.',
                    }),
                    Type.Null(),
                  ]),
                ),
                channelWidth: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Set a radio override channel width. Can be null to use auto channel width.',
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
              {
                description:
                  "Radio overrides. If omitted, existing per-radio override settings remain unchanged. If provided, only the radios included in the array are updated; the array does not replace the device's full existing set of radio overrides. Read-only response fields for each radio, such as 'band', may be included in the request body and are ignored.",
              },
            ),
          ),
        },
        {
          examples: [
            {
              rfProfile: { id: '1234' },
              radios: [
                { enabled: true, index: '1', channel: 149, targetPower: 15, channelWidth: 20 },
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rfProfileId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
              }),
              Type.Null(),
            ]),
          ),
          twoFourGhzSettings: Type.Optional(
            Type.Object(
              {
                channel: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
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
                      ],
                      {
                        description:
                          "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                targetPower: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Manual radio settings for 2.4 GHz.' },
            ),
          ),
          fiveGhzSettings: Type.Optional(
            Type.Object(
              {
                channel: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal(36),
                        Type.Literal(40),
                        Type.Literal(44),
                        Type.Literal(48),
                        Type.Literal(52),
                        Type.Literal(56),
                        Type.Literal(60),
                        Type.Literal(64),
                        Type.Literal(100),
                        Type.Literal(104),
                        Type.Literal(108),
                        Type.Literal(112),
                        Type.Literal(116),
                        Type.Literal(120),
                        Type.Literal(124),
                        Type.Literal(128),
                        Type.Literal(132),
                        Type.Literal(136),
                        Type.Literal(140),
                        Type.Literal(144),
                        Type.Literal(149),
                        Type.Literal(153),
                        Type.Literal(157),
                        Type.Literal(161),
                        Type.Literal(165),
                        Type.Literal(169),
                        Type.Literal(173),
                        Type.Literal(177),
                      ],
                      {
                        description:
                          "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                channelWidth: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal(0),
                        Type.Literal(20),
                        Type.Literal(40),
                        Type.Literal(80),
                        Type.Literal(160),
                      ],
                      {
                        description:
                          "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                targetPower: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Manual radio settings for 5 GHz.' },
            ),
          ),
        },
        {
          examples: [
            {
              rfProfileId: '1234',
              twoFourGhzSettings: { channel: 11, targetPower: 21 },
              fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/status',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/wireless/zigbee/enrollments',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/zigbee/enrollments/:enrollmentId',
    tbValidator('param', Type.Object({ serial: Type.String(), enrollmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
