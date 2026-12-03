import { t, type UnwrapSchema } from 'elysia'

export const DevicesModel = {
  getDeviceParams: t.Object({ serial: t.String() }),
  getDeviceResponse200: t.Object({
    name: t.Optional(t.String({ description: 'Name of the device' })),
    lat: t.Optional(t.Number({ format: 'float', description: 'Latitude of the device' })),
    lng: t.Optional(t.Number({ format: 'float', description: 'Longitude of the device' })),
    address: t.Optional(t.String({ description: 'Physical address of the device' })),
    notes: t.Optional(t.String({ description: 'Notes for the device, limited to 255 characters' })),
    tags: t.Optional(t.Array(t.String(), { description: 'List of tags assigned to the device' })),
    networkId: t.Optional(t.String({ description: 'ID of the network the device belongs to' })),
    serial: t.Optional(t.String({ description: 'Serial number of the device' })),
    model: t.Optional(t.String({ description: 'Model of the device' })),
    mac: t.Optional(t.String({ description: 'MAC address of the device' })),
    lanIp: t.Optional(t.String({ description: 'LAN IP address of the device' })),
    firmware: t.Optional(t.String({ description: 'Firmware version of the device' })),
    floorPlanId: t.Optional(
      t.Union([
        t.String({
          description:
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        }),
        t.Null(),
      ]),
    ),
    url: t.Optional(t.String({ description: 'URL link to the device in the Meraki Dashboard' })),
    details: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'Additional property name' })),
          value: t.Optional(t.String({ description: 'Additional property value' })),
        }),
        { description: 'Additional device information' },
      ),
    ),
    beaconIdParams: t.Optional(
      t.Object(
        {
          uuid: t.Optional(
            t.String({ description: 'The UUID to be used in the beacon identifier' }),
          ),
          major: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The major number to be used in the beacon identifier',
            }),
          ),
          minor: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The minor number to be used in the beacon identifier',
            }),
          ),
        },
        { description: 'Beacon Id parameters with an identifier and major and minor versions' },
      ),
    ),
  }),
  updateDeviceParams: t.Object({ serial: t.String() }),
  updateDeviceBody: t.Object(
    {
      name: t.Optional(t.Union([t.String({ description: 'The name of a device' }), t.Null()])),
      tags: t.Optional(t.Array(t.String(), { description: 'The list of tags of a device' })),
      lat: t.Optional(t.Number({ format: 'float', description: 'The latitude of a device' })),
      lng: t.Optional(t.Number({ format: 'float', description: 'The longitude of a device' })),
      address: t.Optional(
        t.Union([t.String({ description: 'The address of a device' }), t.Null()]),
      ),
      notes: t.Optional(
        t.Union([
          t.String({ description: 'The notes for the device. String. Limited to 255 characters.' }),
          t.Null(),
        ]),
      ),
      moveMapMarker: t.Optional(
        t.Boolean({
          description:
            'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
        }),
      ),
      switchProfileId: t.Optional(
        t.Union([
          t.String({
            description:
              "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
          }),
          t.Null(),
        ]),
      ),
      floorPlanId: t.Optional(
        t.Union([
          t.String({
            description:
              'The floor plan to associate to this device. null disassociates the device from the floorplan.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      example: {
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
    },
  ),
  updateDeviceResponse200: t.Object({
    name: t.Optional(t.String({ description: 'Name of the device' })),
    lat: t.Optional(t.Number({ format: 'float', description: 'Latitude of the device' })),
    lng: t.Optional(t.Number({ format: 'float', description: 'Longitude of the device' })),
    address: t.Optional(t.String({ description: 'Physical address of the device' })),
    notes: t.Optional(t.String({ description: 'Notes for the device, limited to 255 characters' })),
    tags: t.Optional(t.Array(t.String(), { description: 'List of tags assigned to the device' })),
    networkId: t.Optional(t.String({ description: 'ID of the network the device belongs to' })),
    serial: t.Optional(t.String({ description: 'Serial number of the device' })),
    model: t.Optional(t.String({ description: 'Model of the device' })),
    mac: t.Optional(t.String({ description: 'MAC address of the device' })),
    lanIp: t.Optional(t.String({ description: 'LAN IP address of the device' })),
    firmware: t.Optional(t.String({ description: 'Firmware version of the device' })),
    floorPlanId: t.Optional(
      t.Union([
        t.String({
          description:
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        }),
        t.Null(),
      ]),
    ),
    url: t.Optional(t.String({ description: 'URL link to the device in the Meraki Dashboard' })),
    details: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'Additional property name' })),
          value: t.Optional(t.String({ description: 'Additional property value' })),
        }),
        { description: 'Additional device information' },
      ),
    ),
    beaconIdParams: t.Optional(
      t.Object(
        {
          uuid: t.Optional(
            t.String({ description: 'The UUID to be used in the beacon identifier' }),
          ),
          major: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The major number to be used in the beacon identifier',
            }),
          ),
          minor: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The minor number to be used in the beacon identifier',
            }),
          ),
        },
        { description: 'Beacon Id parameters with an identifier and major and minor versions' },
      ),
    ),
  }),
  getDeviceApplianceDhcpSubnetsParams: t.Object({ serial: t.String() }),
  getDeviceApplianceDhcpSubnetsResponse200: t.Array(
    t.Object({
      subnet: t.Optional(t.String({ description: 'Subnet' })),
      vlanId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'VLAN ID' })),
      usedCount: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Count of used IP addresses in subnet',
        }),
      ),
      freeCount: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Count of free IP addresses in subnet',
        }),
      ),
    }),
  ),
  createDeviceApplianceInterfacesPortsUpdateParams: t.Object({ serial: t.String() }),
  createDeviceApplianceInterfacesPortsUpdateBody: t.Object(
    {
      interface: t.Optional(
        t.Object(
          {
            slot: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The slot number for the port',
                }),
                t.Null(),
              ]),
            ),
            subslot: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The subslot number for the port',
                }),
                t.Null(),
              ]),
            ),
            number: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'The leaf port number' }),
            ),
          },
          { description: 'The interface tuple used to identify the port' },
        ),
      ),
      enabled: t.Optional(t.Boolean({ description: 'Indicates whether the port is enabled' })),
      personality: t.Optional(
        t.Object(
          {
            mode: t.UnionEnum(['lan', 'wan'], {
              description: "The type of interface, 'wan' or 'lan', the port is configured as",
              default: undefined,
            }),
            layer: t.Optional(
              t.Object(
                {
                  mode: t.Optional(
                    t.UnionEnum([2, 3], {
                      description: 'The layer at which the port operates',
                      default: undefined,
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
      uplink: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.Union([
                t.UnionEnum(['cellular', 'ethernet'], {
                  description: 'Describes the uplink device',
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
          },
          { description: "The port's settings when in WAN mode" },
        ),
      ),
      downlink: t.Optional(
        t.Object(
          {
            mode: t.Optional(
              t.UnionEnum(['access', 'trunk'], {
                description: "Indicates whether the port is in 'trunk' or 'access' mode",
                default: undefined,
              }),
            ),
            sgt: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          'Adaptive policy group ID that all traffic originating from this port is assigned to',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Security Group Tag settings for this port' },
              ),
            ),
            access: t.Optional(
              t.Object(
                {
                  vlan: t.Optional(
                    t.String({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    }),
                  ),
                  policy: t.Optional(
                    t.Object(
                      {
                        type: t.Optional(
                          t.Union([
                            t.UnionEnum(
                              ['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'],
                              {
                                description:
                                  "The access policy that will be enforced by the 'access' VLAN",
                                default: undefined,
                              },
                            ),
                            t.Null(),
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
            trunk: t.Optional(
              t.Object(
                {
                  nativeVlan: t.Optional(
                    t.String({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    }),
                  ),
                  allowedVlans: t.Optional(
                    t.Array(t.String(), {
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    }),
                  ),
                  sgt: t.Optional(
                    t.Object(
                      {
                        enabled: t.Optional(
                          t.Boolean({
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
      profile: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: "The optional LAN port's profile which it inherits from" },
        ),
      ),
    },
    {
      example: {
        interface: { slot: 1, subslot: 2, number: 3 },
        enabled: true,
        personality: { mode: 'wan', layer: { mode: 3 } },
        uplink: { type: 'ethernet' },
        downlink: {
          mode: 'access',
          sgt: { id: '1234' },
          access: { vlan: '1', policy: { type: '802.1X' } },
          trunk: { nativeVlan: '2', allowedVlans: ['2', '3', '4', '5'], sgt: { enabled: false } },
        },
        profile: { id: '99' },
      },
    },
  ),
  createDeviceApplianceInterfacesPortsUpdateResponse200: t.Object({
    number: t.Optional(t.String({ description: "A port's identifier as labeled on the device" })),
    interface: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ description: 'The full interface identifier for this port' }),
          ),
          slot: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'The slot for this port' }),
              t.Null(),
            ]),
          ),
          subslot: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'The subslot for this port' }),
              t.Null(),
            ]),
          ),
          number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The leaf interface number for this port',
            }),
          ),
        },
        { description: 'The structured interface identifier for this port' },
      ),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Indicates whether the port is enabled' })),
    name: t.Optional(t.String({ description: 'The name of the interface the port is mapped to' })),
    personality: t.Optional(
      t.Object(
        {
          mode: t.Optional(
            t.UnionEnum(['lan', 'wan'], {
              description: "The type of interface, 'wan' or 'lan', the port is configured as",
              default: undefined,
            }),
          ),
          isFlexible: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the port interface type can convert between WAN and LAN',
            }),
          ),
          layer: t.Optional(
            t.Object(
              {
                mode: t.Optional(
                  t.UnionEnum([2, 3], {
                    description: 'The layer at which the port operates',
                    default: undefined,
                  }),
                ),
                isFlexible: t.Optional(
                  t.Boolean({ description: 'Whether the layer mode is mutable' }),
                ),
              },
              { description: "Describes the port's layer configurability" },
            ),
          ),
        },
        { description: "Describes the port's configurability" },
      ),
    ),
    uplink: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.UnionEnum(['cellular', 'ethernet'], {
              description: 'Describes the uplink device',
              default: undefined,
            }),
          ),
          primary: t.Optional(
            t.Boolean({
              description:
                "Indicates whether the uplink has the highest priority among the device's WAN ports",
            }),
          ),
        },
        { description: "The port's settings when in WAN mode" },
      ),
    ),
    downlink: t.Optional(
      t.Object(
        {
          mode: t.Optional(
            t.String({ description: "Indicates whether the port is in 'trunk' or 'access' mode" }),
          ),
          sgt: t.Optional(
            t.Object(
              {
                id: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'Security Group Tag settings for this port' },
            ),
          ),
          access: t.Optional(
            t.Object(
              {
                vlan: t.Optional(
                  t.String({
                    description:
                      "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                  }),
                ),
                policy: t.Optional(
                  t.Object(
                    {
                      type: t.Optional(
                        t.Union([
                          t.UnionEnum(
                            ['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'],
                            {
                              description:
                                "The access policy that will be enforced by the 'access' VLAN",
                              default: undefined,
                            },
                          ),
                          t.Null(),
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
          trunk: t.Optional(
            t.Object(
              {
                nativeVlan: t.Optional(
                  t.String({
                    description:
                      'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                  }),
                ),
                allowedVlans: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                  }),
                ),
                sgt: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({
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
    profile: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.Union([
              t.String({
                description:
                  'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: "The optional LAN port's profile which it inherits from" },
      ),
    ),
  }),
  updateDeviceApplianceInterfacesPortParams: t.Object({ serial: t.String(), number: t.String() }),
  updateDeviceApplianceInterfacesPortBody: t.Object(
    {
      enabled: t.Optional(t.Boolean({ description: 'Indicates whether the port is enabled' })),
      personality: t.Optional(
        t.Object(
          {
            mode: t.UnionEnum(['lan', 'wan'], {
              description: "The type of interface, 'wan' or 'lan', the port is configured as",
              default: undefined,
            }),
            layer: t.Optional(
              t.Object(
                {
                  mode: t.Optional(
                    t.UnionEnum([2, 3], {
                      description: 'The layer at which the port operates',
                      default: undefined,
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
      uplink: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.Union([
                t.UnionEnum(['cellular', 'ethernet'], {
                  description: 'Describes the uplink device',
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
          },
          { description: "The port's settings when in WAN mode" },
        ),
      ),
      downlink: t.Optional(
        t.Object(
          {
            mode: t.Optional(
              t.UnionEnum(['access', 'trunk'], {
                description: "Indicates whether the port is in 'trunk' or 'access' mode",
                default: undefined,
              }),
            ),
            sgt: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          'Adaptive policy group ID that all traffic originating from this port is assigned to',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Security Group Tag settings for this port' },
              ),
            ),
            access: t.Optional(
              t.Object(
                {
                  vlan: t.Optional(
                    t.String({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    }),
                  ),
                  policy: t.Optional(
                    t.Object(
                      {
                        type: t.Optional(
                          t.Union([
                            t.UnionEnum(
                              ['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'],
                              {
                                description:
                                  "The access policy that will be enforced by the 'access' VLAN",
                                default: undefined,
                              },
                            ),
                            t.Null(),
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
            trunk: t.Optional(
              t.Object(
                {
                  nativeVlan: t.Optional(
                    t.String({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    }),
                  ),
                  allowedVlans: t.Optional(
                    t.Array(t.String(), {
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    }),
                  ),
                  sgt: t.Optional(
                    t.Object(
                      {
                        enabled: t.Optional(
                          t.Boolean({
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
      profile: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: "The optional LAN port's profile which it inherits from" },
        ),
      ),
    },
    {
      example: {
        enabled: true,
        personality: { mode: 'wan', layer: { mode: 3 } },
        uplink: { type: 'ethernet' },
        downlink: {
          mode: 'access',
          sgt: { id: '1234' },
          access: { vlan: '1', policy: { type: '802.1X' } },
          trunk: { nativeVlan: '2', allowedVlans: ['2', '3', '4', '5'], sgt: { enabled: false } },
        },
        profile: { id: '99' },
      },
    },
  ),
  updateDeviceApplianceInterfacesPortResponse200: t.Object({
    number: t.Optional(t.String({ description: "A port's identifier as labeled on the device" })),
    interface: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ description: 'The full interface identifier for this port' }),
          ),
          slot: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'The slot for this port' }),
              t.Null(),
            ]),
          ),
          subslot: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'The subslot for this port' }),
              t.Null(),
            ]),
          ),
          number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The leaf interface number for this port',
            }),
          ),
        },
        { description: 'The structured interface identifier for this port' },
      ),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Indicates whether the port is enabled' })),
    name: t.Optional(t.String({ description: 'The name of the interface the port is mapped to' })),
    personality: t.Optional(
      t.Object(
        {
          mode: t.Optional(
            t.UnionEnum(['lan', 'wan'], {
              description: "The type of interface, 'wan' or 'lan', the port is configured as",
              default: undefined,
            }),
          ),
          isFlexible: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the port interface type can convert between WAN and LAN',
            }),
          ),
          layer: t.Optional(
            t.Object(
              {
                mode: t.Optional(
                  t.UnionEnum([2, 3], {
                    description: 'The layer at which the port operates',
                    default: undefined,
                  }),
                ),
                isFlexible: t.Optional(
                  t.Boolean({ description: 'Whether the layer mode is mutable' }),
                ),
              },
              { description: "Describes the port's layer configurability" },
            ),
          ),
        },
        { description: "Describes the port's configurability" },
      ),
    ),
    uplink: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.UnionEnum(['cellular', 'ethernet'], {
              description: 'Describes the uplink device',
              default: undefined,
            }),
          ),
          primary: t.Optional(
            t.Boolean({
              description:
                "Indicates whether the uplink has the highest priority among the device's WAN ports",
            }),
          ),
        },
        { description: "The port's settings when in WAN mode" },
      ),
    ),
    downlink: t.Optional(
      t.Object(
        {
          mode: t.Optional(
            t.String({ description: "Indicates whether the port is in 'trunk' or 'access' mode" }),
          ),
          sgt: t.Optional(
            t.Object(
              {
                id: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'Security Group Tag settings for this port' },
            ),
          ),
          access: t.Optional(
            t.Object(
              {
                vlan: t.Optional(
                  t.String({
                    description:
                      "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                  }),
                ),
                policy: t.Optional(
                  t.Object(
                    {
                      type: t.Optional(
                        t.Union([
                          t.UnionEnum(
                            ['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'],
                            {
                              description:
                                "The access policy that will be enforced by the 'access' VLAN",
                              default: undefined,
                            },
                          ),
                          t.Null(),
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
          trunk: t.Optional(
            t.Object(
              {
                nativeVlan: t.Optional(
                  t.String({
                    description:
                      'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                  }),
                ),
                allowedVlans: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                  }),
                ),
                sgt: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({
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
    profile: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.Union([
              t.String({
                description:
                  'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: "The optional LAN port's profile which it inherits from" },
      ),
    ),
  }),
  getDeviceAppliancePerformanceParams: t.Object({ serial: t.String() }),
  getDeviceAppliancePerformanceQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', minimum: 1800, maximum: 1209600 })),
  }),
  getDeviceAppliancePerformanceResponse200: t.Object({
    perfScore: t.Optional(t.Number({ format: 'float', description: 'Utilization for the device' })),
  }),
  getDeviceAppliancePrefixesDelegatedParams: t.Object({ serial: t.String() }),
  getDeviceAppliancePrefixesDelegatedResponse200: t.Array(
    t.Object({
      origin: t.Optional(
        t.Object(
          { interface: t.String({ description: 'Uplink interface for this delegated prefix.' }) },
          { description: 'Origin details for the delegated prefix.' },
        ),
      ),
      prefix: t.String({ description: 'Delegated IPv6 prefix in CIDR notation.' }),
      counts: t.Optional(
        t.Object(
          {
            assigned: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of assigned VLAN prefixes.',
            }),
            available: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of available VLAN prefixes.',
            }),
          },
          { description: 'Usage counters for the delegated prefix.' },
        ),
      ),
      method: t.UnionEnum(['auto', 'manual'], {
        description: 'Delegation method.',
        default: undefined,
      }),
      staticDelegatedPrefixId: t.Optional(
        t.String({ description: 'Static delegated prefix id. Present when method is manual.' }),
      ),
      description: t.Optional(
        t.String({ description: 'Description for a manual delegated prefix.' }),
      ),
      isPreferred: t.Boolean({ description: 'Whether this delegated prefix is preferred.' }),
      expiresAt: t.Optional(
        t.Union([t.Date({ description: 'Expiration time of the delegated prefix.' }), t.Null()]),
      ),
    }),
  ),
  getDeviceAppliancePrefixesDelegatedVlanAssignmentsParams: t.Object({ serial: t.String() }),
  getDeviceAppliancePrefixesDelegatedVlanAssignmentsResponse200: t.Array(
    t.Object({
      vlan: t.Optional(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991, description: 'VLAN id.' }),
            name: t.String({ description: 'VLAN name.' }),
          },
          { description: 'VLAN details for the prefix assignment.' },
        ),
      ),
      origin: t.Optional(
        t.Object(
          {
            interface: t.String({ description: 'Uplink interface origin.' }),
            prefix: t.Optional(
              t.Union([t.String({ description: 'Delegated origin prefix.' }), t.Null()]),
            ),
          },
          { description: 'Delegated prefix origin for this VLAN assignment.' },
        ),
      ),
      status: t.UnionEnum(['Active', 'Expiring soon', 'Not assigned'], {
        description: 'Current assignment status.',
        default: undefined,
      }),
      ipv6: t.Optional(
        t.Object(
          {
            prefix: t.Optional(
              t.Union([t.String({ description: 'Assigned IPv6 subnet prefix.' }), t.Null()]),
            ),
            address: t.String({ description: 'IPv6 address assigned to the MX on the VLAN.' }),
            linkLocal: t.Optional(
              t.Object(
                {
                  address: t.Optional(
                    t.Union([t.String({ description: 'Link-local address.' }), t.Null()]),
                  ),
                },
                { description: 'IPv6 link-local address.' },
              ),
            ),
            solicitedNodeMulticast: t.Optional(
              t.Object(
                {
                  address: t.Optional(
                    t.Union([
                      t.String({ description: 'Solicited-node multicast address.' }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'IPv6 solicited-node multicast address.' },
              ),
            ),
          },
          { description: 'IPv6 assignment details for the VLAN.' },
        ),
      ),
    }),
  ),
  getDeviceApplianceRadioSettingsParams: t.Object({ serial: t.String() }),
  getDeviceApplianceRadioSettingsResponse200: t.Object({
    serial: t.Optional(t.String({ description: 'The device serial' })),
    rfProfileId: t.Optional(t.String({ description: 'RF Profile ID' })),
    twoFourGhzSettings: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], {
              description: 'Manual channel for 2.4 GHz',
              default: undefined,
            }),
          ),
          targetPower: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Manual target power for 2.4 GHz',
            }),
          ),
        },
        { description: 'Manual radio settings for 2.4 GHz' },
      ),
    ),
    fiveGhzSettings: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum(
              [
                36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
              ],
              { description: 'Manual channel for 5 GHz', default: undefined },
            ),
          ),
          channelWidth: t.Optional(
            t.UnionEnum([0, 20, 40, 80, 160], {
              description: 'Manual channel width for 5 GHz',
              default: undefined,
            }),
          ),
          targetPower: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Manual target power for 5 GHz' }),
          ),
        },
        { description: 'Manual radio settings for 5 GHz' },
      ),
    ),
  }),
  updateDeviceApplianceRadioSettingsParams: t.Object({ serial: t.String() }),
  updateDeviceApplianceRadioSettingsBody: t.Object(
    {
      rfProfileId: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
          }),
          t.Null(),
        ]),
      ),
      twoFourGhzSettings: t.Optional(
        t.Object(
          {
            channel: t.Optional(
              t.Union([
                t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], {
                  description:
                    "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            targetPower: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Manual radio settings for 2.4 GHz.' },
        ),
      ),
      fiveGhzSettings: t.Optional(
        t.Object(
          {
            channel: t.Optional(
              t.Union([
                t.UnionEnum(
                  [
                    36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                    136, 140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                  ],
                  {
                    description:
                      "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                    default: undefined,
                  },
                ),
                t.Null(),
              ]),
            ),
            channelWidth: t.Optional(
              t.Union([
                t.UnionEnum([0, 20, 40, 80, 160], {
                  description:
                    "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            targetPower: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Manual radio settings for 5 GHz.' },
        ),
      ),
    },
    {
      example: {
        rfProfileId: '1234',
        twoFourGhzSettings: { channel: 11, targetPower: 21 },
        fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
      },
    },
  ),
  updateDeviceApplianceRadioSettingsResponse200: t.Object({
    serial: t.Optional(t.String({ description: 'The device serial' })),
    rfProfileId: t.Optional(t.String({ description: 'RF Profile ID' })),
    twoFourGhzSettings: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], {
              description: 'Manual channel for 2.4 GHz',
              default: undefined,
            }),
          ),
          targetPower: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Manual target power for 2.4 GHz',
            }),
          ),
        },
        { description: 'Manual radio settings for 2.4 GHz' },
      ),
    ),
    fiveGhzSettings: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum(
              [
                36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
              ],
              { description: 'Manual channel for 5 GHz', default: undefined },
            ),
          ),
          channelWidth: t.Optional(
            t.UnionEnum([0, 20, 40, 80, 160], {
              description: 'Manual channel width for 5 GHz',
              default: undefined,
            }),
          ),
          targetPower: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Manual target power for 5 GHz' }),
          ),
        },
        { description: 'Manual radio settings for 5 GHz' },
      ),
    ),
  }),
  getDeviceApplianceUplinksSettingsParams: t.Object({ serial: t.String() }),
  getDeviceApplianceUplinksSettingsResponse200: t.Object({
    interfaces: t.Optional(
      t.Object(
        {
          wan1: t.Optional(
            t.Object(
              {
                enabled: t.Optional(t.Boolean({ description: 'Enable or disable the interface.' })),
                vlanTagging: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({ description: 'Whether VLAN tagging is enabled.' }),
                      ),
                      vlanId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    },
                    { description: 'VLAN tagging settings.' },
                  ),
                ),
                svis: t.Optional(
                  t.Object(
                    {
                      ipv4: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({ description: 'Gateway IP address when in static mode.' }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
                                      description:
                                        'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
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
                      ipv6: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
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
                pppoe: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(t.Boolean({ description: 'Whether PPPoE is enabled.' })),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({ description: 'Username for PPPoE authentication.' }),
                            ),
                          },
                          { description: 'Settings for PPPoE Authentication.' },
                        ),
                      ),
                    },
                    { description: 'Configuration options for PPPoE.' },
                  ),
                ),
                transition: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: t.Optional(
                        t.UnionEnum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'], {
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          default: undefined,
                        }),
                      ),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({
                                description: 'Username for IPoE transition authentication.',
                              }),
                            ),
                          },
                          { description: 'Settings for IPoE transition Authentication.' },
                        ),
                      ),
                      ipv4: t.Optional(
                        t.Object(
                          {
                            local: t.Optional(
                              t.Object(
                                {
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'Static IPv4 information used for host origination and NAT44 translation',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'Static IPv4 settings for the IPoE transition.' },
                              ),
                            ),
                          },
                          { description: 'IPv4 specific settings for the IPoE transition.' },
                        ),
                      ),
                      ipv6: t.Optional(
                        t.Object(
                          {
                            borderRelay: t.Optional(
                              t.Object(
                                {
                                  mode: t.Optional(
                                    t.String({
                                      description:
                                        'Mode selection for the border relay for the IPoE transition.',
                                    }),
                                  ),
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'CIDR for the border relay for the IPoE transition authentication.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Settings for the border relay for the  IPoE transition Authentication.',
                                },
                              ),
                            ),
                            interfaceId: t.Optional(
                              t.Union([
                                t.String({
                                  description:
                                    'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'IPv6 specific settings for the IPoE transition.' },
                        ),
                      ),
                      isp: t.Optional(
                        t.Object(
                          {
                            name: t.Optional(
                              t.String({ description: 'ISP name for the IPoE transition.' }),
                            ),
                          },
                          { description: 'ISP selection for the  IPoE transition.' },
                        ),
                      ),
                      map: t.Optional(
                        t.Object(
                          {
                            rules: t.Optional(
                              t.Object(
                                {
                                  source: t.Optional(
                                    t.Union([
                                      t.UnionEnum(['DHCPv6', 'HTTPS', 'manual'], {
                                        description: 'How MAP rules are obtained.',
                                        default: undefined,
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  entries: t.Optional(
                                    t.Array(
                                      t.Object({
                                        ipv6: t.Optional(
                                          t.Object(
                                            {
                                              prefix: t.Optional(
                                                t.Object(
                                                  {
                                                    address: t.Optional(
                                                      t.String({
                                                        description:
                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                      }),
                                                    ),
                                                    length: t.Optional(
                                                      t.Integer({
                                                        minimum: 0,
                                                        maximum: 128,
                                                        description: 'IPv6 prefix length (0-128).',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { description: 'IPv6 settings used by the MAP rule.' },
                                          ),
                                        ),
                                        ipv4: t.Optional(
                                          t.Object(
                                            {
                                              prefix: t.Optional(
                                                t.Object(
                                                  {
                                                    address: t.Optional(
                                                      t.String({
                                                        description:
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                      }),
                                                    ),
                                                    length: t.Optional(
                                                      t.Integer({
                                                        minimum: 0,
                                                        maximum: 32,
                                                        description: 'IPv4 prefix length (0-32).',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { description: 'IPv4 settings used by the MAP rule.' },
                                          ),
                                        ),
                                        borderRelay: t.Optional(
                                          t.Object(
                                            {
                                              address: t.Optional(
                                                t.Union([
                                                  t.String({
                                                    description:
                                                      'IPv6 border relay address for MAP-E.',
                                                  }),
                                                  t.Null(),
                                                ]),
                                              ),
                                              prefix: t.Optional(
                                                t.Union([
                                                  t.String({
                                                    description:
                                                      'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                  }),
                                                  t.Null(),
                                                ]),
                                              ),
                                            },
                                            { description: 'MAP border relay address or prefix.' },
                                          ),
                                        ),
                                        eaBitLength: t.Optional(
                                          t.Integer({
                                            minimum: 0,
                                            maximum: 48,
                                            description: 'Embedded address bit length (0-48).',
                                          }),
                                        ),
                                        psIdOffset: t.Optional(
                                          t.Integer({
                                            minimum: 0,
                                            maximum: 15,
                                            description: 'PSID offset (0-15).',
                                          }),
                                        ),
                                      }),
                                      { maxItems: 1, description: 'Manual MAP rules.' },
                                    ),
                                  ),
                                },
                                { description: 'MAP rule source and manual rule entries.' },
                              ),
                            ),
                            draft: t.Optional(
                              t.Object(
                                {
                                  enabled: t.Optional(
                                    t.Union([
                                      t.Boolean({
                                        description: 'Whether MAP-E draft mode is enabled.',
                                      }),
                                      t.Null(),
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
          wan2: t.Optional(
            t.Object(
              {
                enabled: t.Optional(t.Boolean({ description: 'Enable or disable the interface.' })),
                vlanTagging: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({ description: 'Whether VLAN tagging is enabled.' }),
                      ),
                      vlanId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    },
                    { description: 'VLAN tagging settings.' },
                  ),
                ),
                svis: t.Optional(
                  t.Object(
                    {
                      ipv4: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({ description: 'Gateway IP address when in static mode.' }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
                                      description:
                                        'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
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
                      ipv6: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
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
                pppoe: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(t.Boolean({ description: 'Whether PPPoE is enabled.' })),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({ description: 'Username for PPPoE authentication.' }),
                            ),
                          },
                          { description: 'Settings for PPPoE Authentication.' },
                        ),
                      ),
                    },
                    { description: 'Configuration options for PPPoE.' },
                  ),
                ),
                transition: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: t.Optional(
                        t.UnionEnum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'], {
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          default: undefined,
                        }),
                      ),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({
                                description: 'Username for IPoE transition authentication.',
                              }),
                            ),
                          },
                          { description: 'Settings for IPoE transition Authentication.' },
                        ),
                      ),
                      ipv4: t.Optional(
                        t.Object(
                          {
                            local: t.Optional(
                              t.Object(
                                {
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'Static IPv4 information used for host origination and NAT44 translation',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'Static IPv4 settings for the IPoE transition.' },
                              ),
                            ),
                          },
                          { description: 'IPv4 specific settings for the IPoE transition.' },
                        ),
                      ),
                      ipv6: t.Optional(
                        t.Object(
                          {
                            borderRelay: t.Optional(
                              t.Object(
                                {
                                  mode: t.Optional(
                                    t.String({
                                      description:
                                        'Mode selection for the border relay for the IPoE transition.',
                                    }),
                                  ),
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'CIDR for the border relay for the IPoE transition authentication.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Settings for the border relay for the  IPoE transition Authentication.',
                                },
                              ),
                            ),
                            interfaceId: t.Optional(
                              t.Union([
                                t.String({
                                  description:
                                    'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'IPv6 specific settings for the IPoE transition.' },
                        ),
                      ),
                      isp: t.Optional(
                        t.Object(
                          {
                            name: t.Optional(
                              t.String({ description: 'ISP name for the IPoE transition.' }),
                            ),
                          },
                          { description: 'ISP selection for the  IPoE transition.' },
                        ),
                      ),
                      map: t.Optional(
                        t.Object(
                          {
                            rules: t.Optional(
                              t.Object(
                                {
                                  source: t.Optional(
                                    t.Union([
                                      t.UnionEnum(['DHCPv6', 'HTTPS', 'manual'], {
                                        description: 'How MAP rules are obtained.',
                                        default: undefined,
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  entries: t.Optional(
                                    t.Array(
                                      t.Object({
                                        ipv6: t.Optional(
                                          t.Object(
                                            {
                                              prefix: t.Optional(
                                                t.Object(
                                                  {
                                                    address: t.Optional(
                                                      t.String({
                                                        description:
                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                      }),
                                                    ),
                                                    length: t.Optional(
                                                      t.Integer({
                                                        minimum: 0,
                                                        maximum: 128,
                                                        description: 'IPv6 prefix length (0-128).',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { description: 'IPv6 settings used by the MAP rule.' },
                                          ),
                                        ),
                                        ipv4: t.Optional(
                                          t.Object(
                                            {
                                              prefix: t.Optional(
                                                t.Object(
                                                  {
                                                    address: t.Optional(
                                                      t.String({
                                                        description:
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                      }),
                                                    ),
                                                    length: t.Optional(
                                                      t.Integer({
                                                        minimum: 0,
                                                        maximum: 32,
                                                        description: 'IPv4 prefix length (0-32).',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { description: 'IPv4 settings used by the MAP rule.' },
                                          ),
                                        ),
                                        borderRelay: t.Optional(
                                          t.Object(
                                            {
                                              address: t.Optional(
                                                t.Union([
                                                  t.String({
                                                    description:
                                                      'IPv6 border relay address for MAP-E.',
                                                  }),
                                                  t.Null(),
                                                ]),
                                              ),
                                              prefix: t.Optional(
                                                t.Union([
                                                  t.String({
                                                    description:
                                                      'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                  }),
                                                  t.Null(),
                                                ]),
                                              ),
                                            },
                                            { description: 'MAP border relay address or prefix.' },
                                          ),
                                        ),
                                        eaBitLength: t.Optional(
                                          t.Integer({
                                            minimum: 0,
                                            maximum: 48,
                                            description: 'Embedded address bit length (0-48).',
                                          }),
                                        ),
                                        psIdOffset: t.Optional(
                                          t.Integer({
                                            minimum: 0,
                                            maximum: 15,
                                            description: 'PSID offset (0-15).',
                                          }),
                                        ),
                                      }),
                                      { maxItems: 1, description: 'Manual MAP rules.' },
                                    ),
                                  ),
                                },
                                { description: 'MAP rule source and manual rule entries.' },
                              ),
                            ),
                            draft: t.Optional(
                              t.Object(
                                {
                                  enabled: t.Optional(
                                    t.Union([
                                      t.Boolean({
                                        description: 'Whether MAP-E draft mode is enabled.',
                                      }),
                                      t.Null(),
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
          additionalProperties: t.Object(
            {
              mtu: t.Optional(
                t.Object(
                  {
                    limit: t.Union([
                      t.Integer({
                        minimum: 1280,
                        maximum: 1500,
                        description:
                          'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                      }),
                      t.Null(),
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
    ),
  }),
  updateDeviceApplianceUplinksSettingsParams: t.Object({ serial: t.String() }),
  updateDeviceApplianceUplinksSettingsBody: t.Object(
    {
      interfaces: t.Object(
        {
          wan1: t.Optional(
            t.Object(
              {
                enabled: t.Optional(t.Boolean({ description: 'Enable or disable the interface.' })),
                vlanTagging: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({ description: 'Whether VLAN tagging is enabled.' }),
                      ),
                      vlanId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    },
                    { description: 'VLAN tagging settings.' },
                  ),
                ),
                svis: t.Optional(
                  t.Object(
                    {
                      ipv4: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({ description: 'Gateway IP address when in static mode.' }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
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
                      ipv6: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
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
                pppoe: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(t.Boolean({ description: 'Whether PPPoE is enabled.' })),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({ description: 'Username for PPPoE authentication.' }),
                            ),
                            password: t.Optional(
                              t.String({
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
                transition: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: t.Optional(
                        t.UnionEnum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'], {
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          default: undefined,
                        }),
                      ),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.Union([
                                t.String({
                                  description: 'Username for IPoE transition authentication.',
                                }),
                                t.Null(),
                              ]),
                            ),
                            password: t.Optional(
                              t.String({
                                description:
                                  'Password for IPoE transition authentication. This parameter is not returned.',
                              }),
                            ),
                          },
                          { description: 'Settings for IPoE transition Authentication.' },
                        ),
                      ),
                      ipv4: t.Optional(
                        t.Object(
                          {
                            local: t.Optional(
                              t.Object(
                                {
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'Static IPv4 information used for host origination and NAT44 translation',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'Static IPv4 settings for the IPoE transition.' },
                              ),
                            ),
                          },
                          { description: 'IPv4 specific settings for the IPoE transition.' },
                        ),
                      ),
                      ipv6: t.Optional(
                        t.Object(
                          {
                            borderRelay: t.Optional(
                              t.Object(
                                {
                                  mode: t.Optional(
                                    t.String({
                                      description:
                                        'Mode selection for the border relay for the IPoE transition.',
                                    }),
                                  ),
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'CIDR for the border relay for the IPoE transition authentication.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Settings for the border relay for the  IPoE transition Authentication.',
                                },
                              ),
                            ),
                            interfaceId: t.Optional(
                              t.Union([
                                t.String({
                                  description:
                                    'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'IPv6 specific settings for the IPoE transition.' },
                        ),
                      ),
                      isp: t.Optional(
                        t.Object(
                          {
                            name: t.Optional(
                              t.Union([
                                t.String({ description: 'ISP name for the IPoE transition.' }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'ISP selection for the  IPoE transition.' },
                        ),
                      ),
                      map: t.Optional(
                        t.Object(
                          {
                            rules: t.Optional(
                              t.Object(
                                {
                                  source: t.Optional(
                                    t.Union([
                                      t.UnionEnum(['DHCPv6', 'HTTPS', 'manual'], {
                                        description:
                                          'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                        default: undefined,
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  entries: t.Optional(
                                    t.Array(
                                      t.Object({
                                        ipv6: t.Object(
                                          {
                                            prefix: t.Object(
                                              {
                                                address: t.String({
                                                  description:
                                                    'IPv6 network address used by the MAP rule, without the prefix length.',
                                                }),
                                                length: t.Integer({
                                                  minimum: 0,
                                                  maximum: 128,
                                                  description: 'IPv6 prefix length (0-128).',
                                                }),
                                              },
                                              { description: 'IPv6 prefix used by the MAP rule.' },
                                            ),
                                          },
                                          { description: 'IPv6 settings used by the MAP rule.' },
                                        ),
                                        ipv4: t.Object(
                                          {
                                            prefix: t.Object(
                                              {
                                                address: t.String({
                                                  description:
                                                    'IPv4 network address used by the MAP rule, without the prefix length.',
                                                }),
                                                length: t.Integer({
                                                  minimum: 0,
                                                  maximum: 32,
                                                  description: 'IPv4 prefix length (0-32).',
                                                }),
                                              },
                                              { description: 'IPv4 prefix used by the MAP rule.' },
                                            ),
                                          },
                                          { description: 'IPv4 settings used by the MAP rule.' },
                                        ),
                                        borderRelay: t.Object(
                                          {
                                            address: t.Optional(
                                              t.Union([
                                                t.String({
                                                  description:
                                                    'IPv6 border relay address for MAP-E.',
                                                }),
                                                t.Null(),
                                              ]),
                                            ),
                                            prefix: t.Optional(
                                              t.Union([
                                                t.String({
                                                  description:
                                                    'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                }),
                                                t.Null(),
                                              ]),
                                            ),
                                          },
                                          { description: 'MAP border relay address or prefix.' },
                                        ),
                                        eaBitLength: t.Integer({
                                          minimum: 0,
                                          maximum: 48,
                                          description: 'Embedded address bit length (0-48).',
                                        }),
                                        psIdOffset: t.Integer({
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
                            draft: t.Optional(
                              t.Object(
                                {
                                  enabled: t.Optional(
                                    t.Union([
                                      t.Boolean({
                                        description:
                                          'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                      }),
                                      t.Null(),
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
          wan2: t.Optional(
            t.Object(
              {
                enabled: t.Optional(t.Boolean({ description: 'Enable or disable the interface.' })),
                vlanTagging: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({ description: 'Whether VLAN tagging is enabled.' }),
                      ),
                      vlanId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    },
                    { description: 'VLAN tagging settings.' },
                  ),
                ),
                svis: t.Optional(
                  t.Object(
                    {
                      ipv4: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({ description: 'Gateway IP address when in static mode.' }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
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
                      ipv6: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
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
                pppoe: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(t.Boolean({ description: 'Whether PPPoE is enabled.' })),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({ description: 'Username for PPPoE authentication.' }),
                            ),
                            password: t.Optional(
                              t.String({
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
                transition: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: t.Optional(
                        t.UnionEnum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'], {
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          default: undefined,
                        }),
                      ),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.Union([
                                t.String({
                                  description: 'Username for IPoE transition authentication.',
                                }),
                                t.Null(),
                              ]),
                            ),
                            password: t.Optional(
                              t.String({
                                description:
                                  'Password for IPoE transition authentication. This parameter is not returned.',
                              }),
                            ),
                          },
                          { description: 'Settings for IPoE transition Authentication.' },
                        ),
                      ),
                      ipv4: t.Optional(
                        t.Object(
                          {
                            local: t.Optional(
                              t.Object(
                                {
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'Static IPv4 information used for host origination and NAT44 translation',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'Static IPv4 settings for the IPoE transition.' },
                              ),
                            ),
                          },
                          { description: 'IPv4 specific settings for the IPoE transition.' },
                        ),
                      ),
                      ipv6: t.Optional(
                        t.Object(
                          {
                            borderRelay: t.Optional(
                              t.Object(
                                {
                                  mode: t.Optional(
                                    t.String({
                                      description:
                                        'Mode selection for the border relay for the IPoE transition.',
                                    }),
                                  ),
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'CIDR for the border relay for the IPoE transition authentication.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Settings for the border relay for the  IPoE transition Authentication.',
                                },
                              ),
                            ),
                            interfaceId: t.Optional(
                              t.Union([
                                t.String({
                                  description:
                                    'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'IPv6 specific settings for the IPoE transition.' },
                        ),
                      ),
                      isp: t.Optional(
                        t.Object(
                          {
                            name: t.Optional(
                              t.Union([
                                t.String({ description: 'ISP name for the IPoE transition.' }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'ISP selection for the  IPoE transition.' },
                        ),
                      ),
                      map: t.Optional(
                        t.Object(
                          {
                            rules: t.Optional(
                              t.Object(
                                {
                                  source: t.Optional(
                                    t.Union([
                                      t.UnionEnum(['DHCPv6', 'HTTPS', 'manual'], {
                                        description:
                                          'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                        default: undefined,
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  entries: t.Optional(
                                    t.Array(
                                      t.Object({
                                        ipv6: t.Object(
                                          {
                                            prefix: t.Object(
                                              {
                                                address: t.String({
                                                  description:
                                                    'IPv6 network address used by the MAP rule, without the prefix length.',
                                                }),
                                                length: t.Integer({
                                                  minimum: 0,
                                                  maximum: 128,
                                                  description: 'IPv6 prefix length (0-128).',
                                                }),
                                              },
                                              { description: 'IPv6 prefix used by the MAP rule.' },
                                            ),
                                          },
                                          { description: 'IPv6 settings used by the MAP rule.' },
                                        ),
                                        ipv4: t.Object(
                                          {
                                            prefix: t.Object(
                                              {
                                                address: t.String({
                                                  description:
                                                    'IPv4 network address used by the MAP rule, without the prefix length.',
                                                }),
                                                length: t.Integer({
                                                  minimum: 0,
                                                  maximum: 32,
                                                  description: 'IPv4 prefix length (0-32).',
                                                }),
                                              },
                                              { description: 'IPv4 prefix used by the MAP rule.' },
                                            ),
                                          },
                                          { description: 'IPv4 settings used by the MAP rule.' },
                                        ),
                                        borderRelay: t.Object(
                                          {
                                            address: t.Optional(
                                              t.Union([
                                                t.String({
                                                  description:
                                                    'IPv6 border relay address for MAP-E.',
                                                }),
                                                t.Null(),
                                              ]),
                                            ),
                                            prefix: t.Optional(
                                              t.Union([
                                                t.String({
                                                  description:
                                                    'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                }),
                                                t.Null(),
                                              ]),
                                            ),
                                          },
                                          { description: 'MAP border relay address or prefix.' },
                                        ),
                                        eaBitLength: t.Integer({
                                          minimum: 0,
                                          maximum: 48,
                                          description: 'Embedded address bit length (0-48).',
                                        }),
                                        psIdOffset: t.Integer({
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
                            draft: t.Optional(
                              t.Object(
                                {
                                  enabled: t.Optional(
                                    t.Union([
                                      t.Boolean({
                                        description:
                                          'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                      }),
                                      t.Null(),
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
          additionalProperties: t.Object(
            {
              mtu: t.Optional(
                t.Object(
                  {
                    limit: t.Union([
                      t.Integer({
                        minimum: 1280,
                        maximum: 1500,
                        description:
                          'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                      }),
                      t.Null(),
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
      example: {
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
    },
  ),
  updateDeviceApplianceUplinksSettingsResponse200: t.Object({
    interfaces: t.Optional(
      t.Object(
        {
          wan1: t.Optional(
            t.Object(
              {
                enabled: t.Optional(t.Boolean({ description: 'Enable or disable the interface.' })),
                vlanTagging: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({ description: 'Whether VLAN tagging is enabled.' }),
                      ),
                      vlanId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    },
                    { description: 'VLAN tagging settings.' },
                  ),
                ),
                svis: t.Optional(
                  t.Object(
                    {
                      ipv4: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({ description: 'Gateway IP address when in static mode.' }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
                                      description:
                                        'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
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
                      ipv6: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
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
                pppoe: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(t.Boolean({ description: 'Whether PPPoE is enabled.' })),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({ description: 'Username for PPPoE authentication.' }),
                            ),
                          },
                          { description: 'Settings for PPPoE Authentication.' },
                        ),
                      ),
                    },
                    { description: 'Configuration options for PPPoE.' },
                  ),
                ),
                transition: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: t.Optional(
                        t.UnionEnum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'], {
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          default: undefined,
                        }),
                      ),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({
                                description: 'Username for IPoE transition authentication.',
                              }),
                            ),
                          },
                          { description: 'Settings for IPoE transition Authentication.' },
                        ),
                      ),
                      ipv4: t.Optional(
                        t.Object(
                          {
                            local: t.Optional(
                              t.Object(
                                {
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'Static IPv4 information used for host origination and NAT44 translation',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'Static IPv4 settings for the IPoE transition.' },
                              ),
                            ),
                          },
                          { description: 'IPv4 specific settings for the IPoE transition.' },
                        ),
                      ),
                      ipv6: t.Optional(
                        t.Object(
                          {
                            borderRelay: t.Optional(
                              t.Object(
                                {
                                  mode: t.Optional(
                                    t.String({
                                      description:
                                        'Mode selection for the border relay for the IPoE transition.',
                                    }),
                                  ),
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'CIDR for the border relay for the IPoE transition authentication.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Settings for the border relay for the  IPoE transition Authentication.',
                                },
                              ),
                            ),
                            interfaceId: t.Optional(
                              t.Union([
                                t.String({
                                  description:
                                    'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'IPv6 specific settings for the IPoE transition.' },
                        ),
                      ),
                      isp: t.Optional(
                        t.Object(
                          {
                            name: t.Optional(
                              t.String({ description: 'ISP name for the IPoE transition.' }),
                            ),
                          },
                          { description: 'ISP selection for the  IPoE transition.' },
                        ),
                      ),
                      map: t.Optional(
                        t.Object(
                          {
                            rules: t.Optional(
                              t.Object(
                                {
                                  source: t.Optional(
                                    t.Union([
                                      t.UnionEnum(['DHCPv6', 'HTTPS', 'manual'], {
                                        description: 'How MAP rules are obtained.',
                                        default: undefined,
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  entries: t.Optional(
                                    t.Array(
                                      t.Object({
                                        ipv6: t.Optional(
                                          t.Object(
                                            {
                                              prefix: t.Optional(
                                                t.Object(
                                                  {
                                                    address: t.Optional(
                                                      t.String({
                                                        description:
                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                      }),
                                                    ),
                                                    length: t.Optional(
                                                      t.Integer({
                                                        minimum: 0,
                                                        maximum: 128,
                                                        description: 'IPv6 prefix length (0-128).',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { description: 'IPv6 settings used by the MAP rule.' },
                                          ),
                                        ),
                                        ipv4: t.Optional(
                                          t.Object(
                                            {
                                              prefix: t.Optional(
                                                t.Object(
                                                  {
                                                    address: t.Optional(
                                                      t.String({
                                                        description:
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                      }),
                                                    ),
                                                    length: t.Optional(
                                                      t.Integer({
                                                        minimum: 0,
                                                        maximum: 32,
                                                        description: 'IPv4 prefix length (0-32).',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { description: 'IPv4 settings used by the MAP rule.' },
                                          ),
                                        ),
                                        borderRelay: t.Optional(
                                          t.Object(
                                            {
                                              address: t.Optional(
                                                t.Union([
                                                  t.String({
                                                    description:
                                                      'IPv6 border relay address for MAP-E.',
                                                  }),
                                                  t.Null(),
                                                ]),
                                              ),
                                              prefix: t.Optional(
                                                t.Union([
                                                  t.String({
                                                    description:
                                                      'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                  }),
                                                  t.Null(),
                                                ]),
                                              ),
                                            },
                                            { description: 'MAP border relay address or prefix.' },
                                          ),
                                        ),
                                        eaBitLength: t.Optional(
                                          t.Integer({
                                            minimum: 0,
                                            maximum: 48,
                                            description: 'Embedded address bit length (0-48).',
                                          }),
                                        ),
                                        psIdOffset: t.Optional(
                                          t.Integer({
                                            minimum: 0,
                                            maximum: 15,
                                            description: 'PSID offset (0-15).',
                                          }),
                                        ),
                                      }),
                                      { maxItems: 1, description: 'Manual MAP rules.' },
                                    ),
                                  ),
                                },
                                { description: 'MAP rule source and manual rule entries.' },
                              ),
                            ),
                            draft: t.Optional(
                              t.Object(
                                {
                                  enabled: t.Optional(
                                    t.Union([
                                      t.Boolean({
                                        description: 'Whether MAP-E draft mode is enabled.',
                                      }),
                                      t.Null(),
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
          wan2: t.Optional(
            t.Object(
              {
                enabled: t.Optional(t.Boolean({ description: 'Enable or disable the interface.' })),
                vlanTagging: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({ description: 'Whether VLAN tagging is enabled.' }),
                      ),
                      vlanId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    },
                    { description: 'VLAN tagging settings.' },
                  ),
                ),
                svis: t.Optional(
                  t.Object(
                    {
                      ipv4: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({ description: 'Gateway IP address when in static mode.' }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
                                      description:
                                        'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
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
                      ipv6: t.Optional(
                        t.Object(
                          {
                            assignmentMode: t.Optional(
                              t.UnionEnum(['dynamic', 'static'], {
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                default: undefined,
                              }),
                            ),
                            address: t.Optional(
                              t.String({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: t.Optional(
                              t.String({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: t.Optional(
                              t.Object(
                                {
                                  addresses: t.Optional(
                                    t.Array(t.String(), {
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
                pppoe: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(t.Boolean({ description: 'Whether PPPoE is enabled.' })),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({ description: 'Username for PPPoE authentication.' }),
                            ),
                          },
                          { description: 'Settings for PPPoE Authentication.' },
                        ),
                      ),
                    },
                    { description: 'Configuration options for PPPoE.' },
                  ),
                ),
                transition: t.Optional(
                  t.Object(
                    {
                      enabled: t.Optional(
                        t.Boolean({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: t.Optional(
                        t.UnionEnum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'], {
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          default: undefined,
                        }),
                      ),
                      authentication: t.Optional(
                        t.Object(
                          {
                            enabled: t.Optional(
                              t.Boolean({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: t.Optional(
                              t.String({
                                description: 'Username for IPoE transition authentication.',
                              }),
                            ),
                          },
                          { description: 'Settings for IPoE transition Authentication.' },
                        ),
                      ),
                      ipv4: t.Optional(
                        t.Object(
                          {
                            local: t.Optional(
                              t.Object(
                                {
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'Static IPv4 information used for host origination and NAT44 translation',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'Static IPv4 settings for the IPoE transition.' },
                              ),
                            ),
                          },
                          { description: 'IPv4 specific settings for the IPoE transition.' },
                        ),
                      ),
                      ipv6: t.Optional(
                        t.Object(
                          {
                            borderRelay: t.Optional(
                              t.Object(
                                {
                                  mode: t.Optional(
                                    t.String({
                                      description:
                                        'Mode selection for the border relay for the IPoE transition.',
                                    }),
                                  ),
                                  address: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'CIDR for the border relay for the IPoE transition authentication.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Settings for the border relay for the  IPoE transition Authentication.',
                                },
                              ),
                            ),
                            interfaceId: t.Optional(
                              t.Union([
                                t.String({
                                  description:
                                    'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'IPv6 specific settings for the IPoE transition.' },
                        ),
                      ),
                      isp: t.Optional(
                        t.Object(
                          {
                            name: t.Optional(
                              t.String({ description: 'ISP name for the IPoE transition.' }),
                            ),
                          },
                          { description: 'ISP selection for the  IPoE transition.' },
                        ),
                      ),
                      map: t.Optional(
                        t.Object(
                          {
                            rules: t.Optional(
                              t.Object(
                                {
                                  source: t.Optional(
                                    t.Union([
                                      t.UnionEnum(['DHCPv6', 'HTTPS', 'manual'], {
                                        description: 'How MAP rules are obtained.',
                                        default: undefined,
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  entries: t.Optional(
                                    t.Array(
                                      t.Object({
                                        ipv6: t.Optional(
                                          t.Object(
                                            {
                                              prefix: t.Optional(
                                                t.Object(
                                                  {
                                                    address: t.Optional(
                                                      t.String({
                                                        description:
                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                      }),
                                                    ),
                                                    length: t.Optional(
                                                      t.Integer({
                                                        minimum: 0,
                                                        maximum: 128,
                                                        description: 'IPv6 prefix length (0-128).',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { description: 'IPv6 settings used by the MAP rule.' },
                                          ),
                                        ),
                                        ipv4: t.Optional(
                                          t.Object(
                                            {
                                              prefix: t.Optional(
                                                t.Object(
                                                  {
                                                    address: t.Optional(
                                                      t.String({
                                                        description:
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                      }),
                                                    ),
                                                    length: t.Optional(
                                                      t.Integer({
                                                        minimum: 0,
                                                        maximum: 32,
                                                        description: 'IPv4 prefix length (0-32).',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { description: 'IPv4 settings used by the MAP rule.' },
                                          ),
                                        ),
                                        borderRelay: t.Optional(
                                          t.Object(
                                            {
                                              address: t.Optional(
                                                t.Union([
                                                  t.String({
                                                    description:
                                                      'IPv6 border relay address for MAP-E.',
                                                  }),
                                                  t.Null(),
                                                ]),
                                              ),
                                              prefix: t.Optional(
                                                t.Union([
                                                  t.String({
                                                    description:
                                                      'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                  }),
                                                  t.Null(),
                                                ]),
                                              ),
                                            },
                                            { description: 'MAP border relay address or prefix.' },
                                          ),
                                        ),
                                        eaBitLength: t.Optional(
                                          t.Integer({
                                            minimum: 0,
                                            maximum: 48,
                                            description: 'Embedded address bit length (0-48).',
                                          }),
                                        ),
                                        psIdOffset: t.Optional(
                                          t.Integer({
                                            minimum: 0,
                                            maximum: 15,
                                            description: 'PSID offset (0-15).',
                                          }),
                                        ),
                                      }),
                                      { maxItems: 1, description: 'Manual MAP rules.' },
                                    ),
                                  ),
                                },
                                { description: 'MAP rule source and manual rule entries.' },
                              ),
                            ),
                            draft: t.Optional(
                              t.Object(
                                {
                                  enabled: t.Optional(
                                    t.Union([
                                      t.Boolean({
                                        description: 'Whether MAP-E draft mode is enabled.',
                                      }),
                                      t.Null(),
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
          additionalProperties: t.Object(
            {
              mtu: t.Optional(
                t.Object(
                  {
                    limit: t.Union([
                      t.Integer({
                        minimum: 1280,
                        maximum: 1500,
                        description:
                          'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                      }),
                      t.Null(),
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
    ),
  }),
  createDeviceApplianceVmxAuthenticationTokenParams: t.Object({ serial: t.String() }),
  createDeviceApplianceVmxAuthenticationTokenResponse201: t.Object({
    token: t.Optional(
      t.String({ description: 'The newly generated authentication token for the vMX instance' }),
    ),
    expiresAt: t.Optional(
      t.String({ description: 'The expiration time for the token, in ISO 8601 format' }),
    ),
  }),
  blinkDeviceLedsParams: t.Object({ serial: t.String() }),
  blinkDeviceLedsBody: t.Object(
    {
      duration: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
        }),
      ),
      period: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
        }),
      ),
      duty: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
        }),
      ),
    },
    { example: { duration: 20, period: 160, duty: 50 } },
  ),
  blinkDeviceLedsResponse202: t.Object({
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The duration in seconds. Will be between 5 and 120. Default is 20 seconds',
      }),
    ),
    period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The period in milliseconds. Will be between 100 and 1000. Default is 160 milliseconds',
      }),
    ),
    duty: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The duty cycle as the percent active. Will be between 10 and 90. Default is 50',
      }),
    ),
  }),
  getDeviceCameraAnalyticsLiveParams: t.Object({ serial: t.String() }),
  getDeviceCameraAnalyticsLiveResponse200: t.Object({
    ts: t.Optional(t.String({ description: 'The current time' })),
    zones: t.Optional(
      t.Object(
        {
          zoneId: t.Optional(
            t.Object(
              {
                person: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The count per type, dynamic',
                  }),
                ),
              },
              { description: 'The zone state, dynamic' },
            ),
          ),
        },
        { description: 'The zones state' },
      ),
    ),
  }),
  getDeviceCameraAnalyticsOverviewParams: t.Object({ serial: t.String() }),
  getDeviceCameraAnalyticsOverviewQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 604800 })),
    objectType: t.Optional(t.UnionEnum(['person', 'vehicle'], { default: undefined })),
  }),
  getDeviceCameraAnalyticsOverviewResponse200: t.Array(
    t.Object({
      startTs: t.Optional(t.Date({ description: 'The start time' })),
      endTs: t.Optional(t.Date({ description: 'The end time' })),
      zoneId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The zone id' })),
      entrances: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The number of sentrances' }),
      ),
      averageCount: t.Optional(t.Number({ format: 'float', description: 'The average count' })),
    }),
  ),
  getDeviceCameraAnalyticsRecentParams: t.Object({ serial: t.String() }),
  getDeviceCameraAnalyticsRecentQuery: t.Object({
    objectType: t.Optional(t.UnionEnum(['person', 'vehicle'], { default: undefined })),
  }),
  getDeviceCameraAnalyticsRecentResponse200: t.Array(
    t.Object({
      startTs: t.Optional(t.Date({ description: 'The start time' })),
      endTs: t.Optional(t.Date({ description: 'The end time' })),
      zoneId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The zone id' })),
      entrances: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The number of entrances' }),
      ),
      averageCount: t.Optional(t.Number({ format: 'float', description: 'The average count' })),
    }),
  ),
  getDeviceCameraAnalyticsZonesParams: t.Object({ serial: t.String() }),
  getDeviceCameraAnalyticsZonesResponse200: t.Array(
    t.Object({
      id: t.Optional(t.String({ description: 'The zone ID' })),
      type: t.Optional(t.String({ description: 'The zone type' })),
      label: t.Optional(t.String({ description: 'The zone label' })),
      regionOfInterest: t.Optional(
        t.Object(
          {
            x0: t.Optional(t.String({ description: 'The x0 coordinate' })),
            y0: t.Optional(t.String({ description: 'The y0 coordinate' })),
            x1: t.Optional(t.String({ description: 'The x1 coordinate' })),
            y1: t.Optional(t.String({ description: 'The y1 coordinate' })),
          },
          { description: 'The region of interest' },
        ),
      ),
    }),
  ),
  getDeviceCameraAnalyticsZoneHistoryParams: t.Object({ serial: t.String(), zoneId: t.String() }),
  getDeviceCameraAnalyticsZoneHistoryQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 50400 })),
    resolution: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    objectType: t.Optional(t.UnionEnum(['person', 'vehicle'], { default: undefined })),
  }),
  getDeviceCameraAnalyticsZoneHistoryResponse200: t.Array(
    t.Object({
      startTs: t.Optional(t.Date({ description: 'The start time' })),
      endTs: t.Optional(t.Date({ description: 'The end time' })),
      entrances: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The number of entrances' }),
      ),
      averageCount: t.Optional(t.Number({ format: 'float', description: 'The average count' })),
    }),
  ),
  clipDeviceCameraParams: t.Object({ serial: t.String() }),
  clipDeviceCameraQuery: t.Object({
    startTimestamp: t.Date(),
    endTimestamp: t.Date(),
    imagerId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  clipDeviceCameraResponse202: t.Object({
    url: t.Optional(t.String({ description: 'Url for the snapshot' })),
    expiry: t.Optional(t.String({ description: 'Expiration details for snapshot image access' })),
  }),
  getDeviceCameraCustomAnalyticsParams: t.Object({ serial: t.String() }),
  getDeviceCameraCustomAnalyticsResponse200: t.Object({
    enabled: t.Optional(t.Boolean({ description: 'Whether custom analytics is enabled' })),
    artifactId: t.Optional(t.String({ description: 'Custom analytics artifact ID' })),
    parameters: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'Name of the parameter' })),
          value: t.Optional(t.Number({ format: 'float', description: 'Value of the parameter' })),
        }),
        { description: 'Parameters for the custom analytics workload' },
      ),
    ),
  }),
  updateDeviceCameraCustomAnalyticsParams: t.Object({ serial: t.String() }),
  updateDeviceCameraCustomAnalyticsBody: t.Object(
    {
      enabled: t.Optional(t.Boolean({ description: 'Enable custom analytics' })),
      artifactId: t.Optional(t.String({ description: 'The ID of the custom analytics artifact' })),
      parameters: t.Optional(
        t.Array(
          t.Object({
            name: t.String({ description: 'Name of the parameter' }),
            value: t.String({ description: 'Value of the parameter' }),
          }),
          { description: 'Parameters for the custom analytics workload' },
        ),
      ),
    },
    {
      example: {
        enabled: true,
        artifactId: '1',
        parameters: [{ name: 'detection_threshold', value: '0.5' }],
      },
    },
  ),
  updateDeviceCameraCustomAnalyticsResponse200: t.Object({
    enabled: t.Optional(t.Boolean({ description: 'Whether custom analytics is enabled' })),
    artifactId: t.Optional(t.String({ description: 'Custom analytics artifact ID' })),
    parameters: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'Name of the parameter' })),
          value: t.Optional(t.Number({ format: 'float', description: 'Value of the parameter' })),
        }),
        { description: 'Parameters for the custom analytics workload' },
      ),
    ),
  }),
  generateDeviceCameraSnapshotParams: t.Object({ serial: t.String() }),
  generateDeviceCameraSnapshotBody: t.Object(
    {
      timestamp: t.Optional(
        t.Date({
          description:
            '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
        }),
      ),
      fullframe: t.Optional(
        t.Boolean({
          description:
            '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
        }),
      ),
    },
    { example: { timestamp: '2021-04-30T15:18:08Z', fullframe: false } },
  ),
  generateDeviceCameraSnapshotResponse202: t.Object({
    url: t.Optional(t.String({ description: 'Url for the snapshot' })),
    expiry: t.Optional(t.String({ description: 'Expiration details for snapshot image access' })),
  }),
  getDeviceCameraQualityAndRetentionParams: t.Object({ serial: t.String() }),
  getDeviceCameraQualityAndRetentionResponse200: t.Object({
    profileId: t.Optional(
      t.Union([
        t.String({ description: 'Quality and retention profile ID; null if not using a profile' }),
        t.Null(),
      ]),
    ),
    motionBasedRetentionEnabled: t.Optional(
      t.Boolean({ description: 'Whether motion-based retention is enabled' }),
    ),
    audioRecordingEnabled: t.Optional(
      t.Boolean({ description: 'Whether audio recording is enabled' }),
    ),
    restrictedBandwidthModeEnabled: t.Optional(
      t.Boolean({ description: 'Whether restricted bandwidth mode is enabled' }),
    ),
    quality: t.Optional(
      t.Union([
        t.String({
          description:
            "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
        }),
        t.Null(),
      ]),
    ),
    resolution: t.Optional(
      t.Union([
        t.String({
          description:
            "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
        }),
        t.Null(),
      ]),
    ),
    motionDetectorVersion: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Motion detector version' }),
    ),
  }),
  updateDeviceCameraQualityAndRetentionParams: t.Object({ serial: t.String() }),
  updateDeviceCameraQualityAndRetentionBody: t.Object(
    {
      profileId: t.Optional(
        t.Union([
          t.String({
            description:
              "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
          }),
          t.Null(),
        ]),
      ),
      motionBasedRetentionEnabled: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
        }),
      ),
      audioRecordingEnabled: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
        }),
      ),
      restrictedBandwidthModeEnabled: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
        }),
      ),
      quality: t.Optional(
        t.UnionEnum(['Enhanced', 'High', 'Standard', 'Ultra'], {
          description:
            "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
          default: undefined,
        }),
      ),
      resolution: t.Optional(
        t.UnionEnum(
          [
            '1080x1080',
            '1280x720',
            '1920x1080',
            '2112x2112',
            '2688x1512',
            '2880x2880',
            '3840x2160',
          ],
          {
            description:
              "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
            default: undefined,
          },
        ),
      ),
      motionDetectorVersion: t.Optional(
        t.UnionEnum([1, 2], {
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          default: undefined,
        }),
      ),
    },
    {
      example: {
        profileId: '1234',
        motionBasedRetentionEnabled: false,
        audioRecordingEnabled: false,
        restrictedBandwidthModeEnabled: false,
        quality: 'Standard',
        resolution: '1280x720',
        motionDetectorVersion: 2,
      },
    },
  ),
  updateDeviceCameraQualityAndRetentionResponse200: t.Object({
    profileId: t.Optional(
      t.Union([
        t.String({ description: 'Quality and retention profile ID; null if not using a profile' }),
        t.Null(),
      ]),
    ),
    motionBasedRetentionEnabled: t.Optional(
      t.Boolean({ description: 'Whether motion-based retention is enabled' }),
    ),
    audioRecordingEnabled: t.Optional(
      t.Boolean({ description: 'Whether audio recording is enabled' }),
    ),
    restrictedBandwidthModeEnabled: t.Optional(
      t.Boolean({ description: 'Whether restricted bandwidth mode is enabled' }),
    ),
    quality: t.Optional(
      t.Union([
        t.String({
          description:
            "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
        }),
        t.Null(),
      ]),
    ),
    resolution: t.Optional(
      t.Union([
        t.String({
          description:
            "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
        }),
        t.Null(),
      ]),
    ),
    motionDetectorVersion: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Motion detector version' }),
    ),
  }),
  getDeviceCameraSenseParams: t.Object({ serial: t.String() }),
  getDeviceCameraSenseResponse200: t.Object({
    senseEnabled: t.Optional(
      t.Boolean({ description: 'Whether MV Sense is enabled on the camera' }),
    ),
    mqttBrokerId: t.Optional(
      t.Union([
        t.String({ description: 'ID of the MQTT broker; null if MQTT is disabled' }),
        t.Null(),
      ]),
    ),
    mqttTopics: t.Optional(
      t.Array(t.String(), { description: 'MQTT topics the camera publishes to' }),
    ),
    audioDetection: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Boolean({ description: 'Whether audio detection is enabled' })) },
        { description: 'Audio detection configuration' },
      ),
    ),
    detectionModelId: t.Optional(
      t.Union([t.String({ description: 'ID of the object detection model' }), t.Null()]),
    ),
  }),
  updateDeviceCameraSenseParams: t.Object({ serial: t.String() }),
  updateDeviceCameraSenseBody: t.Object(
    {
      senseEnabled: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
        }),
      ),
      mqttBrokerId: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
          }),
          t.Null(),
        ]),
      ),
      audioDetection: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description:
                  'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
              }),
            ),
          },
          { description: 'The details of the audio detection config.' },
        ),
      ),
      detectionModelId: t.Optional(
        t.String({ description: 'The ID of the object detection model' }),
      ),
    },
    {
      example: {
        senseEnabled: true,
        mqttBrokerId: '1234',
        audioDetection: { enabled: false },
        detectionModelId: '1234',
      },
    },
  ),
  updateDeviceCameraSenseResponse200: t.Object({
    senseEnabled: t.Optional(
      t.Boolean({ description: 'Whether MV Sense is enabled on the camera' }),
    ),
    mqttBrokerId: t.Optional(
      t.Union([
        t.String({ description: 'ID of the MQTT broker; null if MQTT is disabled' }),
        t.Null(),
      ]),
    ),
    mqttTopics: t.Optional(
      t.Array(t.String(), { description: 'MQTT topics the camera publishes to' }),
    ),
    audioDetection: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Boolean({ description: 'Whether audio detection is enabled' })) },
        { description: 'Audio detection configuration' },
      ),
    ),
    detectionModelId: t.Optional(
      t.Union([t.String({ description: 'ID of the object detection model' }), t.Null()]),
    ),
  }),
  getDeviceCameraSenseObjectDetectionModelsParams: t.Object({ serial: t.String() }),
  getDeviceCameraSenseObjectDetectionModelsResponse200: t.Array(
    t.Object({
      id: t.Optional(t.String({ description: 'Model ID' })),
      description: t.Optional(t.String({ description: 'Model description' })),
    }),
  ),
  getDeviceCameraVideoSettingsParams: t.Object({ serial: t.String() }),
  getDeviceCameraVideoSettingsResponse200: t.Object({
    externalRtspEnabled: t.Optional(
      t.Boolean({ description: 'Boolean indicating if external rtsp stream is exposed' }),
    ),
    rtspUrl: t.Optional(
      t.String({
        description: 'External rstp url. Will only be returned if external rtsp stream is exposed',
      }),
    ),
  }),
  updateDeviceCameraVideoSettingsParams: t.Object({ serial: t.String() }),
  updateDeviceCameraVideoSettingsBody: t.Object(
    {
      externalRtspEnabled: t.Optional(
        t.Boolean({ description: 'Boolean indicating if external rtsp stream is exposed' }),
      ),
    },
    { example: { externalRtspEnabled: true } },
  ),
  updateDeviceCameraVideoSettingsResponse200: t.Object({
    externalRtspEnabled: t.Optional(
      t.Boolean({ description: 'Boolean indicating if external rtsp stream is exposed' }),
    ),
    rtspUrl: t.Optional(
      t.String({
        description: 'External rstp url. Will only be returned if external rtsp stream is exposed',
      }),
    ),
  }),
  getDeviceCameraVideoLinkParams: t.Object({ serial: t.String() }),
  getDeviceCameraVideoLinkQuery: t.Object({ timestamp: t.Optional(t.Date()) }),
  getDeviceCameraVideoLinkResponse200: t.Object({
    url: t.Optional(t.String({ description: 'URL to the camera video stream' })),
    visionUrl: t.Optional(t.String({ description: 'URL to the Meraki Vision camera view' })),
  }),
  getDeviceCameraWirelessProfilesParams: t.Object({ serial: t.String() }),
  getDeviceCameraWirelessProfilesResponse200: t.Object({
    ids: t.Optional(
      t.Object(
        {
          primary: t.Optional(t.String({ description: 'Primary wireless profile ID' })),
          secondary: t.Optional(t.String({ description: 'Secondary wireless profile ID' })),
          backup: t.Optional(t.String({ description: 'Backup wireless profile ID' })),
        },
        { description: 'IDs of assigned wireless profiles' },
      ),
    ),
  }),
  updateDeviceCameraWirelessProfilesParams: t.Object({ serial: t.String() }),
  updateDeviceCameraWirelessProfilesBody: t.Object(
    {
      ids: t.Object(
        {
          primary: t.Union([
            t.String({ description: 'The id of the primary wireless profile' }),
            t.Null(),
          ]),
          secondary: t.Union([
            t.String({ description: 'The id of the secondary wireless profile' }),
            t.Null(),
          ]),
          backup: t.Optional(
            t.Union([t.String({ description: 'The id of the backup wireless profile' }), t.Null()]),
          ),
        },
        { description: 'The ids of the wireless profile to assign to the given camera' },
      ),
    },
    { example: { ids: { primary: '3', secondary: '2', backup: '1' } } },
  ),
  updateDeviceCameraWirelessProfilesResponse200: t.Object({
    ids: t.Optional(
      t.Object(
        {
          primary: t.Optional(t.String({ description: 'Primary wireless profile ID' })),
          secondary: t.Optional(t.String({ description: 'Secondary wireless profile ID' })),
          backup: t.Optional(t.String({ description: 'Backup wireless profile ID' })),
        },
        { description: 'IDs of assigned wireless profiles' },
      ),
    ),
  }),
  updateDeviceCellularGeolocationsParams: t.Object({ serial: t.String() }),
  updateDeviceCellularGeolocationsBody: t.Object(
    {
      enabled: t.Boolean({
        description:
          'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
      }),
    },
    { example: { enabled: true } },
  ),
  updateDeviceCellularGeolocationsResponse200: t.Object({
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates whether geolocation is enabled for the device' }),
    ),
  }),
  getDeviceCellularSimsParams: t.Object({ serial: t.String() }),
  getDeviceCellularSimsResponse200: t.Object({
    sims: t.Optional(
      t.Array(
        t.Object({
          slot: t.Optional(
            t.String({
              description:
                "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
            }),
          ),
          iccid: t.Optional(
            t.String({ description: 'Integrated Circuit Card Identification Number' }),
          ),
          imsi: t.Optional(t.String({ description: 'International Mobile Subscriber Identity' })),
          msisdn: t.Optional(
            t.String({ description: 'Mobile Station Integrated Services Digital Network' }),
          ),
          isPrimary: t.Optional(
            t.Boolean({
              description:
                "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              default: false,
            }),
          ),
          status: t.Optional(
            t.UnionEnum(
              [
                'PIN required',
                'PUK required',
                'active',
                'inserted',
                'not inserted',
                'standby',
                'unknown',
              ],
              { description: 'Status of the SIM card.', default: undefined },
            ),
          ),
          apns: t.Optional(
            t.Array(
              t.Object({
                name: t.String({ description: 'APN name.' }),
                allowedIpTypes: t.Array(t.String(), {
                  description: "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                }),
                authentication: t.Optional(
                  t.Object(
                    {
                      type: t.Optional(
                        t.UnionEnum(['chap', 'none', 'pap'], {
                          description: 'APN auth type.',
                          default: 'none',
                        }),
                      ),
                      username: t.Optional(
                        t.String({ description: 'APN username, if type is set.' }),
                      ),
                      password: t.Optional(
                        t.String({
                          description:
                            'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                        }),
                      ),
                    },
                    { description: 'APN authentication configurations.' },
                  ),
                ),
              }),
              {
                description: 'APN configurations. If empty, the default APN will be used.',
                default: [],
              },
            ),
          ),
          ips: t.Optional(
            t.Array(
              t.Object({
                translation: t.Optional(
                  t.Object(
                    {
                      type: t.Optional(
                        t.Literal('464XLAT', {
                          description:
                            "IP translation mechanism. Only '464XLAT' is currently supported.",
                        }),
                      ),
                      status: t.Optional(
                        t.UnionEnum(['active', 'inactive', 'unknown'], {
                          description:
                            'Observed runtime 464XLAT state for this cellular data connection.',
                          default: undefined,
                        }),
                      ),
                    },
                    { description: 'IP translation state for this cellular data connection.' },
                  ),
                ),
              }),
              { description: 'IP configurations for each cellular data connection.', default: [] },
            ),
          ),
        }),
        {
          description:
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
        },
      ),
    ),
    simOrdering: t.Optional(
      t.Array(t.String(), {
        description:
          "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
      }),
    ),
    simFailover: t.Optional(
      t.Object(
        {
          enabled: t.Optional(t.Boolean({ description: 'Failover to secondary SIM' })),
          timeout: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Failover timeout in seconds' }),
          ),
        },
        { description: 'SIM Failover settings.' },
      ),
    ),
  }),
  updateDeviceCellularSimsParams: t.Object({ serial: t.String() }),
  updateDeviceCellularSimsBody: t.Object(
    {
      sims: t.Optional(
        t.Array(
          t.Object({
            slot: t.Optional(
              t.String({
                description:
                  "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
              }),
            ),
            isPrimary: t.Optional(
              t.Boolean({
                description:
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                default: false,
              }),
            ),
            apns: t.Optional(
              t.Array(
                t.Object({
                  name: t.String({ description: 'APN name.' }),
                  allowedIpTypes: t.Array(t.String(), {
                    description:
                      "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                  }),
                  authentication: t.Optional(
                    t.Object(
                      {
                        type: t.Optional(
                          t.UnionEnum(['chap', 'none', 'pap'], {
                            description: 'APN auth type.',
                            default: 'none',
                          }),
                        ),
                        username: t.Optional(
                          t.String({ description: 'APN username, if type is set.' }),
                        ),
                        password: t.Optional(
                          t.String({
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
            simOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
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
      simOrdering: t.Optional(
        t.Array(t.String(), {
          description:
            "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
        }),
      ),
      simFailover: t.Optional(
        t.Object(
          {
            enabled: t.Optional(t.Boolean({ description: 'Failover to secondary SIM (optional)' })),
            timeout: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Failover timeout in seconds (optional)',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'SIM Failover settings.' },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateDeviceCellularSimsResponse200: t.Object({
    sims: t.Optional(
      t.Array(
        t.Object({
          slot: t.Optional(
            t.String({
              description:
                "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
            }),
          ),
          iccid: t.Optional(
            t.String({ description: 'Integrated Circuit Card Identification Number' }),
          ),
          imsi: t.Optional(t.String({ description: 'International Mobile Subscriber Identity' })),
          msisdn: t.Optional(
            t.String({ description: 'Mobile Station Integrated Services Digital Network' }),
          ),
          isPrimary: t.Optional(
            t.Boolean({
              description:
                "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              default: false,
            }),
          ),
          status: t.Optional(
            t.UnionEnum(
              [
                'PIN required',
                'PUK required',
                'active',
                'inserted',
                'not inserted',
                'standby',
                'unknown',
              ],
              { description: 'Status of the SIM card.', default: undefined },
            ),
          ),
          apns: t.Optional(
            t.Array(
              t.Object({
                name: t.String({ description: 'APN name.' }),
                allowedIpTypes: t.Array(t.String(), {
                  description: "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                }),
                authentication: t.Optional(
                  t.Object(
                    {
                      type: t.Optional(
                        t.UnionEnum(['chap', 'none', 'pap'], {
                          description: 'APN auth type.',
                          default: 'none',
                        }),
                      ),
                      username: t.Optional(
                        t.String({ description: 'APN username, if type is set.' }),
                      ),
                      password: t.Optional(
                        t.String({
                          description:
                            'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                        }),
                      ),
                    },
                    { description: 'APN authentication configurations.' },
                  ),
                ),
              }),
              {
                description: 'APN configurations. If empty, the default APN will be used.',
                default: [],
              },
            ),
          ),
          ips: t.Optional(
            t.Array(
              t.Object({
                translation: t.Optional(
                  t.Object(
                    {
                      type: t.Optional(
                        t.Literal('464XLAT', {
                          description:
                            "IP translation mechanism. Only '464XLAT' is currently supported.",
                        }),
                      ),
                      status: t.Optional(
                        t.UnionEnum(['active', 'inactive', 'unknown'], {
                          description:
                            'Observed runtime 464XLAT state for this cellular data connection.',
                          default: undefined,
                        }),
                      ),
                    },
                    { description: 'IP translation state for this cellular data connection.' },
                  ),
                ),
              }),
              { description: 'IP configurations for each cellular data connection.', default: [] },
            ),
          ),
        }),
        {
          description:
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
        },
      ),
    ),
    simOrdering: t.Optional(
      t.Array(t.String(), {
        description:
          "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
      }),
    ),
    simFailover: t.Optional(
      t.Object(
        {
          enabled: t.Optional(t.Boolean({ description: 'Failover to secondary SIM' })),
          timeout: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Failover timeout in seconds' }),
          ),
        },
        { description: 'SIM Failover settings.' },
      ),
    ),
  }),
  createDeviceCellularUplinksBandsMasksUpdateParams: t.Object({ serial: t.String() }),
  createDeviceCellularUplinksBandsMasksUpdateBody: t.Object(
    {
      slot: t.UnionEnum(['sim1', 'sim2', 'sim3'], {
        description: 'Required parameter for the SIM slot to update the cellular band mask for',
        default: undefined,
      }),
      type: t.UnionEnum(['5GNSA', '5GSA', 'LTE'], {
        description: 'Required parameter for the signal type to update the cellular band mask for',
        default: undefined,
      }),
      masked: t.Array(t.String(), {
        description:
          "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
      }),
    },
    { example: { slot: 'sim1', type: 'LTE', masked: ['2', '12', '30'] } },
  ),
  createDeviceCellularUplinksBandsMasksUpdateResponse200: t.Object({
    bySlot: t.Optional(
      t.Array(
        t.Object({
          slot: t.Optional(
            t.UnionEnum(['sim1', 'sim2', 'sim3'], {
              description: 'SIM slot identifier',
              default: undefined,
            }),
          ),
          bySignalType: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(
                  t.UnionEnum(['5GNSA', '5GSA', 'LTE'], {
                    description: 'Cellular connection type',
                    default: undefined,
                  }),
                ),
                masked: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "List of masked band identifiers. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or 'all' when all bands are masked. Maximum 256 bands per signal type.",
                  }),
                ),
                enabled: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "List of enabled band identifiers.  For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                  }),
                ),
                supported: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "List of supported band identifiers. For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                  }),
                ),
              }),
              { description: 'Signal settings for the SIM. Maximum 3 signal types per SIM slot.' },
            ),
          ),
        }),
        { description: 'SIMs associated with the device. Maximum 3 SIM slots per device.' },
      ),
    ),
  }),
  getDeviceCellularGatewayLanParams: t.Object({ serial: t.String() }),
  getDeviceCellularGatewayLanResponse200: t.Object({
    deviceName: t.Optional(t.String({ description: 'Name of the MG.' })),
    deviceLanIp: t.Optional(t.String({ description: 'Lan IP of the MG' })),
    deviceSubnet: t.Optional(t.String({ description: 'Subnet configuration of the MG.' })),
    fixedIpAssignments: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'A descriptive name of the assignment' })),
          ip: t.Optional(
            t.String({
              description: 'The IP address you want to assign to a specific server or device',
            }),
          ),
          mac: t.Optional(
            t.String({
              description:
                'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            }),
          ),
        }),
        { description: 'list of all fixed IP assignments for a single MG' },
      ),
    ),
    reservedIpRanges: t.Optional(
      t.Array(
        t.Object({
          start: t.Optional(
            t.String({ description: 'Starting IP included in the reserved range of IPs' }),
          ),
          end: t.Optional(
            t.String({ description: 'Ending IP included in the reserved range of IPs' }),
          ),
          comment: t.Optional(
            t.String({ description: 'Comment explaining the reserved IP range' }),
          ),
        }),
        { description: 'list of all reserved IP ranges for a single MG' },
      ),
    ),
  }),
  updateDeviceCellularGatewayLanParams: t.Object({ serial: t.String() }),
  updateDeviceCellularGatewayLanBody: t.Object(
    {
      reservedIpRanges: t.Optional(
        t.Array(
          t.Object({
            start: t.String({ description: 'Starting IP included in the reserved range of IPs' }),
            end: t.String({ description: 'Ending IP included in the reserved range of IPs' }),
            comment: t.String({ description: 'Comment explaining the reserved IP range' }),
          }),
          { description: 'list of all reserved IP ranges for a single MG' },
        ),
      ),
      fixedIpAssignments: t.Optional(
        t.Array(
          t.Object({
            name: t.Optional(t.String({ description: 'A descriptive name of the assignment' })),
            ip: t.String({
              description: 'The IP address you want to assign to a specific server or device',
            }),
            mac: t.String({
              description:
                'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            }),
          }),
          { description: 'list of all fixed IP assignments for a single MG' },
        ),
      ),
    },
    {
      example: {
        reservedIpRanges: [
          { start: '192.168.1.0', end: '192.168.1.1', comment: 'A reserved IP range' },
        ],
        fixedIpAssignments: [{ name: 'server 1', ip: '192.168.0.10', mac: '0b:00:00:00:00:ac' }],
      },
    },
  ),
  updateDeviceCellularGatewayLanResponse200: t.Object({
    deviceName: t.Optional(t.String({ description: 'Name of the MG.' })),
    deviceLanIp: t.Optional(t.String({ description: 'Lan IP of the MG' })),
    deviceSubnet: t.Optional(t.String({ description: 'Subnet configuration of the MG.' })),
    fixedIpAssignments: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'A descriptive name of the assignment' })),
          ip: t.Optional(
            t.String({
              description: 'The IP address you want to assign to a specific server or device',
            }),
          ),
          mac: t.Optional(
            t.String({
              description:
                'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            }),
          ),
        }),
        { description: 'list of all fixed IP assignments for a single MG' },
      ),
    ),
    reservedIpRanges: t.Optional(
      t.Array(
        t.Object({
          start: t.Optional(
            t.String({ description: 'Starting IP included in the reserved range of IPs' }),
          ),
          end: t.Optional(
            t.String({ description: 'Ending IP included in the reserved range of IPs' }),
          ),
          comment: t.Optional(
            t.String({ description: 'Comment explaining the reserved IP range' }),
          ),
        }),
        { description: 'list of all reserved IP ranges for a single MG' },
      ),
    ),
  }),
  getDeviceCellularGatewayPortForwardingRulesParams: t.Object({ serial: t.String() }),
  getDeviceCellularGatewayPortForwardingRulesResponse200: t.Object({
    rules: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'A descriptive name for the rule' })),
          lanIp: t.Optional(
            t.String({
              description:
                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            }),
          ),
          publicPort: t.Optional(
            t.String({
              description: 'A port or port ranges that will be forwarded to the host on the LAN',
            }),
          ),
          localPort: t.Optional(
            t.String({
              description:
                'A port or port ranges that will receive the forwarded traffic from the WAN',
            }),
          ),
          allowedIps: t.Optional(
            t.Array(t.String(), {
              description:
                'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
            }),
          ),
          protocol: t.Optional(t.String({ description: 'TCP or UDP' })),
          access: t.Optional(
            t.String({
              description:
                '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            }),
          ),
        }),
        { description: 'An array of port forwarding params' },
      ),
    ),
  }),
  updateDeviceCellularGatewayPortForwardingRulesParams: t.Object({ serial: t.String() }),
  updateDeviceCellularGatewayPortForwardingRulesBody: t.Object(
    {
      rules: t.Optional(
        t.Array(
          t.Object({
            name: t.Optional(t.String({ description: 'A descriptive name for the rule' })),
            lanIp: t.String({
              description:
                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            }),
            publicPort: t.String({
              description: 'A port or port ranges that will be forwarded to the host on the LAN',
            }),
            localPort: t.String({
              description:
                'A port or port ranges that will receive the forwarded traffic from the WAN',
            }),
            allowedIps: t.Optional(
              t.Array(t.String(), {
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
              }),
            ),
            protocol: t.String({ description: 'TCP or UDP' }),
            access: t.String({
              description:
                '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            }),
          }),
          { description: 'An array of port forwarding params' },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateDeviceCellularGatewayPortForwardingRulesResponse200: t.Object({
    rules: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'A descriptive name for the rule' })),
          lanIp: t.Optional(
            t.String({
              description:
                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            }),
          ),
          publicPort: t.Optional(
            t.String({
              description: 'A port or port ranges that will be forwarded to the host on the LAN',
            }),
          ),
          localPort: t.Optional(
            t.String({
              description:
                'A port or port ranges that will receive the forwarded traffic from the WAN',
            }),
          ),
          allowedIps: t.Optional(
            t.Array(t.String(), {
              description:
                'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
            }),
          ),
          protocol: t.Optional(t.String({ description: 'TCP or UDP' })),
          access: t.Optional(
            t.String({
              description:
                '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            }),
          ),
        }),
        { description: 'An array of port forwarding params' },
      ),
    ),
  }),
  revokeDeviceCertificateParams: t.Object({ serial: t.String(), certificateSerial: t.String() }),
  revokeDeviceCertificateBody: t.Object(
    {
      reason: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description: 'Revocation reason per RFC 5280; omit to use `unspecified`',
            default: undefined,
          },
        ),
      ),
    },
    { example: { reason: 'unspecified' } },
  ),
  revokeDeviceCertificateResponse200: t.Object({
    message: t.Optional(t.String({ description: 'Human-readable outcome' })),
    result: t.Object(
      {
        certificate: t.Optional(
          t.Object(
            { id: t.Optional(t.String({ description: 'Certificate ID' })) },
            { description: 'Certificate reference' },
          ),
        ),
        serial: t.Optional(t.String({ description: 'Device serial number' })),
        feature: t.Optional(
          t.Object(
            {
              type: t.Optional(
                t.UnionEnum(['openroaming', 'radsec', 'zigbee'], {
                  description: 'Feature type',
                  default: undefined,
                }),
              ),
            },
            { description: 'Feature this certificate served' },
          ),
        ),
      },
      { description: 'Revoked certificate details' },
    ),
  }),
  getDeviceClientsParams: t.Object({ serial: t.String() }),
  getDeviceClientsQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 2678400 })),
  }),
  getDeviceClientsResponse200: t.Array(
    t.Object({
      id: t.Optional(t.String({ description: 'The ID of the client' })),
      mac: t.Optional(t.String({ description: 'The MAC address of the client' })),
      description: t.Optional(t.String({ description: 'Short description of the client' })),
      mdnsName: t.Optional(t.String({ description: "The client's MDNS name" })),
      dhcpHostname: t.Optional(t.String({ description: "The client's DHCP hostname" })),
      user: t.Optional(t.String({ description: "The client user's name" })),
      ip: t.Optional(t.String({ description: 'The IP address of the client' })),
      vlan: t.Optional(
        t.String({
          description: 'The client-assigned name of the VLAN the client is connected to',
        }),
      ),
      namedVlan: t.Optional(
        t.String({ description: 'The owner-assigned name of the VLAN the client is connected to' }),
      ),
      switchport: t.Optional(
        t.String({
          description: 'The name of the switchport with clients on it, if the device is a switch',
        }),
      ),
      adaptivePolicyGroup: t.Optional(
        t.String({ description: 'A description of the adaptive policy group' }),
      ),
      usage: t.Optional(
        t.Object(
          {
            sent: t.Optional(
              t.Number({ format: 'float', description: 'Usage sent by the client' }),
            ),
            recv: t.Optional(
              t.Number({ format: 'float', description: 'Usage received by the client' }),
            ),
          },
          { description: 'Client usage data for sent and received' },
        ),
      ),
    }),
  ),
  createDeviceLiveToolsArpTableParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsArpTableBody: t.Object(
    {
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsArpTableResponse201: t.Object({
    arpTableId: t.Optional(
      t.String({
        description: 'Id of the ARP table request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your ARP table request.' }),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'ARP table request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the ARP table request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsArpTableParams: t.Object({ serial: t.String(), arpTableId: t.String() }),
  getDeviceLiveToolsArpTableResponse200: t.Object({
    arpTableId: t.Optional(
      t.String({
        description: 'Id of the ARP table request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your ARP table request.' }),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'ARP table request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the ARP table request.',
        default: undefined,
      }),
    ),
    entries: t.Optional(
      t.Array(
        t.Object({
          ip: t.Optional(t.String({ description: 'The IP address of the ARP table entry' })),
          mac: t.Optional(t.String({ description: 'The MAC address of the ARP table entry' })),
          vlanId: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
              }),
              t.Null(),
            ]),
          ),
          interface: t.Optional(
            t.Union([
              t.String({
                description:
                  'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
              }),
              t.Null(),
            ]),
          ),
          lastUpdatedAt: t.Optional(
            t.Union([
              t.Date({
                description:
                  'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'The ARP table entries' },
      ),
    ),
    error: t.Optional(
      t.Union([t.String({ description: 'An error message for a failed execution' }), t.Null()]),
    ),
  }),
  createDeviceLiveToolsCableTestParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsCableTestBody: t.Object(
    {
      ports: t.Array(t.String(), {
        description:
          'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
      }),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        ports: ['2', '8'],
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsCableTestResponse201: t.Object({
    cableTestId: t.Optional(
      t.String({
        description: 'Id of the cable test request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your cable test request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          ports: t.Optional(
            t.Array(t.String(), {
              description: 'A list of ports for which to perform the cable test.',
            }),
          ),
        },
        { description: 'Cable test request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the cable test request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsCableTestParams: t.Object({ serial: t.String(), id: t.String() }),
  getDeviceLiveToolsCableTestResponse200: t.Object({
    cableTestId: t.Optional(
      t.String({
        description: 'Id of the cable test request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your cable test request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          ports: t.Optional(
            t.Array(t.String(), {
              description: 'A list of ports for which to perform the cable test.',
            }),
          ),
        },
        { description: 'Cable test request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the cable test request.',
        default: undefined,
      }),
    ),
    results: t.Optional(
      t.Array(
        t.Object({
          port: t.Optional(t.String({ description: 'The port for which the test was performed.' })),
          status: t.Optional(
            t.UnionEnum(['down', 'error', 'in-progress', 'up'], {
              description:
                'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
              default: undefined,
            }),
          ),
          speedMbps: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
            }),
          ),
          error: t.Optional(
            t.String({
              description:
                'If an error occurred during the cable test, the error message will be populated here.',
            }),
          ),
          pairs: t.Optional(
            t.Array(
              t.Object({
                index: t.Optional(
                  t.UnionEnum([0, 1, 2, 3], {
                    description: 'The index of the twisted pair tested.',
                    default: undefined,
                  }),
                ),
                status: t.Optional(
                  t.UnionEnum(
                    [
                      'abnormal',
                      'couplex',
                      'fail',
                      'forced',
                      'in-progress',
                      'invalid',
                      'not-supported',
                      'ok',
                      'open',
                      'open or short',
                      'short',
                      'short or abnormal',
                      'short or couplex',
                      'unknown',
                    ],
                    {
                      description: 'The test result of the twisted pair tested.',
                      default: undefined,
                    },
                  ),
                ),
                lengthMeters: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The detected length of the twisted pair.',
                  }),
                ),
              }),
              { description: 'Results for each twisted pair within the cable.' },
            ),
          ),
        }),
        { description: 'Results of the cable test request, one for each requested port.' },
      ),
    ),
    error: t.Optional(t.String({ description: 'An error message for a failed execution' })),
  }),
  createDeviceLiveToolsLedsBlinkParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsLedsBlinkBody: t.Object(
    {
      duration: t.Integer({
        maximum: 9007199254740991,
        description: 'The duration in seconds to blink LEDs.',
      }),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        duration: 30,
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsLedsBlinkResponse201: t.Object({
    ledsBlinkId: t.Optional(t.String({ description: 'ID of led blink job' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your leds blink request' }),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the leds blink request',
        default: undefined,
      }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          duration: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The duration to blink leds in seconds',
            }),
          ),
        },
        { description: 'The parameters of the leds blink request' },
      ),
    ),
    error: t.Optional(
      t.String({ description: 'An error message for a failed Blink LEDs execution, if present' }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsLedsBlinkParams: t.Object({ serial: t.String(), ledsBlinkId: t.String() }),
  getDeviceLiveToolsLedsBlinkResponse200: t.Object({
    ledsBlinkId: t.Optional(t.String({ description: 'ID of led blink job' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your leds blink request' }),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the leds blink request',
        default: undefined,
      }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          duration: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The duration to blink leds in seconds',
            }),
          ),
        },
        { description: 'The parameters of the leds blink request' },
      ),
    ),
    error: t.Optional(
      t.String({ description: 'An error message for a failed Blink LEDs execution, if present' }),
    ),
  }),
  createDeviceLiveToolsMacTableParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsMacTableBody: t.Object(
    {
      mac: t.Optional(
        t.String({
          description:
            "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
        }),
      ),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        mac: '00:11:22:a0:b1:c2',
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsMacTableResponse201: t.Object({
    macTableId: t.Optional(
      t.String({
        description: 'ID of the MAC table request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your MAC table request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          mac: t.Optional(
            t.String({
              description:
                "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
            }),
          ),
        },
        { description: 'MAC table request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the MAC table request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsMacTableParams: t.Object({ serial: t.String(), macTableId: t.String() }),
  getDeviceLiveToolsMacTableResponse200: t.Object({
    macTableId: t.Optional(
      t.String({
        description: 'ID of the MAC table request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your MAC table request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          mac: t.Optional(
            t.String({
              description:
                "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
            }),
          ),
        },
        { description: 'MAC table request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the MAC table request.',
        default: undefined,
      }),
    ),
    entries: t.Optional(
      t.Array(
        t.Object({
          mac: t.Optional(t.String({ description: 'The MAC address of the MAC entry' })),
          port: t.Optional(t.String({ description: 'The name of the interface of the MAC entry' })),
          vlanId: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The vlan id of the MAC entry' }),
          ),
        }),
        { description: 'MAC address table entries' },
      ),
    ),
    error: t.Optional(t.String({ description: 'An error message for a failed execution' })),
  }),
  createDeviceLiveToolsMulticastRoutingParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsMulticastRoutingBody: t.Object(
    {
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsMulticastRoutingResponse201: t.Object({
    multicastRoutingId: t.Optional(
      t.String({
        description:
          'ID of the Multicast routing request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'GET this URL to check the status of your Multicast routing request.',
      }),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'Multicast routing request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the Multicast routing request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsMulticastRoutingParams: t.Object({
    serial: t.String(),
    multicastRoutingId: t.String(),
  }),
  getDeviceLiveToolsMulticastRoutingResponse200: t.Object({
    multicastRoutingId: t.Optional(
      t.String({
        description:
          'ID of the Multicast routing request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'GET this URL to check the status of your Multicast routing request.',
      }),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'Multicast routing request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the Multicast routing request.',
        default: undefined,
      }),
    ),
    interfaces: t.Optional(
      t.Array(
        t.Object({
          ip: t.Optional(t.String({ description: 'Interface IP address' })),
          name: t.Optional(t.String({ description: 'Interface name' })),
          vrf: t.Optional(
            t.String({
              description:
                'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
            }),
          ),
          vrfType: t.Optional(
            t.String({
              description:
                'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
            }),
          ),
          ipVersion: t.Optional(
            t.String({
              description:
                'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
            }),
          ),
          subnet: t.Optional(t.String({ description: 'Subnet containing the interface' })),
          flags: t.Optional(
            t.Array(
              t.UnionEnum(['DISABLED', 'DOWN', 'DR', 'DVMRP', 'NO-NBR', 'PIM'], {
                default: undefined,
              }),
              { description: 'List of flags (unordered)' },
            ),
          ),
          neighbors: t.Optional(
            t.Array(t.String(), { description: 'Array of PIM Neighbor IP Addresses' }),
          ),
        }),
        { description: 'The interfaces that have PIM enabled' },
      ),
    ),
    routes: t.Optional(
      t.Array(
        t.Object({
          source: t.Optional(t.String({ description: 'Source IP or "Any"' })),
          group: t.Optional(t.String({ description: 'Group IP address' })),
          vrf: t.Optional(
            t.String({
              description:
                'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
            }),
          ),
          ipVersion: t.Optional(
            t.String({
              description:
                'IP version for the route. Included on networks with IOS XE 17.18 or higher',
            }),
          ),
          rendezvousPoint: t.Optional(
            t.String({ description: 'IP address of the rendezvous point' }),
          ),
          incomingInterfaceName: t.Optional(
            t.String({ description: 'Name of the Virtual Interface traffic is arriving on' }),
          ),
          outgoingInterfaceNames: t.Optional(
            t.Array(t.String(), { description: 'Array of outgoing Virtual Interface names' }),
          ),
          flags: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'ASSERTED',
                  'CACHE',
                  'IIF_REG',
                  'NULL_OIF',
                  'PMBR',
                  'REG',
                  'REG_SUPP',
                  'RP',
                  'SG',
                  'SPT',
                  'WC',
                ],
                { default: undefined },
              ),
              { description: 'List of flags (unordered)' },
            ),
          ),
        }),
        { description: 'The multicast routes' },
      ),
    ),
    error: t.Optional(t.String({ description: 'Description of the error.' })),
  }),
  createDeviceLiveToolsPingParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsPingBody: t.Object(
    {
      target: t.String({ description: 'FQDN, IPv4 or IPv6 address' }),
      count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Count parameter to pass to ping. [1..5], default 5',
        }),
      ),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        target: '75.75.75.75',
        count: 2,
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsPingResponse201: t.Object({
    pingId: t.Optional(t.String({ description: 'Id to check the status of your ping request.' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your ping request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          target: t.Optional(t.String({ description: 'IP address or FQDN to ping' })),
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of pings to send. [1..5], default 5',
            }),
          ),
        },
        { description: 'Ping request parameters' },
      ),
    ),
    status: t.Optional(t.String({ description: 'Status of the ping request.' })),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsPingParams: t.Object({ serial: t.String(), id: t.String() }),
  getDeviceLiveToolsPingResponse200: t.Object({
    pingId: t.Optional(t.String({ description: 'Id to check the status of your ping request.' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your ping request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          target: t.Optional(t.String({ description: 'IP address or FQDN to ping' })),
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of pings to send. [1..5], default 5',
            }),
          ),
        },
        { description: 'Ping request parameters' },
      ),
    ),
    status: t.Optional(t.String({ description: 'Status of the ping request.' })),
    results: t.Optional(
      t.Object(
        {
          sent: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of packets sent' }),
          ),
          received: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of packets received' }),
          ),
          loss: t.Optional(
            t.Object(
              {
                percentage: t.Optional(
                  t.Number({ format: 'float', description: 'Percentage of packets lost' }),
                ),
              },
              { description: 'Lost packets' },
            ),
          ),
          latencies: t.Optional(
            t.Object(
              {
                minimum: t.Optional(t.Number({ format: 'float', description: 'Minimum latency' })),
                average: t.Optional(t.Number({ format: 'float', description: 'Average latency' })),
                maximum: t.Optional(t.Number({ format: 'float', description: 'Maximum latency' })),
              },
              { description: 'Packet latency stats' },
            ),
          ),
          replies: t.Optional(
            t.Array(
              t.Object({
                sequenceId: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Sequence ID of the packet',
                  }),
                ),
                size: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Size of the packet in bytes',
                  }),
                ),
                latency: t.Optional(
                  t.Number({
                    format: 'float',
                    description: 'Latency of the packet in milliseconds',
                  }),
                ),
              }),
              { description: 'Received packets' },
            ),
          ),
        },
        { description: 'Results of the ping request.' },
      ),
    ),
  }),
  createDeviceLiveToolsPingDeviceParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsPingDeviceBody: t.Object(
    {
      count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Count parameter to pass to ping. [1..5], default 5',
        }),
      ),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        count: 3,
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsPingDeviceResponse201: t.Object({
    pingId: t.Optional(t.String({ description: 'Id to check the status of your ping request.' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your ping request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of pings to send. [1..5], default 5',
            }),
          ),
        },
        { description: 'Ping request parameters' },
      ),
    ),
    status: t.Optional(t.String({ description: 'Status of the ping request.' })),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsPingDeviceParams: t.Object({ serial: t.String(), id: t.String() }),
  getDeviceLiveToolsPingDeviceResponse200: t.Object({
    pingId: t.Optional(t.String({ description: 'Id to check the status of your ping request.' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your ping request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of pings to send. [1..5], default 5',
            }),
          ),
        },
        { description: 'Ping request parameters' },
      ),
    ),
    status: t.Optional(t.String({ description: 'Status of the ping request.' })),
    results: t.Optional(
      t.Object(
        {
          sent: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of packets sent' }),
          ),
          received: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of packets received' }),
          ),
          loss: t.Optional(
            t.Object(
              {
                percentage: t.Optional(
                  t.Number({ format: 'float', description: 'Percentage of packets lost' }),
                ),
              },
              { description: 'Lost packets' },
            ),
          ),
          latencies: t.Optional(
            t.Object(
              {
                minimum: t.Optional(t.Number({ format: 'float', description: 'Minimum latency' })),
                average: t.Optional(t.Number({ format: 'float', description: 'Average latency' })),
                maximum: t.Optional(t.Number({ format: 'float', description: 'Maximum latency' })),
              },
              { description: 'Packet latency stats' },
            ),
          ),
          replies: t.Optional(
            t.Array(
              t.Object({
                sequenceId: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Sequence ID of the packet',
                  }),
                ),
                size: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Size of the packet in bytes',
                  }),
                ),
                latency: t.Optional(
                  t.Number({
                    format: 'float',
                    description: 'Latency of the packet in milliseconds',
                  }),
                ),
              }),
              { description: 'Received packets' },
            ),
          ),
        },
        { description: 'Results of the ping request.' },
      ),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  createDeviceLiveToolsPortsCycleParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsPortsCycleBody: t.Object(
    {
      ports: t.Array(t.String(), {
        description:
          'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
      }),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        ports: ['2', '8'],
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsPortsCycleResponse201: t.Object({
    cyclePortId: t.Optional(t.String({ description: 'ID of the cycle port request' })),
    url: t.Optional(
      t.String({ description: 'GET this URL to check the status of your cycle port request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          ports: t.Optional(t.Array(t.String(), { description: 'A list of ports to cycle' })),
        },
        { description: 'Cycle port request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the cycle port request',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsPortsCycleParams: t.Object({ serial: t.String(), id: t.String() }),
  getDeviceLiveToolsPortsCycleResponse200: t.Object({
    cyclePortId: t.Optional(t.String({ description: 'ID of the cycle port request' })),
    url: t.Optional(
      t.String({ description: 'GET this URL to check the status of your cycle port request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          ports: t.Optional(t.Array(t.String(), { description: 'A list of ports to cycle' })),
        },
        { description: 'Cycle port request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the cycle port request',
        default: undefined,
      }),
    ),
    error: t.Optional(
      t.String({ description: 'An error message for a failed cycle port execution, if present' }),
    ),
  }),
  createDeviceLiveToolsPortsStatusParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsPortsStatusBody: t.Object(
    {
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsPortsStatusResponse201: t.Object({
    jobId: t.Optional(
      t.String({
        description: 'Id of the port status request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your port status request.' }),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'Port status request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the port status request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsPortsStatusParams: t.Object({ serial: t.String(), jobId: t.String() }),
  getDeviceLiveToolsPortsStatusResponse200: t.Object({
    jobId: t.Optional(
      t.String({
        description: 'Id of the port status request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your port status request.' }),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'Port status request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the port status request.',
        default: undefined,
      }),
    ),
    results: t.Optional(
      t.Array(
        t.Object({
          portId: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The identifier for the port' }),
          ),
          interface: t.Optional(
            t.Object(
              {
                name: t.Optional(
                  t.String({ description: 'The full interface identifier for this port' }),
                ),
                slot: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'The slot for this port' }),
                ),
                subslot: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The subslot for this port',
                  }),
                ),
                number: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The leaf interface number for this port',
                  }),
                ),
              },
              { description: 'The structured interface identifier for this port' },
            ),
          ),
          speed: t.Optional(t.String({ description: 'The negotiated port speed' })),
          status: t.Optional(
            t.UnionEnum(['connected', 'disconnected'], {
              description: 'The current link status of the port',
              default: undefined,
            }),
          ),
          duplex: t.Optional(t.Boolean({ description: 'Whether the port is in full-duplex mode' })),
          enabled: t.Optional(
            t.Boolean({ description: 'Whether the port is administratively enabled' }),
          ),
          power: t.Optional(
            t.Object(
              {
                isDrawing: t.Optional(
                  t.Boolean({ description: 'Whether the port is drawing power' }),
                ),
              },
              { description: 'Power state of the port' },
            ),
          ),
        }),
        { description: 'Port status results' },
      ),
    ),
    errors: t.Optional(
      t.Array(t.String(), { description: 'Any errors encountered while retrieving port status' }),
    ),
  }),
  createDeviceLiveToolsPowerUsageParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsPowerUsageBody: t.Object(
    {
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsPowerUsageResponse201: t.Object({
    jobId: t.Optional(
      t.String({
        description: 'Id of the power usage request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your power usage request.' }),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'Power usage request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the power usage request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsPowerUsageParams: t.Object({ serial: t.String(), jobId: t.String() }),
  getDeviceLiveToolsPowerUsageResponse200: t.Object({
    jobId: t.Optional(
      t.String({
        description: 'Id of the power usage request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your power usage request.' }),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'Power usage request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the power usage request.',
        default: undefined,
      }),
    ),
    results: t.Optional(
      t.Object(
        {
          instant: t.Optional(
            t.Number({
              format: 'float',
              description:
                'Instantaneous device power usage measured when this job result was generated.',
            }),
          ),
          peak: t.Optional(
            t.Number({
              format: 'float',
              description: 'Highest device power usage observed since the last reboot.',
            }),
          ),
          budget: t.Optional(
            t.Number({
              format: 'float',
              description:
                'Total power reserved for the device, defined by hardware and system specifications.',
            }),
          ),
        },
        { description: 'Power values, in watts, reported by the device for this job result.' },
      ),
    ),
    errors: t.Optional(
      t.Array(t.String(), {
        description: 'Any errors encountered while retrieving power usage details',
      }),
    ),
  }),
  createDeviceLiveToolsRouteDetailParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsRouteDetailBody: t.Object(
    {
      type: t.Literal('BGP', {
        description: "The type of the route provided. The only supported value for now is 'BGP'.",
      }),
      vrf: t.Object(
        { name: t.String({ description: 'The name of the route VRF.' }) },
        { description: 'The route VRF to inspect.' },
      ),
      destination: t.Object(
        {
          subnet: t.String({
            description: 'The route destination subnet, represented in CIDR format.',
          }),
        },
        { description: 'The destination of the route provided' },
      ),
      nextHop: t.Object(
        {
          address: t.String({
            description: 'The route next-hop represented in regular ip format.',
          }),
        },
        { description: 'The next-hop-IP of the route provided.' },
      ),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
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
    },
  ),
  createDeviceLiveToolsRouteDetailResponse201: t.Object({
    jobId: t.Optional(
      t.String({
        description: 'ID of the route details request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this URL to check the status of your route details request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number.' })),
          type: t.Optional(
            t.Literal('BGP', {
              description: "The route type to inspect. The only supported value is 'BGP'.",
            }),
          ),
          vrf: t.Optional(
            t.Object(
              { name: t.Optional(t.String({ description: 'The name of the route VRF.' })) },
              { description: 'The route VRF to inspect.' },
            ),
          ),
          destination: t.Optional(
            t.Object(
              {
                subnet: t.Optional(
                  t.String({ description: 'The destination subnet in CIDR format.' }),
                ),
              },
              { description: 'The route destination to inspect.' },
            ),
          ),
          nextHop: t.Optional(
            t.Object(
              { address: t.Optional(t.String({ description: 'The IP address of the next hop.' })) },
              { description: 'The next hop to inspect.' },
            ),
          ),
        },
        { description: 'Route details request parameters.' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the route details request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsRouteDetailParams: t.Object({ serial: t.String(), jobId: t.String() }),
  getDeviceLiveToolsRouteDetailResponse200: t.Object({
    jobId: t.Optional(
      t.String({
        description: 'ID of the route details request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'GET this URL to check the status of your route details request.' }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number.' })),
          type: t.Optional(
            t.Literal('BGP', {
              description: "The route type to inspect. The only supported value is 'BGP'.",
            }),
          ),
          vrf: t.Optional(
            t.Object(
              { name: t.Optional(t.String({ description: 'The name of the route VRF.' })) },
              { description: 'The route VRF to inspect.' },
            ),
          ),
          destination: t.Optional(
            t.Object(
              {
                subnet: t.Optional(
                  t.String({ description: 'The destination subnet in CIDR format.' }),
                ),
              },
              { description: 'The route destination to inspect.' },
            ),
          ),
          nextHop: t.Optional(
            t.Object(
              { address: t.Optional(t.String({ description: 'The IP address of the next hop.' })) },
              { description: 'The next hop to inspect.' },
            ),
          ),
        },
        { description: 'Route details request parameters.' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the route details request.',
        default: undefined,
      }),
    ),
    results: t.Optional(
      t.Object(
        {
          isActive: t.Optional(
            t.Boolean({ description: 'Whether the device reports the route as active.' }),
          ),
          bgp: t.Optional(
            t.Object(
              {
                type: t.Optional(
                  t.UnionEnum(['EBGP', 'IBGP'], {
                    description: 'The BGP route type reported by the device.',
                    default: undefined,
                  }),
                ),
                metrics: t.Optional(
                  t.Object(
                    {
                      localPreference: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
                        }),
                      ),
                      multiExitDiscriminator: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
                        }),
                      ),
                      weight: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
                        }),
                      ),
                    },
                    { description: 'BGP route metrics reported by the device.' },
                  ),
                ),
                autonomousSystem: t.Optional(
                  t.Object(
                    {
                      path: t.Optional(
                        t.Array(t.Integer({ maximum: 9007199254740991 }), {
                          description:
                            'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
                        }),
                      ),
                    },
                    { description: 'BGP autonomous system details reported by the device.' },
                  ),
                ),
                communities: t.Optional(
                  t.Object(
                    {
                      extended: t.Optional(
                        t.Array(t.String(), {
                          description: 'Extended BGP community values reported by the device.',
                        }),
                      ),
                    },
                    { description: 'BGP community details reported by the device.' },
                  ),
                ),
              },
              { description: 'BGP route details returned by the device.' },
            ),
          ),
        },
        { description: 'Route details returned by the device for this job result.' },
      ),
    ),
    errors: t.Optional(
      t.Array(t.String(), {
        description: 'Any errors encountered while retrieving route details.',
      }),
    ),
  }),
  createDeviceLiveToolsRoutingTableLookupParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsRoutingTableLookupBody: t.Object(
    {
      type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'The type of route defined', default: undefined },
        ),
      ),
      destination: t.Optional(
        t.Object(
          {
            address: t.Optional(
              t.String({
                description: 'The destination IP address to find a longest prefix match route',
              }),
            ),
            subnet: t.Optional(
              t.String({
                description: 'The destination subnet in CIDR format to find matching routes',
              }),
            ),
          },
          { description: 'The destination IP or subnet to lookup' },
        ),
      ),
      nextHop: t.Optional(
        t.Object(
          { address: t.Optional(t.String({ description: 'The IP address of the next hop' })) },
          { description: 'The next hop to lookup' },
        ),
      ),
      vpn: t.Optional(
        t.Object(
          {
            peer: t.Optional(
              t.Object(
                { id: t.Optional(t.String({ description: 'The Network ID of the VPN peer' })) },
                { description: 'The VPN peer to lookup' },
              ),
            ),
          },
          { description: 'VPN related search criteria' },
        ),
      ),
      vrf: t.Optional(
        t.Object(
          {
            names: t.Optional(
              t.Array(t.String(), {
                description:
                  'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
              }),
            ),
          },
          { description: 'Virtual routing and forwarding (VRF) search criteria' },
        ),
      ),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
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
    },
  ),
  createDeviceLiveToolsRoutingTableLookupResponse201: t.Object({
    lookupId: t.Optional(
      t.String({
        description:
          'Id of the route table lookup request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'GET this url to check the status of your routing table lookup request.',
      }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          type: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { description: 'The type of route defined', default: undefined },
            ),
          ),
          destination: t.Optional(
            t.Object(
              {
                address: t.Optional(
                  t.String({
                    description: 'The destination IP address to find a longest prefix match route',
                  }),
                ),
                subnet: t.Optional(
                  t.String({
                    description: 'The destination subnet in CIDR format to find matching routes',
                  }),
                ),
              },
              { description: 'The destination details to lookup' },
            ),
          ),
          nextHop: t.Optional(
            t.Object(
              { address: t.Optional(t.String({ description: 'The IP address of the next hop' })) },
              { description: 'The next hop to lookup' },
            ),
          ),
          vpn: t.Optional(
            t.Object(
              {
                peer: t.Optional(
                  t.Object(
                    { id: t.Optional(t.String({ description: 'The Network ID of the VPN peer' })) },
                    { description: 'The VPN peer to lookup' },
                  ),
                ),
              },
              { description: 'VPN related search criteria' },
            ),
          ),
          vrf: t.Optional(
            t.Object(
              {
                names: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                  }),
                ),
              },
              { description: 'Virtual routing and forwarding (VRF) search criteria' },
            ),
          ),
        },
        { description: 'Routing table lookup request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the routing table lookup request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsRoutingTableLookupParams: t.Object({ serial: t.String(), id: t.String() }),
  getDeviceLiveToolsRoutingTableLookupResponse200: t.Object({
    lookupId: t.Optional(
      t.String({
        description:
          'Id of the route table lookup request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'GET this url to check the status of your routing table lookup request.',
      }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          type: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { description: 'The type of route defined', default: undefined },
            ),
          ),
          destination: t.Optional(
            t.Object(
              {
                address: t.Optional(
                  t.String({
                    description: 'The destination IP address to find a longest prefix match route',
                  }),
                ),
                subnet: t.Optional(
                  t.String({
                    description: 'The destination subnet in CIDR format to find matching routes',
                  }),
                ),
              },
              { description: 'The destination details to lookup' },
            ),
          ),
          nextHop: t.Optional(
            t.Object(
              { address: t.Optional(t.String({ description: 'The IP address of the next hop' })) },
              { description: 'The next hop to lookup' },
            ),
          ),
          vpn: t.Optional(
            t.Object(
              {
                peer: t.Optional(
                  t.Object(
                    { id: t.Optional(t.String({ description: 'The Network ID of the VPN peer' })) },
                    { description: 'The VPN peer to lookup' },
                  ),
                ),
              },
              { description: 'VPN related search criteria' },
            ),
          ),
          vrf: t.Optional(
            t.Object(
              {
                names: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                  }),
                ),
              },
              { description: 'Virtual routing and forwarding (VRF) search criteria' },
            ),
          ),
        },
        { description: 'Routing table lookup request parameters' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the routing table lookup request.',
        default: undefined,
      }),
    ),
    entries: t.Optional(
      t.Array(
        t.Object({
          type: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { description: 'The type of route defined', default: undefined },
            ),
          ),
          subnet: t.Optional(t.String({ description: 'The subnet of the route in CIDR format' })),
          nextHops: t.Optional(
            t.Array(
              t.Object({
                number: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                  }),
                ),
                address: t.Optional(t.String({ description: 'The IP address of the next hop' })),
                vlan: t.Optional(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'VLAN ID' })),
                      name: t.Optional(t.String({ description: 'VLAN name' })),
                    },
                    { description: 'The VLAN associated with this next hop' },
                  ),
                ),
                vpn: t.Optional(
                  t.Object(
                    {
                      peer: t.Optional(
                        t.Object(
                          {
                            id: t.Optional(
                              t.String({ description: 'The Network ID of the VPN peer' }),
                            ),
                            name: t.Optional(t.String({ description: 'The name of the VPN peer' })),
                          },
                          { description: 'The VPN peer details' },
                        ),
                      ),
                    },
                    { description: 'The VPN peer details, if the next hop is a VPN peer' },
                  ),
                ),
              }),
              {
                description:
                  'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
              },
            ),
          ),
          ipVersion: t.Optional(
            t.UnionEnum(['ipv4', 'ipv6'], {
              description: "The IP version of the route'",
              default: undefined,
            }),
          ),
          vrf: t.Optional(
            t.Object(
              { name: t.Optional(t.String({ description: 'VRF name' })) },
              { description: 'The VRF details for the route' },
            ),
          ),
        }),
        { description: 'Routing table entries that match the search criteria' },
      ),
    ),
    errors: t.Optional(
      t.Array(t.String(), { description: 'An error message for a failed execution' }),
    ),
  }),
  createDeviceLiveToolsRoutingTableSummaryParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsRoutingTableSummaryBody: t.Object(
    {
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsRoutingTableSummaryResponse201: t.Object({
    summaryId: t.Optional(
      t.String({
        description:
          'Id of the route table summary request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'GET this url to check the status of your routing table summary request.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the routing table summary request.',
        default: undefined,
      }),
    ),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsRoutingTableSummaryParams: t.Object({ serial: t.String(), id: t.String() }),
  getDeviceLiveToolsRoutingTableSummaryResponse200: t.Object({
    summaryId: t.Optional(
      t.String({
        description:
          'Id of the route table summary request. Used to check the status of the request.',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'GET this url to check the status of your routing table summary request.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the routing table summary request.',
        default: undefined,
      }),
    ),
    counts: t.Optional(
      t.Object(
        {
          total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Total number of routes in the routing table',
            }),
          ),
          byVrf: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'Name of the VRF' })),
                byProtocol: t.Optional(
                  t.Object(
                    {
                      ipv4: t.Optional(
                        t.Object(
                          {
                            total: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'The total IPv4 route count in the VRF',
                              }),
                            ),
                          },
                          { description: 'The IPv4 counts in the VRF' },
                        ),
                      ),
                      ipv6: t.Optional(
                        t.Object(
                          {
                            total: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'The total IPv6 route count in the VRF',
                              }),
                            ),
                          },
                          { description: 'The IPv6 counts in the VRF' },
                        ),
                      ),
                    },
                    { description: 'Routing table counts by protocol' },
                  ),
                ),
              }),
              { description: 'Routing table counts by VRF' },
            ),
          ),
        },
        { description: 'Routing table summary counts' },
      ),
    ),
    errors: t.Optional(
      t.Array(t.String(), { description: 'An error message for a failed execution' }),
    ),
  }),
  createDeviceLiveToolsThroughputTestParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsThroughputTestBody: t.Object(
    {
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsThroughputTestResponse201: t.Object({
    throughputTestId: t.Optional(t.String({ description: 'ID of throughput test job' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your throughput test request' }),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the throughput test request',
        default: undefined,
      }),
    ),
    result: t.Optional(
      t.Object(
        {
          speeds: t.Optional(
            t.Object(
              {
                downstream: t.Optional(
                  t.Number({
                    format: 'float',
                    description: 'Shows the download speed from shard (Mbps)',
                  }),
                ),
              },
              { description: 'Shows the speeds (Mbps)' },
            ),
          ),
        },
        { description: 'Result of the throughput test request' },
      ),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'The parameters of the throughput test request' },
      ),
    ),
    error: t.Optional(t.String({ description: 'Description of the error.' })),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsThroughputTestParams: t.Object({
    serial: t.String(),
    throughputTestId: t.String(),
  }),
  getDeviceLiveToolsThroughputTestResponse200: t.Object({
    throughputTestId: t.Optional(t.String({ description: 'ID of throughput test job' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your throughput test request' }),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the throughput test request',
        default: undefined,
      }),
    ),
    result: t.Optional(
      t.Object(
        {
          speeds: t.Optional(
            t.Object(
              {
                downstream: t.Optional(
                  t.Number({
                    format: 'float',
                    description: 'Shows the download speed from shard (Mbps)',
                  }),
                ),
              },
              { description: 'Shows the speeds (Mbps)' },
            ),
          ),
        },
        { description: 'Result of the throughput test request' },
      ),
    ),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'The parameters of the throughput test request' },
      ),
    ),
    error: t.Optional(t.String({ description: 'Description of the error.' })),
  }),
  createDeviceLiveToolsWakeOnLanParams: t.Object({ serial: t.String() }),
  createDeviceLiveToolsWakeOnLanBody: t.Object(
    {
      vlanId: t.Integer({
        maximum: 9007199254740991,
        description: "The target's VLAN (1 to 4094)",
      }),
      mac: t.String({ description: "The target's MAC address" }),
      callback: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.String({
                description:
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
              }),
            ),
            sharedSecret: t.Optional(
              t.String({
                description:
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
              }),
            ),
            httpServer: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                },
                { description: 'The webhook receiver used for the callback webhook.' },
              ),
            ),
            payloadTemplate: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({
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
      example: {
        vlanId: 12,
        mac: '00:11:22:33:44:55',
        callback: {
          url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
          sharedSecret: 'secret',
          httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
          payloadTemplate: { id: 'wpt_2100' },
        },
      },
    },
  ),
  createDeviceLiveToolsWakeOnLanResponse201: t.Object({
    wakeOnLanId: t.Optional(t.String({ description: 'ID of the Wake-on-LAN job' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your ping request' }),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the Wake-on-LAN request',
        default: undefined,
      }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          vlanId: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: "The target's VLAN (1 to 4094)" }),
          ),
          mac: t.Optional(t.String({ description: "The target's MAC address" })),
        },
        { description: 'The parameters of the Wake-on-LAN request' },
      ),
    ),
    error: t.Optional(t.String({ description: 'An error message for a failed execution' })),
    callback: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            }),
          ),
          status: t.Optional(t.String({ description: 'The status of the callback' })),
        },
        { description: 'Information for callback used to send back results' },
      ),
    ),
  }),
  getDeviceLiveToolsWakeOnLanParams: t.Object({ serial: t.String(), wakeOnLanId: t.String() }),
  getDeviceLiveToolsWakeOnLanResponse200: t.Object({
    wakeOnLanId: t.Optional(t.String({ description: 'ID of the Wake-on-LAN job' })),
    url: t.Optional(
      t.String({ description: 'GET this url to check the status of your ping request' }),
    ),
    status: t.Optional(
      t.UnionEnum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'], {
        description: 'Status of the Wake-on-LAN request',
        default: undefined,
      }),
    ),
    request: t.Optional(
      t.Object(
        {
          serial: t.Optional(t.String({ description: 'Device serial number' })),
          vlanId: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: "The target's VLAN (1 to 4094)" }),
          ),
          mac: t.Optional(t.String({ description: "The target's MAC address" })),
        },
        { description: 'The parameters of the Wake-on-LAN request' },
      ),
    ),
    error: t.Optional(t.String({ description: 'An error message for a failed execution' })),
  }),
  getDeviceLldpCdpParams: t.Object({ serial: t.String() }),
  getDeviceLldpCdpResponse200: t.Object({
    sourceMac: t.Optional(t.String({ description: 'Source MAC address' })),
    ports: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            lldp: t.Optional(
              t.Object(
                {
                  systemName: t.Optional(t.String({ description: 'Device system name' })),
                  systemDescription: t.Optional(
                    t.String({ description: 'Device system description' }),
                  ),
                  portId: t.Optional(t.String({ description: 'ID for the port' })),
                  chassisId: t.Optional(t.String({ description: 'Chassis ID' })),
                  managementVlan: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Management VLAN' }),
                  ),
                  portVlan: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Port VLAN' }),
                  ),
                  managementAddress: t.Optional(t.String({ description: 'Management IP address' })),
                  portDescription: t.Optional(t.String({ description: 'Port description' })),
                  systemCapabilities: t.Optional(t.String({ description: 'System capabilities' })),
                  sourcePort: t.Optional(t.String({ description: 'Source port' })),
                },
                { description: 'lldp information' },
              ),
            ),
            cdp: t.Optional(
              t.Object(
                {
                  platform: t.Optional(t.String({ description: 'Platform' })),
                  deviceId: t.Optional(t.String({ description: 'ID for the device' })),
                  model: t.Optional(t.String({ description: 'Model for the device' })),
                  version: t.Optional(t.String({ description: 'Version for the device' })),
                  portId: t.Optional(t.String({ description: 'ID for the port' })),
                  nativeVlan: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Native VLAN' }),
                  ),
                  vtpManagementDomain: t.Optional(
                    t.String({ description: 'VTP management domain' }),
                  ),
                  capabilities: t.Optional(t.String({ description: 'Capabilities' })),
                  address: t.Optional(t.String({ description: 'Management IP address' })),
                  sourcePort: t.Optional(t.String({ description: 'Source port' })),
                },
                { description: 'cdp information' },
              ),
            ),
            deviceMac: t.Optional(t.String({ description: 'MAC address for the device' })),
            device: t.Optional(
              t.Object(
                { url: t.Optional(t.String({ description: 'Dashboard Url for the device' })) },
                { description: 'Associated device information' },
              ),
            ),
          },
          { description: 'lldp and/or cdp information, keyed by port' },
        ),
        { description: 'Mapping of ports to lldp and/or cdp information' },
      ),
    ),
  }),
  getDeviceLossAndLatencyHistoryParams: t.Object({ serial: t.String() }),
  getDeviceLossAndLatencyHistoryQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 2678400 })),
    resolution: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    uplink: t.Optional(
      t.UnionEnum(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'], { default: undefined }),
    ),
    ip: t.String(),
  }),
  getDeviceLossAndLatencyHistoryResponse200: t.Array(
    t.Object({
      startTime: t.Optional(t.Date({ description: 'Start time of the sample' })),
      endTime: t.Optional(t.Date({ description: 'End time of the sample' })),
      lossPercent: t.Optional(
        t.Number({ format: 'float', description: 'Percentage of packets lost' }),
      ),
      latencyMs: t.Optional(t.Number({ format: 'float', description: 'Latency in milliseconds' })),
      goodput: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of useful information bits delivered',
        }),
      ),
      jitter: t.Optional(t.Number({ format: 'float', description: 'Jitter, in milliseconds' })),
    }),
  ),
  getDeviceManagementInterfaceParams: t.Object({ serial: t.String() }),
  getDeviceManagementInterfaceResponse200: t.Object({
    ddnsHostnames: t.Optional(
      t.Object(
        {
          activeDdnsHostname: t.Optional(t.String({ description: 'Active dynamic DNS hostname.' })),
          ddnsHostnameWan1: t.Optional(t.String({ description: 'WAN 1 dynamic DNS hostname.' })),
          ddnsHostnameWan2: t.Optional(t.String({ description: 'WAN 2 dynamic DNS hostname.' })),
        },
        { description: 'Dynamic DNS hostnames.' },
      ),
    ),
    wan1: t.Optional(
      t.Object(
        {
          wanEnabled: t.Optional(
            t.String({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            }),
          ),
          usingStaticIp: t.Optional(
            t.Boolean({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            }),
          ),
          staticIp: t.Optional(
            t.String({ description: 'The IP the device should use on the WAN.' }),
          ),
          staticSubnetMask: t.Optional(t.String({ description: 'The subnet mask for the WAN.' })),
          staticGatewayIp: t.Optional(
            t.String({ description: 'The IP of the gateway on the WAN.' }),
          ),
          staticDns: t.Optional(t.Array(t.String(), { description: 'Up to two DNS IPs.' })),
          vlan: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            }),
          ),
          vrf: t.Optional(
            t.Union([
              t.Object(
                {
                  name: t.Optional(
                    t.Union([t.String({ description: 'The name of the VRF.' }), t.Null()]),
                  ),
                },
                {
                  description:
                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'WAN 1 settings' },
      ),
    ),
    wan2: t.Optional(
      t.Object(
        {
          wanEnabled: t.Optional(
            t.String({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            }),
          ),
          usingStaticIp: t.Optional(
            t.Boolean({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            }),
          ),
          staticIp: t.Optional(
            t.String({ description: 'The IP the device should use on the WAN.' }),
          ),
          staticSubnetMask: t.Optional(t.String({ description: 'The subnet mask for the WAN.' })),
          staticGatewayIp: t.Optional(
            t.String({ description: 'The IP of the gateway on the WAN.' }),
          ),
          staticDns: t.Optional(t.Array(t.String(), { description: 'Up to two DNS IPs.' })),
          vlan: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            }),
          ),
          vrf: t.Optional(
            t.Union([
              t.Object(
                {
                  name: t.Optional(
                    t.Union([t.String({ description: 'The name of the VRF.' }), t.Null()]),
                  ),
                },
                {
                  description:
                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'WAN 2 settings (only for MX devices)' },
      ),
    ),
  }),
  updateDeviceManagementInterfaceParams: t.Object({ serial: t.String() }),
  updateDeviceManagementInterfaceBody: t.Object(
    {
      wan1: t.Optional(
        t.Object(
          {
            wanEnabled: t.Optional(
              t.UnionEnum(['disabled', 'enabled', 'not configured'], {
                description:
                  "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                default: undefined,
              }),
            ),
            usingStaticIp: t.Optional(
              t.Boolean({
                description: 'Configure the interface to have static IP settings or use DHCP.',
              }),
            ),
            staticIp: t.Optional(
              t.String({ description: 'The IP the device should use on the WAN.' }),
            ),
            staticGatewayIp: t.Optional(
              t.String({ description: 'The IP of the gateway on the WAN.' }),
            ),
            staticSubnetMask: t.Optional(t.String({ description: 'The subnet mask for the WAN.' })),
            staticDns: t.Optional(t.Array(t.String(), { description: 'Up to two DNS IPs.' })),
            vlan: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'WAN 1 settings' },
        ),
      ),
      wan2: t.Optional(
        t.Object(
          {
            wanEnabled: t.Optional(
              t.UnionEnum(['disabled', 'enabled', 'not configured'], {
                description:
                  "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                default: undefined,
              }),
            ),
            usingStaticIp: t.Optional(
              t.Boolean({
                description: 'Configure the interface to have static IP settings or use DHCP.',
              }),
            ),
            staticIp: t.Optional(
              t.String({ description: 'The IP the device should use on the WAN.' }),
            ),
            staticGatewayIp: t.Optional(
              t.String({ description: 'The IP of the gateway on the WAN.' }),
            ),
            staticSubnetMask: t.Optional(t.String({ description: 'The subnet mask for the WAN.' })),
            staticDns: t.Optional(t.Array(t.String(), { description: 'Up to two DNS IPs.' })),
            vlan: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'WAN 2 settings (only for MX devices)' },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateDeviceManagementInterfaceResponse200: t.Object({
    ddnsHostnames: t.Optional(
      t.Object(
        {
          activeDdnsHostname: t.Optional(t.String({ description: 'Active dynamic DNS hostname.' })),
          ddnsHostnameWan1: t.Optional(t.String({ description: 'WAN 1 dynamic DNS hostname.' })),
          ddnsHostnameWan2: t.Optional(t.String({ description: 'WAN 2 dynamic DNS hostname.' })),
        },
        { description: 'Dynamic DNS hostnames.' },
      ),
    ),
    wan1: t.Optional(
      t.Object(
        {
          wanEnabled: t.Optional(
            t.String({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            }),
          ),
          usingStaticIp: t.Optional(
            t.Boolean({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            }),
          ),
          staticIp: t.Optional(
            t.String({ description: 'The IP the device should use on the WAN.' }),
          ),
          staticSubnetMask: t.Optional(t.String({ description: 'The subnet mask for the WAN.' })),
          staticGatewayIp: t.Optional(
            t.String({ description: 'The IP of the gateway on the WAN.' }),
          ),
          staticDns: t.Optional(t.Array(t.String(), { description: 'Up to two DNS IPs.' })),
          vlan: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            }),
          ),
          vrf: t.Optional(
            t.Union([
              t.Object(
                {
                  name: t.Optional(
                    t.Union([t.String({ description: 'The name of the VRF.' }), t.Null()]),
                  ),
                },
                {
                  description:
                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'WAN 1 settings' },
      ),
    ),
    wan2: t.Optional(
      t.Object(
        {
          wanEnabled: t.Optional(
            t.String({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            }),
          ),
          usingStaticIp: t.Optional(
            t.Boolean({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            }),
          ),
          staticIp: t.Optional(
            t.String({ description: 'The IP the device should use on the WAN.' }),
          ),
          staticSubnetMask: t.Optional(t.String({ description: 'The subnet mask for the WAN.' })),
          staticGatewayIp: t.Optional(
            t.String({ description: 'The IP of the gateway on the WAN.' }),
          ),
          staticDns: t.Optional(t.Array(t.String(), { description: 'Up to two DNS IPs.' })),
          vlan: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            }),
          ),
          vrf: t.Optional(
            t.Union([
              t.Object(
                {
                  name: t.Optional(
                    t.Union([t.String({ description: 'The name of the VRF.' }), t.Null()]),
                  ),
                },
                {
                  description:
                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'WAN 2 settings (only for MX devices)' },
      ),
    ),
  }),
  rebootDeviceParams: t.Object({ serial: t.String() }),
  rebootDeviceResponse202: t.Object({
    success: t.Optional(t.Boolean({ description: 'Shows the success of the reboot' })),
  }),
  getDeviceSensorCommandsParams: t.Object({ serial: t.String() }),
  getDeviceSensorCommandsQuery: t.Object({
    operations: t.Optional(t.Array(t.String())),
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
    sortOrder: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 2592000 })),
  }),
  getDeviceSensorCommandsResponse200: t.Array(
    t.Object({
      commandId: t.Optional(
        t.String({ description: 'ID to check the status of the command request' }),
      ),
      createdAt: t.Optional(t.Date({ description: 'Time when the command was triggered' })),
      completedAt: t.Optional(t.Date({ description: 'Time when the command was completed' })),
      createdBy: t.Optional(
        t.Object(
          {
            adminId: t.Optional(t.String({ description: 'ID of the admin' })),
            name: t.Optional(t.String({ description: 'Name of the admin' })),
            email: t.Optional(t.String({ description: 'Email of the admin' })),
          },
          { description: 'Information about the admin who triggered the command' },
        ),
      ),
      operation: t.Optional(
        t.UnionEnum(
          [
            'cycleDownstreamPower',
            'disableDownstreamPower',
            'enableDownstreamPower',
            'refreshData',
          ],
          { description: 'Operation run on the sensor', default: undefined },
        ),
      ),
      status: t.Optional(
        t.UnionEnum(['completed', 'failed', 'in_progress', 'pending'], {
          description: 'Status of the command request',
          default: undefined,
        }),
      ),
      errors: t.Optional(t.Array(t.String(), { description: 'Array of errors if failed' })),
    }),
  ),
  createDeviceSensorCommandParams: t.Object({ serial: t.String() }),
  createDeviceSensorCommandBody: t.Object(
    {
      operation: t.UnionEnum(
        ['cycleDownstreamPower', 'disableDownstreamPower', 'enableDownstreamPower', 'refreshData'],
        {
          description:
            "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
          default: undefined,
        },
      ),
    },
    { example: { operation: 'disableDownstreamPower' } },
  ),
  createDeviceSensorCommandResponse201: t.Object({
    commandId: t.Optional(
      t.String({ description: 'ID to check the status of the command request' }),
    ),
    createdAt: t.Optional(t.Date({ description: 'Time when the command was triggered' })),
    completedAt: t.Optional(t.Date({ description: 'Time when the command was completed' })),
    createdBy: t.Optional(
      t.Object(
        {
          adminId: t.Optional(t.String({ description: 'ID of the admin' })),
          name: t.Optional(t.String({ description: 'Name of the admin' })),
          email: t.Optional(t.String({ description: 'Email of the admin' })),
        },
        { description: 'Information about the admin who triggered the command' },
      ),
    ),
    operation: t.Optional(
      t.UnionEnum(
        ['cycleDownstreamPower', 'disableDownstreamPower', 'enableDownstreamPower', 'refreshData'],
        { description: 'Operation run on the sensor', default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['completed', 'failed', 'in_progress', 'pending'], {
        description: 'Status of the command request',
        default: undefined,
      }),
    ),
    errors: t.Optional(t.Array(t.String(), { description: 'Array of errors if failed' })),
  }),
  getDeviceSensorCommandParams: t.Object({ serial: t.String(), commandId: t.String() }),
  getDeviceSensorCommandResponse200: t.Object({
    commandId: t.Optional(
      t.String({ description: 'ID to check the status of the command request' }),
    ),
    createdAt: t.Optional(t.Date({ description: 'Time when the command was triggered' })),
    completedAt: t.Optional(t.Date({ description: 'Time when the command was completed' })),
    createdBy: t.Optional(
      t.Object(
        {
          adminId: t.Optional(t.String({ description: 'ID of the admin' })),
          name: t.Optional(t.String({ description: 'Name of the admin' })),
          email: t.Optional(t.String({ description: 'Email of the admin' })),
        },
        { description: 'Information about the admin who triggered the command' },
      ),
    ),
    operation: t.Optional(
      t.UnionEnum(
        ['cycleDownstreamPower', 'disableDownstreamPower', 'enableDownstreamPower', 'refreshData'],
        { description: 'Operation run on the sensor', default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['completed', 'failed', 'in_progress', 'pending'], {
        description: 'Status of the command request',
        default: undefined,
      }),
    ),
    errors: t.Optional(t.Array(t.String(), { description: 'Array of errors if failed' })),
  }),
  getDeviceSensorRelationshipsParams: t.Object({ serial: t.String() }),
  getDeviceSensorRelationshipsResponse200: t.Object({
    livestream: t.Optional(
      t.Object(
        {
          relatedDevices: t.Optional(
            t.Array(
              t.Object({
                serial: t.Optional(t.String({ description: 'The serial of the related device' })),
                productType: t.Optional(
                  t.UnionEnum(['camera', 'sensor'], {
                    description: 'The product type of the related device',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'An array of the related devices for the role' },
            ),
          ),
        },
        {
          description:
            "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
        },
      ),
    ),
  }),
  updateDeviceSensorRelationshipsParams: t.Object({ serial: t.String() }),
  updateDeviceSensorRelationshipsBody: t.Object(
    {
      livestream: t.Optional(
        t.Object(
          {
            relatedDevices: t.Array(
              t.Object({ serial: t.String({ description: 'The serial of the related device' }) }),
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
    { example: {} },
  ),
  updateDeviceSensorRelationshipsResponse200: t.Object({
    livestream: t.Optional(
      t.Object(
        {
          relatedDevices: t.Optional(
            t.Array(
              t.Object({
                serial: t.Optional(t.String({ description: 'The serial of the related device' })),
                productType: t.Optional(
                  t.UnionEnum(['camera', 'sensor'], {
                    description: 'The product type of the related device',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'An array of the related devices for the role' },
            ),
          ),
        },
        {
          description:
            "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
        },
      ),
    ),
  }),
  getDeviceSwitchPortsParams: t.Object({ serial: t.String() }),
  getDeviceSwitchPortsResponse200: t.Array(
    t.Object({
      portId: t.Optional(t.String({ description: 'The identifier of the switch port.' })),
      name: t.Optional(
        t.String({
          description:
            'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
        }),
      ),
      tags: t.Optional(
        t.Array(t.String(), { description: 'The list of tags of the switch port.' }),
      ),
      enabled: t.Optional(t.Boolean({ description: 'The status of the switch port.' })),
      poeEnabled: t.Optional(t.Boolean({ description: 'The PoE status of the switch port.' })),
      perpetualPoe: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description:
                  'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
              }),
            ),
          },
          { description: 'Perpetual PoE settings for the switch port.' },
        ),
      ),
      fastPoe: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description:
                  'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
              }),
            ),
          },
          { description: 'Fast PoE settings for the switch port.' },
        ),
      ),
      type: t.Optional(
        t.UnionEnum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'], {
          description:
            "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
          default: undefined,
        }),
      ),
      vlan: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
        }),
      ),
      voiceVlan: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The voice VLAN of the switch port. Only applicable to access ports.',
        }),
      ),
      allowedVlans: t.Optional(
        t.String({
          description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
        }),
      ),
      isolationEnabled: t.Optional(
        t.Boolean({ description: 'The isolation status of the switch port.' }),
      ),
      rstpEnabled: t.Optional(
        t.Boolean({ description: 'The rapid spanning tree protocol status.' }),
      ),
      stpGuard: t.Optional(
        t.UnionEnum(['bpdu guard', 'disabled', 'loop guard', 'root guard'], {
          description:
            "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
          default: undefined,
        }),
      ),
      stpPortFastTrunk: t.Optional(
        t.Boolean({ description: 'The state of STP PortFast Trunk on the switch port.' }),
      ),
      linkNegotiation: t.Optional(t.String({ description: 'The link speed for the switch port.' })),
      linkNegotiationCapabilities: t.Optional(
        t.Array(t.String(), { description: 'Available link speeds for the switch port.' }),
      ),
      portScheduleId: t.Optional(
        t.String({
          description: 'The ID of the port schedule. A value of null will clear the port schedule.',
        }),
      ),
      schedule: t.Optional(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'The ID of the port schedule.' })),
            name: t.Optional(t.String({ description: 'The name of the port schedule.' })),
          },
          { description: 'The port schedule data.' },
        ),
      ),
      udld: t.Optional(
        t.UnionEnum(['Alert only', 'Disabled', 'Enforce', 'N/A'], {
          description:
            'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
          default: undefined,
        }),
      ),
      accessPolicyType: t.Optional(
        t.UnionEnum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'], {
          description:
            "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
          default: undefined,
        }),
      ),
      accessPolicyNumber: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
        }),
      ),
      macAllowList: t.Optional(
        t.Array(t.String(), {
          description:
            "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
        }),
      ),
      macWhitelistLimit: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
        }),
      ),
      stickyMacAllowList: t.Optional(
        t.Array(t.String(), {
          description:
            "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        }),
      ),
      stickyMacAllowListLimit: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        }),
      ),
      stormControlEnabled: t.Optional(
        t.Boolean({ description: 'The storm control status of the switch port.' }),
      ),
      adaptivePolicyGroupId: t.Optional(
        t.String({
          description:
            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
        }),
      ),
      adaptivePolicyGroup: t.Optional(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'The ID of the adaptive policy group.' })),
            name: t.Optional(t.String({ description: 'The name of the adaptive policy group.' })),
          },
          { description: 'The adaptive policy group data of the port.' },
        ),
      ),
      peerSgtCapable: t.Optional(
        t.Boolean({
          description:
            'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
        }),
      ),
      flexibleStackingEnabled: t.Optional(
        t.Boolean({
          description:
            'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
        }),
      ),
      daiTrusted: t.Optional(
        t.Boolean({
          description:
            'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
        }),
      ),
      profile: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description:
                  "When enabled, override this port's configuration with a port profile.",
              }),
            ),
            id: t.Optional(
              t.String({
                description:
                  "When enabled, the ID of the port profile used to override the port's configuration.",
              }),
            ),
            iname: t.Optional(t.String({ description: 'When enabled, the IName of the profile.' })),
          },
          { description: 'Profile attributes' },
        ),
      ),
      module: t.Optional(
        t.Object(
          {
            model: t.Optional(t.String({ description: 'The model of the expansion module.' })),
            serial: t.Optional(t.String({ description: 'The serial of the module.' })),
            slot: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The slot number of the module.',
              }),
            ),
          },
          { description: 'Expansion module' },
        ),
      ),
      mirror: t.Optional(
        t.Object(
          {
            mode: t.Optional(
              t.UnionEnum(['Destination port', 'Not mirroring traffic', 'Source port'], {
                description:
                  "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                default: undefined,
              }),
            ),
          },
          { description: 'Port mirror' },
        ),
      ),
      dot3az: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description: 'The Energy Efficient Ethernet status of the switch port.',
              }),
            ),
          },
          { description: 'dot3az settings for the port' },
        ),
      ),
      highSpeed: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({ description: 'Whether the high-speed logical port is enabled.' }),
            ),
          },
          { description: 'High speed port enablement settings for a high-speed logical port.' },
        ),
      ),
    }),
  ),
  cycleDeviceSwitchPortsParams: t.Object({ serial: t.String() }),
  cycleDeviceSwitchPortsBody: t.Object(
    { ports: t.Array(t.String(), { description: 'List of switch ports' }) },
    { example: { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] } },
  ),
  cycleDeviceSwitchPortsResponse200: t.Object({
    ports: t.Optional(t.Array(t.String(), { description: 'List of switch ports' })),
  }),
  getDeviceSwitchPortsStatusesParams: t.Object({ serial: t.String() }),
  getDeviceSwitchPortsStatusesQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 2678400 })),
  }),
  getDeviceSwitchPortsStatusesResponse200: t.Array(
    t.Object({
      portId: t.Optional(
        t.String({
          description:
            'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
        }),
      ),
      enabled: t.Optional(
        t.Boolean({ description: 'Whether the port is configured to be enabled.' }),
      ),
      status: t.Optional(
        t.UnionEnum(['Connected', 'Disabled', 'Disconnected'], {
          description: 'The current connection status of the port.',
          default: undefined,
        }),
      ),
      isUplink: t.Optional(t.Boolean({ description: "Whether the port is the switch's uplink." })),
      errors: t.Optional(t.Array(t.String(), { description: 'All errors present on the port.' })),
      warnings: t.Optional(
        t.Array(t.String(), { description: 'All warnings present on the port.' }),
      ),
      speed: t.Optional(
        t.UnionEnum(
          [
            '',
            '1 Gbps',
            '10 Gbps',
            '10 Mbps',
            '100 Gbps',
            '100 Mbps',
            '2.5 Gbps',
            '20 Gbps',
            '25 Gbps',
            '40 Gbps',
            '400 Gbps',
            '5 Gbps',
            '50 Gbps',
          ],
          {
            description: 'The current data transfer rate which the port is operating at.',
            default: undefined,
          },
        ),
      ),
      duplex: t.Optional(
        t.UnionEnum(['', 'full', 'half'], {
          description: 'The current duplex of a connected port.',
          default: undefined,
        }),
      ),
      spanningTree: t.Optional(
        t.Object(
          {
            statuses: t.Optional(
              t.Array(t.String(), {
                description: 'The current Spanning Tree Protocol statuses of the port.',
              }),
            ),
          },
          { description: 'The Spanning Tree Protocol (STP) information of the connected device.' },
        ),
      ),
      poe: t.Optional(
        t.Object(
          {
            isAllocated: t.Optional(
              t.Boolean({ description: 'Whether the port is drawing power' }),
            ),
          },
          { description: 'PoE status of the port.' },
        ),
      ),
      usageInKb: t.Optional(
        t.Object(
          {
            total: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The total amount of data sent and received (in kilobytes).',
              }),
            ),
            sent: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The amount of data sent (in kilobytes).',
              }),
            ),
            recv: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The amount of data received (in kilobytes).',
              }),
            ),
          },
          {
            description:
              'A breakdown of how many kilobytes have passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          },
        ),
      ),
      cdp: t.Optional(
        t.Object(
          {
            systemName: t.Optional(t.String({ description: 'The system name.' })),
            platform: t.Optional(
              t.String({ description: 'Identifies the hardware platform of the device.' }),
            ),
            deviceId: t.Optional(t.String({ description: 'Identifies the device name.' })),
            portId: t.Optional(
              t.String({ description: 'Identifies the port from which the CDP packet was sent.' }),
            ),
            nativeVlan: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Indicates, per interface, the assumed VLAN for untagged packets on the interface.',
              }),
            ),
            address: t.Optional(
              t.String({
                description: 'Contains network addresses of both receiving and sending devices.',
              }),
            ),
            managementAddress: t.Optional(t.String({ description: "The device's management IP." })),
            version: t.Optional(
              t.String({ description: 'Contains the device software release information.' }),
            ),
            vtpManagementDomain: t.Optional(
              t.String({
                description:
                  'Advertises the configured VLAN Trunking Protocl (VTP)-management-domain name of the system.',
              }),
            ),
            capabilities: t.Optional(
              t.String({
                description:
                  'Identifies the device type, which indicates the functional capabilities of the device.',
              }),
            ),
          },
          {
            description: 'The Cisco Discovery Protocol (CDP) information of the connected device.',
          },
        ),
      ),
      lldp: t.Optional(
        t.Object(
          {
            systemName: t.Optional(t.String({ description: "The device's system name." })),
            systemDescription: t.Optional(
              t.String({ description: "The device's system description." }),
            ),
            chassisId: t.Optional(t.String({ description: "The device's chassis ID." })),
            portId: t.Optional(
              t.String({ description: 'Identifies the port from which the LLDP packet was sent' }),
            ),
            managementVlan: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "The device's management VLAN.",
              }),
            ),
            portVlan: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: "The port's VLAN." }),
            ),
            managementAddress: t.Optional(t.String({ description: "The device's management IP." })),
            portDescription: t.Optional(
              t.String({
                description: 'Description of the port from which the LLDP packet was sent.',
              }),
            ),
            systemCapabilities: t.Optional(
              t.String({
                description:
                  'Identifies the device type, which indicates the functional capabilities of the device.',
              }),
            ),
          },
          {
            description:
              'The Link Layer Discovery Protocol (LLDP) information of the connected device.',
          },
        ),
      ),
      clientCount: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of clients connected through this port.',
        }),
      ),
      powerUsageInWh: t.Optional(
        t.Number({
          format: 'float',
          description:
            'How much power (in watt-hours) has been delivered by this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
        }),
      ),
      trafficInKbps: t.Optional(
        t.Object(
          {
            total: t.Optional(
              t.Number({
                format: 'float',
                description:
                  'The average speed of the data sent and received (in kilobits-per-second).',
              }),
            ),
            sent: t.Optional(
              t.Number({
                format: 'float',
                description: 'The average speed of the data sent (in kilobits-per-second).',
              }),
            ),
            recv: t.Optional(
              t.Number({
                format: 'float',
                description: 'The average speed of the data received (in kilobits-per-second).',
              }),
            ),
          },
          {
            description:
              'A breakdown of the average speed of data that has passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          },
        ),
      ),
      securePort: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({ description: 'Whether Secure Port is turned on for this port.' }),
            ),
            active: t.Optional(
              t.Boolean({ description: 'Whether Secure Port is currently active for this port.' }),
            ),
            authenticationStatus: t.Optional(
              t.UnionEnum(
                [
                  'Authentication failure',
                  'Authentication in progress',
                  'Authentication successful',
                  'Authentication timed out',
                  'Disabled',
                  'Enabled',
                ],
                { description: 'The current Secure Port status.', default: undefined },
              ),
            ),
            configOverrides: t.Optional(
              t.Object(
                {
                  type: t.Optional(
                    t.UnionEnum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'], {
                      description:
                        "The type of the  ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
                      default: undefined,
                    }),
                  ),
                  vlan: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The VLAN of the . For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                    }),
                  ),
                  voiceVlan: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'The voice VLAN of the . Only applicable to access ports.',
                    }),
                  ),
                  allowedVlans: t.Optional(
                    t.String({
                      description: 'The VLANs allowed on the . Only applicable to trunk ports.',
                    }),
                  ),
                },
                {
                  description:
                    'The configuration overrides applied to this port when Secure Port is active.',
                },
              ),
            ),
          },
          { description: 'The Secure Port status of the port.' },
        ),
      ),
    }),
  ),
  getDeviceSwitchPortsStatusesPacketsParams: t.Object({ serial: t.String() }),
  getDeviceSwitchPortsStatusesPacketsQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 86400 })),
  }),
  getDeviceSwitchPortsStatusesPacketsResponse200: t.Array(
    t.Object({
      portId: t.Optional(
        t.String({
          description:
            'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
        }),
      ),
      packets: t.Optional(
        t.Array(
          t.Object({
            desc: t.Optional(t.String({ description: 'The type of packets being counted.' })),
            total: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The total count of sent and received packets.',
              }),
            ),
            sent: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The total count of packets sent by the switch during the timespan.',
              }),
            ),
            recv: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The total count of packets received by the switch during the timespan.',
              }),
            ),
            ratePerSec: t.Optional(
              t.Object(
                {
                  total: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'The rate of all packets sent and received during the timespan',
                    }),
                  ),
                  sent: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'The rate of packets sent during the timespan',
                    }),
                  ),
                  recv: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'The rate of packets received during the timespan',
                    }),
                  ),
                },
                { description: 'Packet rates measured in packets per second.' },
              ),
            ),
          }),
          {
            description:
              'The packet counts on the switch. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          },
        ),
      ),
    }),
  ),
  getDeviceSwitchPortParams: t.Object({ serial: t.String(), portId: t.String() }),
  getDeviceSwitchPortResponse200: t.Object({
    portId: t.Optional(t.String({ description: 'The identifier of the switch port.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'The list of tags of the switch port.' })),
    enabled: t.Optional(t.Boolean({ description: 'The status of the switch port.' })),
    poeEnabled: t.Optional(t.Boolean({ description: 'The PoE status of the switch port.' })),
    perpetualPoe: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description:
                'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
            }),
          ),
        },
        { description: 'Perpetual PoE settings for the switch port.' },
      ),
    ),
    fastPoe: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description:
                'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
            }),
          ),
        },
        { description: 'Fast PoE settings for the switch port.' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'], {
        description:
          "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
        default: undefined,
      }),
    ),
    vlan: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
      }),
    ),
    voiceVlan: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The voice VLAN of the switch port. Only applicable to access ports.',
      }),
    ),
    allowedVlans: t.Optional(
      t.String({
        description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
      }),
    ),
    isolationEnabled: t.Optional(
      t.Boolean({ description: 'The isolation status of the switch port.' }),
    ),
    rstpEnabled: t.Optional(t.Boolean({ description: 'The rapid spanning tree protocol status.' })),
    stpGuard: t.Optional(
      t.UnionEnum(['bpdu guard', 'disabled', 'loop guard', 'root guard'], {
        description:
          "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
        default: undefined,
      }),
    ),
    stpPortFastTrunk: t.Optional(
      t.Boolean({ description: 'The state of STP PortFast Trunk on the switch port.' }),
    ),
    linkNegotiation: t.Optional(t.String({ description: 'The link speed for the switch port.' })),
    linkNegotiationCapabilities: t.Optional(
      t.Array(t.String(), { description: 'Available link speeds for the switch port.' }),
    ),
    portScheduleId: t.Optional(
      t.String({
        description: 'The ID of the port schedule. A value of null will clear the port schedule.',
      }),
    ),
    schedule: t.Optional(
      t.Object(
        {
          id: t.Optional(t.String({ description: 'The ID of the port schedule.' })),
          name: t.Optional(t.String({ description: 'The name of the port schedule.' })),
        },
        { description: 'The port schedule data.' },
      ),
    ),
    udld: t.Optional(
      t.UnionEnum(['Alert only', 'Disabled', 'Enforce', 'N/A'], {
        description:
          'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
        default: undefined,
      }),
    ),
    accessPolicyType: t.Optional(
      t.UnionEnum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'], {
        description:
          "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
        default: undefined,
      }),
    ),
    accessPolicyNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
      }),
    ),
    macAllowList: t.Optional(
      t.Array(t.String(), {
        description:
          "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
      }),
    ),
    macWhitelistLimit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
      }),
    ),
    stickyMacAllowList: t.Optional(
      t.Array(t.String(), {
        description:
          "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
      }),
    ),
    stickyMacAllowListLimit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
      }),
    ),
    stormControlEnabled: t.Optional(
      t.Boolean({ description: 'The storm control status of the switch port.' }),
    ),
    adaptivePolicyGroupId: t.Optional(
      t.String({
        description:
          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
      }),
    ),
    adaptivePolicyGroup: t.Optional(
      t.Object(
        {
          id: t.Optional(t.String({ description: 'The ID of the adaptive policy group.' })),
          name: t.Optional(t.String({ description: 'The name of the adaptive policy group.' })),
        },
        { description: 'The adaptive policy group data of the port.' },
      ),
    ),
    peerSgtCapable: t.Optional(
      t.Boolean({
        description:
          'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
      }),
    ),
    flexibleStackingEnabled: t.Optional(
      t.Boolean({
        description:
          'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
      }),
    ),
    daiTrusted: t.Optional(
      t.Boolean({
        description:
          'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
      }),
    ),
    profile: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description: "When enabled, override this port's configuration with a port profile.",
            }),
          ),
          id: t.Optional(
            t.String({
              description:
                "When enabled, the ID of the port profile used to override the port's configuration.",
            }),
          ),
          iname: t.Optional(t.String({ description: 'When enabled, the IName of the profile.' })),
        },
        { description: 'Profile attributes' },
      ),
    ),
    module: t.Optional(
      t.Object(
        {
          model: t.Optional(t.String({ description: 'The model of the expansion module.' })),
          serial: t.Optional(t.String({ description: 'The serial of the module.' })),
          slot: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The slot number of the module.' }),
          ),
        },
        { description: 'Expansion module' },
      ),
    ),
    mirror: t.Optional(
      t.Object(
        {
          mode: t.Optional(
            t.UnionEnum(['Destination port', 'Not mirroring traffic', 'Source port'], {
              description:
                "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
              default: undefined,
            }),
          ),
        },
        { description: 'Port mirror' },
      ),
    ),
    dot3az: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'The Energy Efficient Ethernet status of the switch port.' }),
          ),
        },
        { description: 'dot3az settings for the port' },
      ),
    ),
    highSpeed: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'Whether the high-speed logical port is enabled.' }),
          ),
        },
        { description: 'High speed port enablement settings for a high-speed logical port.' },
      ),
    ),
  }),
  updateDeviceSwitchPortParams: t.Object({ serial: t.String(), portId: t.String() }),
  updateDeviceSwitchPortBody: t.Object(
    {
      name: t.Optional(
        t.Union([
          t.String({
            description:
              'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
          }),
          t.Null(),
        ]),
      ),
      tags: t.Optional(
        t.Array(t.String(), { description: 'The list of tags of the switch port.' }),
      ),
      enabled: t.Optional(t.Boolean({ description: 'The status of the switch port.' })),
      poeEnabled: t.Optional(t.Boolean({ description: 'The PoE status of the switch port.' })),
      perpetualPoe: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description:
                  'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
              }),
            ),
          },
          { description: 'Perpetual PoE settings for the switch port.' },
        ),
      ),
      fastPoe: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description:
                  'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
              }),
            ),
          },
          { description: 'Fast PoE settings for the switch port.' },
        ),
      ),
      type: t.Optional(
        t.UnionEnum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'], {
          description:
            "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
          default: undefined,
        }),
      ),
      vlan: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
          }),
          t.Null(),
        ]),
      ),
      voiceVlan: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The voice VLAN of the switch port. Only applicable to access ports.',
          }),
          t.Null(),
        ]),
      ),
      allowedVlans: t.Optional(
        t.String({
          description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
        }),
      ),
      isolationEnabled: t.Optional(
        t.Boolean({ description: 'The isolation status of the switch port.' }),
      ),
      rstpEnabled: t.Optional(
        t.Boolean({ description: 'The rapid spanning tree protocol status.' }),
      ),
      stpGuard: t.Optional(
        t.UnionEnum(['bpdu guard', 'disabled', 'loop guard', 'root guard'], {
          description:
            "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
          default: undefined,
        }),
      ),
      stpPortFastTrunk: t.Optional(
        t.Boolean({ description: 'The state of STP PortFast Trunk on the switch port.' }),
      ),
      linkNegotiation: t.Optional(t.String({ description: 'The link speed for the switch port.' })),
      portScheduleId: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the port schedule. A value of null will clear the port schedule.',
          }),
          t.Null(),
        ]),
      ),
      udld: t.Optional(
        t.UnionEnum(['Alert only', 'Enforce'], {
          description:
            'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
          default: undefined,
        }),
      ),
      accessPolicyType: t.Optional(
        t.UnionEnum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'], {
          description:
            "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
          default: undefined,
        }),
      ),
      accessPolicyNumber: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
        }),
      ),
      macAllowList: t.Optional(
        t.Array(t.String(), {
          description:
            "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
        }),
      ),
      macWhitelistLimit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
          }),
          t.Null(),
        ]),
      ),
      stickyMacAllowList: t.Optional(
        t.Array(t.String(), {
          description:
            "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        }),
      ),
      stickyMacAllowListLimit: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        }),
      ),
      stormControlEnabled: t.Optional(
        t.Boolean({ description: 'The storm control status of the switch port.' }),
      ),
      adaptivePolicyGroupId: t.Optional(
        t.Union([
          t.String({
            description:
              'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
          }),
          t.Null(),
        ]),
      ),
      peerSgtCapable: t.Optional(
        t.Boolean({
          description:
            'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
        }),
      ),
      flexibleStackingEnabled: t.Optional(
        t.Boolean({
          description:
            'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
        }),
      ),
      daiTrusted: t.Optional(
        t.Boolean({
          description:
            'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
        }),
      ),
      profile: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description:
                  "When enabled, override this port's configuration with a port profile.",
              }),
            ),
            id: t.Optional(
              t.Union([
                t.String({
                  description:
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                }),
                t.Null(),
              ]),
            ),
            iname: t.Optional(
              t.Union([
                t.String({ description: 'When enabled, the IName of the profile.' }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Profile attributes' },
        ),
      ),
      dot3az: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description: 'The Energy Efficient Ethernet status of the switch port.',
              }),
            ),
          },
          { description: 'dot3az settings for the port' },
        ),
      ),
      highSpeed: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({ description: 'Whether the high-speed logical port is enabled.' }),
            ),
          },
          { description: 'High speed port enablement settings for a high-speed logical port.' },
        ),
      ),
    },
    {
      example: {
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
    },
  ),
  updateDeviceSwitchPortResponse200: t.Object({
    portId: t.Optional(t.String({ description: 'The identifier of the switch port.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'The list of tags of the switch port.' })),
    enabled: t.Optional(t.Boolean({ description: 'The status of the switch port.' })),
    poeEnabled: t.Optional(t.Boolean({ description: 'The PoE status of the switch port.' })),
    perpetualPoe: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description:
                'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
            }),
          ),
        },
        { description: 'Perpetual PoE settings for the switch port.' },
      ),
    ),
    fastPoe: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description:
                'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
            }),
          ),
        },
        { description: 'Fast PoE settings for the switch port.' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'], {
        description:
          "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
        default: undefined,
      }),
    ),
    vlan: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
      }),
    ),
    voiceVlan: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The voice VLAN of the switch port. Only applicable to access ports.',
      }),
    ),
    allowedVlans: t.Optional(
      t.String({
        description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
      }),
    ),
    isolationEnabled: t.Optional(
      t.Boolean({ description: 'The isolation status of the switch port.' }),
    ),
    rstpEnabled: t.Optional(t.Boolean({ description: 'The rapid spanning tree protocol status.' })),
    stpGuard: t.Optional(
      t.UnionEnum(['bpdu guard', 'disabled', 'loop guard', 'root guard'], {
        description:
          "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
        default: undefined,
      }),
    ),
    stpPortFastTrunk: t.Optional(
      t.Boolean({ description: 'The state of STP PortFast Trunk on the switch port.' }),
    ),
    linkNegotiation: t.Optional(t.String({ description: 'The link speed for the switch port.' })),
    linkNegotiationCapabilities: t.Optional(
      t.Array(t.String(), { description: 'Available link speeds for the switch port.' }),
    ),
    portScheduleId: t.Optional(
      t.String({
        description: 'The ID of the port schedule. A value of null will clear the port schedule.',
      }),
    ),
    schedule: t.Optional(
      t.Object(
        {
          id: t.Optional(t.String({ description: 'The ID of the port schedule.' })),
          name: t.Optional(t.String({ description: 'The name of the port schedule.' })),
        },
        { description: 'The port schedule data.' },
      ),
    ),
    udld: t.Optional(
      t.UnionEnum(['Alert only', 'Disabled', 'Enforce', 'N/A'], {
        description:
          'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
        default: undefined,
      }),
    ),
    accessPolicyType: t.Optional(
      t.UnionEnum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'], {
        description:
          "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
        default: undefined,
      }),
    ),
    accessPolicyNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
      }),
    ),
    macAllowList: t.Optional(
      t.Array(t.String(), {
        description:
          "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
      }),
    ),
    macWhitelistLimit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
      }),
    ),
    stickyMacAllowList: t.Optional(
      t.Array(t.String(), {
        description:
          "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
      }),
    ),
    stickyMacAllowListLimit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
      }),
    ),
    stormControlEnabled: t.Optional(
      t.Boolean({ description: 'The storm control status of the switch port.' }),
    ),
    adaptivePolicyGroupId: t.Optional(
      t.String({
        description:
          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
      }),
    ),
    adaptivePolicyGroup: t.Optional(
      t.Object(
        {
          id: t.Optional(t.String({ description: 'The ID of the adaptive policy group.' })),
          name: t.Optional(t.String({ description: 'The name of the adaptive policy group.' })),
        },
        { description: 'The adaptive policy group data of the port.' },
      ),
    ),
    peerSgtCapable: t.Optional(
      t.Boolean({
        description:
          'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
      }),
    ),
    flexibleStackingEnabled: t.Optional(
      t.Boolean({
        description:
          'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
      }),
    ),
    daiTrusted: t.Optional(
      t.Boolean({
        description:
          'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
      }),
    ),
    profile: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description: "When enabled, override this port's configuration with a port profile.",
            }),
          ),
          id: t.Optional(
            t.String({
              description:
                "When enabled, the ID of the port profile used to override the port's configuration.",
            }),
          ),
          iname: t.Optional(t.String({ description: 'When enabled, the IName of the profile.' })),
        },
        { description: 'Profile attributes' },
      ),
    ),
    module: t.Optional(
      t.Object(
        {
          model: t.Optional(t.String({ description: 'The model of the expansion module.' })),
          serial: t.Optional(t.String({ description: 'The serial of the module.' })),
          slot: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The slot number of the module.' }),
          ),
        },
        { description: 'Expansion module' },
      ),
    ),
    mirror: t.Optional(
      t.Object(
        {
          mode: t.Optional(
            t.UnionEnum(['Destination port', 'Not mirroring traffic', 'Source port'], {
              description:
                "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
              default: undefined,
            }),
          ),
        },
        { description: 'Port mirror' },
      ),
    ),
    dot3az: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'The Energy Efficient Ethernet status of the switch port.' }),
          ),
        },
        { description: 'dot3az settings for the port' },
      ),
    ),
    highSpeed: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'Whether the high-speed logical port is enabled.' }),
          ),
        },
        { description: 'High speed port enablement settings for a high-speed logical port.' },
      ),
    ),
  }),
  getDeviceSwitchRoutingInterfacesParams: t.Object({ serial: t.String() }),
  getDeviceSwitchRoutingInterfacesQuery: t.Object({
    mode: t.Optional(
      t.UnionEnum(['loopback', 'oob_management', 'routed', 'vlan'], { default: undefined }),
    ),
    protocol: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
  }),
  getDeviceSwitchRoutingInterfacesResponse200: t.Array(
    t.Object({
      interfaceId: t.Optional(t.String({ description: 'The ID' })),
      name: t.Optional(t.String({ description: 'The name' })),
      mode: t.Optional(
        t.UnionEnum(['loopback', 'oob_management', 'routed', 'vlan'], {
          description: 'The mode',
          default: undefined,
        }),
      ),
      subnet: t.Optional(t.String({ description: 'IPv4 subnet' })),
      interfaceIp: t.Optional(t.String({ description: 'IPv4 address' })),
      mtu: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Interface MTU' })),
      serial: t.Optional(t.String({ description: 'Device serial' })),
      switchPortId: t.Optional(t.String({ description: 'Switch Port ID when in Routed mode' })),
      multicastRouting: t.Optional(t.String({ description: 'Multicast routing status' })),
      vlanId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'VLAN ID' })),
      uplinkV4: t.Optional(
        t.Boolean({ description: 'When true, this interface is used as static IPv4 uplink' }),
      ),
      uplinkV6: t.Optional(
        t.Boolean({ description: 'When true, this interface is used as static IPv6 uplink' }),
      ),
      ospfSettings: t.Optional(
        t.Object(
          {
            area: t.Optional(t.String({ description: 'Area ID' })),
            cost: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'OSPF Cost' })),
            isPassiveEnabled: t.Optional(
              t.Boolean({
                description: "Disable sending Hello packets on this interface's IPv4 area",
              }),
            ),
            networkType: t.Optional(
              t.UnionEnum(['broadcast', 'point-to-point'], {
                description: 'OSPF network type',
                default: undefined,
              }),
            ),
          },
          { description: 'IPv4 OSPF Settings' },
        ),
      ),
      ospfV3: t.Optional(
        t.Object(
          {
            area: t.Optional(t.String({ description: 'Area ID' })),
            cost: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'OSPF Cost' })),
            isPassiveEnabled: t.Optional(
              t.Boolean({
                description: "Disable sending Hello packets on this interface's IPv6 area",
              }),
            ),
            networkType: t.Optional(
              t.UnionEnum(['broadcast', 'point-to-point'], {
                description: 'OSPFv3 network type',
                default: undefined,
              }),
            ),
          },
          { description: 'IPv6 OSPF Settings' },
        ),
      ),
      ipv6: t.Optional(
        t.Object(
          {
            assignmentMode: t.Optional(t.String({ description: 'Assignment mode' })),
            address: t.Optional(t.String({ description: 'IPv6 address' })),
            prefix: t.Optional(t.String({ description: 'IPv6 subnet' })),
            gateway: t.Optional(t.String({ description: 'IPv6 gateway' })),
          },
          { description: 'IPv6 addressing' },
        ),
      ),
      vrf: t.Optional(
        t.Object(
          {
            name: t.Optional(
              t.String({ description: 'The name of the VRF this interface belongs to' }),
            ),
          },
          { description: 'VRF settings. Included on networks with IOS XE 17.18 or higher' },
        ),
      ),
      loopback: t.Optional(t.Object({}, { description: 'Loopback Interface settings' })),
      bidirectionalForwardingDetection: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({ description: 'Whether BFD is enabled on the L3 interface.' }),
            ),
            intervalInterface: t.Optional(
              t.Object(
                {
                  msecs: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'BFD transmit interval in milliseconds.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  minRx: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Minimum BFD receive interval in milliseconds.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  multiplier: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'BFD detection multiplier.',
                      }),
                      t.Null(),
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
      defaultGateway: t.Optional(t.String({ description: 'IPv4 default gateway' })),
    }),
  ),
  createDeviceSwitchRoutingInterfaceParams: t.Object({ serial: t.String() }),
  createDeviceSwitchRoutingInterfaceBody: t.Object(
    {
      name: t.String({
        description:
          'A friendly name or description for the interface or VLAN (max length 128 characters).',
      }),
      mode: t.Optional(
        t.UnionEnum(['loopback', 'oob_management', 'routed', 'vlan'], {
          description:
            "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
          default: undefined,
        }),
      ),
      subnet: t.Optional(
        t.Union([
          t.String({
            description:
              'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
          }),
          t.Null(),
        ]),
      ),
      switchPortId: t.Optional(
        t.Union([
          t.String({
            description:
              'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
          }),
          t.Null(),
        ]),
      ),
      interfaceIp: t.Optional(
        t.Union([
          t.String({
            description:
              'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
          }),
          t.Null(),
        ]),
      ),
      mtu: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
          }),
          t.Null(),
        ]),
      ),
      multicastRouting: t.Optional(
        t.UnionEnum(['IGMP snooping querier', 'disabled', 'enabled'], {
          description:
            "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
          default: undefined,
        }),
      ),
      vlanId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
          }),
          t.Null(),
        ]),
      ),
      defaultGateway: t.Optional(
        t.String({
          description:
            "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
        }),
      ),
      ospfSettings: t.Optional(
        t.Object(
          {
            area: t.Optional(
              t.String({
                description:
                  "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
              }),
            ),
            cost: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
              }),
            ),
            isPassiveEnabled: t.Optional(
              t.Boolean({
                description:
                  'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
              }),
            ),
            networkType: t.Optional(
              t.UnionEnum(['broadcast', 'point-to-point'], {
                description: 'OSPF network type',
                default: undefined,
              }),
            ),
          },
          { description: 'The OSPF routing settings of the interface.' },
        ),
      ),
      ipv6: t.Optional(
        t.Object(
          {
            assignmentMode: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                }),
                t.Null(),
              ]),
            ),
            prefix: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                }),
                t.Null(),
              ]),
            ),
            address: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                }),
                t.Null(),
              ]),
            ),
            gateway: t.Optional(
              t.String({
                description:
                  'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
              }),
            ),
          },
          { description: 'The IPv6 settings of the interface.' },
        ),
      ),
      vrf: t.Optional(
        t.Object(
          {
            name: t.Optional(
              t.String({ description: 'The name of the VRF this interface belongs to.' }),
            ),
          },
          { description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' },
        ),
      ),
      loopback: t.Optional(
        t.Object({}, { description: 'The loopback settings of the interface.' }),
      ),
      bidirectionalForwardingDetection: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({ description: 'Whether BFD is enabled on the L3 interface.' }),
            ),
            intervalInterface: t.Optional(
              t.Object(
                {
                  msecs: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'BFD transmit interval in milliseconds.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  minRx: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Minimum BFD receive interval in milliseconds.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  multiplier: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'BFD detection multiplier.',
                      }),
                      t.Null(),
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
      example: {
        name: 'L3 interface',
        mode: 'vlan',
        subnet: '192.168.1.0/24',
        switchPortId: '1',
        interfaceIp: '192.168.1.2',
        mtu: 1500,
        multicastRouting: 'disabled',
        vlanId: 100,
        defaultGateway: '192.168.1.1',
        ospfSettings: { area: '0', cost: 1, isPassiveEnabled: true, networkType: 'broadcast' },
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
    },
  ),
  createDeviceSwitchRoutingInterfaceResponse201: t.Object({
    interfaceId: t.Optional(t.String({ description: 'The ID' })),
    name: t.Optional(t.String({ description: 'The name' })),
    mode: t.Optional(
      t.UnionEnum(['loopback', 'oob_management', 'routed', 'vlan'], {
        description: 'The mode',
        default: undefined,
      }),
    ),
    subnet: t.Optional(t.String({ description: 'IPv4 subnet' })),
    interfaceIp: t.Optional(t.String({ description: 'IPv4 address' })),
    mtu: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Interface MTU' })),
    serial: t.Optional(t.String({ description: 'Device serial' })),
    switchPortId: t.Optional(t.String({ description: 'Switch Port ID when in Routed mode' })),
    multicastRouting: t.Optional(t.String({ description: 'Multicast routing status' })),
    vlanId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'VLAN ID' })),
    uplinkV4: t.Optional(
      t.Boolean({ description: 'When true, this interface is used as static IPv4 uplink' }),
    ),
    uplinkV6: t.Optional(
      t.Boolean({ description: 'When true, this interface is used as static IPv6 uplink' }),
    ),
    ospfSettings: t.Optional(
      t.Object(
        {
          area: t.Optional(t.String({ description: 'Area ID' })),
          cost: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'OSPF Cost' })),
          isPassiveEnabled: t.Optional(
            t.Boolean({
              description: "Disable sending Hello packets on this interface's IPv4 area",
            }),
          ),
          networkType: t.Optional(
            t.UnionEnum(['broadcast', 'point-to-point'], {
              description: 'OSPF network type',
              default: undefined,
            }),
          ),
        },
        { description: 'IPv4 OSPF Settings' },
      ),
    ),
    ospfV3: t.Optional(
      t.Object(
        {
          area: t.Optional(t.String({ description: 'Area ID' })),
          cost: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'OSPF Cost' })),
          isPassiveEnabled: t.Optional(
            t.Boolean({
              description: "Disable sending Hello packets on this interface's IPv6 area",
            }),
          ),
          networkType: t.Optional(
            t.UnionEnum(['broadcast', 'point-to-point'], {
              description: 'OSPFv3 network type',
              default: undefined,
            }),
          ),
        },
        { description: 'IPv6 OSPF Settings' },
      ),
    ),
    ipv6: t.Optional(
      t.Object(
        {
          assignmentMode: t.Optional(t.String({ description: 'Assignment mode' })),
          address: t.Optional(t.String({ description: 'IPv6 address' })),
          prefix: t.Optional(t.String({ description: 'IPv6 subnet' })),
          gateway: t.Optional(t.String({ description: 'IPv6 gateway' })),
        },
        { description: 'IPv6 addressing' },
      ),
    ),
    vrf: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ description: 'The name of the VRF this interface belongs to' }),
          ),
        },
        { description: 'VRF settings. Included on networks with IOS XE 17.18 or higher' },
      ),
    ),
    loopback: t.Optional(t.Object({}, { description: 'Loopback Interface settings' })),
    bidirectionalForwardingDetection: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'Whether BFD is enabled on the L3 interface.' }),
          ),
          intervalInterface: t.Optional(
            t.Object(
              {
                msecs: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                    t.Null(),
                  ]),
                ),
                minRx: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                    t.Null(),
                  ]),
                ),
                multiplier: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'BFD detection multiplier.',
                    }),
                    t.Null(),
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
    defaultGateway: t.Optional(t.String({ description: 'IPv4 default gateway' })),
  }),
  getDeviceSwitchRoutingInterfaceParams: t.Object({ serial: t.String(), interfaceId: t.String() }),
  getDeviceSwitchRoutingInterfaceResponse200: t.Object({
    interfaceId: t.Optional(t.String({ description: 'The ID' })),
    name: t.Optional(t.String({ description: 'The name' })),
    mode: t.Optional(
      t.UnionEnum(['loopback', 'oob_management', 'routed', 'vlan'], {
        description: 'The mode',
        default: undefined,
      }),
    ),
    subnet: t.Optional(t.String({ description: 'IPv4 subnet' })),
    interfaceIp: t.Optional(t.String({ description: 'IPv4 address' })),
    mtu: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Interface MTU' })),
    serial: t.Optional(t.String({ description: 'Device serial' })),
    switchPortId: t.Optional(t.String({ description: 'Switch Port ID when in Routed mode' })),
    multicastRouting: t.Optional(t.String({ description: 'Multicast routing status' })),
    vlanId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'VLAN ID' })),
    uplinkV4: t.Optional(
      t.Boolean({ description: 'When true, this interface is used as static IPv4 uplink' }),
    ),
    uplinkV6: t.Optional(
      t.Boolean({ description: 'When true, this interface is used as static IPv6 uplink' }),
    ),
    ospfSettings: t.Optional(
      t.Object(
        {
          area: t.Optional(t.String({ description: 'Area ID' })),
          cost: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'OSPF Cost' })),
          isPassiveEnabled: t.Optional(
            t.Boolean({
              description: "Disable sending Hello packets on this interface's IPv4 area",
            }),
          ),
          networkType: t.Optional(
            t.UnionEnum(['broadcast', 'point-to-point'], {
              description: 'OSPF network type',
              default: undefined,
            }),
          ),
        },
        { description: 'IPv4 OSPF Settings' },
      ),
    ),
    ospfV3: t.Optional(
      t.Object(
        {
          area: t.Optional(t.String({ description: 'Area ID' })),
          cost: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'OSPF Cost' })),
          isPassiveEnabled: t.Optional(
            t.Boolean({
              description: "Disable sending Hello packets on this interface's IPv6 area",
            }),
          ),
          networkType: t.Optional(
            t.UnionEnum(['broadcast', 'point-to-point'], {
              description: 'OSPFv3 network type',
              default: undefined,
            }),
          ),
        },
        { description: 'IPv6 OSPF Settings' },
      ),
    ),
    ipv6: t.Optional(
      t.Object(
        {
          assignmentMode: t.Optional(t.String({ description: 'Assignment mode' })),
          address: t.Optional(t.String({ description: 'IPv6 address' })),
          prefix: t.Optional(t.String({ description: 'IPv6 subnet' })),
          gateway: t.Optional(t.String({ description: 'IPv6 gateway' })),
        },
        { description: 'IPv6 addressing' },
      ),
    ),
    vrf: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ description: 'The name of the VRF this interface belongs to' }),
          ),
        },
        { description: 'VRF settings. Included on networks with IOS XE 17.18 or higher' },
      ),
    ),
    loopback: t.Optional(t.Object({}, { description: 'Loopback Interface settings' })),
    bidirectionalForwardingDetection: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'Whether BFD is enabled on the L3 interface.' }),
          ),
          intervalInterface: t.Optional(
            t.Object(
              {
                msecs: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                    t.Null(),
                  ]),
                ),
                minRx: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                    t.Null(),
                  ]),
                ),
                multiplier: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'BFD detection multiplier.',
                    }),
                    t.Null(),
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
    defaultGateway: t.Optional(t.String({ description: 'IPv4 default gateway' })),
  }),
  updateDeviceSwitchRoutingInterfaceParams: t.Object({
    serial: t.String(),
    interfaceId: t.String(),
  }),
  updateDeviceSwitchRoutingInterfaceBody: t.Object(
    {
      name: t.Optional(
        t.String({
          description:
            'A friendly name or description for the interface or VLAN (max length 128 characters).',
        }),
      ),
      subnet: t.Optional(
        t.Union([
          t.String({
            description:
              'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
          }),
          t.Null(),
        ]),
      ),
      switchPortId: t.Optional(
        t.Union([
          t.String({
            description:
              'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
          }),
          t.Null(),
        ]),
      ),
      interfaceIp: t.Optional(
        t.Union([
          t.String({
            description:
              'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
          }),
          t.Null(),
        ]),
      ),
      mtu: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
          }),
          t.Null(),
        ]),
      ),
      multicastRouting: t.Optional(
        t.UnionEnum(['IGMP snooping querier', 'disabled', 'enabled'], {
          description:
            "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
          default: undefined,
        }),
      ),
      vlanId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
          }),
          t.Null(),
        ]),
      ),
      defaultGateway: t.Optional(
        t.String({
          description:
            "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
        }),
      ),
      ospfSettings: t.Optional(
        t.Object(
          {
            area: t.Optional(
              t.String({
                description:
                  "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
              }),
            ),
            cost: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
              }),
            ),
            isPassiveEnabled: t.Optional(
              t.Boolean({
                description:
                  'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
              }),
            ),
            networkType: t.Optional(
              t.UnionEnum(['broadcast', 'point-to-point'], {
                description: 'OSPF network type',
                default: undefined,
              }),
            ),
          },
          { description: 'The OSPF routing settings of the interface.' },
        ),
      ),
      ipv6: t.Optional(
        t.Object(
          {
            assignmentMode: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                }),
                t.Null(),
              ]),
            ),
            prefix: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                }),
                t.Null(),
              ]),
            ),
            address: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                }),
                t.Null(),
              ]),
            ),
            gateway: t.Optional(
              t.String({
                description:
                  'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
              }),
            ),
          },
          { description: 'The IPv6 settings of the interface.' },
        ),
      ),
      vrf: t.Optional(
        t.Object(
          {
            name: t.Optional(
              t.String({ description: 'The name of the VRF this interface belongs to.' }),
            ),
          },
          { description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' },
        ),
      ),
      loopback: t.Optional(
        t.Object({}, { description: 'The loopback settings of the interface.' }),
      ),
      bidirectionalForwardingDetection: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({ description: 'Whether BFD is enabled on the L3 interface.' }),
            ),
            intervalInterface: t.Optional(
              t.Object(
                {
                  msecs: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'BFD transmit interval in milliseconds.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  minRx: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Minimum BFD receive interval in milliseconds.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  multiplier: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'BFD detection multiplier.',
                      }),
                      t.Null(),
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
      example: {
        name: 'L3 interface',
        subnet: '192.168.1.0/24',
        switchPortId: '1',
        interfaceIp: '192.168.1.2',
        mtu: 1500,
        multicastRouting: 'disabled',
        vlanId: 100,
        defaultGateway: '192.168.1.1',
        ospfSettings: { area: '0', cost: 1, isPassiveEnabled: true, networkType: 'broadcast' },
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
    },
  ),
  updateDeviceSwitchRoutingInterfaceResponse200: t.Object({
    interfaceId: t.Optional(t.String({ description: 'The ID' })),
    name: t.Optional(t.String({ description: 'The name' })),
    mode: t.Optional(
      t.UnionEnum(['loopback', 'oob_management', 'routed', 'vlan'], {
        description: 'The mode',
        default: undefined,
      }),
    ),
    subnet: t.Optional(t.String({ description: 'IPv4 subnet' })),
    interfaceIp: t.Optional(t.String({ description: 'IPv4 address' })),
    mtu: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Interface MTU' })),
    serial: t.Optional(t.String({ description: 'Device serial' })),
    switchPortId: t.Optional(t.String({ description: 'Switch Port ID when in Routed mode' })),
    multicastRouting: t.Optional(t.String({ description: 'Multicast routing status' })),
    vlanId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'VLAN ID' })),
    uplinkV4: t.Optional(
      t.Boolean({ description: 'When true, this interface is used as static IPv4 uplink' }),
    ),
    uplinkV6: t.Optional(
      t.Boolean({ description: 'When true, this interface is used as static IPv6 uplink' }),
    ),
    ospfSettings: t.Optional(
      t.Object(
        {
          area: t.Optional(t.String({ description: 'Area ID' })),
          cost: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'OSPF Cost' })),
          isPassiveEnabled: t.Optional(
            t.Boolean({
              description: "Disable sending Hello packets on this interface's IPv4 area",
            }),
          ),
          networkType: t.Optional(
            t.UnionEnum(['broadcast', 'point-to-point'], {
              description: 'OSPF network type',
              default: undefined,
            }),
          ),
        },
        { description: 'IPv4 OSPF Settings' },
      ),
    ),
    ospfV3: t.Optional(
      t.Object(
        {
          area: t.Optional(t.String({ description: 'Area ID' })),
          cost: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'OSPF Cost' })),
          isPassiveEnabled: t.Optional(
            t.Boolean({
              description: "Disable sending Hello packets on this interface's IPv6 area",
            }),
          ),
          networkType: t.Optional(
            t.UnionEnum(['broadcast', 'point-to-point'], {
              description: 'OSPFv3 network type',
              default: undefined,
            }),
          ),
        },
        { description: 'IPv6 OSPF Settings' },
      ),
    ),
    ipv6: t.Optional(
      t.Object(
        {
          assignmentMode: t.Optional(t.String({ description: 'Assignment mode' })),
          address: t.Optional(t.String({ description: 'IPv6 address' })),
          prefix: t.Optional(t.String({ description: 'IPv6 subnet' })),
          gateway: t.Optional(t.String({ description: 'IPv6 gateway' })),
        },
        { description: 'IPv6 addressing' },
      ),
    ),
    vrf: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ description: 'The name of the VRF this interface belongs to' }),
          ),
        },
        { description: 'VRF settings. Included on networks with IOS XE 17.18 or higher' },
      ),
    ),
    loopback: t.Optional(t.Object({}, { description: 'Loopback Interface settings' })),
    bidirectionalForwardingDetection: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ description: 'Whether BFD is enabled on the L3 interface.' }),
          ),
          intervalInterface: t.Optional(
            t.Object(
              {
                msecs: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                    t.Null(),
                  ]),
                ),
                minRx: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                    t.Null(),
                  ]),
                ),
                multiplier: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'BFD detection multiplier.',
                    }),
                    t.Null(),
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
    defaultGateway: t.Optional(t.String({ description: 'IPv4 default gateway' })),
  }),
  deleteDeviceSwitchRoutingInterfaceParams: t.Object({
    serial: t.String(),
    interfaceId: t.String(),
  }),
  getDeviceSwitchRoutingInterfaceDhcpParams: t.Object({
    serial: t.String(),
    interfaceId: t.String(),
  }),
  getDeviceSwitchRoutingInterfaceDhcpResponse200: t.Object({
    dhcpMode: t.Optional(
      t.String({
        description:
          "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
      }),
    ),
    dhcpRelayServerIps: t.Optional(
      t.Array(t.String(), {
        description:
          'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
      }),
    ),
    dhcpLeaseTime: t.Optional(
      t.String({
        description:
          "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
      }),
    ),
    dnsNameserversOption: t.Optional(
      t.String({
        description:
          "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
      }),
    ),
    dnsCustomNameservers: t.Optional(
      t.Array(t.String(), {
        description: "The DHCP name server IPs when DHCP name server option is 'custom'",
      }),
    ),
    bootOptionsEnabled: t.Optional(
      t.Boolean({
        description:
          'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
      }),
    ),
    bootNextServer: t.Optional(
      t.String({
        description:
          'The PXE boot server IP for the DHCP server running on the switch stack interface',
      }),
    ),
    bootFileName: t.Optional(
      t.String({
        description:
          'The PXE boot server file name for the DHCP server running on the switch stack interface',
      }),
    ),
    dhcpOptions: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(
            t.String({
              description:
                'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
            }),
          ),
          type: t.Optional(
            t.String({
              description:
                "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
            }),
          ),
          value: t.Optional(t.String({ description: 'The value of the DHCP option' })),
        }),
        {
          description:
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
        },
      ),
    ),
    reservedIpRanges: t.Optional(
      t.Array(
        t.Object({
          start: t.Optional(
            t.String({ description: 'The starting IP address of the reserved IP range' }),
          ),
          end: t.Optional(
            t.String({ description: 'The ending IP address of the reserved IP range' }),
          ),
          comment: t.Optional(t.String({ description: 'The comment for the reserved IP range' })),
        }),
        {
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
        },
      ),
    ),
    fixedIpAssignments: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({ description: 'The name of the client which has fixed IP address' }),
          ),
          mac: t.Optional(
            t.String({ description: 'The MAC address of the client which has fixed IP address' }),
          ),
          ip: t.Optional(
            t.String({
              description: 'The IP address of the client which has fixed IP address assigned to it',
            }),
          ),
        }),
        {
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
        },
      ),
    ),
    dhcpDefaultRouterIps: t.Optional(
      t.String({
        description:
          'The DHCP default router IPs for the DHCP server running on the switch stack interface',
      }),
    ),
    dhcpDomainName: t.Optional(
      t.Union([
        t.String({
          description:
            'The DHCP domain name for the DHCP server running on the switch stack interface',
        }),
        t.Null(),
      ]),
    ),
  }),
  updateDeviceSwitchRoutingInterfaceDhcpParams: t.Object({
    serial: t.String(),
    interfaceId: t.String(),
  }),
  updateDeviceSwitchRoutingInterfaceDhcpBody: t.Object(
    {
      dhcpMode: t.Optional(
        t.UnionEnum(['dhcpDisabled', 'dhcpRelay', 'dhcpServer'], {
          description:
            "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
          default: undefined,
        }),
      ),
      dhcpRelayServerIps: t.Optional(
        t.Array(t.String(), {
          description:
            'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
        }),
      ),
      dhcpLeaseTime: t.Optional(
        t.UnionEnum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'], {
          description:
            "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
          default: undefined,
        }),
      ),
      dnsNameserversOption: t.Optional(
        t.UnionEnum(['custom', 'googlePublicDns', 'openDns'], {
          description:
            "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
          default: undefined,
        }),
      ),
      dnsCustomNameservers: t.Optional(
        t.Array(t.String(), {
          description: "The DHCP name server IPs when DHCP name server option is\n        'custom'",
        }),
      ),
      bootOptionsEnabled: t.Optional(
        t.Boolean({
          description:
            'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
        }),
      ),
      bootNextServer: t.Optional(
        t.String({
          description: 'The PXE boot server IP for the DHCP server running on the switch interface',
        }),
      ),
      bootFileName: t.Optional(
        t.String({
          description:
            'The PXE boot server filename for the DHCP server running on the switch interface',
        }),
      ),
      dhcpOptions: t.Optional(
        t.Array(
          t.Object({
            code: t.String({
              description:
                'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
            }),
            type: t.UnionEnum(['hex', 'integer', 'ip', 'text'], {
              description:
                "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
              default: undefined,
            }),
            value: t.String({ description: 'The value of the DHCP option' }),
          }),
          {
            description:
              'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
          },
        ),
      ),
      reservedIpRanges: t.Optional(
        t.Array(
          t.Object({
            start: t.String({ description: 'The starting IP address of the reserved IP range' }),
            end: t.String({ description: 'The ending IP address of the reserved IP range' }),
            comment: t.Optional(t.String({ description: 'The comment for the reserved IP range' })),
          }),
          {
            description:
              'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
          },
        ),
      ),
      fixedIpAssignments: t.Optional(
        t.Array(
          t.Object({
            name: t.String({ description: 'The name of the client which has fixed IP address' }),
            mac: t.String({
              description: 'The MAC address of the client which has fixed IP address',
            }),
            ip: t.String({
              description: 'The IP address of the client which has fixed IP address assigned to it',
            }),
          }),
          {
            description:
              'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
          },
        ),
      ),
      dhcpDefaultRouterIps: t.Optional(
        t.String({
          description:
            'The DHCP default router IPs for the DHCP server running on the switch interface',
        }),
      ),
      dhcpDomainName: t.Optional(
        t.Union([
          t.String({
            description: 'The DHCP domain name for the DHCP server running on the switch interface',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      example: {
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
          { name: 'Cisco Meraki valued client', mac: '22:33:44:55:66:77', ip: '192.168.1.12' },
        ],
        dhcpDefaultRouterIps: '192.168.1.1, 192.168.1.2',
        dhcpDomainName: 'example.com',
      },
    },
  ),
  updateDeviceSwitchRoutingInterfaceDhcpResponse200: t.Object({
    dhcpMode: t.Optional(
      t.String({
        description:
          "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
      }),
    ),
    dhcpRelayServerIps: t.Optional(
      t.Array(t.String(), {
        description:
          'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
      }),
    ),
    dhcpLeaseTime: t.Optional(
      t.String({
        description:
          "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
      }),
    ),
    dnsNameserversOption: t.Optional(
      t.String({
        description:
          "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
      }),
    ),
    dnsCustomNameservers: t.Optional(
      t.Array(t.String(), {
        description: "The DHCP name server IPs when DHCP name server option is 'custom'",
      }),
    ),
    bootOptionsEnabled: t.Optional(
      t.Boolean({
        description:
          'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
      }),
    ),
    bootNextServer: t.Optional(
      t.String({
        description:
          'The PXE boot server IP for the DHCP server running on the switch stack interface',
      }),
    ),
    bootFileName: t.Optional(
      t.String({
        description:
          'The PXE boot server file name for the DHCP server running on the switch stack interface',
      }),
    ),
    dhcpOptions: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(
            t.String({
              description:
                'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
            }),
          ),
          type: t.Optional(
            t.String({
              description:
                "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
            }),
          ),
          value: t.Optional(t.String({ description: 'The value of the DHCP option' })),
        }),
        {
          description:
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
        },
      ),
    ),
    reservedIpRanges: t.Optional(
      t.Array(
        t.Object({
          start: t.Optional(
            t.String({ description: 'The starting IP address of the reserved IP range' }),
          ),
          end: t.Optional(
            t.String({ description: 'The ending IP address of the reserved IP range' }),
          ),
          comment: t.Optional(t.String({ description: 'The comment for the reserved IP range' })),
        }),
        {
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
        },
      ),
    ),
    fixedIpAssignments: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({ description: 'The name of the client which has fixed IP address' }),
          ),
          mac: t.Optional(
            t.String({ description: 'The MAC address of the client which has fixed IP address' }),
          ),
          ip: t.Optional(
            t.String({
              description: 'The IP address of the client which has fixed IP address assigned to it',
            }),
          ),
        }),
        {
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
        },
      ),
    ),
    dhcpDefaultRouterIps: t.Optional(
      t.String({
        description:
          'The DHCP default router IPs for the DHCP server running on the switch stack interface',
      }),
    ),
    dhcpDomainName: t.Optional(
      t.Union([
        t.String({
          description:
            'The DHCP domain name for the DHCP server running on the switch stack interface',
        }),
        t.Null(),
      ]),
    ),
  }),
  getDeviceSwitchRoutingStaticRoutesParams: t.Object({ serial: t.String() }),
  getDeviceSwitchRoutingStaticRoutesResponse200: t.Array(
    t.Object({
      staticRouteId: t.String({ description: 'The identifier of a layer 3 static route' }),
      name: t.Optional(
        t.String({ description: 'The name or description of the layer 3 static route' }),
      ),
      subnet: t.String({
        description: 'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
      }),
      nextHopIp: t.String({
        description:
          'The IP address of the router to which traffic for this destination network should be sent',
      }),
      managementNextHop: t.Optional(
        t.Union([
          t.String({ description: 'Optional fallback next-hop IP address for management traffic' }),
          t.Null(),
        ]),
      ),
      vrf: t.Optional(
        t.Object(
          {
            name: t.Optional(
              t.String({ description: 'The name of the VRF this static route belongs to' }),
            ),
            leakRouteToDefaultVrf: t.Optional(
              t.Boolean({ description: 'Whether or not next-hop IP is reachable via default VRF' }),
            ),
          },
          { description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.' },
        ),
      ),
      advertiseViaOspfEnabled: t.Optional(
        t.Boolean({ description: 'Option to advertise static routes via OSPF' }),
      ),
      preferOverOspfRoutesEnabled: t.Optional(
        t.Boolean({ description: 'Option to prefer static routes over OSPF routes' }),
      ),
    }),
  ),
  createDeviceSwitchRoutingStaticRouteParams: t.Object({ serial: t.String() }),
  createDeviceSwitchRoutingStaticRouteBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'Name or description for layer 3 static route' })),
      subnet: t.String({
        description:
          'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
      }),
      nextHopIp: t.String({
        description:
          'IP address of the next hop device to which the device sends its traffic for the subnet',
      }),
      advertiseViaOspfEnabled: t.Optional(
        t.Boolean({ description: 'Option to advertise static route via OSPF' }),
      ),
      preferOverOspfRoutesEnabled: t.Optional(
        t.Boolean({ description: 'Option to prefer static route over OSPF routes' }),
      ),
      vrf: t.Optional(
        t.Object(
          {
            name: t.Optional(
              t.String({ description: 'The name of the VRF this static route belongs to' }),
            ),
            leakRouteToDefaultVrf: t.Optional(
              t.Boolean({ description: 'Whether or not next-hop IP is reachable via default VRF' }),
            ),
          },
          { description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' },
        ),
      ),
    },
    {
      example: {
        name: 'My route',
        subnet: '192.168.1.0/24',
        nextHopIp: '1.2.3.4',
        advertiseViaOspfEnabled: false,
        preferOverOspfRoutesEnabled: false,
        vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
      },
    },
  ),
  createDeviceSwitchRoutingStaticRouteResponse200: t.Object({
    staticRouteId: t.String({ description: 'The identifier of a layer 3 static route' }),
    name: t.Optional(
      t.String({ description: 'The name or description of the layer 3 static route' }),
    ),
    subnet: t.String({
      description: 'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
    }),
    nextHopIp: t.String({
      description:
        'The IP address of the router to which traffic for this destination network should be sent',
    }),
    managementNextHop: t.Optional(
      t.Union([
        t.String({ description: 'Optional fallback next-hop IP address for management traffic' }),
        t.Null(),
      ]),
    ),
    vrf: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ description: 'The name of the VRF this static route belongs to' }),
          ),
          leakRouteToDefaultVrf: t.Optional(
            t.Boolean({ description: 'Whether or not next-hop IP is reachable via default VRF' }),
          ),
        },
        { description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.' },
      ),
    ),
    advertiseViaOspfEnabled: t.Optional(
      t.Boolean({ description: 'Option to advertise static routes via OSPF' }),
    ),
    preferOverOspfRoutesEnabled: t.Optional(
      t.Boolean({ description: 'Option to prefer static routes over OSPF routes' }),
    ),
  }),
  getDeviceSwitchRoutingStaticRouteParams: t.Object({
    serial: t.String(),
    staticRouteId: t.String(),
  }),
  getDeviceSwitchRoutingStaticRouteResponse200: t.Object({
    staticRouteId: t.String({ description: 'The identifier of a layer 3 static route' }),
    name: t.Optional(
      t.String({ description: 'The name or description of the layer 3 static route' }),
    ),
    subnet: t.String({
      description: 'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
    }),
    nextHopIp: t.String({
      description:
        'The IP address of the router to which traffic for this destination network should be sent',
    }),
    managementNextHop: t.Optional(
      t.Union([
        t.String({ description: 'Optional fallback next-hop IP address for management traffic' }),
        t.Null(),
      ]),
    ),
    vrf: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ description: 'The name of the VRF this static route belongs to' }),
          ),
          leakRouteToDefaultVrf: t.Optional(
            t.Boolean({ description: 'Whether or not next-hop IP is reachable via default VRF' }),
          ),
        },
        { description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.' },
      ),
    ),
    advertiseViaOspfEnabled: t.Optional(
      t.Boolean({ description: 'Option to advertise static routes via OSPF' }),
    ),
    preferOverOspfRoutesEnabled: t.Optional(
      t.Boolean({ description: 'Option to prefer static routes over OSPF routes' }),
    ),
  }),
  updateDeviceSwitchRoutingStaticRouteParams: t.Object({
    serial: t.String(),
    staticRouteId: t.String(),
  }),
  updateDeviceSwitchRoutingStaticRouteBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'Name or description for layer 3 static route' })),
      subnet: t.Optional(
        t.String({
          description:
            'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
        }),
      ),
      nextHopIp: t.Optional(
        t.String({
          description:
            'IP address of the next hop device to which the device sends its traffic for the subnet',
        }),
      ),
      managementNextHop: t.Optional(
        t.Union([
          t.String({ description: 'Optional fallback IP address for management traffic' }),
          t.Null(),
        ]),
      ),
      advertiseViaOspfEnabled: t.Optional(
        t.Boolean({ description: 'Option to advertise static route via OSPF' }),
      ),
      preferOverOspfRoutesEnabled: t.Optional(
        t.Boolean({ description: 'Option to prefer static route over OSPF routes' }),
      ),
      vrf: t.Optional(
        t.Object(
          {
            name: t.Optional(
              t.String({ description: 'The name of the VRF this static route belongs to' }),
            ),
            leakRouteToDefaultVrf: t.Optional(
              t.Boolean({ description: 'Whether or not next-hop IP is reachable via default VRF' }),
            ),
          },
          { description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' },
        ),
      ),
    },
    {
      example: {
        name: 'My route',
        subnet: '192.168.1.0/24',
        nextHopIp: '1.2.3.4',
        managementNextHop: '1.2.3.5',
        advertiseViaOspfEnabled: false,
        preferOverOspfRoutesEnabled: false,
        vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
      },
    },
  ),
  updateDeviceSwitchRoutingStaticRouteResponse201: t.Object({
    staticRouteId: t.String({ description: 'The identifier of a layer 3 static route' }),
    name: t.Optional(
      t.String({ description: 'The name or description of the layer 3 static route' }),
    ),
    subnet: t.String({
      description: 'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
    }),
    nextHopIp: t.String({
      description:
        'The IP address of the router to which traffic for this destination network should be sent',
    }),
    managementNextHop: t.Optional(
      t.Union([
        t.String({ description: 'Optional fallback next-hop IP address for management traffic' }),
        t.Null(),
      ]),
    ),
    vrf: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ description: 'The name of the VRF this static route belongs to' }),
          ),
          leakRouteToDefaultVrf: t.Optional(
            t.Boolean({ description: 'Whether or not next-hop IP is reachable via default VRF' }),
          ),
        },
        { description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.' },
      ),
    ),
    advertiseViaOspfEnabled: t.Optional(
      t.Boolean({ description: 'Option to advertise static routes via OSPF' }),
    ),
    preferOverOspfRoutesEnabled: t.Optional(
      t.Boolean({ description: 'Option to prefer static routes over OSPF routes' }),
    ),
  }),
  deleteDeviceSwitchRoutingStaticRouteParams: t.Object({
    serial: t.String(),
    staticRouteId: t.String(),
  }),
  getDeviceSwitchWarmSpareParams: t.Object({ serial: t.String() }),
  getDeviceSwitchWarmSpareResponse200: t.Object({
    enabled: t.Optional(t.Boolean({ description: 'Enable or disable warm spare for a switch' })),
    primarySerial: t.Optional(t.String({ description: 'Serial number of the primary switch' })),
    spareSerial: t.Optional(t.String({ description: 'Serial number of the warm spare switch' })),
  }),
  updateDeviceSwitchWarmSpareParams: t.Object({ serial: t.String() }),
  updateDeviceSwitchWarmSpareBody: t.Object(
    {
      enabled: t.Boolean({ description: 'Enable or disable warm spare for a switch' }),
      spareSerial: t.Optional(t.String({ description: 'Serial number of the warm spare switch' })),
    },
    { example: { enabled: true, spareSerial: 'Q234-ABCD-0002' } },
  ),
  updateDeviceSwitchWarmSpareResponse200: t.Object({
    enabled: t.Optional(t.Boolean({ description: 'Enable or disable warm spare for a switch' })),
    primarySerial: t.Optional(t.String({ description: 'Serial number of the primary switch' })),
    spareSerial: t.Optional(t.String({ description: 'Serial number of the warm spare switch' })),
  }),
  updateDeviceWirelessAlternateManagementInterfaceIpv6Params: t.Object({ serial: t.String() }),
  updateDeviceWirelessAlternateManagementInterfaceIpv6Body: t.Object(
    {
      addresses: t.Optional(
        t.Array(
          t.Object({
            protocol: t.Optional(
              t.UnionEnum(['ipv4', 'ipv6'], {
                description: 'The IP protocol used for the address',
                default: undefined,
              }),
            ),
            assignmentMode: t.Optional(
              t.UnionEnum(['dynamic', 'static'], {
                description: 'The type of address assignment. Either static or dynamic.',
                default: undefined,
              }),
            ),
            address: t.Optional(
              t.String({
                description: 'The IP address configured for the alternate management interface',
              }),
            ),
            gateway: t.Optional(
              t.String({
                description: 'The gateway address configured for the alternate managment interface',
              }),
            ),
            prefix: t.Optional(
              t.String({
                description:
                  'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
              }),
            ),
            nameservers: t.Optional(
              t.Object(
                {
                  addresses: t.Optional(
                    t.Array(t.String(), {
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
      example: {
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
    },
  ),
  updateDeviceWirelessAlternateManagementInterfaceIpv6Response200: t.Object({
    addresses: t.Optional(
      t.Array(
        t.Object({
          protocol: t.Optional(
            t.UnionEnum(['ipv4', 'ipv6'], {
              description: 'The IP protocol used for the address',
              default: undefined,
            }),
          ),
          assignmentMode: t.Optional(
            t.UnionEnum(['dynamic', 'static'], {
              description: 'The type of address assignment. Either static or dynamic.',
              default: undefined,
            }),
          ),
          address: t.Optional(
            t.String({
              description: 'The IP address configured for the alternate management interface',
            }),
          ),
          gateway: t.Optional(
            t.String({
              description: 'The gateway address configured for the alternate managment interface',
            }),
          ),
          prefix: t.Optional(
            t.String({
              description: 'The IPv6 prefix of the interface. Required if IPv6 object is included.',
            }),
          ),
          nameservers: t.Optional(
            t.Object(
              {
                addresses: t.Optional(
                  t.Array(t.String(), {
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
  }),
  getDeviceWirelessBluetoothSettingsParams: t.Object({ serial: t.String() }),
  getDeviceWirelessBluetoothSettingsResponse200: t.Object({
    uuid: t.Optional(
      t.String({
        description:
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
      }),
    ),
    major: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
      }),
    ),
    minor: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
      }),
    ),
  }),
  updateDeviceWirelessBluetoothSettingsParams: t.Object({ serial: t.String() }),
  updateDeviceWirelessBluetoothSettingsBody: t.Object(
    {
      uuid: t.Optional(
        t.Union([
          t.String({
            description:
              "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
          }),
          t.Null(),
        ]),
      ),
      major: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
          }),
          t.Null(),
        ]),
      ),
      minor: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
          }),
          t.Null(),
        ]),
      ),
    },
    { example: { uuid: '00000000-0000-0000-0000-000000000000', major: 13, minor: 125 } },
  ),
  updateDeviceWirelessBluetoothSettingsResponse200: t.Object({
    uuid: t.Optional(
      t.String({
        description:
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
      }),
    ),
    major: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
      }),
    ),
    minor: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
      }),
    ),
  }),
  getDeviceWirelessConnectionStatsParams: t.Object({ serial: t.String() }),
  getDeviceWirelessConnectionStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 604800 })),
    band: t.Optional(t.UnionEnum(['2.4', '5', '6'], { default: undefined })),
    ssid: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    apTag: t.Optional(t.String()),
  }),
  getDeviceWirelessConnectionStatsResponse200: t.Object({
    serial: t.Optional(t.String({ description: 'The serial number for the device' })),
    connectionStats: t.Optional(
      t.Object(
        {
          assoc: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of failed association attempts',
            }),
          ),
          auth: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of failed authentication attempts',
            }),
          ),
          dhcp: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of failed DHCP attempts',
            }),
          ),
          dns: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of failed DNS attempts',
            }),
          ),
          success: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of successful connection attempts',
            }),
          ),
        },
        { description: 'The connection stats of the device' },
      ),
    ),
  }),
  getDeviceWirelessElectronicShelfLabelParams: t.Object({ serial: t.String() }),
  getDeviceWirelessElectronicShelfLabelResponse200: t.Object({
    apEslId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'An identifier for the device used by the ESL system',
      }),
    ),
    serial: t.Optional(t.String({ description: 'The serial number of the device' })),
    channel: t.Optional(
      t.String({
        description:
          "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Turn ESL features on and off for this device' })),
    networkId: t.Optional(t.String({ description: "The identifier for the device's network" })),
    hostname: t.Optional(t.String({ description: 'Hostname of the ESL management service' })),
    provider: t.Optional(t.String({ description: 'The service providing ESL functionality' })),
  }),
  updateDeviceWirelessElectronicShelfLabelParams: t.Object({ serial: t.String() }),
  updateDeviceWirelessElectronicShelfLabelBody: t.Object(
    {
      channel: t.Optional(
        t.String({
          description:
            "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
        }),
      ),
      enabled: t.Optional(
        t.Boolean({ description: 'Turn ESL features on and off for this device' }),
      ),
    },
    { example: { channel: '1', enabled: true } },
  ),
  updateDeviceWirelessElectronicShelfLabelResponse200: t.Object({
    apEslId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'An identifier for the device used by the ESL system',
      }),
    ),
    serial: t.Optional(t.String({ description: 'The serial number of the device' })),
    channel: t.Optional(
      t.String({
        description:
          "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Turn ESL features on and off for this device' })),
    networkId: t.Optional(t.String({ description: "The identifier for the device's network" })),
    hostname: t.Optional(t.String({ description: 'Hostname of the ESL management service' })),
    provider: t.Optional(t.String({ description: 'The service providing ESL functionality' })),
  }),
  getDeviceWirelessLatencyStatsParams: t.Object({ serial: t.String() }),
  getDeviceWirelessLatencyStatsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float', maximum: 604800 })),
    band: t.Optional(t.UnionEnum(['2.4', '5', '6'], { default: undefined })),
    ssid: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    apTag: t.Optional(t.String()),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fields: t.Optional(t.String()),
  }),
  getDeviceWirelessLatencyStatsResponse200: t.Object({
    serial: t.Optional(t.String({ description: 'The serial number for the device' })),
    latencyStats: t.Optional(
      t.Object(
        {
          backgroundTraffic: t.Optional(
            t.Object(
              {
                rawDistribution: t.Optional(
                  t.Object(
                    {},
                    {
                      description:
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                    },
                  ),
                ),
                avg: t.Optional(
                  t.Number({ format: 'float', description: 'Average latency in milliseconds' }),
                ),
              },
              { description: 'Background traffic latency stats' },
            ),
          ),
          bestEffortTraffic: t.Optional(
            t.Object(
              {
                rawDistribution: t.Optional(
                  t.Object(
                    {},
                    {
                      description:
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                    },
                  ),
                ),
                avg: t.Optional(
                  t.Number({ format: 'float', description: 'Average latency in milliseconds' }),
                ),
              },
              { description: 'Best effort traffic latency stats' },
            ),
          ),
          videoTraffic: t.Optional(
            t.Object(
              {
                rawDistribution: t.Optional(
                  t.Object(
                    {},
                    {
                      description:
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                    },
                  ),
                ),
                avg: t.Optional(
                  t.Number({ format: 'float', description: 'Average latency in milliseconds' }),
                ),
              },
              { description: 'Video traffic latency stats' },
            ),
          ),
          voiceTraffic: t.Optional(
            t.Object(
              {
                rawDistribution: t.Optional(
                  t.Object(
                    {},
                    {
                      description:
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                    },
                  ),
                ),
                avg: t.Optional(
                  t.Number({ format: 'float', description: 'Average latency in milliseconds' }),
                ),
              },
              { description: 'Voice traffic latency stats' },
            ),
          ),
        },
        { description: 'Latency stats for the device' },
      ),
    ),
  }),
  getDeviceWirelessRadioOverridesParams: t.Object({ serial: t.String() }),
  getDeviceWirelessRadioOverridesResponse200: t.Object({
    serial: t.Optional(t.String({ description: 'The device serial' })),
    network: t.Optional(
      t.Object(
        { id: t.Optional(t.String({ description: 'The network identifier' })) },
        { description: "The device's network" },
      ),
    ),
    rfProfile: t.Optional(
      t.Object(
        { id: t.Optional(t.String({ description: 'RF Profile ID' })) },
        { description: "The device's RF profile" },
      ),
    ),
    radios: t.Optional(
      t.Array(
        t.Object({
          enabled: t.Optional(t.Boolean({ description: 'Radio enabled' })),
          index: t.Optional(t.String({ description: 'Radio identifier for the device' })),
          band: t.Optional(
            t.UnionEnum(['2.4', '5', '6'], {
              description: "Radio band: one of '2.4', '5' or '6'",
              default: undefined,
            }),
          ),
          channel: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Radio channel: Valid channels depend on the radio band.',
            }),
          ),
          channelWidth: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Radio channel width: Valid widths depend on the radio band.',
            }),
          ),
          targetPower: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Radio target power: Valid target power depends on the radio band.',
            }),
          ),
        }),
        { description: 'Individual radios on the device' },
      ),
    ),
  }),
  updateDeviceWirelessRadioOverridesParams: t.Object({ serial: t.String() }),
  updateDeviceWirelessRadioOverridesBody: t.Object(
    {
      rfProfile: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
          },
        ),
      ),
      radios: t.Optional(
        t.Array(
          t.Object({
            enabled: t.Optional(
              t.Boolean({ description: 'Enable radio. Setting to false will set tx power to -1.' }),
            ),
            index: t.String({ description: 'Indicates which radio to override' }),
            channel: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Sets a radio override channel. Can be null to use auto channel.',
                }),
                t.Null(),
              ]),
            ),
            targetPower: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Set a radio override target power (dBm). Can be null to use auto power range.',
                }),
                t.Null(),
              ]),
            ),
            channelWidth: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Set a radio override channel width. Can be null to use auto channel width.',
                }),
                t.Null(),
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
      example: {
        rfProfile: { id: '1234' },
        radios: [{ enabled: true, index: '1', channel: 149, targetPower: 15, channelWidth: 20 }],
      },
    },
  ),
  updateDeviceWirelessRadioOverridesResponse200: t.Object({
    serial: t.Optional(t.String({ description: 'The device serial' })),
    network: t.Optional(
      t.Object(
        { id: t.Optional(t.String({ description: 'The network identifier' })) },
        { description: "The device's network" },
      ),
    ),
    rfProfile: t.Optional(
      t.Object(
        { id: t.Optional(t.String({ description: 'RF Profile ID' })) },
        { description: "The device's RF profile" },
      ),
    ),
    radios: t.Optional(
      t.Array(
        t.Object({
          enabled: t.Optional(t.Boolean({ description: 'Radio enabled' })),
          index: t.Optional(t.String({ description: 'Radio identifier for the device' })),
          band: t.Optional(
            t.UnionEnum(['2.4', '5', '6'], {
              description: "Radio band: one of '2.4', '5' or '6'",
              default: undefined,
            }),
          ),
          channel: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Radio channel: Valid channels depend on the radio band.',
            }),
          ),
          channelWidth: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Radio channel width: Valid widths depend on the radio band.',
            }),
          ),
          targetPower: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Radio target power: Valid target power depends on the radio band.',
            }),
          ),
        }),
        { description: 'Individual radios on the device' },
      ),
    ),
  }),
  getDeviceWirelessRadioSettingsParams: t.Object({ serial: t.String() }),
  getDeviceWirelessRadioSettingsResponse200: t.Object({
    serial: t.Optional(t.String({ description: 'The device serial' })),
    rfProfileId: t.Optional(t.String({ description: 'RF Profile ID' })),
    twoFourGhzSettings: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], {
              description: 'Manual channel for 2.4 GHz',
              default: undefined,
            }),
          ),
          targetPower: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Manual target power for 2.4 GHz',
            }),
          ),
        },
        { description: 'Manual radio settings for 2.4 GHz' },
      ),
    ),
    fiveGhzSettings: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum(
              [
                36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
              ],
              { description: 'Manual channel for 5 GHz', default: undefined },
            ),
          ),
          channelWidth: t.Optional(
            t.UnionEnum([0, 20, 40, 80, 160], {
              description: 'Manual channel width for 5 GHz',
              default: undefined,
            }),
          ),
          targetPower: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Manual target power for 5 GHz' }),
          ),
        },
        { description: 'Manual radio settings for 5 GHz' },
      ),
    ),
  }),
  updateDeviceWirelessRadioSettingsParams: t.Object({ serial: t.String() }),
  updateDeviceWirelessRadioSettingsBody: t.Object(
    {
      rfProfileId: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
          }),
          t.Null(),
        ]),
      ),
      twoFourGhzSettings: t.Optional(
        t.Object(
          {
            channel: t.Optional(
              t.Union([
                t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], {
                  description:
                    "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            targetPower: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Manual radio settings for 2.4 GHz.' },
        ),
      ),
      fiveGhzSettings: t.Optional(
        t.Object(
          {
            channel: t.Optional(
              t.Union([
                t.UnionEnum(
                  [
                    36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                    136, 140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                  ],
                  {
                    description:
                      "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                    default: undefined,
                  },
                ),
                t.Null(),
              ]),
            ),
            channelWidth: t.Optional(
              t.Union([
                t.UnionEnum([0, 20, 40, 80, 160], {
                  description:
                    "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            targetPower: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Manual radio settings for 5 GHz.' },
        ),
      ),
    },
    {
      example: {
        rfProfileId: '1234',
        twoFourGhzSettings: { channel: 11, targetPower: 21 },
        fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
      },
    },
  ),
  updateDeviceWirelessRadioSettingsResponse200: t.Object({
    serial: t.Optional(t.String({ description: 'The device serial' })),
    rfProfileId: t.Optional(t.String({ description: 'RF Profile ID' })),
    twoFourGhzSettings: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], {
              description: 'Manual channel for 2.4 GHz',
              default: undefined,
            }),
          ),
          targetPower: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Manual target power for 2.4 GHz',
            }),
          ),
        },
        { description: 'Manual radio settings for 2.4 GHz' },
      ),
    ),
    fiveGhzSettings: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum(
              [
                36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
              ],
              { description: 'Manual channel for 5 GHz', default: undefined },
            ),
          ),
          channelWidth: t.Optional(
            t.UnionEnum([0, 20, 40, 80, 160], {
              description: 'Manual channel width for 5 GHz',
              default: undefined,
            }),
          ),
          targetPower: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Manual target power for 5 GHz' }),
          ),
        },
        { description: 'Manual radio settings for 5 GHz' },
      ),
    ),
  }),
  getDeviceWirelessStatusParams: t.Object({ serial: t.String() }),
  getDeviceWirelessStatusResponse200: t.Object({
    basicServiceSets: t.Optional(
      t.Array(
        t.Object({
          ssidName: t.Optional(t.String({ description: 'Name of wireless network' })),
          ssidNumber: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Unique identifier of wireless network',
            }),
          ),
          enabled: t.Optional(t.Boolean({ description: 'Status of wireless network' })),
          band: t.Optional(t.String({ description: 'Frequency range used by wireless network' })),
          bssid: t.Optional(
            t.String({ description: 'Unique identifier of wireless access point' }),
          ),
          channel: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Frequency channel used by wireless network',
            }),
          ),
          channelWidth: t.Optional(
            t.String({ description: 'Width of frequency channel used by wireless network' }),
          ),
          power: t.Optional(t.String({ description: 'Strength of wireless signal' })),
          visible: t.Optional(
            t.Boolean({ description: 'Whether the SSID is advertised or hidden' }),
          ),
          broadcasting: t.Optional(
            t.Boolean({
              description: 'Whether the SSID is broadcasting based on an availability schedule',
            }),
          ),
        }),
        { description: 'SSID status list' },
      ),
    ),
  }),
  createDeviceWirelessZigbeeEnrollmentParams: t.Object({ serial: t.String() }),
  createDeviceWirelessZigbeeEnrollmentResponse201: t.Object({
    enrollmentId: t.Optional(
      t.String({ description: 'Id to check the status of your enrollment' }),
    ),
    url: t.Optional(t.String({ description: 'Url to check the status of your enrollment' })),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'Enrollment parameters' },
      ),
    ),
    status: t.Optional(t.String({ description: 'Status of the enrollment' })),
  }),
  getDeviceWirelessZigbeeEnrollmentParams: t.Object({
    serial: t.String(),
    enrollmentId: t.String(),
  }),
  getDeviceWirelessZigbeeEnrollmentResponse200: t.Object({
    enrollmentId: t.Optional(
      t.String({ description: 'Id to check the status of your enrollment' }),
    ),
    url: t.Optional(t.String({ description: 'Url to check the status of your enrollment' })),
    request: t.Optional(
      t.Object(
        { serial: t.Optional(t.String({ description: 'Device serial number' })) },
        { description: 'Enrollment parameters' },
      ),
    ),
    status: t.Optional(t.String({ description: 'Status of the enrollment' })),
    enrollmentStartedAt: t.Optional(t.String({ description: 'Enrollment started at' })),
    doorLocks: t.Optional(
      t.Array(
        t.Object({
          doorLockId: t.Optional(t.String({ description: 'The Door Lock ID' })),
          name: t.Optional(t.String({ description: 'The Door lock name' })),
          shortId: t.Optional(t.String({ description: 'The Door lock short ID' })),
          lqi: t.Optional(t.String({ description: 'The Door lock L quality index' })),
          rssi: t.Optional(
            t.String({ description: 'The Door lock received signal strength indicator' }),
          ),
          status: t.Optional(
            t.UnionEnum(['offline', 'online'], {
              description: 'The Door lock status, either online or offline.',
              default: undefined,
            }),
          ),
          eui64: t.Optional(
            t.String({ description: 'The Door lock unique identifier per network' }),
          ),
          enrolledAt: t.Optional(t.Date({ description: 'Date time the door lock was enrolled' })),
          lastSeenAt: t.Optional(
            t.Date({ description: 'Date time the door lock last send any messages' }),
          ),
          network: t.Optional(
            t.Object(
              {
                id: t.Optional(t.String({ description: 'Network ID' })),
                name: t.Optional(t.String({ description: 'Network name' })),
              },
              { description: 'Network this door lock is connected to' },
            ),
          ),
          gateway: t.Optional(
            t.Object(
              {
                name: t.Optional(t.String({ description: 'MR Device Name' })),
                serial: t.Optional(t.String({ description: 'Gateway serial' })),
              },
              { description: 'Gateway this door lock is connected to' },
            ),
          ),
        }),
        { description: 'Door locks' },
      ),
    ),
  }),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
