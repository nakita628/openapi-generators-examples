import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial',
    describeRoute({
      description: 'Return a single device',
      operationId: 'getDevice',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    name: Type.Optional(Type.String({ description: 'Name of the device' })),
                    lat: Type.Optional(Type.Number({ description: 'Latitude of the device' })),
                    lng: Type.Optional(Type.Number({ description: 'Longitude of the device' })),
                    address: Type.Optional(
                      Type.String({ description: 'Physical address of the device' }),
                    ),
                    notes: Type.Optional(
                      Type.String({
                        description: 'Notes for the device, limited to 255 characters',
                      }),
                    ),
                    tags: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'List of tags assigned to the device',
                      }),
                    ),
                    networkId: Type.Optional(
                      Type.String({ description: 'ID of the network the device belongs to' }),
                    ),
                    serial: Type.Optional(
                      Type.String({ description: 'Serial number of the device' }),
                    ),
                    model: Type.Optional(Type.String({ description: 'Model of the device' })),
                    mac: Type.Optional(Type.String({ description: 'MAC address of the device' })),
                    lanIp: Type.Optional(
                      Type.String({ description: 'LAN IP address of the device' }),
                    ),
                    firmware: Type.Optional(
                      Type.String({ description: 'Firmware version of the device' }),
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
                    url: Type.Optional(
                      Type.String({
                        description: 'URL link to the device in the Meraki Dashboard',
                      }),
                    ),
                    details: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'Additional property name' }),
                          ),
                          value: Type.Optional(
                            Type.String({ description: 'Additional property value' }),
                          ),
                        }),
                        { description: 'Additional device information' },
                      ),
                    ),
                    beaconIdParams: Type.Optional(
                      Type.Object(
                        {
                          uuid: Type.Optional(
                            Type.String({
                              description: 'The UUID to be used in the beacon identifier',
                            }),
                          ),
                          major: Type.Optional(
                            Type.Integer({
                              description: 'The major number to be used in the beacon identifier',
                            }),
                          ),
                          minor: Type.Optional(
                            Type.Integer({
                              description: 'The minor number to be used in the beacon identifier',
                            }),
                          ),
                        },
                        {
                          description:
                            'Beacon Id parameters with an identifier and major and minor versions',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                name: 'My AP',
                lat: 37.4180951010362,
                lng: -122.098531723022,
                address: '1600 Pennsylvania Ave',
                notes: "My AP's note",
                tags: [' recently-added '],
                networkId: 'N_24329156',
                serial: 'Q234-ABCD-5678',
                model: 'MR34',
                mac: '00:11:22:33:44:55',
                lanIp: '1.2.3.4',
                firmware: 'wireless-25-14',
                floorPlanId: 'g_2176982374',
                url: 'https://n1.meraki.com/MyOrg/n/XXXXXX/manage/nodes/new_list/1',
                details: [{ name: 'Catalyst serial', value: '123ABC' }],
                beaconIdParams: {
                  uuid: '00000000-0000-0000-0000-000000000000',
                  major: 5,
                  minor: 3,
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:read'] }],
      summary: 'Return a single device',
      tags: ['devices', 'configure'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial',
    describeRoute({
      description: 'Update the attributes of a device',
      operationId: 'updateDevice',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    name: Type.Optional(Type.String({ description: 'Name of the device' })),
                    lat: Type.Optional(Type.Number({ description: 'Latitude of the device' })),
                    lng: Type.Optional(Type.Number({ description: 'Longitude of the device' })),
                    address: Type.Optional(
                      Type.String({ description: 'Physical address of the device' }),
                    ),
                    notes: Type.Optional(
                      Type.String({
                        description: 'Notes for the device, limited to 255 characters',
                      }),
                    ),
                    tags: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'List of tags assigned to the device',
                      }),
                    ),
                    networkId: Type.Optional(
                      Type.String({ description: 'ID of the network the device belongs to' }),
                    ),
                    serial: Type.Optional(
                      Type.String({ description: 'Serial number of the device' }),
                    ),
                    model: Type.Optional(Type.String({ description: 'Model of the device' })),
                    mac: Type.Optional(Type.String({ description: 'MAC address of the device' })),
                    lanIp: Type.Optional(
                      Type.String({ description: 'LAN IP address of the device' }),
                    ),
                    firmware: Type.Optional(
                      Type.String({ description: 'Firmware version of the device' }),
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
                    url: Type.Optional(
                      Type.String({
                        description: 'URL link to the device in the Meraki Dashboard',
                      }),
                    ),
                    details: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'Additional property name' }),
                          ),
                          value: Type.Optional(
                            Type.String({ description: 'Additional property value' }),
                          ),
                        }),
                        { description: 'Additional device information' },
                      ),
                    ),
                    beaconIdParams: Type.Optional(
                      Type.Object(
                        {
                          uuid: Type.Optional(
                            Type.String({
                              description: 'The UUID to be used in the beacon identifier',
                            }),
                          ),
                          major: Type.Optional(
                            Type.Integer({
                              description: 'The major number to be used in the beacon identifier',
                            }),
                          ),
                          minor: Type.Optional(
                            Type.Integer({
                              description: 'The minor number to be used in the beacon identifier',
                            }),
                          ),
                        },
                        {
                          description:
                            'Beacon Id parameters with an identifier and major and minor versions',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                name: 'My AP',
                lat: 37.4180951010362,
                lng: -122.098531723022,
                address: '1600 Pennsylvania Ave',
                notes: "My AP's note",
                tags: [' recently-added '],
                networkId: 'N_24329156',
                serial: 'Q234-ABCD-5678',
                model: 'MR34',
                mac: '00:11:22:33:44:55',
                lanIp: '1.2.3.4',
                firmware: 'wireless-25-14',
                floorPlanId: 'g_2176982374',
                url: 'https://n1.meraki.com/MyOrg/n/XXXXXX/manage/nodes/new_list/1',
                details: [{ name: 'Catalyst serial', value: '123ABC' }],
                beaconIdParams: {
                  uuid: '00000000-0000-0000-0000-000000000000',
                  major: 5,
                  minor: 3,
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary: 'Update the attributes of a device',
      tags: ['devices', 'configure'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/dhcp/subnets',
    describeRoute({
      description: 'Return the DHCP subnet information for an appliance',
      operationId: 'getDeviceApplianceDhcpSubnets',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      subnet: Type.Optional(Type.String({ description: 'Subnet' })),
                      vlanId: Type.Optional(Type.Integer({ description: 'VLAN ID' })),
                      usedCount: Type.Optional(
                        Type.Integer({ description: 'Count of used IP addresses in subnet' }),
                      ),
                      freeCount: Type.Optional(
                        Type.Integer({ description: 'Count of free IP addresses in subnet' }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [{ subnet: '192.168.1.0/24', vlanId: 100, usedCount: 2, freeCount: 251 }],
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
      summary: 'Return the DHCP subnet information for an appliance',
      tags: ['appliance', 'monitor', 'dhcp', 'subnets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/interfaces/ports/update',
    describeRoute({
      description: "Update configurations for an appliance's specified port",
      operationId: 'createDeviceApplianceInterfacesPortsUpdate',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    number: Type.Optional(
                      Type.String({ description: "A port's identifier as labeled on the device" }),
                    ),
                    interface: Type.Optional(
                      Type.Object(
                        {
                          name: Type.Optional(
                            Type.String({
                              description: 'The full interface identifier for this port',
                            }),
                          ),
                          slot: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'The slot for this port' }),
                              Type.Null(),
                            ]),
                          ),
                          subslot: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'The subslot for this port' }),
                              Type.Null(),
                            ]),
                          ),
                          number: Type.Optional(
                            Type.Integer({
                              description: 'The leaf interface number for this port',
                            }),
                          ),
                        },
                        { description: 'The structured interface identifier for this port' },
                      ),
                    ),
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Indicates whether the port is enabled' }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the interface the port is mapped to',
                      }),
                    ),
                    personality: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(
                            Type.Union([Type.Literal('lan'), Type.Literal('wan')], {
                              description:
                                "The type of interface, 'wan' or 'lan', the port is configured as",
                            }),
                          ),
                          isFlexible: Type.Optional(
                            Type.Boolean({
                              description:
                                'Indicates whether the port interface type can convert between WAN and LAN',
                            }),
                          ),
                          layer: Type.Optional(
                            Type.Object(
                              {
                                mode: Type.Optional(
                                  Type.Union([Type.Literal(2), Type.Literal(3)], {
                                    description: 'The layer at which the port operates',
                                  }),
                                ),
                                isFlexible: Type.Optional(
                                  Type.Boolean({
                                    description: 'Whether the layer mode is mutable',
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
                            Type.Union([Type.Literal('cellular'), Type.Literal('ethernet')], {
                              description: 'Describes the uplink device',
                            }),
                          ),
                          primary: Type.Optional(
                            Type.Boolean({
                              description:
                                "Indicates whether the uplink has the highest priority among the device's WAN ports",
                            }),
                          ),
                        },
                        { description: "The port's settings when in WAN mode" },
                      ),
                    ),
                    downlink: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(
                            Type.String({
                              description:
                                "Indicates whether the port is in 'trunk' or 'access' mode",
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
                                          description:
                                            'Indicates whether the trunk port is Peer SGT capable',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Security Group Tag settings for this trunk port',
                                    },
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
                  }),
                ),
              ),
              example: {
                number: '1',
                interface: { name: 'GigabitEthernet1/2/3', slot: 1, subslot: 2, number: 3 },
                enabled: true,
                name: 'wan1',
                personality: {
                  mode: 'wan',
                  isFlexible: false,
                  layer: { mode: 3, isFlexible: false },
                },
                uplink: { type: 'ethernet', primary: true },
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
            },
          },
        },
      },
      summary: "Update configurations for an appliance's specified port",
      tags: ['appliance', 'configure', 'interfaces', 'ports', 'update'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                                  description:
                                    'Indicates whether the trunk port is Peer SGT capable',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/interfaces/ports/:number',
    describeRoute({
      description: "Update configurations for an appliance's specified port",
      operationId: 'updateDeviceApplianceInterfacesPort',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    number: Type.Optional(
                      Type.String({ description: "A port's identifier as labeled on the device" }),
                    ),
                    interface: Type.Optional(
                      Type.Object(
                        {
                          name: Type.Optional(
                            Type.String({
                              description: 'The full interface identifier for this port',
                            }),
                          ),
                          slot: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'The slot for this port' }),
                              Type.Null(),
                            ]),
                          ),
                          subslot: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'The subslot for this port' }),
                              Type.Null(),
                            ]),
                          ),
                          number: Type.Optional(
                            Type.Integer({
                              description: 'The leaf interface number for this port',
                            }),
                          ),
                        },
                        { description: 'The structured interface identifier for this port' },
                      ),
                    ),
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Indicates whether the port is enabled' }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the interface the port is mapped to',
                      }),
                    ),
                    personality: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(
                            Type.Union([Type.Literal('lan'), Type.Literal('wan')], {
                              description:
                                "The type of interface, 'wan' or 'lan', the port is configured as",
                            }),
                          ),
                          isFlexible: Type.Optional(
                            Type.Boolean({
                              description:
                                'Indicates whether the port interface type can convert between WAN and LAN',
                            }),
                          ),
                          layer: Type.Optional(
                            Type.Object(
                              {
                                mode: Type.Optional(
                                  Type.Union([Type.Literal(2), Type.Literal(3)], {
                                    description: 'The layer at which the port operates',
                                  }),
                                ),
                                isFlexible: Type.Optional(
                                  Type.Boolean({
                                    description: 'Whether the layer mode is mutable',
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
                            Type.Union([Type.Literal('cellular'), Type.Literal('ethernet')], {
                              description: 'Describes the uplink device',
                            }),
                          ),
                          primary: Type.Optional(
                            Type.Boolean({
                              description:
                                "Indicates whether the uplink has the highest priority among the device's WAN ports",
                            }),
                          ),
                        },
                        { description: "The port's settings when in WAN mode" },
                      ),
                    ),
                    downlink: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(
                            Type.String({
                              description:
                                "Indicates whether the port is in 'trunk' or 'access' mode",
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
                                          description:
                                            'Indicates whether the trunk port is Peer SGT capable',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Security Group Tag settings for this trunk port',
                                    },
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
                  }),
                ),
              ),
              example: {
                number: '1',
                interface: { name: 'GigabitEthernet1/2/3', slot: 1, subslot: 2, number: 3 },
                enabled: true,
                name: 'wan1',
                personality: {
                  mode: 'wan',
                  isFlexible: false,
                  layer: { mode: 3, isFlexible: false },
                },
                uplink: { type: 'ethernet', primary: true },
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
            },
          },
        },
      },
      summary: "Update configurations for an appliance's specified port",
      tags: ['appliance', 'configure', 'interfaces', 'ports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), number: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                                  description:
                                    'Indicates whether the trunk port is Peer SGT capable',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/performance',
    describeRoute({
      description:
        'Return the performance score for a single Secure Appliance or Secure Router. Only primary Secure Appliance devices supported. If no data is available, a 204 error code is returned.',
      operationId: 'getDeviceAppliancePerformance',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    perfScore: Type.Optional(
                      Type.Number({ description: 'Utilization for the device' }),
                    ),
                  }),
                ),
              ),
              example: { perfScore: 10 },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
      summary: 'Return the performance score for a single Secure Appliance or Secure Router',
      tags: ['appliance', 'monitor', 'performance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated',
    describeRoute({
      description: 'Return current delegated IPv6 prefixes on an appliance.',
      operationId: 'getDeviceAppliancePrefixesDelegated',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      origin: Type.Optional(
                        Type.Object(
                          {
                            interface: Type.String({
                              description: 'Uplink interface for this delegated prefix.',
                            }),
                          },
                          { description: 'Origin details for the delegated prefix.' },
                        ),
                      ),
                      prefix: Type.String({
                        description: 'Delegated IPv6 prefix in CIDR notation.',
                      }),
                      counts: Type.Optional(
                        Type.Object(
                          {
                            assigned: Type.Integer({
                              description: 'Number of assigned VLAN prefixes.',
                            }),
                            available: Type.Integer({
                              description: 'Number of available VLAN prefixes.',
                            }),
                          },
                          { description: 'Usage counters for the delegated prefix.' },
                        ),
                      ),
                      method: Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
                        description: 'Delegation method.',
                      }),
                      staticDelegatedPrefixId: Type.Optional(
                        Type.String({
                          description: 'Static delegated prefix id. Present when method is manual.',
                        }),
                      ),
                      description: Type.Optional(
                        Type.String({ description: 'Description for a manual delegated prefix.' }),
                      ),
                      isPreferred: Type.Boolean({
                        description: 'Whether this delegated prefix is preferred.',
                      }),
                      expiresAt: Type.Optional(
                        Type.Union([
                          Type.String({
                            format: 'date-time',
                            description: 'Expiration time of the delegated prefix.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  origin: { interface: 'wan1' },
                  prefix: '2001:db8:3c4d:15::/64',
                  counts: { assigned: 2, available: 253 },
                  method: 'auto',
                  staticDelegatedPrefixId: '2001:db8:3c4d:15::/64',
                  description: 'My ISP provider',
                  isPreferred: true,
                  expiresAt: '2018-05-12T00:00:00Z',
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
      summary: 'Return current delegated IPv6 prefixes on an appliance.',
      tags: ['appliance', 'monitor', 'prefixes', 'delegated'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated/vlanAssignments',
    describeRoute({
      description: 'Return prefixes assigned to all IPv6 enabled VLANs on an appliance.',
      operationId: 'getDeviceAppliancePrefixesDelegatedVlanAssignments',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      vlan: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Integer({ description: 'VLAN id.' }),
                            name: Type.String({ description: 'VLAN name.' }),
                          },
                          { description: 'VLAN details for the prefix assignment.' },
                        ),
                      ),
                      origin: Type.Optional(
                        Type.Object(
                          {
                            interface: Type.String({ description: 'Uplink interface origin.' }),
                            prefix: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'Delegated origin prefix.' }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { description: 'Delegated prefix origin for this VLAN assignment.' },
                        ),
                      ),
                      status: Type.Union(
                        [
                          Type.Literal('Active'),
                          Type.Literal('Expiring soon'),
                          Type.Literal('Not assigned'),
                        ],
                        { description: 'Current assignment status.' },
                      ),
                      ipv6: Type.Optional(
                        Type.Object(
                          {
                            prefix: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'Assigned IPv6 subnet prefix.' }),
                                Type.Null(),
                              ]),
                            ),
                            address: Type.String({
                              description: 'IPv6 address assigned to the MX on the VLAN.',
                            }),
                            linkLocal: Type.Optional(
                              Type.Object(
                                {
                                  address: Type.Optional(
                                    Type.Union([
                                      Type.String({ description: 'Link-local address.' }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'IPv6 link-local address.' },
                              ),
                            ),
                            solicitedNodeMulticast: Type.Optional(
                              Type.Object(
                                {
                                  address: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description: 'Solicited-node multicast address.',
                                      }),
                                      Type.Null(),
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
                ),
              ),
              example: [
                {
                  vlan: { id: 100, name: 'My VLAN' },
                  origin: { interface: 'wan1', prefix: '2001:db8:3c4d:15::/64' },
                  status: 'Active',
                  ipv6: {
                    prefix: '2001:db8:3c4d:15::/64',
                    address: '2001:db8:3c4d:15::1',
                    linkLocal: { address: '2001:db8:3c4d:15::1' },
                    solicitedNodeMulticast: { address: '2001:db8:3c4d:15::1' },
                  },
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
      summary: 'Return prefixes assigned to all IPv6 enabled VLANs on an appliance.',
      tags: ['appliance', 'monitor', 'prefixes', 'delegated', 'vlanAssignments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/radio/settings',
    describeRoute({
      description: 'Return the radio settings of an appliance',
      operationId: 'getDeviceApplianceRadioSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serial: Type.Optional(Type.String({ description: 'The device serial' })),
                    rfProfileId: Type.Optional(Type.String({ description: 'RF Profile ID' })),
                    twoFourGhzSettings: Type.Optional(
                      Type.Object(
                        {
                          channel: Type.Optional(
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
                              { description: 'Manual channel for 2.4 GHz' },
                            ),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({ description: 'Manual target power for 2.4 GHz' }),
                          ),
                        },
                        { description: 'Manual radio settings for 2.4 GHz' },
                      ),
                    ),
                    fiveGhzSettings: Type.Optional(
                      Type.Object(
                        {
                          channel: Type.Optional(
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
                              { description: 'Manual channel for 5 GHz' },
                            ),
                          ),
                          channelWidth: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
                                Type.Literal(20),
                                Type.Literal(40),
                                Type.Literal(80),
                                Type.Literal(160),
                              ],
                              { description: 'Manual channel width for 5 GHz' },
                            ),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({ description: 'Manual target power for 5 GHz' }),
                          ),
                        },
                        { description: 'Manual radio settings for 5 GHz' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                serial: 'Q234-ABCD-5678',
                rfProfileId: '1234',
                twoFourGhzSettings: { channel: 11, targetPower: 21 },
                fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:read'] }],
      summary: 'Return the radio settings of an appliance',
      tags: ['appliance', 'configure', 'radio', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/radio/settings',
    describeRoute({
      description: 'Update the radio settings of an appliance',
      operationId: 'updateDeviceApplianceRadioSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serial: Type.Optional(Type.String({ description: 'The device serial' })),
                    rfProfileId: Type.Optional(Type.String({ description: 'RF Profile ID' })),
                    twoFourGhzSettings: Type.Optional(
                      Type.Object(
                        {
                          channel: Type.Optional(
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
                              { description: 'Manual channel for 2.4 GHz' },
                            ),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({ description: 'Manual target power for 2.4 GHz' }),
                          ),
                        },
                        { description: 'Manual radio settings for 2.4 GHz' },
                      ),
                    ),
                    fiveGhzSettings: Type.Optional(
                      Type.Object(
                        {
                          channel: Type.Optional(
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
                              { description: 'Manual channel for 5 GHz' },
                            ),
                          ),
                          channelWidth: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
                                Type.Literal(20),
                                Type.Literal(40),
                                Type.Literal(80),
                                Type.Literal(160),
                              ],
                              { description: 'Manual channel width for 5 GHz' },
                            ),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({ description: 'Manual target power for 5 GHz' }),
                          ),
                        },
                        { description: 'Manual radio settings for 5 GHz' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                serial: 'Q234-ABCD-5678',
                rfProfileId: '1234',
                twoFourGhzSettings: { channel: 11, targetPower: 21 },
                fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:write'] }],
      summary: 'Update the radio settings of an appliance',
      tags: ['appliance', 'configure', 'radio', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/uplinks/settings',
    describeRoute({
      description: 'Return the uplink settings for a secure router or security appliance',
      operationId: 'getDeviceApplianceUplinksSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    interfaces: Type.Optional(
                      Type.Object(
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
                                        Type.Boolean({
                                          description: 'Whether VLAN tagging is enabled.',
                                        }),
                                      ),
                                      vlanId: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'The ID of the VLAN to use for VLAN tagging.',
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
                                              Type.Union(
                                                [Type.Literal('dynamic'), Type.Literal('static')],
                                                {
                                                  description:
                                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                                },
                                              ),
                                            ),
                                            address: Type.Optional(
                                              Type.String({
                                                description:
                                                  'IP address and subnet mask when in static mode.',
                                              }),
                                            ),
                                            gateway: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Gateway IP address when in static mode.',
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
                                                {
                                                  description:
                                                    'The nameserver settings for this SVI.',
                                                },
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
                                              Type.Union(
                                                [Type.Literal('dynamic'), Type.Literal('static')],
                                                {
                                                  description:
                                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                                },
                                              ),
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
                                                {
                                                  description:
                                                    'The nameserver settings for this SVI.',
                                                },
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
                                                description:
                                                  'Whether PPPoE authentication is enabled.',
                                              }),
                                            ),
                                            username: Type.Optional(
                                              Type.String({
                                                description: 'Username for PPPoE authentication.',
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
                                          description:
                                            'Whether the IPoE transition IPv4 to IPv6 is enabled.',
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
                                              Type.String({
                                                description:
                                                  'Username for IPoE transition authentication.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'Settings for IPoE transition Authentication.',
                                          },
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
                                                  description:
                                                    'Static IPv4 settings for the IPoE transition.',
                                                },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'IPv4 specific settings for the IPoE transition.',
                                          },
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
                                          {
                                            description:
                                              'IPv6 specific settings for the IPoE transition.',
                                          },
                                        ),
                                      ),
                                      isp: Type.Optional(
                                        Type.Object(
                                          {
                                            name: Type.Optional(
                                              Type.String({
                                                description: 'ISP name for the IPoE transition.',
                                              }),
                                            ),
                                          },
                                          {
                                            description: 'ISP selection for the  IPoE transition.',
                                          },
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
                                                            'How MAP rules are obtained.',
                                                        },
                                                      ),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  entries: Type.Optional(
                                                    Type.Array(
                                                      Type.Object({
                                                        ipv6: Type.Optional(
                                                          Type.Object(
                                                            {
                                                              prefix: Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    address: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                                      }),
                                                                    ),
                                                                    length: Type.Optional(
                                                                      Type.Integer({
                                                                        minimum: 0,
                                                                        maximum: 128,
                                                                        description:
                                                                          'IPv6 prefix length (0-128).',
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
                                                            {
                                                              description:
                                                                'IPv6 settings used by the MAP rule.',
                                                            },
                                                          ),
                                                        ),
                                                        ipv4: Type.Optional(
                                                          Type.Object(
                                                            {
                                                              prefix: Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    address: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                                      }),
                                                                    ),
                                                                    length: Type.Optional(
                                                                      Type.Integer({
                                                                        minimum: 0,
                                                                        maximum: 32,
                                                                        description:
                                                                          'IPv4 prefix length (0-32).',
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
                                                            {
                                                              description:
                                                                'IPv4 settings used by the MAP rule.',
                                                            },
                                                          ),
                                                        ),
                                                        borderRelay: Type.Optional(
                                                          Type.Object(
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
                                                              description:
                                                                'MAP border relay address or prefix.',
                                                            },
                                                          ),
                                                        ),
                                                        eaBitLength: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 0,
                                                            maximum: 48,
                                                            description:
                                                              'Embedded address bit length (0-48).',
                                                          }),
                                                        ),
                                                        psIdOffset: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 0,
                                                            maximum: 15,
                                                            description: 'PSID offset (0-15).',
                                                          }),
                                                        ),
                                                      }),
                                                      {
                                                        maxItems: 1,
                                                        description: 'Manual MAP rules.',
                                                      },
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'MAP rule source and manual rule entries.',
                                                },
                                              ),
                                            ),
                                            draft: Type.Optional(
                                              Type.Object(
                                                {
                                                  enabled: Type.Optional(
                                                    Type.Union([
                                                      Type.Boolean({
                                                        description:
                                                          'Whether MAP-E draft mode is enabled.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                },
                                                { description: 'MAP-E draft mode.' },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'MAP-E/MAP-T settings for the IPoE transition.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Configuration options for IPoE transition IPv4 to IPv6.',
                                    },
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
                                        Type.Boolean({
                                          description: 'Whether VLAN tagging is enabled.',
                                        }),
                                      ),
                                      vlanId: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'The ID of the VLAN to use for VLAN tagging.',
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
                                              Type.Union(
                                                [Type.Literal('dynamic'), Type.Literal('static')],
                                                {
                                                  description:
                                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                                },
                                              ),
                                            ),
                                            address: Type.Optional(
                                              Type.String({
                                                description:
                                                  'IP address and subnet mask when in static mode.',
                                              }),
                                            ),
                                            gateway: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Gateway IP address when in static mode.',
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
                                                {
                                                  description:
                                                    'The nameserver settings for this SVI.',
                                                },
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
                                              Type.Union(
                                                [Type.Literal('dynamic'), Type.Literal('static')],
                                                {
                                                  description:
                                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                                },
                                              ),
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
                                                {
                                                  description:
                                                    'The nameserver settings for this SVI.',
                                                },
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
                                                description:
                                                  'Whether PPPoE authentication is enabled.',
                                              }),
                                            ),
                                            username: Type.Optional(
                                              Type.String({
                                                description: 'Username for PPPoE authentication.',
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
                                          description:
                                            'Whether the IPoE transition IPv4 to IPv6 is enabled.',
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
                                              Type.String({
                                                description:
                                                  'Username for IPoE transition authentication.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'Settings for IPoE transition Authentication.',
                                          },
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
                                                  description:
                                                    'Static IPv4 settings for the IPoE transition.',
                                                },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'IPv4 specific settings for the IPoE transition.',
                                          },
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
                                          {
                                            description:
                                              'IPv6 specific settings for the IPoE transition.',
                                          },
                                        ),
                                      ),
                                      isp: Type.Optional(
                                        Type.Object(
                                          {
                                            name: Type.Optional(
                                              Type.String({
                                                description: 'ISP name for the IPoE transition.',
                                              }),
                                            ),
                                          },
                                          {
                                            description: 'ISP selection for the  IPoE transition.',
                                          },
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
                                                            'How MAP rules are obtained.',
                                                        },
                                                      ),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  entries: Type.Optional(
                                                    Type.Array(
                                                      Type.Object({
                                                        ipv6: Type.Optional(
                                                          Type.Object(
                                                            {
                                                              prefix: Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    address: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                                      }),
                                                                    ),
                                                                    length: Type.Optional(
                                                                      Type.Integer({
                                                                        minimum: 0,
                                                                        maximum: 128,
                                                                        description:
                                                                          'IPv6 prefix length (0-128).',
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
                                                            {
                                                              description:
                                                                'IPv6 settings used by the MAP rule.',
                                                            },
                                                          ),
                                                        ),
                                                        ipv4: Type.Optional(
                                                          Type.Object(
                                                            {
                                                              prefix: Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    address: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                                      }),
                                                                    ),
                                                                    length: Type.Optional(
                                                                      Type.Integer({
                                                                        minimum: 0,
                                                                        maximum: 32,
                                                                        description:
                                                                          'IPv4 prefix length (0-32).',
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
                                                            {
                                                              description:
                                                                'IPv4 settings used by the MAP rule.',
                                                            },
                                                          ),
                                                        ),
                                                        borderRelay: Type.Optional(
                                                          Type.Object(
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
                                                              description:
                                                                'MAP border relay address or prefix.',
                                                            },
                                                          ),
                                                        ),
                                                        eaBitLength: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 0,
                                                            maximum: 48,
                                                            description:
                                                              'Embedded address bit length (0-48).',
                                                          }),
                                                        ),
                                                        psIdOffset: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 0,
                                                            maximum: 15,
                                                            description: 'PSID offset (0-15).',
                                                          }),
                                                        ),
                                                      }),
                                                      {
                                                        maxItems: 1,
                                                        description: 'Manual MAP rules.',
                                                      },
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'MAP rule source and manual rule entries.',
                                                },
                                              ),
                                            ),
                                            draft: Type.Optional(
                                              Type.Object(
                                                {
                                                  enabled: Type.Optional(
                                                    Type.Union([
                                                      Type.Boolean({
                                                        description:
                                                          'Whether MAP-E draft mode is enabled.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                },
                                                { description: 'MAP-E draft mode.' },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'MAP-E/MAP-T settings for the IPoE transition.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Configuration options for IPoE transition IPv4 to IPv6.',
                                    },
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
                    ),
                  }),
                ),
              ),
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
                        nameservers: {
                          addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'],
                        },
                      },
                    },
                    pppoe: {
                      enabled: true,
                      authentication: { enabled: true, username: 'username' },
                    },
                    transition: {
                      enabled: true,
                      mode: 'MAP-E',
                      authentication: { enabled: true, username: '4o6ddns' },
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
                        nameservers: {
                          addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'],
                        },
                      },
                    },
                    pppoe: {
                      enabled: true,
                      authentication: { enabled: true, username: 'username' },
                    },
                    transition: {
                      enabled: true,
                      mode: 'MAP-E',
                      authentication: { enabled: true, username: '4o6ddns' },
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
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:read'] }],
      summary: 'Return the uplink settings for a secure router or security appliance',
      tags: ['appliance', 'configure', 'uplinks', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/uplinks/settings',
    describeRoute({
      description: 'Update the uplink settings for a secure router or security appliance',
      operationId: 'updateDeviceApplianceUplinksSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    interfaces: Type.Optional(
                      Type.Object(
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
                                        Type.Boolean({
                                          description: 'Whether VLAN tagging is enabled.',
                                        }),
                                      ),
                                      vlanId: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'The ID of the VLAN to use for VLAN tagging.',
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
                                              Type.Union(
                                                [Type.Literal('dynamic'), Type.Literal('static')],
                                                {
                                                  description:
                                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                                },
                                              ),
                                            ),
                                            address: Type.Optional(
                                              Type.String({
                                                description:
                                                  'IP address and subnet mask when in static mode.',
                                              }),
                                            ),
                                            gateway: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Gateway IP address when in static mode.',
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
                                                {
                                                  description:
                                                    'The nameserver settings for this SVI.',
                                                },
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
                                              Type.Union(
                                                [Type.Literal('dynamic'), Type.Literal('static')],
                                                {
                                                  description:
                                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                                },
                                              ),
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
                                                {
                                                  description:
                                                    'The nameserver settings for this SVI.',
                                                },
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
                                                description:
                                                  'Whether PPPoE authentication is enabled.',
                                              }),
                                            ),
                                            username: Type.Optional(
                                              Type.String({
                                                description: 'Username for PPPoE authentication.',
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
                                          description:
                                            'Whether the IPoE transition IPv4 to IPv6 is enabled.',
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
                                              Type.String({
                                                description:
                                                  'Username for IPoE transition authentication.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'Settings for IPoE transition Authentication.',
                                          },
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
                                                  description:
                                                    'Static IPv4 settings for the IPoE transition.',
                                                },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'IPv4 specific settings for the IPoE transition.',
                                          },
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
                                          {
                                            description:
                                              'IPv6 specific settings for the IPoE transition.',
                                          },
                                        ),
                                      ),
                                      isp: Type.Optional(
                                        Type.Object(
                                          {
                                            name: Type.Optional(
                                              Type.String({
                                                description: 'ISP name for the IPoE transition.',
                                              }),
                                            ),
                                          },
                                          {
                                            description: 'ISP selection for the  IPoE transition.',
                                          },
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
                                                            'How MAP rules are obtained.',
                                                        },
                                                      ),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  entries: Type.Optional(
                                                    Type.Array(
                                                      Type.Object({
                                                        ipv6: Type.Optional(
                                                          Type.Object(
                                                            {
                                                              prefix: Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    address: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                                      }),
                                                                    ),
                                                                    length: Type.Optional(
                                                                      Type.Integer({
                                                                        minimum: 0,
                                                                        maximum: 128,
                                                                        description:
                                                                          'IPv6 prefix length (0-128).',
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
                                                            {
                                                              description:
                                                                'IPv6 settings used by the MAP rule.',
                                                            },
                                                          ),
                                                        ),
                                                        ipv4: Type.Optional(
                                                          Type.Object(
                                                            {
                                                              prefix: Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    address: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                                      }),
                                                                    ),
                                                                    length: Type.Optional(
                                                                      Type.Integer({
                                                                        minimum: 0,
                                                                        maximum: 32,
                                                                        description:
                                                                          'IPv4 prefix length (0-32).',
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
                                                            {
                                                              description:
                                                                'IPv4 settings used by the MAP rule.',
                                                            },
                                                          ),
                                                        ),
                                                        borderRelay: Type.Optional(
                                                          Type.Object(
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
                                                              description:
                                                                'MAP border relay address or prefix.',
                                                            },
                                                          ),
                                                        ),
                                                        eaBitLength: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 0,
                                                            maximum: 48,
                                                            description:
                                                              'Embedded address bit length (0-48).',
                                                          }),
                                                        ),
                                                        psIdOffset: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 0,
                                                            maximum: 15,
                                                            description: 'PSID offset (0-15).',
                                                          }),
                                                        ),
                                                      }),
                                                      {
                                                        maxItems: 1,
                                                        description: 'Manual MAP rules.',
                                                      },
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'MAP rule source and manual rule entries.',
                                                },
                                              ),
                                            ),
                                            draft: Type.Optional(
                                              Type.Object(
                                                {
                                                  enabled: Type.Optional(
                                                    Type.Union([
                                                      Type.Boolean({
                                                        description:
                                                          'Whether MAP-E draft mode is enabled.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                },
                                                { description: 'MAP-E draft mode.' },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'MAP-E/MAP-T settings for the IPoE transition.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Configuration options for IPoE transition IPv4 to IPv6.',
                                    },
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
                                        Type.Boolean({
                                          description: 'Whether VLAN tagging is enabled.',
                                        }),
                                      ),
                                      vlanId: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'The ID of the VLAN to use for VLAN tagging.',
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
                                              Type.Union(
                                                [Type.Literal('dynamic'), Type.Literal('static')],
                                                {
                                                  description:
                                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                                },
                                              ),
                                            ),
                                            address: Type.Optional(
                                              Type.String({
                                                description:
                                                  'IP address and subnet mask when in static mode.',
                                              }),
                                            ),
                                            gateway: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Gateway IP address when in static mode.',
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
                                                {
                                                  description:
                                                    'The nameserver settings for this SVI.',
                                                },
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
                                              Type.Union(
                                                [Type.Literal('dynamic'), Type.Literal('static')],
                                                {
                                                  description:
                                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                                },
                                              ),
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
                                                {
                                                  description:
                                                    'The nameserver settings for this SVI.',
                                                },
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
                                                description:
                                                  'Whether PPPoE authentication is enabled.',
                                              }),
                                            ),
                                            username: Type.Optional(
                                              Type.String({
                                                description: 'Username for PPPoE authentication.',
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
                                          description:
                                            'Whether the IPoE transition IPv4 to IPv6 is enabled.',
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
                                              Type.String({
                                                description:
                                                  'Username for IPoE transition authentication.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'Settings for IPoE transition Authentication.',
                                          },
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
                                                  description:
                                                    'Static IPv4 settings for the IPoE transition.',
                                                },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'IPv4 specific settings for the IPoE transition.',
                                          },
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
                                          {
                                            description:
                                              'IPv6 specific settings for the IPoE transition.',
                                          },
                                        ),
                                      ),
                                      isp: Type.Optional(
                                        Type.Object(
                                          {
                                            name: Type.Optional(
                                              Type.String({
                                                description: 'ISP name for the IPoE transition.',
                                              }),
                                            ),
                                          },
                                          {
                                            description: 'ISP selection for the  IPoE transition.',
                                          },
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
                                                            'How MAP rules are obtained.',
                                                        },
                                                      ),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  entries: Type.Optional(
                                                    Type.Array(
                                                      Type.Object({
                                                        ipv6: Type.Optional(
                                                          Type.Object(
                                                            {
                                                              prefix: Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    address: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                                      }),
                                                                    ),
                                                                    length: Type.Optional(
                                                                      Type.Integer({
                                                                        minimum: 0,
                                                                        maximum: 128,
                                                                        description:
                                                                          'IPv6 prefix length (0-128).',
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
                                                            {
                                                              description:
                                                                'IPv6 settings used by the MAP rule.',
                                                            },
                                                          ),
                                                        ),
                                                        ipv4: Type.Optional(
                                                          Type.Object(
                                                            {
                                                              prefix: Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    address: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                                      }),
                                                                    ),
                                                                    length: Type.Optional(
                                                                      Type.Integer({
                                                                        minimum: 0,
                                                                        maximum: 32,
                                                                        description:
                                                                          'IPv4 prefix length (0-32).',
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
                                                            {
                                                              description:
                                                                'IPv4 settings used by the MAP rule.',
                                                            },
                                                          ),
                                                        ),
                                                        borderRelay: Type.Optional(
                                                          Type.Object(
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
                                                              description:
                                                                'MAP border relay address or prefix.',
                                                            },
                                                          ),
                                                        ),
                                                        eaBitLength: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 0,
                                                            maximum: 48,
                                                            description:
                                                              'Embedded address bit length (0-48).',
                                                          }),
                                                        ),
                                                        psIdOffset: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 0,
                                                            maximum: 15,
                                                            description: 'PSID offset (0-15).',
                                                          }),
                                                        ),
                                                      }),
                                                      {
                                                        maxItems: 1,
                                                        description: 'Manual MAP rules.',
                                                      },
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'MAP rule source and manual rule entries.',
                                                },
                                              ),
                                            ),
                                            draft: Type.Optional(
                                              Type.Object(
                                                {
                                                  enabled: Type.Optional(
                                                    Type.Union([
                                                      Type.Boolean({
                                                        description:
                                                          'Whether MAP-E draft mode is enabled.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                },
                                                { description: 'MAP-E draft mode.' },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'MAP-E/MAP-T settings for the IPoE transition.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Configuration options for IPoE transition IPv4 to IPv6.',
                                    },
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
                    ),
                  }),
                ),
              ),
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
                        nameservers: {
                          addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'],
                        },
                      },
                    },
                    pppoe: {
                      enabled: true,
                      authentication: { enabled: true, username: 'username' },
                    },
                    transition: {
                      enabled: true,
                      mode: 'MAP-E',
                      authentication: { enabled: true, username: '4o6ddns' },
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
                        nameservers: {
                          addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'],
                        },
                      },
                    },
                    pppoe: {
                      enabled: true,
                      authentication: { enabled: true, username: 'username' },
                    },
                    transition: {
                      enabled: true,
                      mode: 'MAP-E',
                      authentication: { enabled: true, username: '4o6ddns' },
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
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:write'] }],
      summary: 'Update the uplink settings for a secure router or security appliance',
      tags: ['appliance', 'configure', 'uplinks', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                                      description:
                                        'IP address and subnet mask when in static mode.',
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
                                        description:
                                          'Static IPv4 settings for the IPoE transition.',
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
                                                  description:
                                                    'IPv6 settings used by the MAP rule.',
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
                                                  description:
                                                    'IPv4 settings used by the MAP rule.',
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
                                                  description:
                                                    'MAP border relay address or prefix.',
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
                          {
                            description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                          },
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
                                      description:
                                        'IP address and subnet mask when in static mode.',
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
                                        description:
                                          'Static IPv4 settings for the IPoE transition.',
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
                                                  description:
                                                    'IPv6 settings used by the MAP rule.',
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
                                                  description:
                                                    'IPv4 settings used by the MAP rule.',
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
                                                  description:
                                                    'MAP border relay address or prefix.',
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
                          {
                            description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                          },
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
                        nameservers: {
                          addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'],
                        },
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
                        nameservers: {
                          addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'],
                        },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/vmx/authenticationToken',
    describeRoute({
      description: 'Generate a new vMX authentication token',
      operationId: 'createDeviceApplianceVmxAuthenticationToken',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    token: Type.Optional(
                      Type.String({
                        description:
                          'The newly generated authentication token for the vMX instance',
                      }),
                    ),
                    expiresAt: Type.Optional(
                      Type.String({
                        description: 'The expiration time for the token, in ISO 8601 format',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                token: 'ffc0b7b578b61be5bd1d172132c78044/9af03bd84d474',
                expiresAt: '2021-06-18T12:40:10Z',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:write'] }],
      summary: 'Generate a new vMX authentication token',
      tags: ['appliance', 'configure', 'vmx', 'authenticationToken'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/blinkLeds',
    describeRoute({
      deprecated: true,
      description:
        'Blink the LEDs on a device.  This endpoint is deprecrated in favor of "/devices/{serial}/liveTools/leds/blink".',
      operationId: 'blinkDeviceLeds',
      responses: {
        '202': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    duration: Type.Optional(
                      Type.Integer({
                        description:
                          'The duration in seconds. Will be between 5 and 120. Default is 20 seconds',
                      }),
                    ),
                    period: Type.Optional(
                      Type.Integer({
                        description:
                          'The period in milliseconds. Will be between 100 and 1000. Default is 160 milliseconds',
                      }),
                    ),
                    duty: Type.Optional(
                      Type.Integer({
                        description:
                          'The duty cycle as the percent active. Will be between 10 and 90. Default is 50',
                      }),
                    ),
                  }),
                ),
              ),
              example: { duration: 20, period: 160, duty: 50 },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary: 'Blink the LEDs on a device',
      tags: ['devices', 'liveTools'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/live',
    describeRoute({
      deprecated: true,
      description: 'Returns live state from camera analytics zones',
      operationId: 'getDeviceCameraAnalyticsLive',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ts: Type.Optional(Type.String({ description: 'The current time' })),
                    zones: Type.Optional(
                      Type.Object(
                        {
                          zoneId: Type.Optional(
                            Type.Object(
                              {
                                person: Type.Optional(
                                  Type.Integer({ description: 'The count per type, dynamic' }),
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
                ),
              ),
              example: { ts: '2018-08-15T18:32:38.123Z', zones: { zoneId: { person: 0 } } },
            },
          },
        },
      },
      summary: 'Returns live state from camera analytics zones',
      tags: ['camera', 'monitor', 'analytics', 'live'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    describeRoute({
      deprecated: true,
      description: 'Returns an overview of aggregate analytics data for a timespan',
      operationId: 'getDeviceCameraAnalyticsOverview',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      startTs: Type.Optional(
                        Type.String({ format: 'date-time', description: 'The start time' }),
                      ),
                      endTs: Type.Optional(
                        Type.String({ format: 'date-time', description: 'The end time' }),
                      ),
                      zoneId: Type.Optional(Type.Integer({ description: 'The zone id' })),
                      entrances: Type.Optional(
                        Type.Integer({ description: 'The number of sentrances' }),
                      ),
                      averageCount: Type.Optional(
                        Type.Number({ description: 'The average count' }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  startTs: '2018-08-15T18:32:38.123Z',
                  endTs: '2018-08-15T18:33:38.123Z',
                  zoneId: 0,
                  entrances: 254,
                  averageCount: 5,
                },
              ],
            },
          },
        },
      },
      summary: 'Returns an overview of aggregate analytics data for a timespan',
      tags: ['camera', 'monitor', 'analytics', 'overview'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    describeRoute({
      deprecated: true,
      description: 'Returns most recent record for analytics zones',
      operationId: 'getDeviceCameraAnalyticsRecent',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      startTs: Type.Optional(
                        Type.String({ format: 'date-time', description: 'The start time' }),
                      ),
                      endTs: Type.Optional(
                        Type.String({ format: 'date-time', description: 'The end time' }),
                      ),
                      zoneId: Type.Optional(Type.Integer({ description: 'The zone id' })),
                      entrances: Type.Optional(
                        Type.Integer({ description: 'The number of entrances' }),
                      ),
                      averageCount: Type.Optional(
                        Type.Number({ description: 'The average count' }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  startTs: '2018-08-15T18:32:38.123Z',
                  endTs: '2018-08-15T18:33:38.123Z',
                  zoneId: 0,
                  entrances: 10,
                  averageCount: 2.54,
                },
              ],
            },
          },
        },
      },
      summary: 'Returns most recent record for analytics zones',
      tags: ['camera', 'monitor', 'analytics', 'recent'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          objectType: Type.Optional(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    describeRoute({
      deprecated: true,
      description: 'Returns all configured analytic zones for this camera',
      operationId: 'getDeviceCameraAnalyticsZones',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'The zone ID' })),
                      type: Type.Optional(Type.String({ description: 'The zone type' })),
                      label: Type.Optional(Type.String({ description: 'The zone label' })),
                      regionOfInterest: Type.Optional(
                        Type.Object(
                          {
                            x0: Type.Optional(Type.String({ description: 'The x0 coordinate' })),
                            y0: Type.Optional(Type.String({ description: 'The y0 coordinate' })),
                            x1: Type.Optional(Type.String({ description: 'The x1 coordinate' })),
                            y1: Type.Optional(Type.String({ description: 'The y1 coordinate' })),
                          },
                          { description: 'The region of interest' },
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  id: '0',
                  type: 'occupancy',
                  label: 'Full Frame',
                  regionOfInterest: { x0: '0.00', y0: '0.00', x1: '1.00', y1: '1.00' },
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:read'] }],
      summary: 'Returns all configured analytic zones for this camera',
      tags: ['camera', 'monitor', 'analytics', 'zones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    describeRoute({
      deprecated: true,
      description: 'Return historical records for analytic zones',
      operationId: 'getDeviceCameraAnalyticsZoneHistory',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      startTs: Type.Optional(
                        Type.String({ format: 'date-time', description: 'The start time' }),
                      ),
                      endTs: Type.Optional(
                        Type.String({ format: 'date-time', description: 'The end time' }),
                      ),
                      entrances: Type.Optional(
                        Type.Integer({ description: 'The number of entrances' }),
                      ),
                      averageCount: Type.Optional(
                        Type.Number({ description: 'The average count' }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  startTs: '2018-08-15T18:32:38.123Z',
                  endTs: '2018-08-15T18:33:38.123Z',
                  entrances: 5,
                  averageCount: 1.5,
                },
              ],
            },
          },
        },
      },
      summary: 'Return historical records for analytic zones',
      tags: ['camera', 'monitor', 'analytics', 'zones', 'history'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), zoneId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/clip',
    describeRoute({
      description: 'Generate a video clip of up to 5 minutes long.',
      operationId: 'clipDeviceCamera',
      responses: {
        '202': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    url: Type.Optional(Type.String({ description: 'Url for the snapshot' })),
                    expiry: Type.Optional(
                      Type.String({ description: 'Expiration details for snapshot image access' }),
                    ),
                  }),
                ),
              ),
              example: {
                url: 'https://spn4.meraki.com/stream/jpeg/snapshot/b2d123asdf423qd22d2',
                expiry: 'Access to the image will expire at 2018-12-11T03:12:39Z.',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:telemetry:write'] }],
      summary: 'Generate a video clip of up to 5 minutes long.',
      tags: ['camera', 'monitor'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/customAnalytics',
    describeRoute({
      description: 'Return custom analytics settings for a camera',
      operationId: 'getDeviceCameraCustomAnalytics',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Whether custom analytics is enabled' }),
                    ),
                    artifactId: Type.Optional(
                      Type.String({ description: 'Custom analytics artifact ID' }),
                    ),
                    parameters: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'Name of the parameter' }),
                          ),
                          value: Type.Optional(
                            Type.Number({ description: 'Value of the parameter' }),
                          ),
                        }),
                        { description: 'Parameters for the custom analytics workload' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                enabled: true,
                artifactId: '1',
                parameters: [{ name: 'detection_threshold', value: 0.5 }],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:read'] }],
      summary: 'Return custom analytics settings for a camera',
      tags: ['camera', 'configure', 'customAnalytics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/customAnalytics',
    describeRoute({
      description: 'Update custom analytics settings for a camera',
      operationId: 'updateDeviceCameraCustomAnalytics',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Whether custom analytics is enabled' }),
                    ),
                    artifactId: Type.Optional(
                      Type.String({ description: 'Custom analytics artifact ID' }),
                    ),
                    parameters: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'Name of the parameter' }),
                          ),
                          value: Type.Optional(
                            Type.Number({ description: 'Value of the parameter' }),
                          ),
                        }),
                        { description: 'Parameters for the custom analytics workload' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                enabled: true,
                artifactId: '1',
                parameters: [{ name: 'detection_threshold', value: 0.5 }],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:write'] }],
      summary: 'Update custom analytics settings for a camera',
      tags: ['camera', 'configure', 'customAnalytics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/camera/generateSnapshot',
    describeRoute({
      description:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      operationId: 'generateDeviceCameraSnapshot',
      responses: {
        '202': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    url: Type.Optional(Type.String({ description: 'Url for the snapshot' })),
                    expiry: Type.Optional(
                      Type.String({ description: 'Expiration details for snapshot image access' }),
                    ),
                  }),
                ),
              ),
              example: {
                url: 'https://spn4.meraki.com/stream/jpeg/snapshot/b2d123asdf423qd22d2',
                expiry: 'Access to the image will expire at 2018-12-11T03:12:39Z.',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:telemetry:write'] }],
      summary:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      tags: ['camera', 'monitor'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetention',
    describeRoute({
      description: 'Returns quality and retention settings for the given camera',
      operationId: 'getDeviceCameraQualityAndRetention',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    profileId: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Quality and retention profile ID; null if not using a profile',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    motionBasedRetentionEnabled: Type.Optional(
                      Type.Boolean({ description: 'Whether motion-based retention is enabled' }),
                    ),
                    audioRecordingEnabled: Type.Optional(
                      Type.Boolean({ description: 'Whether audio recording is enabled' }),
                    ),
                    restrictedBandwidthModeEnabled: Type.Optional(
                      Type.Boolean({ description: 'Whether restricted bandwidth mode is enabled' }),
                    ),
                    quality: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    resolution: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    motionDetectorVersion: Type.Optional(
                      Type.Integer({ description: 'Motion detector version' }),
                    ),
                  }),
                ),
              ),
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
          },
        },
      },
      security: [{ oauth2: ['camera:config:read'] }],
      summary: 'Returns quality and retention settings for the given camera',
      tags: ['camera', 'configure', 'qualityAndRetention'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetention',
    describeRoute({
      description: 'Update quality and retention settings for the given camera',
      operationId: 'updateDeviceCameraQualityAndRetention',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    profileId: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Quality and retention profile ID; null if not using a profile',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    motionBasedRetentionEnabled: Type.Optional(
                      Type.Boolean({ description: 'Whether motion-based retention is enabled' }),
                    ),
                    audioRecordingEnabled: Type.Optional(
                      Type.Boolean({ description: 'Whether audio recording is enabled' }),
                    ),
                    restrictedBandwidthModeEnabled: Type.Optional(
                      Type.Boolean({ description: 'Whether restricted bandwidth mode is enabled' }),
                    ),
                    quality: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    resolution: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    motionDetectorVersion: Type.Optional(
                      Type.Integer({ description: 'Motion detector version' }),
                    ),
                  }),
                ),
              ),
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
          },
        },
      },
      security: [{ oauth2: ['camera:config:write'] }],
      summary: 'Update quality and retention settings for the given camera',
      tags: ['camera', 'configure', 'qualityAndRetention'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense',
    describeRoute({
      description: 'Returns sense settings for a given camera',
      operationId: 'getDeviceCameraSense',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    senseEnabled: Type.Optional(
                      Type.Boolean({ description: 'Whether MV Sense is enabled on the camera' }),
                    ),
                    mqttBrokerId: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'ID of the MQTT broker; null if MQTT is disabled',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    mqttTopics: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'MQTT topics the camera publishes to',
                      }),
                    ),
                    audioDetection: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether audio detection is enabled' }),
                          ),
                        },
                        { description: 'Audio detection configuration' },
                      ),
                    ),
                    detectionModelId: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'ID of the object detection model' }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
              example: {
                senseEnabled: true,
                mqttBrokerId: '1234',
                mqttTopics: [
                  '/merakimv/Q2AA-AAAA-1111/raw_detections',
                  '/merakimv/Q2AA-AAAA-1111/light',
                ],
                audioDetection: { enabled: false },
                detectionModelId: '1234',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:read'] }],
      summary: 'Returns sense settings for a given camera',
      tags: ['camera', 'configure', 'sense'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/sense',
    describeRoute({
      description: 'Update sense settings for the given camera',
      operationId: 'updateDeviceCameraSense',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    senseEnabled: Type.Optional(
                      Type.Boolean({ description: 'Whether MV Sense is enabled on the camera' }),
                    ),
                    mqttBrokerId: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'ID of the MQTT broker; null if MQTT is disabled',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    mqttTopics: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'MQTT topics the camera publishes to',
                      }),
                    ),
                    audioDetection: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether audio detection is enabled' }),
                          ),
                        },
                        { description: 'Audio detection configuration' },
                      ),
                    ),
                    detectionModelId: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'ID of the object detection model' }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
              example: {
                senseEnabled: true,
                mqttBrokerId: '1234',
                mqttTopics: [
                  '/merakimv/Q2AA-AAAA-1111/raw_detections',
                  '/merakimv/Q2AA-AAAA-1111/light',
                ],
                audioDetection: { enabled: false },
                detectionModelId: '1234',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:write'] }],
      summary: 'Update sense settings for the given camera',
      tags: ['camera', 'configure', 'sense'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense/objectDetectionModels',
    describeRoute({
      description: 'Returns the MV Sense object detection model list for the given camera',
      operationId: 'getDeviceCameraSenseObjectDetectionModels',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Model ID' })),
                      description: Type.Optional(Type.String({ description: 'Model description' })),
                    }),
                  ),
                ),
              ),
              example: [{ id: '0', description: 'Model A' }],
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:read'] }],
      summary: 'Returns the MV Sense object detection model list for the given camera',
      tags: ['camera', 'configure', 'sense', 'objectDetectionModels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    describeRoute({
      description: 'Returns video settings for the given camera',
      operationId: 'getDeviceCameraVideoSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    externalRtspEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'Boolean indicating if external rtsp stream is exposed',
                      }),
                    ),
                    rtspUrl: Type.Optional(
                      Type.String({
                        description:
                          'External rstp url. Will only be returned if external rtsp stream is exposed',
                      }),
                    ),
                  }),
                ),
              ),
              example: { externalRtspEnabled: true, rtspUrl: 'rtsp://10.0.0.1:9000/live' },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:read'] }],
      summary: 'Returns video settings for the given camera',
      tags: ['camera', 'configure', 'video', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    describeRoute({
      description: 'Update video settings for the given camera',
      operationId: 'updateDeviceCameraVideoSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    externalRtspEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'Boolean indicating if external rtsp stream is exposed',
                      }),
                    ),
                    rtspUrl: Type.Optional(
                      Type.String({
                        description:
                          'External rstp url. Will only be returned if external rtsp stream is exposed',
                      }),
                    ),
                  }),
                ),
              ),
              example: { externalRtspEnabled: true, rtspUrl: 'rtsp://10.0.0.1:9000/live' },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:write'] }],
      summary: 'Update video settings for the given camera',
      tags: ['camera', 'configure', 'video', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            externalRtspEnabled: Type.Optional(
              Type.Boolean({
                description: 'Boolean indicating if external rtsp stream is exposed',
              }),
            ),
          },
          { examples: [{ externalRtspEnabled: true }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/videoLink',
    describeRoute({
      description:
        'Returns video link to the specified camera. If a timestamp is supplied, it links to that timestamp.',
      operationId: 'getDeviceCameraVideoLink',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    url: Type.Optional(
                      Type.String({ description: 'URL to the camera video stream' }),
                    ),
                    visionUrl: Type.Optional(
                      Type.String({ description: 'URL to the Meraki Vision camera view' }),
                    ),
                  }),
                ),
              ),
              example: {
                url: 'https://n1.meraki.com/office-cameras/n/sample/manage/nodes/new_list/1284392014819?timestamp=1284392014819',
                visionUrl:
                  'https://vision.meraki.com/n/2930418/cameras/1284392014819?ts=1284392014819',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:read'] }],
      summary: 'Returns video link to the specified camera',
      tags: ['camera', 'configure', 'videoLink'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ timestamp: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/wirelessProfiles',
    describeRoute({
      description: 'Returns wireless profile assigned to the given camera',
      operationId: 'getDeviceCameraWirelessProfiles',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ids: Type.Optional(
                      Type.Object(
                        {
                          primary: Type.Optional(
                            Type.String({ description: 'Primary wireless profile ID' }),
                          ),
                          secondary: Type.Optional(
                            Type.String({ description: 'Secondary wireless profile ID' }),
                          ),
                          backup: Type.Optional(
                            Type.String({ description: 'Backup wireless profile ID' }),
                          ),
                        },
                        { description: 'IDs of assigned wireless profiles' },
                      ),
                    ),
                  }),
                ),
              ),
              example: { ids: { primary: '3', secondary: '2', backup: '1' } },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:read'] }],
      summary: 'Returns wireless profile assigned to the given camera',
      tags: ['camera', 'configure', 'wirelessProfiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/wirelessProfiles',
    describeRoute({
      description:
        'Assign wireless profiles to the given camera. Incremental updates are not supported, all profile assignment need to be supplied at once.',
      operationId: 'updateDeviceCameraWirelessProfiles',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ids: Type.Optional(
                      Type.Object(
                        {
                          primary: Type.Optional(
                            Type.String({ description: 'Primary wireless profile ID' }),
                          ),
                          secondary: Type.Optional(
                            Type.String({ description: 'Secondary wireless profile ID' }),
                          ),
                          backup: Type.Optional(
                            Type.String({ description: 'Backup wireless profile ID' }),
                          ),
                        },
                        { description: 'IDs of assigned wireless profiles' },
                      ),
                    ),
                  }),
                ),
              ),
              example: { ids: { primary: '3', secondary: '2', backup: '1' } },
            },
          },
        },
      },
      security: [{ oauth2: ['camera:config:write'] }],
      summary: 'Assign wireless profiles to the given camera',
      tags: ['camera', 'configure', 'wirelessProfiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/geolocations',
    describeRoute({
      description: 'Update the enablement of the geolocation feature for a device',
      operationId: 'updateDeviceCellularGeolocations',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Optional(
                      Type.Boolean({
                        description: 'Indicates whether geolocation is enabled for the device',
                      }),
                    ),
                  }),
                ),
              ),
              example: { enabled: true },
            },
          },
        },
      },
      summary: 'Update the enablement of the geolocation feature for a device',
      tags: ['devices', 'configure', 'cellular', 'geolocations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellular/sims',
    describeRoute({
      description: 'Return the SIM and APN configurations for a cellular device.',
      operationId: 'getDeviceCellularSims',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sims: Type.Optional(
                      Type.Array(
                        Type.Object({
                          slot: Type.Optional(
                            Type.String({
                              description:
                                "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                            }),
                          ),
                          iccid: Type.Optional(
                            Type.String({
                              description: 'Integrated Circuit Card Identification Number',
                            }),
                          ),
                          imsi: Type.Optional(
                            Type.String({
                              description: 'International Mobile Subscriber Identity',
                            }),
                          ),
                          msisdn: Type.Optional(
                            Type.String({
                              description: 'Mobile Station Integrated Services Digital Network',
                            }),
                          ),
                          isPrimary: Type.Optional(
                            Type.Boolean({
                              description:
                                "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                              default: false,
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('PIN required'),
                                Type.Literal('PUK required'),
                                Type.Literal('active'),
                                Type.Literal('inserted'),
                                Type.Literal('not inserted'),
                                Type.Literal('standby'),
                                Type.Literal('unknown'),
                              ],
                              { description: 'Status of the SIM card.' },
                            ),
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
                                          [
                                            Type.Literal('chap'),
                                            Type.Literal('none'),
                                            Type.Literal('pap'),
                                          ],
                                          { description: 'APN auth type.', default: 'none' },
                                        ),
                                      ),
                                      username: Type.Optional(
                                        Type.String({
                                          description: 'APN username, if type is set.',
                                        }),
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
                              {
                                description:
                                  'APN configurations. If empty, the default APN will be used.',
                                default: [],
                              },
                            ),
                          ),
                          ips: Type.Optional(
                            Type.Array(
                              Type.Object({
                                translation: Type.Optional(
                                  Type.Object(
                                    {
                                      type: Type.Optional(
                                        Type.Literal('464XLAT', {
                                          description:
                                            "IP translation mechanism. Only '464XLAT' is currently supported.",
                                        }),
                                      ),
                                      status: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('active'),
                                            Type.Literal('inactive'),
                                            Type.Literal('unknown'),
                                          ],
                                          {
                                            description:
                                              'Observed runtime 464XLAT state for this cellular data connection.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'IP translation state for this cellular data connection.',
                                    },
                                  ),
                                ),
                              }),
                              {
                                description: 'IP configurations for each cellular data connection.',
                                default: [],
                              },
                            ),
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
                            Type.Boolean({ description: 'Failover to secondary SIM' }),
                          ),
                          timeout: Type.Optional(
                            Type.Integer({ description: 'Failover timeout in seconds' }),
                          ),
                        },
                        { description: 'SIM Failover settings.' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                sims: [
                  {
                    slot: 'sim1',
                    iccid: '123456789',
                    imsi: '123456789012345',
                    msisdn: '123456789012345',
                    isPrimary: false,
                    status: 'inserted',
                    apns: [
                      {
                        name: 'internet',
                        allowedIpTypes: ['ipv4', 'ipv6'],
                        authentication: {
                          type: 'pap',
                          username: 'milesmeraki',
                          password: 'secret',
                        },
                      },
                    ],
                    ips: [{ translation: { type: '464XLAT', status: 'active' } }],
                  },
                ],
                simOrdering: ['sim1', 'sim2', 'sim3'],
                simFailover: { enabled: true, timeout: 300 },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:read'] }],
      summary: 'Return the SIM and APN configurations for a cellular device.',
      tags: ['devices', 'configure', 'cellular', 'sims'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/sims',
    describeRoute({
      description: 'Updates the SIM and APN configurations for a cellular device.',
      operationId: 'updateDeviceCellularSims',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sims: Type.Optional(
                      Type.Array(
                        Type.Object({
                          slot: Type.Optional(
                            Type.String({
                              description:
                                "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                            }),
                          ),
                          iccid: Type.Optional(
                            Type.String({
                              description: 'Integrated Circuit Card Identification Number',
                            }),
                          ),
                          imsi: Type.Optional(
                            Type.String({
                              description: 'International Mobile Subscriber Identity',
                            }),
                          ),
                          msisdn: Type.Optional(
                            Type.String({
                              description: 'Mobile Station Integrated Services Digital Network',
                            }),
                          ),
                          isPrimary: Type.Optional(
                            Type.Boolean({
                              description:
                                "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                              default: false,
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('PIN required'),
                                Type.Literal('PUK required'),
                                Type.Literal('active'),
                                Type.Literal('inserted'),
                                Type.Literal('not inserted'),
                                Type.Literal('standby'),
                                Type.Literal('unknown'),
                              ],
                              { description: 'Status of the SIM card.' },
                            ),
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
                                          [
                                            Type.Literal('chap'),
                                            Type.Literal('none'),
                                            Type.Literal('pap'),
                                          ],
                                          { description: 'APN auth type.', default: 'none' },
                                        ),
                                      ),
                                      username: Type.Optional(
                                        Type.String({
                                          description: 'APN username, if type is set.',
                                        }),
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
                              {
                                description:
                                  'APN configurations. If empty, the default APN will be used.',
                                default: [],
                              },
                            ),
                          ),
                          ips: Type.Optional(
                            Type.Array(
                              Type.Object({
                                translation: Type.Optional(
                                  Type.Object(
                                    {
                                      type: Type.Optional(
                                        Type.Literal('464XLAT', {
                                          description:
                                            "IP translation mechanism. Only '464XLAT' is currently supported.",
                                        }),
                                      ),
                                      status: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('active'),
                                            Type.Literal('inactive'),
                                            Type.Literal('unknown'),
                                          ],
                                          {
                                            description:
                                              'Observed runtime 464XLAT state for this cellular data connection.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'IP translation state for this cellular data connection.',
                                    },
                                  ),
                                ),
                              }),
                              {
                                description: 'IP configurations for each cellular data connection.',
                                default: [],
                              },
                            ),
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
                            Type.Boolean({ description: 'Failover to secondary SIM' }),
                          ),
                          timeout: Type.Optional(
                            Type.Integer({ description: 'Failover timeout in seconds' }),
                          ),
                        },
                        { description: 'SIM Failover settings.' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                sims: [
                  {
                    slot: 'sim1',
                    iccid: '123456789',
                    imsi: '123456789012345',
                    msisdn: '123456789012345',
                    isPrimary: false,
                    status: 'inserted',
                    apns: [
                      {
                        name: 'internet',
                        allowedIpTypes: ['ipv4', 'ipv6'],
                        authentication: {
                          type: 'pap',
                          username: 'milesmeraki',
                          password: 'secret',
                        },
                      },
                    ],
                    ips: [{ translation: { type: '464XLAT', status: 'active' } }],
                  },
                ],
                simOrdering: ['sim1', 'sim2', 'sim3'],
                simFailover: { enabled: true, timeout: 300 },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:write'] }],
      summary: 'Updates the SIM and APN configurations for a cellular device.',
      tags: ['devices', 'configure', 'cellular', 'sims'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                      {
                        description: 'APN configurations. If empty, the default APN will be used.',
                      },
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
                        authentication: {
                          type: 'pap',
                          username: 'milesmeraki',
                          password: 'secret',
                        },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/cellular/uplinks/bands/masks/update',
    describeRoute({
      description: 'Update the cellular band masks for a device',
      operationId: 'createDeviceCellularUplinksBandsMasksUpdate',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    bySlot: Type.Optional(
                      Type.Array(
                        Type.Object({
                          slot: Type.Optional(
                            Type.Union(
                              [Type.Literal('sim1'), Type.Literal('sim2'), Type.Literal('sim3')],
                              { description: 'SIM slot identifier' },
                            ),
                          ),
                          bySignalType: Type.Optional(
                            Type.Array(
                              Type.Object({
                                type: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('5GNSA'),
                                      Type.Literal('5GSA'),
                                      Type.Literal('LTE'),
                                    ],
                                    { description: 'Cellular connection type' },
                                  ),
                                ),
                                masked: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      "List of masked band identifiers. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or 'all' when all bands are masked. Maximum 256 bands per signal type.",
                                  }),
                                ),
                                enabled: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      "List of enabled band identifiers.  For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                                  }),
                                ),
                                supported: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      "List of supported band identifiers. For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                                  }),
                                ),
                              }),
                              {
                                description:
                                  'Signal settings for the SIM. Maximum 3 signal types per SIM slot.',
                              },
                            ),
                          ),
                        }),
                        {
                          description:
                            'SIMs associated with the device. Maximum 3 SIM slots per device.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                bySlot: [
                  {
                    slot: 'sim1',
                    bySignalType: [
                      {
                        type: 'LTE',
                        masked: ['2', '12', '30'],
                        enabled: ['8', '10'],
                        supported: ['2', '4', '8', '10', '12'],
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
      },
      summary: 'Update the cellular band masks for a device',
      tags: ['devices', 'configure', 'cellular', 'uplinks', 'bands', 'masks', 'update'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            slot: Type.Union([Type.Literal('sim1'), Type.Literal('sim2'), Type.Literal('sim3')], {
              description:
                'Required parameter for the SIM slot to update the cellular band mask for',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/lan',
    describeRoute({
      description: 'Show the LAN Settings of a MG',
      operationId: 'getDeviceCellularGatewayLan',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    deviceName: Type.Optional(Type.String({ description: 'Name of the MG.' })),
                    deviceLanIp: Type.Optional(Type.String({ description: 'Lan IP of the MG' })),
                    deviceSubnet: Type.Optional(
                      Type.String({ description: 'Subnet configuration of the MG.' }),
                    ),
                    fixedIpAssignments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'A descriptive name of the assignment' }),
                          ),
                          ip: Type.Optional(
                            Type.String({
                              description:
                                'The IP address you want to assign to a specific server or device',
                            }),
                          ),
                          mac: Type.Optional(
                            Type.String({
                              description:
                                'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                            }),
                          ),
                        }),
                        { description: 'list of all fixed IP assignments for a single MG' },
                      ),
                    ),
                    reservedIpRanges: Type.Optional(
                      Type.Array(
                        Type.Object({
                          start: Type.Optional(
                            Type.String({
                              description: 'Starting IP included in the reserved range of IPs',
                            }),
                          ),
                          end: Type.Optional(
                            Type.String({
                              description: 'Ending IP included in the reserved range of IPs',
                            }),
                          ),
                          comment: Type.Optional(
                            Type.String({
                              description: 'Comment explaining the reserved IP range',
                            }),
                          ),
                        }),
                        { description: 'list of all reserved IP ranges for a single MG' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                deviceName: 'name of the MG',
                deviceLanIp: '192.168.0.33',
                deviceSubnet: '192.168.0.32/27',
                fixedIpAssignments: [
                  { name: 'server 1', ip: '192.168.0.10', mac: '0b:00:00:00:00:ac' },
                ],
                reservedIpRanges: [
                  { start: '192.168.1.0', end: '192.168.1.1', comment: 'A reserved IP range' },
                ],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:read'] }],
      summary: 'Show the LAN Settings of a MG',
      tags: ['cellularGateway', 'configure', 'lan'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/lan',
    describeRoute({
      description: 'Update the LAN Settings for a single MG.',
      operationId: 'updateDeviceCellularGatewayLan',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    deviceName: Type.Optional(Type.String({ description: 'Name of the MG.' })),
                    deviceLanIp: Type.Optional(Type.String({ description: 'Lan IP of the MG' })),
                    deviceSubnet: Type.Optional(
                      Type.String({ description: 'Subnet configuration of the MG.' }),
                    ),
                    fixedIpAssignments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'A descriptive name of the assignment' }),
                          ),
                          ip: Type.Optional(
                            Type.String({
                              description:
                                'The IP address you want to assign to a specific server or device',
                            }),
                          ),
                          mac: Type.Optional(
                            Type.String({
                              description:
                                'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                            }),
                          ),
                        }),
                        { description: 'list of all fixed IP assignments for a single MG' },
                      ),
                    ),
                    reservedIpRanges: Type.Optional(
                      Type.Array(
                        Type.Object({
                          start: Type.Optional(
                            Type.String({
                              description: 'Starting IP included in the reserved range of IPs',
                            }),
                          ),
                          end: Type.Optional(
                            Type.String({
                              description: 'Ending IP included in the reserved range of IPs',
                            }),
                          ),
                          comment: Type.Optional(
                            Type.String({
                              description: 'Comment explaining the reserved IP range',
                            }),
                          ),
                        }),
                        { description: 'list of all reserved IP ranges for a single MG' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                deviceName: 'name of the MG',
                deviceLanIp: '192.168.0.33',
                deviceSubnet: '192.168.0.32/27',
                fixedIpAssignments: [
                  { name: 'server 1', ip: '192.168.0.10', mac: '0b:00:00:00:00:ac' },
                ],
                reservedIpRanges: [
                  { start: '192.168.1.0', end: '192.168.1.1', comment: 'A reserved IP range' },
                ],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:write'] }],
      summary: 'Update the LAN Settings for a single MG.',
      tags: ['cellularGateway', 'configure', 'lan'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/portForwardingRules',
    describeRoute({
      description: 'Returns the port forwarding rules for a single MG.',
      operationId: 'getDeviceCellularGatewayPortForwardingRules',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rules: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'A descriptive name for the rule' }),
                          ),
                          lanIp: Type.Optional(
                            Type.String({
                              description:
                                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                            }),
                          ),
                          publicPort: Type.Optional(
                            Type.String({
                              description:
                                'A port or port ranges that will be forwarded to the host on the LAN',
                            }),
                          ),
                          localPort: Type.Optional(
                            Type.String({
                              description:
                                'A port or port ranges that will receive the forwarded traffic from the WAN',
                            }),
                          ),
                          allowedIps: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                            }),
                          ),
                          protocol: Type.Optional(Type.String({ description: 'TCP or UDP' })),
                          access: Type.Optional(
                            Type.String({
                              description:
                                '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                            }),
                          ),
                        }),
                        { description: 'An array of port forwarding params' },
                      ),
                    ),
                  }),
                ),
              ),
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
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:read'] }],
      summary: 'Returns the port forwarding rules for a single MG.',
      tags: ['cellularGateway', 'configure', 'portForwardingRules'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/portForwardingRules',
    describeRoute({
      description: 'Updates the port forwarding rules for a single MG.',
      operationId: 'updateDeviceCellularGatewayPortForwardingRules',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rules: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'A descriptive name for the rule' }),
                          ),
                          lanIp: Type.Optional(
                            Type.String({
                              description:
                                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                            }),
                          ),
                          publicPort: Type.Optional(
                            Type.String({
                              description:
                                'A port or port ranges that will be forwarded to the host on the LAN',
                            }),
                          ),
                          localPort: Type.Optional(
                            Type.String({
                              description:
                                'A port or port ranges that will receive the forwarded traffic from the WAN',
                            }),
                          ),
                          allowedIps: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                            }),
                          ),
                          protocol: Type.Optional(Type.String({ description: 'TCP or UDP' })),
                          access: Type.Optional(
                            Type.String({
                              description:
                                '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                            }),
                          ),
                        }),
                        { description: 'An array of port forwarding params' },
                      ),
                    ),
                  }),
                ),
              ),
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
          },
        },
      },
      security: [{ oauth2: ['sdwan:config:write'] }],
      summary: 'Updates the port forwarding rules for a single MG.',
      tags: ['cellularGateway', 'configure', 'portForwardingRules'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/certificates/:certificateSerial/revoke',
    describeRoute({
      description:
        'Revoke a device certificate. The device and certificate are identified by the path parameters. You may supply a revocation reason in the request body; if omitted, a default reason is applied.',
      operationId: 'revokeDeviceCertificate',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String({ description: 'Human-readable outcome' })),
                    result: Type.Object(
                      {
                        certificate: Type.Optional(
                          Type.Object(
                            { id: Type.Optional(Type.String({ description: 'Certificate ID' })) },
                            { description: 'Certificate reference' },
                          ),
                        ),
                        serial: Type.Optional(Type.String({ description: 'Device serial number' })),
                        feature: Type.Optional(
                          Type.Object(
                            {
                              type: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('openroaming'),
                                    Type.Literal('radsec'),
                                    Type.Literal('zigbee'),
                                  ],
                                  { description: 'Feature type' },
                                ),
                              ),
                            },
                            { description: 'Feature this certificate served' },
                          ),
                        ),
                      },
                      { description: 'Revoked certificate details' },
                    ),
                  }),
                ),
              ),
              example: {
                message: 'Certificate revoked successfully',
                result: {
                  certificate: { id: '12345' },
                  serial: 'Q2ZZ-AAAA-CCCC',
                  feature: { type: 'radsec' },
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
      summary: 'Revoke a device certificate',
      tags: ['devices', 'configure', 'certificates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), certificateSerial: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    describeRoute({
      description:
        'List the clients of a device, up to a maximum of a month ago. The usage of each client is returned in kilobytes. If the device is a switch, the switchport is returned; otherwise the switchport field is null. Wireless connection metadata reflects the latest available successful association event in the selected period.',
      operationId: 'getDeviceClients',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'The ID of the client' })),
                      mac: Type.Optional(
                        Type.String({ description: 'The MAC address of the client' }),
                      ),
                      description: Type.Optional(
                        Type.String({ description: 'Short description of the client' }),
                      ),
                      mdnsName: Type.Optional(
                        Type.String({ description: "The client's MDNS name" }),
                      ),
                      dhcpHostname: Type.Optional(
                        Type.String({ description: "The client's DHCP hostname" }),
                      ),
                      user: Type.Optional(Type.String({ description: "The client user's name" })),
                      ip: Type.Optional(
                        Type.String({ description: 'The IP address of the client' }),
                      ),
                      vlan: Type.Optional(
                        Type.String({
                          description:
                            'The client-assigned name of the VLAN the client is connected to',
                        }),
                      ),
                      namedVlan: Type.Optional(
                        Type.String({
                          description:
                            'The owner-assigned name of the VLAN the client is connected to',
                        }),
                      ),
                      switchport: Type.Optional(
                        Type.String({
                          description:
                            'The name of the switchport with clients on it, if the device is a switch',
                        }),
                      ),
                      adaptivePolicyGroup: Type.Optional(
                        Type.String({ description: 'A description of the adaptive policy group' }),
                      ),
                      usage: Type.Optional(
                        Type.Object(
                          {
                            sent: Type.Optional(
                              Type.Number({ description: 'Usage sent by the client' }),
                            ),
                            recv: Type.Optional(
                              Type.Number({ description: 'Usage received by the client' }),
                            ),
                          },
                          { description: 'Client usage data for sent and received' },
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  id: 'k74272e',
                  mac: '22:33:44:55:66:77',
                  description: "Miles's phone",
                  mdnsName: "Miles's phone",
                  dhcpHostname: 'MilesPhone',
                  user: 'milesmeraki',
                  ip: '1.2.3.4',
                  vlan: '100',
                  namedVlan: 'My VLAN',
                  switchport: 'My switch port',
                  adaptivePolicyGroup: '101',
                  usage: { sent: 138, recv: 61 },
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary: 'List the clients of a device, up to a maximum of a month ago',
      tags: ['devices', 'monitor', 'clients'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/arpTable',
    describeRoute({
      description:
        'Enqueue a job to perform a ARP table request for the device. This endpoint currently supports switches, wireless access points, and catalyst routers. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsArpTable',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    arpTableId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the ARP table request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your ARP table request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'ARP table request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the ARP table request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                arpTableId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/arpTable/1284392014819',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      summary: 'Enqueue a job to perform a ARP table request for the device',
      tags: ['devices', 'liveTools', 'arpTable'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/arpTable/:arpTableId',
    describeRoute({
      description: 'Return an ARP table live tool job.',
      operationId: 'getDeviceLiveToolsArpTable',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    arpTableId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the ARP table request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your ARP table request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'ARP table request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the ARP table request.' },
                      ),
                    ),
                    entries: Type.Optional(
                      Type.Array(
                        Type.Object({
                          ip: Type.Optional(
                            Type.String({ description: 'The IP address of the ARP table entry' }),
                          ),
                          mac: Type.Optional(
                            Type.String({ description: 'The MAC address of the ARP table entry' }),
                          ),
                          vlanId: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          interface: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          lastUpdatedAt: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date-time',
                                description:
                                  'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        }),
                        { description: 'The ARP table entries' },
                      ),
                    ),
                    error: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'An error message for a failed execution' }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
              example: {
                arpTableId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/arpTable/1284392014819',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                entries: [
                  {
                    ip: '10.0.0.0/24',
                    mac: '00:11:22:33:44:55',
                    vlanId: 100,
                    interface: 'Vlan100',
                    lastUpdatedAt: '2018-02-11T00:00:00.090210Z',
                  },
                ],
                error: 'The device is unreachable.',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary: 'Return an ARP table live tool job.',
      tags: ['devices', 'liveTools', 'arpTable'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), arpTableId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/cableTest',
    describeRoute({
      description:
        'Enqueue a job to perform a cable test for the device on the specified ports. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsCableTest',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    cableTestId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the cable test request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your cable test request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          ports: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'A list of ports for which to perform the cable test.',
                            }),
                          ),
                        },
                        { description: 'Cable test request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the cable test request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                cableTestId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/cableTest/1284392014819',
                request: { serial: 'Q234-ABCD-5678', ports: ['2', '8'] },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary: 'Enqueue a job to perform a cable test for the device on the specified ports',
      tags: ['devices', 'liveTools', 'cableTest'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/cableTest/:id',
    describeRoute({
      description: 'Return a cable test live tool job.',
      operationId: 'getDeviceLiveToolsCableTest',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    cableTestId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the cable test request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your cable test request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          ports: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'A list of ports for which to perform the cable test.',
                            }),
                          ),
                        },
                        { description: 'Cable test request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the cable test request.' },
                      ),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          port: Type.Optional(
                            Type.String({
                              description: 'The port for which the test was performed.',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('down'),
                                Type.Literal('error'),
                                Type.Literal('in-progress'),
                                Type.Literal('up'),
                              ],
                              {
                                description:
                                  'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
                              },
                            ),
                          ),
                          speedMbps: Type.Optional(
                            Type.Integer({
                              description:
                                'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
                            }),
                          ),
                          error: Type.Optional(
                            Type.String({
                              description:
                                'If an error occurred during the cable test, the error message will be populated here.',
                            }),
                          ),
                          pairs: Type.Optional(
                            Type.Array(
                              Type.Object({
                                index: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(0),
                                      Type.Literal(1),
                                      Type.Literal(2),
                                      Type.Literal(3),
                                    ],
                                    { description: 'The index of the twisted pair tested.' },
                                  ),
                                ),
                                status: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('abnormal'),
                                      Type.Literal('couplex'),
                                      Type.Literal('fail'),
                                      Type.Literal('forced'),
                                      Type.Literal('in-progress'),
                                      Type.Literal('invalid'),
                                      Type.Literal('not-supported'),
                                      Type.Literal('ok'),
                                      Type.Literal('open'),
                                      Type.Literal('open or short'),
                                      Type.Literal('short'),
                                      Type.Literal('short or abnormal'),
                                      Type.Literal('short or couplex'),
                                      Type.Literal('unknown'),
                                    ],
                                    { description: 'The test result of the twisted pair tested.' },
                                  ),
                                ),
                                lengthMeters: Type.Optional(
                                  Type.Integer({
                                    description: 'The detected length of the twisted pair.',
                                  }),
                                ),
                              }),
                              { description: 'Results for each twisted pair within the cable.' },
                            ),
                          ),
                        }),
                        {
                          description:
                            'Results of the cable test request, one for each requested port.',
                        },
                      ),
                    ),
                    error: Type.Optional(
                      Type.String({ description: 'An error message for a failed execution' }),
                    ),
                  }),
                ),
              ),
              example: {
                cableTestId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/cableTest/1284392014819',
                request: { serial: 'Q234-ABCD-5678', ports: ['2', '8'] },
                status: 'complete',
                results: [
                  {
                    port: '2',
                    status: 'up',
                    speedMbps: 10000,
                    error: 'An unexpected error occurred during the execution of the cable test.',
                    pairs: [{ index: 0, status: 'ok', lengthMeters: 1 }],
                  },
                ],
                error: 'The device is unreachable.',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:read'] }],
      summary: 'Return a cable test live tool job.',
      tags: ['devices', 'liveTools', 'cableTest'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/leds/blink',
    describeRoute({
      description:
        'Enqueue a job to blink LEDs on a device. This endpoint has a rate limit of one request every 10 seconds.',
      operationId: 'createDeviceLiveToolsLedsBlink',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ledsBlinkId: Type.Optional(Type.String({ description: 'ID of led blink job' })),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your leds blink request',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the leds blink request' },
                      ),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'The duration to blink leds in seconds' }),
                          ),
                        },
                        { description: 'The parameters of the leds blink request' },
                      ),
                    ),
                    error: Type.Optional(
                      Type.String({
                        description:
                          'An error message for a failed Blink LEDs execution, if present',
                      }),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                ledsBlinkId: '123',
                url: '/devices/QXXX-YYYY-ZZZZ/liveTools/leds/blink/1738',
                status: 'complete',
                request: { serial: 'Q234-ABCD-5678', duration: 30 },
                error: 'error description',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary: 'Enqueue a job to blink LEDs on a device',
      tags: ['devices', 'liveTools', 'leds', 'blink'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/leds/blink/:ledsBlinkId',
    describeRoute({
      description: 'Return a blink LEDs job',
      operationId: 'getDeviceLiveToolsLedsBlink',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ledsBlinkId: Type.Optional(Type.String({ description: 'ID of led blink job' })),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your leds blink request',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the leds blink request' },
                      ),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'The duration to blink leds in seconds' }),
                          ),
                        },
                        { description: 'The parameters of the leds blink request' },
                      ),
                    ),
                    error: Type.Optional(
                      Type.String({
                        description:
                          'An error message for a failed Blink LEDs execution, if present',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                ledsBlinkId: '123',
                url: '/devices/QXXX-YYYY-ZZZZ/liveTools/leds/blink/1738',
                status: 'complete',
                request: { serial: 'Q234-ABCD-5678', duration: 30 },
                error: 'error description',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:read'] }],
      summary: 'Return a blink LEDs job',
      tags: ['devices', 'liveTools', 'leds', 'blink'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), ledsBlinkId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/macTable',
    describeRoute({
      description:
        'Enqueue a job to request the MAC table from the device. Switches currently support this feature. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsMacTable',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    macTableId: Type.Optional(
                      Type.String({
                        description:
                          'ID of the MAC table request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your MAC table request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          mac: Type.Optional(
                            Type.String({
                              description:
                                "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                            }),
                          ),
                        },
                        { description: 'MAC table request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the MAC table request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                macTableId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/macTable/1284392014819',
                request: { serial: 'Q234-ABCD-5678', mac: '00:11:22:a0:b1:c2' },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      summary: 'Enqueue a job to request the MAC table from the device',
      tags: ['devices', 'liveTools', 'macTable'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/macTable/:macTableId',
    describeRoute({
      description: 'Return a MAC table live tool job.',
      operationId: 'getDeviceLiveToolsMacTable',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    macTableId: Type.Optional(
                      Type.String({
                        description:
                          'ID of the MAC table request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your MAC table request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          mac: Type.Optional(
                            Type.String({
                              description:
                                "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                            }),
                          ),
                        },
                        { description: 'MAC table request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the MAC table request.' },
                      ),
                    ),
                    entries: Type.Optional(
                      Type.Array(
                        Type.Object({
                          mac: Type.Optional(
                            Type.String({ description: 'The MAC address of the MAC entry' }),
                          ),
                          port: Type.Optional(
                            Type.String({
                              description: 'The name of the interface of the MAC entry',
                            }),
                          ),
                          vlanId: Type.Optional(
                            Type.Integer({ description: 'The vlan id of the MAC entry' }),
                          ),
                        }),
                        { description: 'MAC address table entries' },
                      ),
                    ),
                    error: Type.Optional(
                      Type.String({ description: 'An error message for a failed execution' }),
                    ),
                  }),
                ),
              ),
              example: {
                macTableId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/macTable/1284392014819',
                request: { serial: 'Q234-ABCD-5678', mac: '00:11:22:a0:b1:c2' },
                status: 'complete',
                entries: [{ mac: '00:11:22:a0:b1:c2', port: 'Tw1/0/9', vlanId: 100 }],
                error: 'The device is unreachable.',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary: 'Return a MAC table live tool job.',
      tags: ['devices', 'liveTools', 'macTable'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), macTableId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/multicastRouting',
    describeRoute({
      description:
        'Enqueue a job to perform a Multicast routing request for the device. This endpoint currently supports switches. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsMulticastRouting',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    multicastRoutingId: Type.Optional(
                      Type.String({
                        description:
                          'ID of the Multicast routing request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this URL to check the status of your Multicast routing request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'Multicast routing request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the Multicast routing request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                multicastRoutingId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/multicastRouting/1284392014819',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      summary: 'Enqueue a job to perform a Multicast routing request for the device',
      tags: ['devices', 'liveTools', 'multicastRouting'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/multicastRouting/:multicastRoutingId',
    describeRoute({
      description: 'Return a Multicast routing live tool job.',
      operationId: 'getDeviceLiveToolsMulticastRouting',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    multicastRoutingId: Type.Optional(
                      Type.String({
                        description:
                          'ID of the Multicast routing request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this URL to check the status of your Multicast routing request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'Multicast routing request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the Multicast routing request.' },
                      ),
                    ),
                    interfaces: Type.Optional(
                      Type.Array(
                        Type.Object({
                          ip: Type.Optional(Type.String({ description: 'Interface IP address' })),
                          name: Type.Optional(Type.String({ description: 'Interface name' })),
                          vrf: Type.Optional(
                            Type.String({
                              description:
                                'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
                            }),
                          ),
                          vrfType: Type.Optional(
                            Type.String({
                              description:
                                'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
                            }),
                          ),
                          ipVersion: Type.Optional(
                            Type.String({
                              description:
                                'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
                            }),
                          ),
                          subnet: Type.Optional(
                            Type.String({ description: 'Subnet containing the interface' }),
                          ),
                          flags: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Literal('DISABLED'),
                                Type.Literal('DOWN'),
                                Type.Literal('DR'),
                                Type.Literal('DVMRP'),
                                Type.Literal('NO-NBR'),
                                Type.Literal('PIM'),
                              ]),
                              { description: 'List of flags (unordered)' },
                            ),
                          ),
                          neighbors: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of PIM Neighbor IP Addresses',
                            }),
                          ),
                        }),
                        { description: 'The interfaces that have PIM enabled' },
                      ),
                    ),
                    routes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          source: Type.Optional(Type.String({ description: 'Source IP or "Any"' })),
                          group: Type.Optional(Type.String({ description: 'Group IP address' })),
                          vrf: Type.Optional(
                            Type.String({
                              description:
                                'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
                            }),
                          ),
                          ipVersion: Type.Optional(
                            Type.String({
                              description:
                                'IP version for the route. Included on networks with IOS XE 17.18 or higher',
                            }),
                          ),
                          rendezvousPoint: Type.Optional(
                            Type.String({ description: 'IP address of the rendezvous point' }),
                          ),
                          incomingInterfaceName: Type.Optional(
                            Type.String({
                              description: 'Name of the Virtual Interface traffic is arriving on',
                            }),
                          ),
                          outgoingInterfaceNames: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of outgoing Virtual Interface names',
                            }),
                          ),
                          flags: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Literal('ASSERTED'),
                                Type.Literal('CACHE'),
                                Type.Literal('IIF_REG'),
                                Type.Literal('NULL_OIF'),
                                Type.Literal('PMBR'),
                                Type.Literal('REG'),
                                Type.Literal('REG_SUPP'),
                                Type.Literal('RP'),
                                Type.Literal('SG'),
                                Type.Literal('SPT'),
                                Type.Literal('WC'),
                              ]),
                              { description: 'List of flags (unordered)' },
                            ),
                          ),
                        }),
                        { description: 'The multicast routes' },
                      ),
                    ),
                    error: Type.Optional(Type.String({ description: 'Description of the error.' })),
                  }),
                ),
              ),
              example: {
                multicastRoutingId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/multicastRouting/1284392014819',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                interfaces: [
                  {
                    ip: '1.2.3.4',
                    name: 'Vlan20',
                    vrf: 'IPv4 default',
                    vrfType: 'vrf',
                    ipVersion: 'ipv4',
                    subnet: '192.168.1.0/24',
                    flags: ['PIM'],
                    neighbors: ['123.123.123.1'],
                  },
                ],
                routes: [
                  {
                    source: '1.2.3.4',
                    group: '1.2.3.5',
                    vrf: 'IPv4 default',
                    ipVersion: 'ipv4',
                    rendezvousPoint: '10.0.0.0/24',
                    incomingInterfaceName: 'Vlan100',
                    outgoingInterfaceNames: ['Vlan20', 'Vlan50'],
                    flags: ['SPT'],
                  },
                ],
                error: 'The device is unreachable.',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary: 'Return a Multicast routing live tool job.',
      tags: ['devices', 'liveTools', 'multicastRouting'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), multicastRoutingId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ping',
    describeRoute({
      description:
        'Enqueue a job to ping a target host from the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsPing',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pingId: Type.Optional(
                      Type.String({ description: 'Id to check the status of your ping request.' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your ping request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          target: Type.Optional(
                            Type.String({ description: 'IP address or FQDN to ping' }),
                          ),
                          count: Type.Optional(
                            Type.Integer({
                              description: 'Number of pings to send. [1..5], default 5',
                            }),
                          ),
                        },
                        { description: 'Ping request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: 'Status of the ping request.' }),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                pingId: '1284392014819',
                url: '/devices/SERIAL/liveTools/ping/1284392014819',
                request: { serial: 'Q234-ABCD-5678', target: '75.75.75.75', count: 2 },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      summary: 'Enqueue a job to ping a target host from the device',
      tags: ['devices', 'liveTools', 'ping'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ping/:id',
    describeRoute({
      description:
        'Return a ping job. Latency unit in response is in milliseconds. Size is in bytes.',
      operationId: 'getDeviceLiveToolsPing',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pingId: Type.Optional(
                      Type.String({ description: 'Id to check the status of your ping request.' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your ping request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          target: Type.Optional(
                            Type.String({ description: 'IP address or FQDN to ping' }),
                          ),
                          count: Type.Optional(
                            Type.Integer({
                              description: 'Number of pings to send. [1..5], default 5',
                            }),
                          ),
                        },
                        { description: 'Ping request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: 'Status of the ping request.' }),
                    ),
                    results: Type.Optional(
                      Type.Object(
                        {
                          sent: Type.Optional(
                            Type.Integer({ description: 'Number of packets sent' }),
                          ),
                          received: Type.Optional(
                            Type.Integer({ description: 'Number of packets received' }),
                          ),
                          loss: Type.Optional(
                            Type.Object(
                              {
                                percentage: Type.Optional(
                                  Type.Number({ description: 'Percentage of packets lost' }),
                                ),
                              },
                              { description: 'Lost packets' },
                            ),
                          ),
                          latencies: Type.Optional(
                            Type.Object(
                              {
                                minimum: Type.Optional(
                                  Type.Number({ description: 'Minimum latency' }),
                                ),
                                average: Type.Optional(
                                  Type.Number({ description: 'Average latency' }),
                                ),
                                maximum: Type.Optional(
                                  Type.Number({ description: 'Maximum latency' }),
                                ),
                              },
                              { description: 'Packet latency stats' },
                            ),
                          ),
                          replies: Type.Optional(
                            Type.Array(
                              Type.Object({
                                sequenceId: Type.Optional(
                                  Type.Integer({ description: 'Sequence ID of the packet' }),
                                ),
                                size: Type.Optional(
                                  Type.Integer({ description: 'Size of the packet in bytes' }),
                                ),
                                latency: Type.Optional(
                                  Type.Number({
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
                ),
              ),
              example: {
                pingId: '1284392014819',
                url: '/devices/SERIAL/liveTools/ping/1284392014819',
                request: { serial: 'Q234-ABCD-5678', target: '75.75.75.75', count: 2 },
                status: 'complete',
                results: {
                  sent: 5,
                  received: 5,
                  loss: { percentage: 0 },
                  latencies: { minimum: 15.8, average: 15.8, maximum: 15.9 },
                  replies: [{ sequenceId: 1, size: 84, latency: 15.7 }],
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary: 'Return a ping job',
      tags: ['devices', 'liveTools', 'ping'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/pingDevice',
    describeRoute({
      description:
        'Enqueue a job to check connectivity status to the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsPingDevice',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pingId: Type.Optional(
                      Type.String({ description: 'Id to check the status of your ping request.' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your ping request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          count: Type.Optional(
                            Type.Integer({
                              description: 'Number of pings to send. [1..5], default 5',
                            }),
                          ),
                        },
                        { description: 'Ping request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: 'Status of the ping request.' }),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                pingId: '1284392014819',
                url: '/devices/SERIAL/liveTools/pingDevice/1284392014819',
                request: { serial: 'Q234-ABCD-5678', count: 2 },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      summary: 'Enqueue a job to check connectivity status to the device',
      tags: ['devices', 'liveTools', 'pingDevice'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/pingDevice/:id',
    describeRoute({
      description:
        'Return a ping device job. Latency unit in response is in milliseconds. Size is in bytes.',
      operationId: 'getDeviceLiveToolsPingDevice',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pingId: Type.Optional(
                      Type.String({ description: 'Id to check the status of your ping request.' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your ping request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          count: Type.Optional(
                            Type.Integer({
                              description: 'Number of pings to send. [1..5], default 5',
                            }),
                          ),
                        },
                        { description: 'Ping request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: 'Status of the ping request.' }),
                    ),
                    results: Type.Optional(
                      Type.Object(
                        {
                          sent: Type.Optional(
                            Type.Integer({ description: 'Number of packets sent' }),
                          ),
                          received: Type.Optional(
                            Type.Integer({ description: 'Number of packets received' }),
                          ),
                          loss: Type.Optional(
                            Type.Object(
                              {
                                percentage: Type.Optional(
                                  Type.Number({ description: 'Percentage of packets lost' }),
                                ),
                              },
                              { description: 'Lost packets' },
                            ),
                          ),
                          latencies: Type.Optional(
                            Type.Object(
                              {
                                minimum: Type.Optional(
                                  Type.Number({ description: 'Minimum latency' }),
                                ),
                                average: Type.Optional(
                                  Type.Number({ description: 'Average latency' }),
                                ),
                                maximum: Type.Optional(
                                  Type.Number({ description: 'Maximum latency' }),
                                ),
                              },
                              { description: 'Packet latency stats' },
                            ),
                          ),
                          replies: Type.Optional(
                            Type.Array(
                              Type.Object({
                                sequenceId: Type.Optional(
                                  Type.Integer({ description: 'Sequence ID of the packet' }),
                                ),
                                size: Type.Optional(
                                  Type.Integer({ description: 'Size of the packet in bytes' }),
                                ),
                                latency: Type.Optional(
                                  Type.Number({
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
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                pingId: '1284392014819',
                url: '/devices/SERIAL/liveTools/pingDevice/1284392014819',
                request: { serial: 'Q234-ABCD-5678', count: 2 },
                status: 'complete',
                results: {
                  sent: 5,
                  received: 5,
                  loss: { percentage: 0 },
                  latencies: { minimum: 15.8, average: 15.8, maximum: 15.9 },
                  replies: [{ sequenceId: 1, size: 84, latency: 15.7 }],
                },
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary: 'Return a ping device job',
      tags: ['devices', 'liveTools', 'pingDevice'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/cycle',
    describeRoute({
      description:
        'Enqueue a job to perform a cycle port for the device on the specified ports. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsPortsCycle',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    cyclePortId: Type.Optional(
                      Type.String({ description: 'ID of the cycle port request' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this URL to check the status of your cycle port request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          ports: Type.Optional(
                            Type.Array(Type.String(), { description: 'A list of ports to cycle' }),
                          ),
                        },
                        { description: 'Cycle port request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the cycle port request' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                cyclePortId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/ports/cycle/1284392014819',
                request: { serial: 'Q234-ABCD-5678', ports: ['2', '8'] },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary: 'Enqueue a job to perform a cycle port for the device on the specified ports',
      tags: ['devices', 'liveTools', 'ports', 'cycle'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/cycle/:id',
    describeRoute({
      description: 'Return a cycle port live tool job.',
      operationId: 'getDeviceLiveToolsPortsCycle',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    cyclePortId: Type.Optional(
                      Type.String({ description: 'ID of the cycle port request' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this URL to check the status of your cycle port request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          ports: Type.Optional(
                            Type.Array(Type.String(), { description: 'A list of ports to cycle' }),
                          ),
                        },
                        { description: 'Cycle port request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the cycle port request' },
                      ),
                    ),
                    error: Type.Optional(
                      Type.String({
                        description:
                          'An error message for a failed cycle port execution, if present',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                cyclePortId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/ports/cycle/1284392014819',
                request: { serial: 'Q234-ABCD-5678', ports: ['2', '8'] },
                status: 'complete',
                error: 'The device is unreachable.',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:read'] }],
      summary: 'Return a cycle port live tool job.',
      tags: ['devices', 'liveTools', 'ports', 'cycle'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/status',
    describeRoute({
      description:
        'Enqueue a job to retrieve port status for a device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsPortsStatus',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    jobId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the port status request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your port status request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'Port status request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the port status request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                jobId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/ports/status/1284392014819',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      summary: 'Enqueue a job to retrieve port status for a device',
      tags: ['devices', 'liveTools', 'ports', 'status'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/status/:jobId',
    describeRoute({
      description: 'Return a port status live tool job.',
      operationId: 'getDeviceLiveToolsPortsStatus',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    jobId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the port status request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your port status request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'Port status request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the port status request.' },
                      ),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          portId: Type.Optional(
                            Type.Integer({ description: 'The identifier for the port' }),
                          ),
                          interface: Type.Optional(
                            Type.Object(
                              {
                                name: Type.Optional(
                                  Type.String({
                                    description: 'The full interface identifier for this port',
                                  }),
                                ),
                                slot: Type.Optional(
                                  Type.Integer({ description: 'The slot for this port' }),
                                ),
                                subslot: Type.Optional(
                                  Type.Integer({ description: 'The subslot for this port' }),
                                ),
                                number: Type.Optional(
                                  Type.Integer({
                                    description: 'The leaf interface number for this port',
                                  }),
                                ),
                              },
                              { description: 'The structured interface identifier for this port' },
                            ),
                          ),
                          speed: Type.Optional(
                            Type.String({ description: 'The negotiated port speed' }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('connected'), Type.Literal('disconnected')], {
                              description: 'The current link status of the port',
                            }),
                          ),
                          duplex: Type.Optional(
                            Type.Boolean({
                              description: 'Whether the port is in full-duplex mode',
                            }),
                          ),
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'Whether the port is administratively enabled',
                            }),
                          ),
                          power: Type.Optional(
                            Type.Object(
                              {
                                isDrawing: Type.Optional(
                                  Type.Boolean({
                                    description: 'Whether the port is drawing power',
                                  }),
                                ),
                              },
                              { description: 'Power state of the port' },
                            ),
                          ),
                        }),
                        { description: 'Port status results' },
                      ),
                    ),
                    errors: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Any errors encountered while retrieving port status',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                jobId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/ports/status/1284392014819',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                results: [
                  {
                    portId: 0,
                    interface: { name: 'GigabitEthernet0/0/0', slot: 0, subslot: 0, number: 0 },
                    speed: '1 Gbps',
                    status: 'connected',
                    duplex: true,
                    enabled: true,
                    power: { isDrawing: false },
                  },
                ],
                errors: ['The device is unreachable.'],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary: 'Return a port status live tool job.',
      tags: ['devices', 'liveTools', 'ports', 'status'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), jobId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/power/usage',
    describeRoute({
      description:
        "Enqueues a live tool job that retrieves details about a device's overall power usage. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.",
      operationId: 'createDeviceLiveToolsPowerUsage',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    jobId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the power usage request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your power usage request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'Power usage request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the power usage request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                jobId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/power/usage/1284392014819',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      summary:
        "Enqueues a live tool job that retrieves details about a device's overall power usage",
      tags: ['devices', 'liveTools', 'power', 'usage'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/power/usage/:jobId',
    describeRoute({
      description:
        "Retrieve the status and results of a previously created live tool job fetching details about a device's overall power usage.",
      operationId: 'getDeviceLiveToolsPowerUsage',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    jobId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the power usage request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your power usage request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'Power usage request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the power usage request.' },
                      ),
                    ),
                    results: Type.Optional(
                      Type.Object(
                        {
                          instant: Type.Optional(
                            Type.Number({
                              description:
                                'Instantaneous device power usage measured when this job result was generated.',
                            }),
                          ),
                          peak: Type.Optional(
                            Type.Number({
                              description:
                                'Highest device power usage observed since the last reboot.',
                            }),
                          ),
                          budget: Type.Optional(
                            Type.Number({
                              description:
                                'Total power reserved for the device, defined by hardware and system specifications.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Power values, in watts, reported by the device for this job result.',
                        },
                      ),
                    ),
                    errors: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Any errors encountered while retrieving power usage details',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                jobId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/power/usage/1284392014819',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                results: { instant: 32, peak: 33, budget: 25 },
                errors: ['The device is unreachable.'],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary:
        "Retrieve the status and results of a previously created live tool job fetching details about a device's overall power usage.",
      tags: ['devices', 'liveTools', 'power', 'usage'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), jobId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/route/details',
    describeRoute({
      description: 'Enqueue a live tool job to fetch route details from a device.',
      operationId: 'createDeviceLiveToolsRouteDetail',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    jobId: Type.Optional(
                      Type.String({
                        description:
                          'ID of the route details request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this URL to check the status of your route details request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number.' }),
                          ),
                          type: Type.Optional(
                            Type.Literal('BGP', {
                              description:
                                "The route type to inspect. The only supported value is 'BGP'.",
                            }),
                          ),
                          vrf: Type.Optional(
                            Type.Object(
                              {
                                name: Type.Optional(
                                  Type.String({ description: 'The name of the route VRF.' }),
                                ),
                              },
                              { description: 'The route VRF to inspect.' },
                            ),
                          ),
                          destination: Type.Optional(
                            Type.Object(
                              {
                                subnet: Type.Optional(
                                  Type.String({
                                    description: 'The destination subnet in CIDR format.',
                                  }),
                                ),
                              },
                              { description: 'The route destination to inspect.' },
                            ),
                          ),
                          nextHop: Type.Optional(
                            Type.Object(
                              {
                                address: Type.Optional(
                                  Type.String({ description: 'The IP address of the next hop.' }),
                                ),
                              },
                              { description: 'The next hop to inspect.' },
                            ),
                          ),
                        },
                        { description: 'Route details request parameters.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the route details request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                jobId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/route/details/1284392014819',
                request: {
                  serial: 'Q234-ABCD-5678',
                  type: 'BGP',
                  vrf: { name: 'vrf1' },
                  destination: { subnet: '10.130.0.0/24' },
                  nextHop: { address: '136.1.1.1' },
                },
                status: 'complete',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
      summary: 'Enqueue a live tool job to fetch route details from a device.',
      tags: ['devices', 'liveTools', 'route', 'details'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/route/details/:jobId',
    describeRoute({
      description: 'Return a route details live tool job for a device.',
      operationId: 'getDeviceLiveToolsRouteDetail',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    jobId: Type.Optional(
                      Type.String({
                        description:
                          'ID of the route details request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this URL to check the status of your route details request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number.' }),
                          ),
                          type: Type.Optional(
                            Type.Literal('BGP', {
                              description:
                                "The route type to inspect. The only supported value is 'BGP'.",
                            }),
                          ),
                          vrf: Type.Optional(
                            Type.Object(
                              {
                                name: Type.Optional(
                                  Type.String({ description: 'The name of the route VRF.' }),
                                ),
                              },
                              { description: 'The route VRF to inspect.' },
                            ),
                          ),
                          destination: Type.Optional(
                            Type.Object(
                              {
                                subnet: Type.Optional(
                                  Type.String({
                                    description: 'The destination subnet in CIDR format.',
                                  }),
                                ),
                              },
                              { description: 'The route destination to inspect.' },
                            ),
                          ),
                          nextHop: Type.Optional(
                            Type.Object(
                              {
                                address: Type.Optional(
                                  Type.String({ description: 'The IP address of the next hop.' }),
                                ),
                              },
                              { description: 'The next hop to inspect.' },
                            ),
                          ),
                        },
                        { description: 'Route details request parameters.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the route details request.' },
                      ),
                    ),
                    results: Type.Optional(
                      Type.Object(
                        {
                          isActive: Type.Optional(
                            Type.Boolean({
                              description: 'Whether the device reports the route as active.',
                            }),
                          ),
                          bgp: Type.Optional(
                            Type.Object(
                              {
                                type: Type.Optional(
                                  Type.Union([Type.Literal('EBGP'), Type.Literal('IBGP')], {
                                    description: 'The BGP route type reported by the device.',
                                  }),
                                ),
                                metrics: Type.Optional(
                                  Type.Object(
                                    {
                                      localPreference: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
                                        }),
                                      ),
                                      multiExitDiscriminator: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
                                        }),
                                      ),
                                      weight: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
                                        }),
                                      ),
                                    },
                                    { description: 'BGP route metrics reported by the device.' },
                                  ),
                                ),
                                autonomousSystem: Type.Optional(
                                  Type.Object(
                                    {
                                      path: Type.Optional(
                                        Type.Array(Type.Integer(), {
                                          description:
                                            'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'BGP autonomous system details reported by the device.',
                                    },
                                  ),
                                ),
                                communities: Type.Optional(
                                  Type.Object(
                                    {
                                      extended: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'Extended BGP community values reported by the device.',
                                        }),
                                      ),
                                    },
                                    {
                                      description: 'BGP community details reported by the device.',
                                    },
                                  ),
                                ),
                              },
                              { description: 'BGP route details returned by the device.' },
                            ),
                          ),
                        },
                        {
                          description: 'Route details returned by the device for this job result.',
                        },
                      ),
                    ),
                    errors: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Any errors encountered while retrieving route details.',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                jobId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/route/details/1284392014819',
                request: {
                  serial: 'Q234-ABCD-5678',
                  type: 'BGP',
                  vrf: { name: 'vrf1' },
                  destination: { subnet: '10.130.0.0/24' },
                  nextHop: { address: '136.1.1.1' },
                },
                status: 'complete',
                results: {
                  isActive: true,
                  bgp: {
                    type: 'EBGP',
                    metrics: { localPreference: 100, multiExitDiscriminator: 0, weight: 0 },
                    autonomousSystem: { path: [13601] },
                    communities: { extended: ['RT:64512:0'] },
                  },
                },
                errors: [],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
      summary: 'Return a route details live tool job for a device.',
      tags: ['devices', 'liveTools', 'route', 'details'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), jobId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/lookups',
    describeRoute({
      description:
        'Enqueue a job to perform a routing table lookup request for a device. The routing table lookup request fetches a specific set of routes based on filters. Any combination of search filters can be applied. Only Cisco Secure Routers are supported.',
      operationId: 'createDeviceLiveToolsRoutingTableLookup',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    lookupId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the route table lookup request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your routing table lookup request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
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
                                    description:
                                      'The destination IP address to find a longest prefix match route',
                                  }),
                                ),
                                subnet: Type.Optional(
                                  Type.String({
                                    description:
                                      'The destination subnet in CIDR format to find matching routes',
                                  }),
                                ),
                              },
                              { description: 'The destination details to lookup' },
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
                                        Type.String({
                                          description: 'The Network ID of the VPN peer',
                                        }),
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
                              {
                                description: 'Virtual routing and forwarding (VRF) search criteria',
                              },
                            ),
                          ),
                        },
                        { description: 'Routing table lookup request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the routing table lookup request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                lookupId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/routingTable/lookups/1284392014819',
                request: {
                  serial: 'Q234-ABCD-5678',
                  type: 'static',
                  destination: { address: '192.168.0.10', subnet: '192.168.0.0/24' },
                  nextHop: { address: '10.10.0.1' },
                  vpn: { peer: { id: 'N_12345678' } },
                  vrf: { names: ['default'] },
                },
                status: 'scheduled',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
      summary: 'Enqueue a job to perform a routing table lookup request for a device',
      tags: ['devices', 'liveTools', 'routingTable', 'lookups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                      description:
                        'The destination IP address to find a longest prefix match route',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/lookups/:id',
    describeRoute({
      description:
        'Return a routing table live tool lookup job for a device. The response contains the details of the job, including the filters used for the routing table lookup request and the results of the request if the job has completed. Only Cisco Secure Routers are supported.',
      operationId: 'getDeviceLiveToolsRoutingTableLookup',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    lookupId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the route table lookup request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your routing table lookup request.',
                      }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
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
                                    description:
                                      'The destination IP address to find a longest prefix match route',
                                  }),
                                ),
                                subnet: Type.Optional(
                                  Type.String({
                                    description:
                                      'The destination subnet in CIDR format to find matching routes',
                                  }),
                                ),
                              },
                              { description: 'The destination details to lookup' },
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
                                        Type.String({
                                          description: 'The Network ID of the VPN peer',
                                        }),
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
                              {
                                description: 'Virtual routing and forwarding (VRF) search criteria',
                              },
                            ),
                          ),
                        },
                        { description: 'Routing table lookup request parameters' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the routing table lookup request.' },
                      ),
                    ),
                    entries: Type.Optional(
                      Type.Array(
                        Type.Object({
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
                          subnet: Type.Optional(
                            Type.String({ description: 'The subnet of the route in CIDR format' }),
                          ),
                          nextHops: Type.Optional(
                            Type.Array(
                              Type.Object({
                                number: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                                  }),
                                ),
                                address: Type.Optional(
                                  Type.String({ description: 'The IP address of the next hop' }),
                                ),
                                vlan: Type.Optional(
                                  Type.Object(
                                    {
                                      id: Type.Optional(Type.String({ description: 'VLAN ID' })),
                                      name: Type.Optional(
                                        Type.String({ description: 'VLAN name' }),
                                      ),
                                    },
                                    { description: 'The VLAN associated with this next hop' },
                                  ),
                                ),
                                vpn: Type.Optional(
                                  Type.Object(
                                    {
                                      peer: Type.Optional(
                                        Type.Object(
                                          {
                                            id: Type.Optional(
                                              Type.String({
                                                description: 'The Network ID of the VPN peer',
                                              }),
                                            ),
                                            name: Type.Optional(
                                              Type.String({
                                                description: 'The name of the VPN peer',
                                              }),
                                            ),
                                          },
                                          { description: 'The VPN peer details' },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'The VPN peer details, if the next hop is a VPN peer',
                                    },
                                  ),
                                ),
                              }),
                              {
                                description:
                                  'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
                              },
                            ),
                          ),
                          ipVersion: Type.Optional(
                            Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')], {
                              description: "The IP version of the route'",
                            }),
                          ),
                          vrf: Type.Optional(
                            Type.Object(
                              { name: Type.Optional(Type.String({ description: 'VRF name' })) },
                              { description: 'The VRF details for the route' },
                            ),
                          ),
                        }),
                        { description: 'Routing table entries that match the search criteria' },
                      ),
                    ),
                    errors: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'An error message for a failed execution',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                lookupId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/routingTable/lookups/1284392014819',
                request: {
                  serial: 'Q234-ABCD-5678',
                  type: 'static',
                  destination: { address: '192.168.0.10', subnet: '192.168.0.0/24' },
                  nextHop: { address: '10.10.0.1' },
                  vpn: { peer: { id: 'N_12345678' } },
                  vrf: { names: ['default'] },
                },
                status: 'scheduled',
                entries: [
                  {
                    type: 'static',
                    subnet: '192.168.0.0/24',
                    nextHops: [
                      {
                        number: 1,
                        address: '10.10.0.1',
                        vlan: { id: '1', name: 'Data' },
                        vpn: { peer: { id: 'N_12345678', name: 'Branch Office' } },
                      },
                    ],
                    ipVersion: 'ipv4',
                    vrf: { name: 'default' },
                  },
                ],
                errors: ['The device is unreachable'],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
      summary: 'Return a routing table live tool lookup job for a device',
      tags: ['devices', 'liveTools', 'routingTable', 'lookups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/summaries',
    describeRoute({
      description:
        'Enqueue a routing table summary job for a device. The job fetches summary data such as route counts by VRF and protocol. Only Cisco Secure Routers are supported.',
      operationId: 'createDeviceLiveToolsRoutingTableSummary',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    summaryId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the route table summary request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your routing table summary request.',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the routing table summary request.' },
                      ),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                summaryId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/routingTable/summaries/1284392014819',
                status: 'scheduled',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
      summary: 'Enqueue a routing table summary job for a device',
      tags: ['devices', 'liveTools', 'routingTable', 'summaries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/summaries/:id',
    describeRoute({
      description:
        'Return the status and result of a routing table summary job. The result consists of summary data such as route counts by VRF and protocol. Only Cisco Secure Routers are supported.',
      operationId: 'getDeviceLiveToolsRoutingTableSummary',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    summaryId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the route table summary request. Used to check the status of the request.',
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your routing table summary request.',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the routing table summary request.' },
                      ),
                    ),
                    counts: Type.Optional(
                      Type.Object(
                        {
                          total: Type.Optional(
                            Type.Integer({
                              description: 'Total number of routes in the routing table',
                            }),
                          ),
                          byVrf: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the VRF' }),
                                ),
                                byProtocol: Type.Optional(
                                  Type.Object(
                                    {
                                      ipv4: Type.Optional(
                                        Type.Object(
                                          {
                                            total: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'The total IPv4 route count in the VRF',
                                              }),
                                            ),
                                          },
                                          { description: 'The IPv4 counts in the VRF' },
                                        ),
                                      ),
                                      ipv6: Type.Optional(
                                        Type.Object(
                                          {
                                            total: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'The total IPv6 route count in the VRF',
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
                    errors: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'An error message for a failed execution',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                summaryId: '1284392014819',
                url: '/devices/Q234-ABCD-5678/liveTools/routingTable/summaries/1284392014819',
                status: 'scheduled',
                counts: {
                  total: 150,
                  byVrf: [
                    { name: 'default', byProtocol: { ipv4: { total: 100 }, ipv6: { total: 50 } } },
                  ],
                },
                errors: ['The device is unreachable'],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
      summary: 'Return the status and result of a routing table summary job',
      tags: ['devices', 'liveTools', 'routingTable', 'summaries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/throughputTest',
    describeRoute({
      description:
        'Enqueue a job to test a device throughput, the test will run for 10 secs to test throughput. This endpoint has a rate limit of one request every five seconds per device.',
      operationId: 'createDeviceLiveToolsThroughputTest',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    throughputTestId: Type.Optional(
                      Type.String({ description: 'ID of throughput test job' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your throughput test request',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the throughput test request' },
                      ),
                    ),
                    result: Type.Optional(
                      Type.Object(
                        {
                          speeds: Type.Optional(
                            Type.Object(
                              {
                                downstream: Type.Optional(
                                  Type.Number({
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
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'The parameters of the throughput test request' },
                      ),
                    ),
                    error: Type.Optional(Type.String({ description: 'Description of the error.' })),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                throughputTestId: '123',
                url: '/devices/QXXX-YYYY-ZZZZ/liveTools/throughputTest/123',
                status: 'complete',
                result: { speeds: { downstream: 123.456789 } },
                request: { serial: 'Q234-ABCD-5678' },
                error: 'error description',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary:
        'Enqueue a job to test a device throughput, the test will run for 10 secs to test throughput',
      tags: ['devices', 'liveTools', 'throughputTest'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/throughputTest/:throughputTestId',
    describeRoute({
      description: 'Return a throughput test job',
      operationId: 'getDeviceLiveToolsThroughputTest',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    throughputTestId: Type.Optional(
                      Type.String({ description: 'ID of throughput test job' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'GET this url to check the status of your throughput test request',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the throughput test request' },
                      ),
                    ),
                    result: Type.Optional(
                      Type.Object(
                        {
                          speeds: Type.Optional(
                            Type.Object(
                              {
                                downstream: Type.Optional(
                                  Type.Number({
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
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'The parameters of the throughput test request' },
                      ),
                    ),
                    error: Type.Optional(Type.String({ description: 'Description of the error.' })),
                  }),
                ),
              ),
              example: {
                throughputTestId: '123',
                url: '/devices/QXXX-YYYY-ZZZZ/liveTools/throughputTest/123',
                status: 'complete',
                result: { speeds: { downstream: 123.456789 } },
                request: { serial: 'Q234-ABCD-5678' },
                error: 'error description',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:read'] }],
      summary: 'Return a throughput test job',
      tags: ['devices', 'liveTools', 'throughputTest'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), throughputTestId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/wakeOnLan',
    describeRoute({
      description:
        'Enqueue a job to send a Wake-on-LAN packet from the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsWakeOnLan',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    wakeOnLanId: Type.Optional(
                      Type.String({ description: 'ID of the Wake-on-LAN job' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your ping request',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the Wake-on-LAN request' },
                      ),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          vlanId: Type.Optional(
                            Type.Integer({ description: "The target's VLAN (1 to 4094)" }),
                          ),
                          mac: Type.Optional(
                            Type.String({ description: "The target's MAC address" }),
                          ),
                        },
                        { description: 'The parameters of the Wake-on-LAN request' },
                      ),
                    ),
                    error: Type.Optional(
                      Type.String({ description: 'An error message for a failed execution' }),
                    ),
                    callback: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({ description: 'The status of the callback' }),
                          ),
                        },
                        { description: 'Information for callback used to send back results' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                wakeOnLanId: '123',
                url: '/devices/QXXX-YYYY-ZZZZ/liveTools/wakeOnLan/1738',
                status: 'complete',
                request: { serial: 'Q234-ABCD-5678', vlanId: 12, mac: '00:11:22:33:44:55' },
                error: 'The device is unreachable.',
                callback: {
                  id: '1284392014819',
                  url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                  status: 'new',
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary: 'Enqueue a job to send a Wake-on-LAN packet from the device',
      tags: ['devices', 'liveTools', 'wakeOnLan'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/wakeOnLan/:wakeOnLanId',
    describeRoute({
      description: 'Return a Wake-on-LAN job',
      operationId: 'getDeviceLiveToolsWakeOnLan',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    wakeOnLanId: Type.Optional(
                      Type.String({ description: 'ID of the Wake-on-LAN job' }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description: 'GET this url to check the status of your ping request',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('complete'),
                          Type.Literal('failed'),
                          Type.Literal('new'),
                          Type.Literal('ready'),
                          Type.Literal('running'),
                          Type.Literal('scheduled'),
                        ],
                        { description: 'Status of the Wake-on-LAN request' },
                      ),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                          vlanId: Type.Optional(
                            Type.Integer({ description: "The target's VLAN (1 to 4094)" }),
                          ),
                          mac: Type.Optional(
                            Type.String({ description: "The target's MAC address" }),
                          ),
                        },
                        { description: 'The parameters of the Wake-on-LAN request' },
                      ),
                    ),
                    error: Type.Optional(
                      Type.String({ description: 'An error message for a failed execution' }),
                    ),
                  }),
                ),
              ),
              example: {
                wakeOnLanId: '123',
                url: '/devices/QXXX-YYYY-ZZZZ/liveTools/wakeOnLan/1738',
                status: 'complete',
                request: { serial: 'Q234-ABCD-5678', vlanId: 12, mac: '00:11:22:33:44:55' },
                error: 'The device is unreachable.',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:read'] }],
      summary: 'Return a Wake-on-LAN job',
      tags: ['devices', 'liveTools', 'wakeOnLan'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), wakeOnLanId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/lldpCdp',
    describeRoute({
      description: 'List LLDP and CDP information for a device',
      operationId: 'getDeviceLldpCdp',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sourceMac: Type.Optional(Type.String({ description: 'Source MAC address' })),
                    ports: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Object(
                          {
                            lldp: Type.Optional(
                              Type.Object(
                                {
                                  systemName: Type.Optional(
                                    Type.String({ description: 'Device system name' }),
                                  ),
                                  systemDescription: Type.Optional(
                                    Type.String({ description: 'Device system description' }),
                                  ),
                                  portId: Type.Optional(
                                    Type.String({ description: 'ID for the port' }),
                                  ),
                                  chassisId: Type.Optional(
                                    Type.String({ description: 'Chassis ID' }),
                                  ),
                                  managementVlan: Type.Optional(
                                    Type.Integer({ description: 'Management VLAN' }),
                                  ),
                                  portVlan: Type.Optional(
                                    Type.Integer({ description: 'Port VLAN' }),
                                  ),
                                  managementAddress: Type.Optional(
                                    Type.String({ description: 'Management IP address' }),
                                  ),
                                  portDescription: Type.Optional(
                                    Type.String({ description: 'Port description' }),
                                  ),
                                  systemCapabilities: Type.Optional(
                                    Type.String({ description: 'System capabilities' }),
                                  ),
                                  sourcePort: Type.Optional(
                                    Type.String({ description: 'Source port' }),
                                  ),
                                },
                                { description: 'lldp information' },
                              ),
                            ),
                            cdp: Type.Optional(
                              Type.Object(
                                {
                                  platform: Type.Optional(Type.String({ description: 'Platform' })),
                                  deviceId: Type.Optional(
                                    Type.String({ description: 'ID for the device' }),
                                  ),
                                  model: Type.Optional(
                                    Type.String({ description: 'Model for the device' }),
                                  ),
                                  version: Type.Optional(
                                    Type.String({ description: 'Version for the device' }),
                                  ),
                                  portId: Type.Optional(
                                    Type.String({ description: 'ID for the port' }),
                                  ),
                                  nativeVlan: Type.Optional(
                                    Type.Integer({ description: 'Native VLAN' }),
                                  ),
                                  vtpManagementDomain: Type.Optional(
                                    Type.String({ description: 'VTP management domain' }),
                                  ),
                                  capabilities: Type.Optional(
                                    Type.String({ description: 'Capabilities' }),
                                  ),
                                  address: Type.Optional(
                                    Type.String({ description: 'Management IP address' }),
                                  ),
                                  sourcePort: Type.Optional(
                                    Type.String({ description: 'Source port' }),
                                  ),
                                },
                                { description: 'cdp information' },
                              ),
                            ),
                            deviceMac: Type.Optional(
                              Type.String({ description: 'MAC address for the device' }),
                            ),
                            device: Type.Optional(
                              Type.Object(
                                {
                                  url: Type.Optional(
                                    Type.String({ description: 'Dashboard Url for the device' }),
                                  ),
                                },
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
                ),
              ),
              example: {
                sourceMac: '00:11:22:33:44:55',
                ports: {
                  '22': {
                    lldp: {
                      systemName: 'Meraki MS350-24X - Phineas',
                      systemDescription: 'Meraki MX64 Cloud Managed Router',
                      portId: '11',
                      chassisId: '88:15:44:c8:5d:58',
                      managementVlan: 60,
                      portVlan: 500,
                      managementAddress: '192.168.1.128',
                      portDescription: '12',
                      systemCapabilities: 'S-VLAN Component of a VLAN Bridge',
                      sourcePort: '12',
                    },
                    cdp: {
                      platform: 'MS350-24X',
                      deviceId: 'e0553d8cdf53',
                      model: 'cisco C9300-24P',
                      version:
                        'Catalyst L3 Switch Software (CAT9K_IOSXE), Experimental Version 17.6.20210422:140402',
                      portId: 'Port 10',
                      nativeVlan: 1,
                      vtpManagementDomain: 'cisco',
                      capabilities: 'Switch',
                      address: '192.168.1.128',
                      sourcePort: '9',
                    },
                    deviceMac: '00:11:22:33:44:55',
                    device: {
                      url: 'https://dashboard.meraki.com/Wireless-Testing/n/scPLfd/manage/nodes/new_list/194114551275232',
                    },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary: 'List LLDP and CDP information for a device',
      tags: ['devices', 'monitor', 'lldpCdp'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/lossAndLatencyHistory',
    describeRoute({
      description:
        'Get the uplink loss percentage and latency in milliseconds, and goodput in kilobits per second for MX, MG and Z devices.',
      operationId: 'getDeviceLossAndLatencyHistory',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      startTime: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Start time of the sample',
                        }),
                      ),
                      endTime: Type.Optional(
                        Type.String({ format: 'date-time', description: 'End time of the sample' }),
                      ),
                      lossPercent: Type.Optional(
                        Type.Number({ description: 'Percentage of packets lost' }),
                      ),
                      latencyMs: Type.Optional(
                        Type.Number({ description: 'Latency in milliseconds' }),
                      ),
                      goodput: Type.Optional(
                        Type.Integer({
                          description: 'Number of useful information bits delivered',
                        }),
                      ),
                      jitter: Type.Optional(
                        Type.Number({ description: 'Jitter, in milliseconds' }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  startTime: '2018-10-09T22:18:27Z',
                  endTime: '2018-10-09T22:19:27Z',
                  lossPercent: 5.23,
                  latencyMs: 324.12,
                  goodput: 1493,
                  jitter: 11.2,
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      summary:
        'Get the uplink loss percentage and latency in milliseconds, and goodput in kilobits per second for MX, MG and Z devices.',
      tags: ['devices', 'monitor', 'uplinks', 'lossAndLatencyHistory'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/managementInterface',
    describeRoute({
      description: 'Return the management interface settings for a device',
      operationId: 'getDeviceManagementInterface',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ddnsHostnames: Type.Optional(
                      Type.Object(
                        {
                          activeDdnsHostname: Type.Optional(
                            Type.String({ description: 'Active dynamic DNS hostname.' }),
                          ),
                          ddnsHostnameWan1: Type.Optional(
                            Type.String({ description: 'WAN 1 dynamic DNS hostname.' }),
                          ),
                          ddnsHostnameWan2: Type.Optional(
                            Type.String({ description: 'WAN 2 dynamic DNS hostname.' }),
                          ),
                        },
                        { description: 'Dynamic DNS hostnames.' },
                      ),
                    ),
                    wan1: Type.Optional(
                      Type.Object(
                        {
                          wanEnabled: Type.Optional(
                            Type.String({
                              description:
                                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                            }),
                          ),
                          usingStaticIp: Type.Optional(
                            Type.Boolean({
                              description:
                                'Configure the interface to have static IP settings or use DHCP.',
                            }),
                          ),
                          staticIp: Type.Optional(
                            Type.String({
                              description: 'The IP the device should use on the WAN.',
                            }),
                          ),
                          staticSubnetMask: Type.Optional(
                            Type.String({ description: 'The subnet mask for the WAN.' }),
                          ),
                          staticGatewayIp: Type.Optional(
                            Type.String({ description: 'The IP of the gateway on the WAN.' }),
                          ),
                          staticDns: Type.Optional(
                            Type.Array(Type.String(), { description: 'Up to two DNS IPs.' }),
                          ),
                          vlan: Type.Optional(
                            Type.Integer({
                              description:
                                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                            }),
                          ),
                          vrf: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  name: Type.Optional(
                                    Type.Union([
                                      Type.String({ description: 'The name of the VRF.' }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                                },
                              ),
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
                            Type.String({
                              description:
                                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                            }),
                          ),
                          usingStaticIp: Type.Optional(
                            Type.Boolean({
                              description:
                                'Configure the interface to have static IP settings or use DHCP.',
                            }),
                          ),
                          staticIp: Type.Optional(
                            Type.String({
                              description: 'The IP the device should use on the WAN.',
                            }),
                          ),
                          staticSubnetMask: Type.Optional(
                            Type.String({ description: 'The subnet mask for the WAN.' }),
                          ),
                          staticGatewayIp: Type.Optional(
                            Type.String({ description: 'The IP of the gateway on the WAN.' }),
                          ),
                          staticDns: Type.Optional(
                            Type.Array(Type.String(), { description: 'Up to two DNS IPs.' }),
                          ),
                          vlan: Type.Optional(
                            Type.Integer({
                              description:
                                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                            }),
                          ),
                          vrf: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  name: Type.Optional(
                                    Type.Union([
                                      Type.String({ description: 'The name of the VRF.' }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                        },
                        { description: 'WAN 2 settings (only for MX devices)' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                ddnsHostnames: {
                  activeDdnsHostname: 'mx1-sample.dynamic-m.com',
                  ddnsHostnameWan1: 'mx1-sample-1.dynamic-m.com',
                  ddnsHostnameWan2: 'mx1-sample-2.dynamic-m.com',
                },
                wan1: {
                  wanEnabled: 'not configured',
                  usingStaticIp: true,
                  staticIp: '1.2.3.4',
                  staticSubnetMask: '255.255.255.0',
                  staticGatewayIp: '1.2.3.1',
                  staticDns: ['1.2.3.2', '1.2.3.3'],
                  vlan: 7,
                  vrf: { name: 'Mgmt-vrf' },
                },
                wan2: {
                  wanEnabled: 'enabled',
                  usingStaticIp: false,
                  staticIp: '1.2.3.4',
                  staticSubnetMask: '255.255.255.0',
                  staticGatewayIp: '1.2.3.1',
                  staticDns: ['1.2.3.2', '1.2.3.3'],
                  vlan: 2,
                  vrf: { name: 'Mgmt-vrf' },
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:read'] }],
      summary: 'Return the management interface settings for a device',
      tags: ['devices', 'configure', 'managementInterface'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/managementInterface',
    describeRoute({
      description: 'Update the management interface settings for a device',
      operationId: 'updateDeviceManagementInterface',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ddnsHostnames: Type.Optional(
                      Type.Object(
                        {
                          activeDdnsHostname: Type.Optional(
                            Type.String({ description: 'Active dynamic DNS hostname.' }),
                          ),
                          ddnsHostnameWan1: Type.Optional(
                            Type.String({ description: 'WAN 1 dynamic DNS hostname.' }),
                          ),
                          ddnsHostnameWan2: Type.Optional(
                            Type.String({ description: 'WAN 2 dynamic DNS hostname.' }),
                          ),
                        },
                        { description: 'Dynamic DNS hostnames.' },
                      ),
                    ),
                    wan1: Type.Optional(
                      Type.Object(
                        {
                          wanEnabled: Type.Optional(
                            Type.String({
                              description:
                                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                            }),
                          ),
                          usingStaticIp: Type.Optional(
                            Type.Boolean({
                              description:
                                'Configure the interface to have static IP settings or use DHCP.',
                            }),
                          ),
                          staticIp: Type.Optional(
                            Type.String({
                              description: 'The IP the device should use on the WAN.',
                            }),
                          ),
                          staticSubnetMask: Type.Optional(
                            Type.String({ description: 'The subnet mask for the WAN.' }),
                          ),
                          staticGatewayIp: Type.Optional(
                            Type.String({ description: 'The IP of the gateway on the WAN.' }),
                          ),
                          staticDns: Type.Optional(
                            Type.Array(Type.String(), { description: 'Up to two DNS IPs.' }),
                          ),
                          vlan: Type.Optional(
                            Type.Integer({
                              description:
                                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                            }),
                          ),
                          vrf: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  name: Type.Optional(
                                    Type.Union([
                                      Type.String({ description: 'The name of the VRF.' }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                                },
                              ),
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
                            Type.String({
                              description:
                                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                            }),
                          ),
                          usingStaticIp: Type.Optional(
                            Type.Boolean({
                              description:
                                'Configure the interface to have static IP settings or use DHCP.',
                            }),
                          ),
                          staticIp: Type.Optional(
                            Type.String({
                              description: 'The IP the device should use on the WAN.',
                            }),
                          ),
                          staticSubnetMask: Type.Optional(
                            Type.String({ description: 'The subnet mask for the WAN.' }),
                          ),
                          staticGatewayIp: Type.Optional(
                            Type.String({ description: 'The IP of the gateway on the WAN.' }),
                          ),
                          staticDns: Type.Optional(
                            Type.Array(Type.String(), { description: 'Up to two DNS IPs.' }),
                          ),
                          vlan: Type.Optional(
                            Type.Integer({
                              description:
                                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                            }),
                          ),
                          vrf: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  name: Type.Optional(
                                    Type.Union([
                                      Type.String({ description: 'The name of the VRF.' }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                        },
                        { description: 'WAN 2 settings (only for MX devices)' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                ddnsHostnames: {
                  activeDdnsHostname: 'mx1-sample.dynamic-m.com',
                  ddnsHostnameWan1: 'mx1-sample-1.dynamic-m.com',
                  ddnsHostnameWan2: 'mx1-sample-2.dynamic-m.com',
                },
                wan1: {
                  wanEnabled: 'not configured',
                  usingStaticIp: true,
                  staticIp: '1.2.3.4',
                  staticSubnetMask: '255.255.255.0',
                  staticGatewayIp: '1.2.3.1',
                  staticDns: ['1.2.3.2', '1.2.3.3'],
                  vlan: 7,
                  vrf: { name: 'Mgmt-vrf' },
                },
                wan2: {
                  wanEnabled: 'enabled',
                  usingStaticIp: false,
                  staticIp: '1.2.3.4',
                  staticSubnetMask: '255.255.255.0',
                  staticGatewayIp: '1.2.3.1',
                  staticDns: ['1.2.3.2', '1.2.3.3'],
                  vlan: 2,
                  vrf: { name: 'Mgmt-vrf' },
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary: 'Update the management interface settings for a device',
      tags: ['devices', 'configure', 'managementInterface'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                      description:
                        'Configure the interface to have static IP settings or use DHCP.',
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
                      description:
                        'Configure the interface to have static IP settings or use DHCP.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/reboot',
    describeRoute({
      description:
        'Reboot a device. This endpoint has a sustained rate limit of one request every 60 seconds.',
      operationId: 'rebootDevice',
      responses: {
        '202': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(
                      Type.Boolean({ description: 'Shows the success of the reboot' }),
                    ),
                  }),
                ),
              ),
              example: { success: true },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
      summary: 'Reboot a device',
      tags: ['devices', 'liveTools'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands',
    describeRoute({
      description: 'Returns a historical log of all commands',
      operationId: 'getDeviceSensorCommands',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      commandId: Type.Optional(
                        Type.String({
                          description: 'ID to check the status of the command request',
                        }),
                      ),
                      createdAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Time when the command was triggered',
                        }),
                      ),
                      completedAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Time when the command was completed',
                        }),
                      ),
                      createdBy: Type.Optional(
                        Type.Object(
                          {
                            adminId: Type.Optional(Type.String({ description: 'ID of the admin' })),
                            name: Type.Optional(Type.String({ description: 'Name of the admin' })),
                            email: Type.Optional(
                              Type.String({ description: 'Email of the admin' }),
                            ),
                          },
                          { description: 'Information about the admin who triggered the command' },
                        ),
                      ),
                      operation: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('cycleDownstreamPower'),
                            Type.Literal('disableDownstreamPower'),
                            Type.Literal('enableDownstreamPower'),
                            Type.Literal('refreshData'),
                          ],
                          { description: 'Operation run on the sensor' },
                        ),
                      ),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('completed'),
                            Type.Literal('failed'),
                            Type.Literal('in_progress'),
                            Type.Literal('pending'),
                          ],
                          { description: 'Status of the command request' },
                        ),
                      ),
                      errors: Type.Optional(
                        Type.Array(Type.String(), { description: 'Array of errors if failed' }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  commandId: '1284392014819',
                  createdAt: '2018-02-11T00:00:00Z',
                  completedAt: '2018-05-12T00:00:00Z',
                  createdBy: { adminId: '212406', name: 'Miles Meraki', email: 'miles@meraki.com' },
                  operation: 'disableDownstreamPower',
                  status: 'completed',
                  errors: [],
                },
              ],
            },
          },
          headers: {
            Link: {
              schema: { type: 'string' },
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
            },
          },
        },
      },
      security: [{ oauth2: ['sensor:config:read'] }],
      summary: 'Returns a historical log of all commands',
      tags: ['sensor', 'configure', 'commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/sensor/commands',
    describeRoute({
      description: 'Sends a command to a sensor',
      operationId: 'createDeviceSensorCommand',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    commandId: Type.Optional(
                      Type.String({ description: 'ID to check the status of the command request' }),
                    ),
                    createdAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Time when the command was triggered',
                      }),
                    ),
                    completedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Time when the command was completed',
                      }),
                    ),
                    createdBy: Type.Optional(
                      Type.Object(
                        {
                          adminId: Type.Optional(Type.String({ description: 'ID of the admin' })),
                          name: Type.Optional(Type.String({ description: 'Name of the admin' })),
                          email: Type.Optional(Type.String({ description: 'Email of the admin' })),
                        },
                        { description: 'Information about the admin who triggered the command' },
                      ),
                    ),
                    operation: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('cycleDownstreamPower'),
                          Type.Literal('disableDownstreamPower'),
                          Type.Literal('enableDownstreamPower'),
                          Type.Literal('refreshData'),
                        ],
                        { description: 'Operation run on the sensor' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('completed'),
                          Type.Literal('failed'),
                          Type.Literal('in_progress'),
                          Type.Literal('pending'),
                        ],
                        { description: 'Status of the command request' },
                      ),
                    ),
                    errors: Type.Optional(
                      Type.Array(Type.String(), { description: 'Array of errors if failed' }),
                    ),
                  }),
                ),
              ),
              example: {
                commandId: '1284392014819',
                createdAt: '2018-02-11T00:00:00Z',
                completedAt: '2018-05-12T00:00:00Z',
                createdBy: { adminId: '212406', name: 'Miles Meraki', email: 'miles@meraki.com' },
                operation: 'disableDownstreamPower',
                status: 'completed',
                errors: [],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sensor:config:write'] }],
      summary: 'Sends a command to a sensor',
      tags: ['sensor', 'configure', 'commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands/:commandId',
    describeRoute({
      description: "Returns information about the command's execution, including the status",
      operationId: 'getDeviceSensorCommand',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    commandId: Type.Optional(
                      Type.String({ description: 'ID to check the status of the command request' }),
                    ),
                    createdAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Time when the command was triggered',
                      }),
                    ),
                    completedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Time when the command was completed',
                      }),
                    ),
                    createdBy: Type.Optional(
                      Type.Object(
                        {
                          adminId: Type.Optional(Type.String({ description: 'ID of the admin' })),
                          name: Type.Optional(Type.String({ description: 'Name of the admin' })),
                          email: Type.Optional(Type.String({ description: 'Email of the admin' })),
                        },
                        { description: 'Information about the admin who triggered the command' },
                      ),
                    ),
                    operation: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('cycleDownstreamPower'),
                          Type.Literal('disableDownstreamPower'),
                          Type.Literal('enableDownstreamPower'),
                          Type.Literal('refreshData'),
                        ],
                        { description: 'Operation run on the sensor' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('completed'),
                          Type.Literal('failed'),
                          Type.Literal('in_progress'),
                          Type.Literal('pending'),
                        ],
                        { description: 'Status of the command request' },
                      ),
                    ),
                    errors: Type.Optional(
                      Type.Array(Type.String(), { description: 'Array of errors if failed' }),
                    ),
                  }),
                ),
              ),
              example: {
                commandId: '1284392014819',
                createdAt: '2018-02-11T00:00:00Z',
                completedAt: '2018-05-12T00:00:00Z',
                createdBy: { adminId: '212406', name: 'Miles Meraki', email: 'miles@meraki.com' },
                operation: 'disableDownstreamPower',
                status: 'completed',
                errors: [],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sensor:config:read'] }],
      summary: "Returns information about the command's execution, including the status",
      tags: ['sensor', 'configure', 'commands'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), commandId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/relationships',
    describeRoute({
      description: 'List the sensor roles for a given sensor or camera device.',
      operationId: 'getDeviceSensorRelationships',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    livestream: Type.Optional(
                      Type.Object(
                        {
                          relatedDevices: Type.Optional(
                            Type.Array(
                              Type.Object({
                                serial: Type.Optional(
                                  Type.String({ description: 'The serial of the related device' }),
                                ),
                                productType: Type.Optional(
                                  Type.Union([Type.Literal('camera'), Type.Literal('sensor')], {
                                    description: 'The product type of the related device',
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
                ),
              ),
              example: {
                livestream: {
                  relatedDevices: [{ serial: 'Q234-ABCD-5678', productType: 'camera' }],
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sensor:config:read'] }],
      summary: 'List the sensor roles for a given sensor or camera device.',
      tags: ['sensor', 'configure', 'relationships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/sensor/relationships',
    describeRoute({
      description: 'Assign one or more sensor roles to a given sensor or camera device.',
      operationId: 'updateDeviceSensorRelationships',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    livestream: Type.Optional(
                      Type.Object(
                        {
                          relatedDevices: Type.Optional(
                            Type.Array(
                              Type.Object({
                                serial: Type.Optional(
                                  Type.String({ description: 'The serial of the related device' }),
                                ),
                                productType: Type.Optional(
                                  Type.Union([Type.Literal('camera'), Type.Literal('sensor')], {
                                    description: 'The product type of the related device',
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
                ),
              ),
              example: {
                livestream: {
                  relatedDevices: [{ serial: 'Q234-ABCD-5678', productType: 'camera' }],
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sensor:config:write'] }],
      summary: 'Assign one or more sensor roles to a given sensor or camera device.',
      tags: ['sensor', 'configure', 'relationships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports',
    describeRoute({
      description: 'List the switch ports for a switch',
      operationId: 'getDeviceSwitchPorts',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      portId: Type.Optional(
                        Type.String({ description: 'The identifier of the switch port.' }),
                      ),
                      name: Type.Optional(
                        Type.String({
                          description:
                            'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
                        }),
                      ),
                      tags: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'The list of tags of the switch port.',
                        }),
                      ),
                      enabled: Type.Optional(
                        Type.Boolean({ description: 'The status of the switch port.' }),
                      ),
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
                        Type.Integer({
                          description:
                            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                        }),
                      ),
                      voiceVlan: Type.Optional(
                        Type.Integer({
                          description:
                            'The voice VLAN of the switch port. Only applicable to access ports.',
                        }),
                      ),
                      allowedVlans: Type.Optional(
                        Type.String({
                          description:
                            'The VLANs allowed on the switch port. Only applicable to trunk ports.',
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
                        Type.Boolean({
                          description: 'The state of STP PortFast Trunk on the switch port.',
                        }),
                      ),
                      linkNegotiation: Type.Optional(
                        Type.String({ description: 'The link speed for the switch port.' }),
                      ),
                      linkNegotiationCapabilities: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'Available link speeds for the switch port.',
                        }),
                      ),
                      portScheduleId: Type.Optional(
                        Type.String({
                          description:
                            'The ID of the port schedule. A value of null will clear the port schedule.',
                        }),
                      ),
                      schedule: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Optional(
                              Type.String({ description: 'The ID of the port schedule.' }),
                            ),
                            name: Type.Optional(
                              Type.String({ description: 'The name of the port schedule.' }),
                            ),
                          },
                          { description: 'The port schedule data.' },
                        ),
                      ),
                      udld: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Alert only'),
                            Type.Literal('Disabled'),
                            Type.Literal('Enforce'),
                            Type.Literal('N/A'),
                          ],
                          {
                            description:
                              'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
                          },
                        ),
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
                        Type.Integer({
                          description:
                            "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
                        }),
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
                        Type.Boolean({
                          description: 'The storm control status of the switch port.',
                        }),
                      ),
                      adaptivePolicyGroupId: Type.Optional(
                        Type.String({
                          description:
                            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                        }),
                      ),
                      adaptivePolicyGroup: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Optional(
                              Type.String({ description: 'The ID of the adaptive policy group.' }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                description: 'The name of the adaptive policy group.',
                              }),
                            ),
                          },
                          { description: 'The adaptive policy group data of the port.' },
                        ),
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
                              Type.String({
                                description:
                                  "When enabled, the ID of the port profile used to override the port's configuration.",
                              }),
                            ),
                            iname: Type.Optional(
                              Type.String({
                                description: 'When enabled, the IName of the profile.',
                              }),
                            ),
                          },
                          { description: 'Profile attributes' },
                        ),
                      ),
                      module: Type.Optional(
                        Type.Object(
                          {
                            model: Type.Optional(
                              Type.String({ description: 'The model of the expansion module.' }),
                            ),
                            serial: Type.Optional(
                              Type.String({ description: 'The serial of the module.' }),
                            ),
                            slot: Type.Optional(
                              Type.Integer({ description: 'The slot number of the module.' }),
                            ),
                          },
                          { description: 'Expansion module' },
                        ),
                      ),
                      mirror: Type.Optional(
                        Type.Object(
                          {
                            mode: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Destination port'),
                                  Type.Literal('Not mirroring traffic'),
                                  Type.Literal('Source port'),
                                ],
                                {
                                  description:
                                    "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                                },
                              ),
                            ),
                          },
                          { description: 'Port mirror' },
                        ),
                      ),
                      dot3az: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({
                                description:
                                  'The Energy Efficient Ethernet status of the switch port.',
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
                              Type.Boolean({
                                description: 'Whether the high-speed logical port is enabled.',
                              }),
                            ),
                          },
                          {
                            description:
                              'High speed port enablement settings for a high-speed logical port.',
                          },
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  portId: '1',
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
                  linkNegotiationCapabilities: ['Auto negotiate', '1 Gigabit full duplex (auto)'],
                  portScheduleId: '1234',
                  schedule: { id: '1234', name: 'Port Schedule' },
                  udld: 'Alert only',
                  accessPolicyType: 'Sticky MAC allow list',
                  accessPolicyNumber: 2,
                  macAllowList: ['34:56:fe:ce:8e:a0', '34:56:fe:ce:8e:a1'],
                  macWhitelistLimit: 10,
                  stickyMacAllowList: ['34:56:fe:ce:8e:b0', '34:56:fe:ce:8e:b1'],
                  stickyMacAllowListLimit: 5,
                  stormControlEnabled: true,
                  adaptivePolicyGroupId: '123',
                  adaptivePolicyGroup: { id: '123', name: 'Adaptive Policy Group' },
                  peerSgtCapable: false,
                  flexibleStackingEnabled: true,
                  daiTrusted: false,
                  profile: { enabled: false, id: '1284392014819', iname: 'iname' },
                  module: { model: 'MA-MOD-4X10G', serial: '3_MA-MOD-4X10G', slot: 1 },
                  mirror: { mode: 'Not mirroring traffic' },
                  dot3az: { enabled: false },
                  highSpeed: { enabled: false },
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:read'] }],
      summary: 'List the switch ports for a switch',
      tags: ['switch', 'configure', 'ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    describeRoute({
      deprecated: true,
      description:
        'Cycle a set of switch ports on non-Catalyst MS devices. For Catalyst support, use /devices/{serial}/liveTools/ports/cycle, which supports all switch product families.',
      operationId: 'cycleDeviceSwitchPorts',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ports: Type.Optional(
                      Type.Array(Type.String(), { description: 'List of switch ports' }),
                    ),
                  }),
                ),
              ),
              example: {
                ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Cycle a set of switch ports on non-Catalyst MS devices',
      tags: ['switch', 'liveTools', 'ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { ports: Type.Array(Type.String(), { description: 'List of switch ports' }) },
          {
            examples: [
              { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses',
    describeRoute({
      description: 'Return the status for all the ports of a switch',
      operationId: 'getDeviceSwitchPortsStatuses',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      portId: Type.Optional(
                        Type.String({
                          description:
                            'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
                        }),
                      ),
                      enabled: Type.Optional(
                        Type.Boolean({
                          description: 'Whether the port is configured to be enabled.',
                        }),
                      ),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Connected'),
                            Type.Literal('Disabled'),
                            Type.Literal('Disconnected'),
                          ],
                          { description: 'The current connection status of the port.' },
                        ),
                      ),
                      isUplink: Type.Optional(
                        Type.Boolean({ description: "Whether the port is the switch's uplink." }),
                      ),
                      errors: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'All errors present on the port.',
                        }),
                      ),
                      warnings: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'All warnings present on the port.',
                        }),
                      ),
                      speed: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(''),
                            Type.Literal('1 Gbps'),
                            Type.Literal('10 Gbps'),
                            Type.Literal('10 Mbps'),
                            Type.Literal('100 Gbps'),
                            Type.Literal('100 Mbps'),
                            Type.Literal('2.5 Gbps'),
                            Type.Literal('20 Gbps'),
                            Type.Literal('25 Gbps'),
                            Type.Literal('40 Gbps'),
                            Type.Literal('400 Gbps'),
                            Type.Literal('5 Gbps'),
                            Type.Literal('50 Gbps'),
                          ],
                          {
                            description:
                              'The current data transfer rate which the port is operating at.',
                          },
                        ),
                      ),
                      duplex: Type.Optional(
                        Type.Union([Type.Literal(''), Type.Literal('full'), Type.Literal('half')], {
                          description: 'The current duplex of a connected port.',
                        }),
                      ),
                      spanningTree: Type.Optional(
                        Type.Object(
                          {
                            statuses: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  'The current Spanning Tree Protocol statuses of the port.',
                              }),
                            ),
                          },
                          {
                            description:
                              'The Spanning Tree Protocol (STP) information of the connected device.',
                          },
                        ),
                      ),
                      poe: Type.Optional(
                        Type.Object(
                          {
                            isAllocated: Type.Optional(
                              Type.Boolean({ description: 'Whether the port is drawing power' }),
                            ),
                          },
                          { description: 'PoE status of the port.' },
                        ),
                      ),
                      usageInKb: Type.Optional(
                        Type.Object(
                          {
                            total: Type.Optional(
                              Type.Integer({
                                description:
                                  'The total amount of data sent and received (in kilobytes).',
                              }),
                            ),
                            sent: Type.Optional(
                              Type.Integer({
                                description: 'The amount of data sent (in kilobytes).',
                              }),
                            ),
                            recv: Type.Optional(
                              Type.Integer({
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
                      cdp: Type.Optional(
                        Type.Object(
                          {
                            systemName: Type.Optional(
                              Type.String({ description: 'The system name.' }),
                            ),
                            platform: Type.Optional(
                              Type.String({
                                description: 'Identifies the hardware platform of the device.',
                              }),
                            ),
                            deviceId: Type.Optional(
                              Type.String({ description: 'Identifies the device name.' }),
                            ),
                            portId: Type.Optional(
                              Type.String({
                                description:
                                  'Identifies the port from which the CDP packet was sent.',
                              }),
                            ),
                            nativeVlan: Type.Optional(
                              Type.Integer({
                                description:
                                  'Indicates, per interface, the assumed VLAN for untagged packets on the interface.',
                              }),
                            ),
                            address: Type.Optional(
                              Type.String({
                                description:
                                  'Contains network addresses of both receiving and sending devices.',
                              }),
                            ),
                            managementAddress: Type.Optional(
                              Type.String({ description: "The device's management IP." }),
                            ),
                            version: Type.Optional(
                              Type.String({
                                description: 'Contains the device software release information.',
                              }),
                            ),
                            vtpManagementDomain: Type.Optional(
                              Type.String({
                                description:
                                  'Advertises the configured VLAN Trunking Protocl (VTP)-management-domain name of the system.',
                              }),
                            ),
                            capabilities: Type.Optional(
                              Type.String({
                                description:
                                  'Identifies the device type, which indicates the functional capabilities of the device.',
                              }),
                            ),
                          },
                          {
                            description:
                              'The Cisco Discovery Protocol (CDP) information of the connected device.',
                          },
                        ),
                      ),
                      lldp: Type.Optional(
                        Type.Object(
                          {
                            systemName: Type.Optional(
                              Type.String({ description: "The device's system name." }),
                            ),
                            systemDescription: Type.Optional(
                              Type.String({ description: "The device's system description." }),
                            ),
                            chassisId: Type.Optional(
                              Type.String({ description: "The device's chassis ID." }),
                            ),
                            portId: Type.Optional(
                              Type.String({
                                description:
                                  'Identifies the port from which the LLDP packet was sent',
                              }),
                            ),
                            managementVlan: Type.Optional(
                              Type.Integer({ description: "The device's management VLAN." }),
                            ),
                            portVlan: Type.Optional(
                              Type.Integer({ description: "The port's VLAN." }),
                            ),
                            managementAddress: Type.Optional(
                              Type.String({ description: "The device's management IP." }),
                            ),
                            portDescription: Type.Optional(
                              Type.String({
                                description:
                                  'Description of the port from which the LLDP packet was sent.',
                              }),
                            ),
                            systemCapabilities: Type.Optional(
                              Type.String({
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
                      clientCount: Type.Optional(
                        Type.Integer({
                          description: 'The number of clients connected through this port.',
                        }),
                      ),
                      powerUsageInWh: Type.Optional(
                        Type.Number({
                          description:
                            'How much power (in watt-hours) has been delivered by this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                        }),
                      ),
                      trafficInKbps: Type.Optional(
                        Type.Object(
                          {
                            total: Type.Optional(
                              Type.Number({
                                description:
                                  'The average speed of the data sent and received (in kilobits-per-second).',
                              }),
                            ),
                            sent: Type.Optional(
                              Type.Number({
                                description:
                                  'The average speed of the data sent (in kilobits-per-second).',
                              }),
                            ),
                            recv: Type.Optional(
                              Type.Number({
                                description:
                                  'The average speed of the data received (in kilobits-per-second).',
                              }),
                            ),
                          },
                          {
                            description:
                              'A breakdown of the average speed of data that has passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                          },
                        ),
                      ),
                      securePort: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({
                                description: 'Whether Secure Port is turned on for this port.',
                              }),
                            ),
                            active: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether Secure Port is currently active for this port.',
                              }),
                            ),
                            authenticationStatus: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Authentication failure'),
                                  Type.Literal('Authentication in progress'),
                                  Type.Literal('Authentication successful'),
                                  Type.Literal('Authentication timed out'),
                                  Type.Literal('Disabled'),
                                  Type.Literal('Enabled'),
                                ],
                                { description: 'The current Secure Port status.' },
                              ),
                            ),
                            configOverrides: Type.Optional(
                              Type.Object(
                                {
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
                                          "The type of the  ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
                                      },
                                    ),
                                  ),
                                  vlan: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The VLAN of the . For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                                    }),
                                  ),
                                  voiceVlan: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The voice VLAN of the . Only applicable to access ports.',
                                    }),
                                  ),
                                  allowedVlans: Type.Optional(
                                    Type.String({
                                      description:
                                        'The VLANs allowed on the . Only applicable to trunk ports.',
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
                ),
              ),
              example: [
                {
                  portId: '1',
                  enabled: true,
                  status: 'Connected',
                  isUplink: false,
                  errors: ['PoE overload', 'Very high proportion of CRC errors'],
                  warnings: [
                    'SecurePort authentication in progress',
                    'PoE port was denied power',
                    'High proportion of CRC errors',
                  ],
                  speed: '10 Gbps',
                  duplex: 'full',
                  spanningTree: { statuses: ['Learning'] },
                  poe: { isAllocated: false },
                  usageInKb: { total: 40867, sent: 23008, recv: 17859 },
                  cdp: {
                    systemName: '',
                    platform: 'MS350-24X',
                    deviceId: '0c8ddbddee:ff',
                    portId: 'Port 20',
                    nativeVlan: 1,
                    address: '10.0,0.1',
                    managementAddress: '10.0.0.100',
                    version: '1',
                    vtpManagementDomain: '',
                    capabilities: 'Switch',
                  },
                  lldp: {
                    systemName: 'MS350-24X - Test',
                    systemDescription: 'MS350-24X Cloud Managed PoE Switch',
                    chassisId: '0c:8d:db:dd:ee:ff',
                    portId: '20',
                    managementVlan: 1,
                    portVlan: 1,
                    managementAddress: '10.0.0.100',
                    portDescription: 'Port 20',
                    systemCapabilities: 'switch',
                  },
                  clientCount: 10,
                  powerUsageInWh: 55.9,
                  trafficInKbps: { total: 2.2, sent: 1.2, recv: 1 },
                  securePort: {
                    enabled: true,
                    active: true,
                    authenticationStatus: 'Authentication in progress',
                    configOverrides: {
                      type: 'trunk',
                      vlan: 12,
                      voiceVlan: 34,
                      allowedVlans: 'all',
                    },
                  },
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['switch:telemetry:read'] }],
      summary: 'Return the status for all the ports of a switch',
      tags: ['switch', 'monitor', 'ports', 'statuses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses/packets',
    describeRoute({
      description: 'Return the packet counters for all the ports of a switch',
      operationId: 'getDeviceSwitchPortsStatusesPackets',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      portId: Type.Optional(
                        Type.String({
                          description:
                            'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
                        }),
                      ),
                      packets: Type.Optional(
                        Type.Array(
                          Type.Object({
                            desc: Type.Optional(
                              Type.String({ description: 'The type of packets being counted.' }),
                            ),
                            total: Type.Optional(
                              Type.Integer({
                                description: 'The total count of sent and received packets.',
                              }),
                            ),
                            sent: Type.Optional(
                              Type.Integer({
                                description:
                                  'The total count of packets sent by the switch during the timespan.',
                              }),
                            ),
                            recv: Type.Optional(
                              Type.Integer({
                                description:
                                  'The total count of packets received by the switch during the timespan.',
                              }),
                            ),
                            ratePerSec: Type.Optional(
                              Type.Object(
                                {
                                  total: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The rate of all packets sent and received during the timespan',
                                    }),
                                  ),
                                  sent: Type.Optional(
                                    Type.Integer({
                                      description: 'The rate of packets sent during the timespan',
                                    }),
                                  ),
                                  recv: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The rate of packets received during the timespan',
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
                ),
              ),
              example: [
                {
                  portId: '1',
                  packets: [
                    {
                      desc: 'Total',
                      total: 112081,
                      sent: 104135,
                      recv: 7946,
                      ratePerSec: { total: 1, sent: 1, recv: 0 },
                    },
                  ],
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['switch:telemetry:read'] }],
      summary: 'Return the packet counters for all the ports of a switch',
      tags: ['switch', 'monitor', 'ports', 'statuses', 'packets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/:portId',
    describeRoute({
      description: 'Return a switch port',
      operationId: 'getDeviceSwitchPort',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    portId: Type.Optional(
                      Type.String({ description: 'The identifier of the switch port.' }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description:
                          'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
                      }),
                    ),
                    tags: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The list of tags of the switch port.',
                      }),
                    ),
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'The status of the switch port.' }),
                    ),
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
                      Type.Integer({
                        description:
                          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                      }),
                    ),
                    voiceVlan: Type.Optional(
                      Type.Integer({
                        description:
                          'The voice VLAN of the switch port. Only applicable to access ports.',
                      }),
                    ),
                    allowedVlans: Type.Optional(
                      Type.String({
                        description:
                          'The VLANs allowed on the switch port. Only applicable to trunk ports.',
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
                      Type.Boolean({
                        description: 'The state of STP PortFast Trunk on the switch port.',
                      }),
                    ),
                    linkNegotiation: Type.Optional(
                      Type.String({ description: 'The link speed for the switch port.' }),
                    ),
                    linkNegotiationCapabilities: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Available link speeds for the switch port.',
                      }),
                    ),
                    portScheduleId: Type.Optional(
                      Type.String({
                        description:
                          'The ID of the port schedule. A value of null will clear the port schedule.',
                      }),
                    ),
                    schedule: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({ description: 'The ID of the port schedule.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the port schedule.' }),
                          ),
                        },
                        { description: 'The port schedule data.' },
                      ),
                    ),
                    udld: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Alert only'),
                          Type.Literal('Disabled'),
                          Type.Literal('Enforce'),
                          Type.Literal('N/A'),
                        ],
                        {
                          description:
                            'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
                        },
                      ),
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
                      Type.Integer({
                        description:
                          "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
                      }),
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
                      Type.String({
                        description:
                          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                      }),
                    ),
                    adaptivePolicyGroup: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({ description: 'The ID of the adaptive policy group.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the adaptive policy group.' }),
                          ),
                        },
                        { description: 'The adaptive policy group data of the port.' },
                      ),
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
                            Type.String({
                              description:
                                "When enabled, the ID of the port profile used to override the port's configuration.",
                            }),
                          ),
                          iname: Type.Optional(
                            Type.String({ description: 'When enabled, the IName of the profile.' }),
                          ),
                        },
                        { description: 'Profile attributes' },
                      ),
                    ),
                    module: Type.Optional(
                      Type.Object(
                        {
                          model: Type.Optional(
                            Type.String({ description: 'The model of the expansion module.' }),
                          ),
                          serial: Type.Optional(
                            Type.String({ description: 'The serial of the module.' }),
                          ),
                          slot: Type.Optional(
                            Type.Integer({ description: 'The slot number of the module.' }),
                          ),
                        },
                        { description: 'Expansion module' },
                      ),
                    ),
                    mirror: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('Destination port'),
                                Type.Literal('Not mirroring traffic'),
                                Type.Literal('Source port'),
                              ],
                              {
                                description:
                                  "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                              },
                            ),
                          ),
                        },
                        { description: 'Port mirror' },
                      ),
                    ),
                    dot3az: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'The Energy Efficient Ethernet status of the switch port.',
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
                            Type.Boolean({
                              description: 'Whether the high-speed logical port is enabled.',
                            }),
                          ),
                        },
                        {
                          description:
                            'High speed port enablement settings for a high-speed logical port.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                portId: '1',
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
                linkNegotiationCapabilities: ['Auto negotiate', '1 Gigabit full duplex (auto)'],
                portScheduleId: '1234',
                schedule: { id: '1234', name: 'Port Schedule' },
                udld: 'Alert only',
                accessPolicyType: 'Sticky MAC allow list',
                accessPolicyNumber: 2,
                macAllowList: ['34:56:fe:ce:8e:a0', '34:56:fe:ce:8e:a1'],
                macWhitelistLimit: 10,
                stickyMacAllowList: ['34:56:fe:ce:8e:b0', '34:56:fe:ce:8e:b1'],
                stickyMacAllowListLimit: 5,
                stormControlEnabled: true,
                adaptivePolicyGroupId: '123',
                adaptivePolicyGroup: { id: '123', name: 'Adaptive Policy Group' },
                peerSgtCapable: false,
                flexibleStackingEnabled: true,
                daiTrusted: false,
                profile: { enabled: false, id: '1284392014819', iname: 'iname' },
                module: { model: 'MA-MOD-4X10G', serial: '3_MA-MOD-4X10G', slot: 1 },
                mirror: { mode: 'Not mirroring traffic' },
                dot3az: { enabled: false },
                highSpeed: { enabled: false },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:read'] }],
      summary: 'Return a switch port',
      tags: ['switch', 'configure', 'ports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), portId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/ports/:portId',
    describeRoute({
      description: 'Update a switch port',
      operationId: 'updateDeviceSwitchPort',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    portId: Type.Optional(
                      Type.String({ description: 'The identifier of the switch port.' }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description:
                          'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
                      }),
                    ),
                    tags: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The list of tags of the switch port.',
                      }),
                    ),
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'The status of the switch port.' }),
                    ),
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
                      Type.Integer({
                        description:
                          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                      }),
                    ),
                    voiceVlan: Type.Optional(
                      Type.Integer({
                        description:
                          'The voice VLAN of the switch port. Only applicable to access ports.',
                      }),
                    ),
                    allowedVlans: Type.Optional(
                      Type.String({
                        description:
                          'The VLANs allowed on the switch port. Only applicable to trunk ports.',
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
                      Type.Boolean({
                        description: 'The state of STP PortFast Trunk on the switch port.',
                      }),
                    ),
                    linkNegotiation: Type.Optional(
                      Type.String({ description: 'The link speed for the switch port.' }),
                    ),
                    linkNegotiationCapabilities: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Available link speeds for the switch port.',
                      }),
                    ),
                    portScheduleId: Type.Optional(
                      Type.String({
                        description:
                          'The ID of the port schedule. A value of null will clear the port schedule.',
                      }),
                    ),
                    schedule: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({ description: 'The ID of the port schedule.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the port schedule.' }),
                          ),
                        },
                        { description: 'The port schedule data.' },
                      ),
                    ),
                    udld: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Alert only'),
                          Type.Literal('Disabled'),
                          Type.Literal('Enforce'),
                          Type.Literal('N/A'),
                        ],
                        {
                          description:
                            'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
                        },
                      ),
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
                      Type.Integer({
                        description:
                          "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
                      }),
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
                      Type.String({
                        description:
                          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                      }),
                    ),
                    adaptivePolicyGroup: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({ description: 'The ID of the adaptive policy group.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the adaptive policy group.' }),
                          ),
                        },
                        { description: 'The adaptive policy group data of the port.' },
                      ),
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
                            Type.String({
                              description:
                                "When enabled, the ID of the port profile used to override the port's configuration.",
                            }),
                          ),
                          iname: Type.Optional(
                            Type.String({ description: 'When enabled, the IName of the profile.' }),
                          ),
                        },
                        { description: 'Profile attributes' },
                      ),
                    ),
                    module: Type.Optional(
                      Type.Object(
                        {
                          model: Type.Optional(
                            Type.String({ description: 'The model of the expansion module.' }),
                          ),
                          serial: Type.Optional(
                            Type.String({ description: 'The serial of the module.' }),
                          ),
                          slot: Type.Optional(
                            Type.Integer({ description: 'The slot number of the module.' }),
                          ),
                        },
                        { description: 'Expansion module' },
                      ),
                    ),
                    mirror: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('Destination port'),
                                Type.Literal('Not mirroring traffic'),
                                Type.Literal('Source port'),
                              ],
                              {
                                description:
                                  "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                              },
                            ),
                          ),
                        },
                        { description: 'Port mirror' },
                      ),
                    ),
                    dot3az: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'The Energy Efficient Ethernet status of the switch port.',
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
                            Type.Boolean({
                              description: 'Whether the high-speed logical port is enabled.',
                            }),
                          ),
                        },
                        {
                          description:
                            'High speed port enablement settings for a high-speed logical port.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                portId: '1',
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
                linkNegotiationCapabilities: ['Auto negotiate', '1 Gigabit full duplex (auto)'],
                portScheduleId: '1234',
                schedule: { id: '1234', name: 'Port Schedule' },
                udld: 'Alert only',
                accessPolicyType: 'Sticky MAC allow list',
                accessPolicyNumber: 2,
                macAllowList: ['34:56:fe:ce:8e:a0', '34:56:fe:ce:8e:a1'],
                macWhitelistLimit: 10,
                stickyMacAllowList: ['34:56:fe:ce:8e:b0', '34:56:fe:ce:8e:b1'],
                stickyMacAllowListLimit: 5,
                stormControlEnabled: true,
                adaptivePolicyGroupId: '123',
                adaptivePolicyGroup: { id: '123', name: 'Adaptive Policy Group' },
                peerSgtCapable: false,
                flexibleStackingEnabled: true,
                daiTrusted: false,
                profile: { enabled: false, id: '1284392014819', iname: 'iname' },
                module: { model: 'MA-MOD-4X10G', serial: '3_MA-MOD-4X10G', slot: 1 },
                mirror: { mode: 'Not mirroring traffic' },
                dot3az: { enabled: false },
                highSpeed: { enabled: false },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Update a switch port',
      tags: ['switch', 'configure', 'ports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), portId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                  description:
                    'The voice VLAN of the switch port. Only applicable to access ports.',
                }),
                Type.Null(),
              ]),
            ),
            allowedVlans: Type.Optional(
              Type.String({
                description:
                  'The VLANs allowed on the switch port. Only applicable to trunk ports.',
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
                    Type.Boolean({
                      description: 'Whether the high-speed logical port is enabled.',
                    }),
                  ),
                },
                {
                  description: 'High speed port enablement settings for a high-speed logical port.',
                },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces',
    describeRoute({
      description:
        'List layer 3 interfaces for a switch. Those for a stack may be found under switch stack routing.',
      operationId: 'getDeviceSwitchRoutingInterfaces',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      interfaceId: Type.Optional(Type.String({ description: 'The ID' })),
                      name: Type.Optional(Type.String({ description: 'The name' })),
                      mode: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('loopback'),
                            Type.Literal('oob_management'),
                            Type.Literal('routed'),
                            Type.Literal('vlan'),
                          ],
                          { description: 'The mode' },
                        ),
                      ),
                      subnet: Type.Optional(Type.String({ description: 'IPv4 subnet' })),
                      interfaceIp: Type.Optional(Type.String({ description: 'IPv4 address' })),
                      mtu: Type.Optional(Type.Integer({ description: 'Interface MTU' })),
                      serial: Type.Optional(Type.String({ description: 'Device serial' })),
                      switchPortId: Type.Optional(
                        Type.String({ description: 'Switch Port ID when in Routed mode' }),
                      ),
                      multicastRouting: Type.Optional(
                        Type.String({ description: 'Multicast routing status' }),
                      ),
                      vlanId: Type.Optional(Type.Integer({ description: 'VLAN ID' })),
                      uplinkV4: Type.Optional(
                        Type.Boolean({
                          description: 'When true, this interface is used as static IPv4 uplink',
                        }),
                      ),
                      uplinkV6: Type.Optional(
                        Type.Boolean({
                          description: 'When true, this interface is used as static IPv6 uplink',
                        }),
                      ),
                      ospfSettings: Type.Optional(
                        Type.Object(
                          {
                            area: Type.Optional(Type.String({ description: 'Area ID' })),
                            cost: Type.Optional(Type.Integer({ description: 'OSPF Cost' })),
                            isPassiveEnabled: Type.Optional(
                              Type.Boolean({
                                description:
                                  "Disable sending Hello packets on this interface's IPv4 area",
                              }),
                            ),
                            networkType: Type.Optional(
                              Type.Union(
                                [Type.Literal('broadcast'), Type.Literal('point-to-point')],
                                { description: 'OSPF network type' },
                              ),
                            ),
                          },
                          { description: 'IPv4 OSPF Settings' },
                        ),
                      ),
                      ospfV3: Type.Optional(
                        Type.Object(
                          {
                            area: Type.Optional(Type.String({ description: 'Area ID' })),
                            cost: Type.Optional(Type.Integer({ description: 'OSPF Cost' })),
                            isPassiveEnabled: Type.Optional(
                              Type.Boolean({
                                description:
                                  "Disable sending Hello packets on this interface's IPv6 area",
                              }),
                            ),
                            networkType: Type.Optional(
                              Type.Union(
                                [Type.Literal('broadcast'), Type.Literal('point-to-point')],
                                { description: 'OSPFv3 network type' },
                              ),
                            ),
                          },
                          { description: 'IPv6 OSPF Settings' },
                        ),
                      ),
                      ipv6: Type.Optional(
                        Type.Object(
                          {
                            assignmentMode: Type.Optional(
                              Type.String({ description: 'Assignment mode' }),
                            ),
                            address: Type.Optional(Type.String({ description: 'IPv6 address' })),
                            prefix: Type.Optional(Type.String({ description: 'IPv6 subnet' })),
                            gateway: Type.Optional(Type.String({ description: 'IPv6 gateway' })),
                          },
                          { description: 'IPv6 addressing' },
                        ),
                      ),
                      vrf: Type.Optional(
                        Type.Object(
                          {
                            name: Type.Optional(
                              Type.String({
                                description: 'The name of the VRF this interface belongs to',
                              }),
                            ),
                          },
                          {
                            description:
                              'VRF settings. Included on networks with IOS XE 17.18 or higher',
                          },
                        ),
                      ),
                      loopback: Type.Optional(
                        Type.Object({}, { description: 'Loopback Interface settings' }),
                      ),
                      bidirectionalForwardingDetection: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({
                                description: 'Whether BFD is enabled on the L3 interface.',
                              }),
                            ),
                            intervalInterface: Type.Optional(
                              Type.Object(
                                {
                                  msecs: Type.Optional(
                                    Type.Union([
                                      Type.Integer({
                                        description: 'BFD transmit interval in milliseconds.',
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  minRx: Type.Optional(
                                    Type.Union([
                                      Type.Integer({
                                        description:
                                          'Minimum BFD receive interval in milliseconds.',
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
                      defaultGateway: Type.Optional(
                        Type.String({ description: 'IPv4 default gateway' }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  interfaceId: '1234',
                  name: 'L3 interface',
                  mode: 'vlan',
                  subnet: '192.168.1.0/24',
                  interfaceIp: '192.168.1.2',
                  mtu: 1500,
                  serial: 'Q234-ABCD-5678',
                  switchPortId: '1',
                  multicastRouting: 'disabled',
                  vlanId: 100,
                  uplinkV4: false,
                  uplinkV6: false,
                  ospfSettings: {
                    area: '0',
                    cost: 1,
                    isPassiveEnabled: true,
                    networkType: 'broadcast',
                  },
                  ospfV3: { area: '1', cost: 2, isPassiveEnabled: true, networkType: 'broadcast' },
                  ipv6: {
                    assignmentMode: 'static',
                    address: '2001:db8::1',
                    prefix: '2001:db8::/32',
                    gateway: '2001:db8::2',
                  },
                  vrf: { name: 'Blue' },
                  bidirectionalForwardingDetection: {
                    enabled: true,
                    intervalInterface: { msecs: 100, minRx: 75, multiplier: 5 },
                  },
                  defaultGateway: '192.168.1.1',
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:read'] }],
      summary: 'List layer 3 interfaces for a switch',
      tags: ['switch', 'configure', 'routing', 'interfaces'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/interfaces',
    describeRoute({
      description: 'Create a layer 3 interface for a switch',
      operationId: 'createDeviceSwitchRoutingInterface',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    interfaceId: Type.Optional(Type.String({ description: 'The ID' })),
                    name: Type.Optional(Type.String({ description: 'The name' })),
                    mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('loopback'),
                          Type.Literal('oob_management'),
                          Type.Literal('routed'),
                          Type.Literal('vlan'),
                        ],
                        { description: 'The mode' },
                      ),
                    ),
                    subnet: Type.Optional(Type.String({ description: 'IPv4 subnet' })),
                    interfaceIp: Type.Optional(Type.String({ description: 'IPv4 address' })),
                    mtu: Type.Optional(Type.Integer({ description: 'Interface MTU' })),
                    serial: Type.Optional(Type.String({ description: 'Device serial' })),
                    switchPortId: Type.Optional(
                      Type.String({ description: 'Switch Port ID when in Routed mode' }),
                    ),
                    multicastRouting: Type.Optional(
                      Type.String({ description: 'Multicast routing status' }),
                    ),
                    vlanId: Type.Optional(Type.Integer({ description: 'VLAN ID' })),
                    uplinkV4: Type.Optional(
                      Type.Boolean({
                        description: 'When true, this interface is used as static IPv4 uplink',
                      }),
                    ),
                    uplinkV6: Type.Optional(
                      Type.Boolean({
                        description: 'When true, this interface is used as static IPv6 uplink',
                      }),
                    ),
                    ospfSettings: Type.Optional(
                      Type.Object(
                        {
                          area: Type.Optional(Type.String({ description: 'Area ID' })),
                          cost: Type.Optional(Type.Integer({ description: 'OSPF Cost' })),
                          isPassiveEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "Disable sending Hello packets on this interface's IPv4 area",
                            }),
                          ),
                          networkType: Type.Optional(
                            Type.Union(
                              [Type.Literal('broadcast'), Type.Literal('point-to-point')],
                              { description: 'OSPF network type' },
                            ),
                          ),
                        },
                        { description: 'IPv4 OSPF Settings' },
                      ),
                    ),
                    ospfV3: Type.Optional(
                      Type.Object(
                        {
                          area: Type.Optional(Type.String({ description: 'Area ID' })),
                          cost: Type.Optional(Type.Integer({ description: 'OSPF Cost' })),
                          isPassiveEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "Disable sending Hello packets on this interface's IPv6 area",
                            }),
                          ),
                          networkType: Type.Optional(
                            Type.Union(
                              [Type.Literal('broadcast'), Type.Literal('point-to-point')],
                              { description: 'OSPFv3 network type' },
                            ),
                          ),
                        },
                        { description: 'IPv6 OSPF Settings' },
                      ),
                    ),
                    ipv6: Type.Optional(
                      Type.Object(
                        {
                          assignmentMode: Type.Optional(
                            Type.String({ description: 'Assignment mode' }),
                          ),
                          address: Type.Optional(Type.String({ description: 'IPv6 address' })),
                          prefix: Type.Optional(Type.String({ description: 'IPv6 subnet' })),
                          gateway: Type.Optional(Type.String({ description: 'IPv6 gateway' })),
                        },
                        { description: 'IPv6 addressing' },
                      ),
                    ),
                    vrf: Type.Optional(
                      Type.Object(
                        {
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the VRF this interface belongs to',
                            }),
                          ),
                        },
                        {
                          description:
                            'VRF settings. Included on networks with IOS XE 17.18 or higher',
                        },
                      ),
                    ),
                    loopback: Type.Optional(
                      Type.Object({}, { description: 'Loopback Interface settings' }),
                    ),
                    bidirectionalForwardingDetection: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'Whether BFD is enabled on the L3 interface.',
                            }),
                          ),
                          intervalInterface: Type.Optional(
                            Type.Object(
                              {
                                msecs: Type.Optional(
                                  Type.Union([
                                    Type.Integer({
                                      description: 'BFD transmit interval in milliseconds.',
                                    }),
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
                    defaultGateway: Type.Optional(
                      Type.String({ description: 'IPv4 default gateway' }),
                    ),
                  }),
                ),
              ),
              example: {
                interfaceId: '1234',
                name: 'L3 interface',
                mode: 'vlan',
                subnet: '192.168.1.0/24',
                interfaceIp: '192.168.1.2',
                mtu: 1500,
                serial: 'Q234-ABCD-5678',
                switchPortId: '1',
                multicastRouting: 'disabled',
                vlanId: 100,
                uplinkV4: false,
                uplinkV6: false,
                ospfSettings: {
                  area: '0',
                  cost: 1,
                  isPassiveEnabled: true,
                  networkType: 'broadcast',
                },
                ospfV3: { area: '1', cost: 2, isPassiveEnabled: true, networkType: 'broadcast' },
                ipv6: {
                  assignmentMode: 'static',
                  address: '2001:db8::1',
                  prefix: '2001:db8::/32',
                  gateway: '2001:db8::2',
                },
                vrf: { name: 'Blue' },
                bidirectionalForwardingDetection: {
                  enabled: true,
                  intervalInterface: { msecs: 100, minRx: 75, multiplier: 5 },
                },
                defaultGateway: '192.168.1.1',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Create a layer 3 interface for a switch',
      tags: ['switch', 'configure', 'routing', 'interfaces'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                {
                  description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
                },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    describeRoute({
      description: 'Return a layer 3 interface for a switch',
      operationId: 'getDeviceSwitchRoutingInterface',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    interfaceId: Type.Optional(Type.String({ description: 'The ID' })),
                    name: Type.Optional(Type.String({ description: 'The name' })),
                    mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('loopback'),
                          Type.Literal('oob_management'),
                          Type.Literal('routed'),
                          Type.Literal('vlan'),
                        ],
                        { description: 'The mode' },
                      ),
                    ),
                    subnet: Type.Optional(Type.String({ description: 'IPv4 subnet' })),
                    interfaceIp: Type.Optional(Type.String({ description: 'IPv4 address' })),
                    mtu: Type.Optional(Type.Integer({ description: 'Interface MTU' })),
                    serial: Type.Optional(Type.String({ description: 'Device serial' })),
                    switchPortId: Type.Optional(
                      Type.String({ description: 'Switch Port ID when in Routed mode' }),
                    ),
                    multicastRouting: Type.Optional(
                      Type.String({ description: 'Multicast routing status' }),
                    ),
                    vlanId: Type.Optional(Type.Integer({ description: 'VLAN ID' })),
                    uplinkV4: Type.Optional(
                      Type.Boolean({
                        description: 'When true, this interface is used as static IPv4 uplink',
                      }),
                    ),
                    uplinkV6: Type.Optional(
                      Type.Boolean({
                        description: 'When true, this interface is used as static IPv6 uplink',
                      }),
                    ),
                    ospfSettings: Type.Optional(
                      Type.Object(
                        {
                          area: Type.Optional(Type.String({ description: 'Area ID' })),
                          cost: Type.Optional(Type.Integer({ description: 'OSPF Cost' })),
                          isPassiveEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "Disable sending Hello packets on this interface's IPv4 area",
                            }),
                          ),
                          networkType: Type.Optional(
                            Type.Union(
                              [Type.Literal('broadcast'), Type.Literal('point-to-point')],
                              { description: 'OSPF network type' },
                            ),
                          ),
                        },
                        { description: 'IPv4 OSPF Settings' },
                      ),
                    ),
                    ospfV3: Type.Optional(
                      Type.Object(
                        {
                          area: Type.Optional(Type.String({ description: 'Area ID' })),
                          cost: Type.Optional(Type.Integer({ description: 'OSPF Cost' })),
                          isPassiveEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "Disable sending Hello packets on this interface's IPv6 area",
                            }),
                          ),
                          networkType: Type.Optional(
                            Type.Union(
                              [Type.Literal('broadcast'), Type.Literal('point-to-point')],
                              { description: 'OSPFv3 network type' },
                            ),
                          ),
                        },
                        { description: 'IPv6 OSPF Settings' },
                      ),
                    ),
                    ipv6: Type.Optional(
                      Type.Object(
                        {
                          assignmentMode: Type.Optional(
                            Type.String({ description: 'Assignment mode' }),
                          ),
                          address: Type.Optional(Type.String({ description: 'IPv6 address' })),
                          prefix: Type.Optional(Type.String({ description: 'IPv6 subnet' })),
                          gateway: Type.Optional(Type.String({ description: 'IPv6 gateway' })),
                        },
                        { description: 'IPv6 addressing' },
                      ),
                    ),
                    vrf: Type.Optional(
                      Type.Object(
                        {
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the VRF this interface belongs to',
                            }),
                          ),
                        },
                        {
                          description:
                            'VRF settings. Included on networks with IOS XE 17.18 or higher',
                        },
                      ),
                    ),
                    loopback: Type.Optional(
                      Type.Object({}, { description: 'Loopback Interface settings' }),
                    ),
                    bidirectionalForwardingDetection: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'Whether BFD is enabled on the L3 interface.',
                            }),
                          ),
                          intervalInterface: Type.Optional(
                            Type.Object(
                              {
                                msecs: Type.Optional(
                                  Type.Union([
                                    Type.Integer({
                                      description: 'BFD transmit interval in milliseconds.',
                                    }),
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
                    defaultGateway: Type.Optional(
                      Type.String({ description: 'IPv4 default gateway' }),
                    ),
                  }),
                ),
              ),
              example: {
                interfaceId: '1234',
                name: 'L3 interface',
                mode: 'vlan',
                subnet: '192.168.1.0/24',
                interfaceIp: '192.168.1.2',
                mtu: 1500,
                serial: 'Q234-ABCD-5678',
                switchPortId: '1',
                multicastRouting: 'disabled',
                vlanId: 100,
                uplinkV4: false,
                uplinkV6: false,
                ospfSettings: {
                  area: '0',
                  cost: 1,
                  isPassiveEnabled: true,
                  networkType: 'broadcast',
                },
                ospfV3: { area: '1', cost: 2, isPassiveEnabled: true, networkType: 'broadcast' },
                ipv6: {
                  assignmentMode: 'static',
                  address: '2001:db8::1',
                  prefix: '2001:db8::/32',
                  gateway: '2001:db8::2',
                },
                vrf: { name: 'Blue' },
                bidirectionalForwardingDetection: {
                  enabled: true,
                  intervalInterface: { msecs: 100, minRx: 75, multiplier: 5 },
                },
                defaultGateway: '192.168.1.1',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:read'] }],
      summary: 'Return a layer 3 interface for a switch',
      tags: ['switch', 'configure', 'routing', 'interfaces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    describeRoute({
      description: 'Update a layer 3 interface for a switch',
      operationId: 'updateDeviceSwitchRoutingInterface',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    interfaceId: Type.Optional(Type.String({ description: 'The ID' })),
                    name: Type.Optional(Type.String({ description: 'The name' })),
                    mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('loopback'),
                          Type.Literal('oob_management'),
                          Type.Literal('routed'),
                          Type.Literal('vlan'),
                        ],
                        { description: 'The mode' },
                      ),
                    ),
                    subnet: Type.Optional(Type.String({ description: 'IPv4 subnet' })),
                    interfaceIp: Type.Optional(Type.String({ description: 'IPv4 address' })),
                    mtu: Type.Optional(Type.Integer({ description: 'Interface MTU' })),
                    serial: Type.Optional(Type.String({ description: 'Device serial' })),
                    switchPortId: Type.Optional(
                      Type.String({ description: 'Switch Port ID when in Routed mode' }),
                    ),
                    multicastRouting: Type.Optional(
                      Type.String({ description: 'Multicast routing status' }),
                    ),
                    vlanId: Type.Optional(Type.Integer({ description: 'VLAN ID' })),
                    uplinkV4: Type.Optional(
                      Type.Boolean({
                        description: 'When true, this interface is used as static IPv4 uplink',
                      }),
                    ),
                    uplinkV6: Type.Optional(
                      Type.Boolean({
                        description: 'When true, this interface is used as static IPv6 uplink',
                      }),
                    ),
                    ospfSettings: Type.Optional(
                      Type.Object(
                        {
                          area: Type.Optional(Type.String({ description: 'Area ID' })),
                          cost: Type.Optional(Type.Integer({ description: 'OSPF Cost' })),
                          isPassiveEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "Disable sending Hello packets on this interface's IPv4 area",
                            }),
                          ),
                          networkType: Type.Optional(
                            Type.Union(
                              [Type.Literal('broadcast'), Type.Literal('point-to-point')],
                              { description: 'OSPF network type' },
                            ),
                          ),
                        },
                        { description: 'IPv4 OSPF Settings' },
                      ),
                    ),
                    ospfV3: Type.Optional(
                      Type.Object(
                        {
                          area: Type.Optional(Type.String({ description: 'Area ID' })),
                          cost: Type.Optional(Type.Integer({ description: 'OSPF Cost' })),
                          isPassiveEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "Disable sending Hello packets on this interface's IPv6 area",
                            }),
                          ),
                          networkType: Type.Optional(
                            Type.Union(
                              [Type.Literal('broadcast'), Type.Literal('point-to-point')],
                              { description: 'OSPFv3 network type' },
                            ),
                          ),
                        },
                        { description: 'IPv6 OSPF Settings' },
                      ),
                    ),
                    ipv6: Type.Optional(
                      Type.Object(
                        {
                          assignmentMode: Type.Optional(
                            Type.String({ description: 'Assignment mode' }),
                          ),
                          address: Type.Optional(Type.String({ description: 'IPv6 address' })),
                          prefix: Type.Optional(Type.String({ description: 'IPv6 subnet' })),
                          gateway: Type.Optional(Type.String({ description: 'IPv6 gateway' })),
                        },
                        { description: 'IPv6 addressing' },
                      ),
                    ),
                    vrf: Type.Optional(
                      Type.Object(
                        {
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the VRF this interface belongs to',
                            }),
                          ),
                        },
                        {
                          description:
                            'VRF settings. Included on networks with IOS XE 17.18 or higher',
                        },
                      ),
                    ),
                    loopback: Type.Optional(
                      Type.Object({}, { description: 'Loopback Interface settings' }),
                    ),
                    bidirectionalForwardingDetection: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'Whether BFD is enabled on the L3 interface.',
                            }),
                          ),
                          intervalInterface: Type.Optional(
                            Type.Object(
                              {
                                msecs: Type.Optional(
                                  Type.Union([
                                    Type.Integer({
                                      description: 'BFD transmit interval in milliseconds.',
                                    }),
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
                    defaultGateway: Type.Optional(
                      Type.String({ description: 'IPv4 default gateway' }),
                    ),
                  }),
                ),
              ),
              example: {
                interfaceId: '1234',
                name: 'L3 interface',
                mode: 'vlan',
                subnet: '192.168.1.0/24',
                interfaceIp: '192.168.1.2',
                mtu: 1500,
                serial: 'Q234-ABCD-5678',
                switchPortId: '1',
                multicastRouting: 'disabled',
                vlanId: 100,
                uplinkV4: false,
                uplinkV6: false,
                ospfSettings: {
                  area: '0',
                  cost: 1,
                  isPassiveEnabled: true,
                  networkType: 'broadcast',
                },
                ospfV3: { area: '1', cost: 2, isPassiveEnabled: true, networkType: 'broadcast' },
                ipv6: {
                  assignmentMode: 'static',
                  address: '2001:db8::1',
                  prefix: '2001:db8::/32',
                  gateway: '2001:db8::2',
                },
                vrf: { name: 'Blue' },
                bidirectionalForwardingDetection: {
                  enabled: true,
                  intervalInterface: { msecs: 100, minRx: 75, multiplier: 5 },
                },
                defaultGateway: '192.168.1.1',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Update a layer 3 interface for a switch',
      tags: ['switch', 'configure', 'routing', 'interfaces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                {
                  description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
                },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    describeRoute({
      description: 'Delete a layer 3 interface from the switch',
      operationId: 'deleteDeviceSwitchRoutingInterface',
      responses: { '204': { description: 'Successful operation' } },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Delete a layer 3 interface from the switch',
      tags: ['switch', 'configure', 'routing', 'interfaces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    describeRoute({
      description: 'Return a layer 3 interface DHCP configuration for a switch',
      operationId: 'getDeviceSwitchRoutingInterfaceDhcp',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    dhcpMode: Type.Optional(
                      Type.String({
                        description:
                          "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
                      }),
                    ),
                    dhcpRelayServerIps: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
                      }),
                    ),
                    dhcpLeaseTime: Type.Optional(
                      Type.String({
                        description:
                          "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
                      }),
                    ),
                    dnsNameserversOption: Type.Optional(
                      Type.String({
                        description:
                          "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
                      }),
                    ),
                    dnsCustomNameservers: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "The DHCP name server IPs when DHCP name server option is 'custom'",
                      }),
                    ),
                    bootOptionsEnabled: Type.Optional(
                      Type.Boolean({
                        description:
                          'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
                      }),
                    ),
                    bootNextServer: Type.Optional(
                      Type.String({
                        description:
                          'The PXE boot server IP for the DHCP server running on the switch stack interface',
                      }),
                    ),
                    bootFileName: Type.Optional(
                      Type.String({
                        description:
                          'The PXE boot server file name for the DHCP server running on the switch stack interface',
                      }),
                    ),
                    dhcpOptions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.Optional(
                            Type.String({
                              description:
                                'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                            }),
                          ),
                          type: Type.Optional(
                            Type.String({
                              description:
                                "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                            }),
                          ),
                          value: Type.Optional(
                            Type.String({ description: 'The value of the DHCP option' }),
                          ),
                        }),
                        {
                          description:
                            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
                        },
                      ),
                    ),
                    reservedIpRanges: Type.Optional(
                      Type.Array(
                        Type.Object({
                          start: Type.Optional(
                            Type.String({
                              description: 'The starting IP address of the reserved IP range',
                            }),
                          ),
                          end: Type.Optional(
                            Type.String({
                              description: 'The ending IP address of the reserved IP range',
                            }),
                          ),
                          comment: Type.Optional(
                            Type.String({ description: 'The comment for the reserved IP range' }),
                          ),
                        }),
                        {
                          description:
                            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
                        },
                      ),
                    ),
                    fixedIpAssignments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the client which has fixed IP address',
                            }),
                          ),
                          mac: Type.Optional(
                            Type.String({
                              description:
                                'The MAC address of the client which has fixed IP address',
                            }),
                          ),
                          ip: Type.Optional(
                            Type.String({
                              description:
                                'The IP address of the client which has fixed IP address assigned to it',
                            }),
                          ),
                        }),
                        {
                          description:
                            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
                        },
                      ),
                    ),
                    dhcpDefaultRouterIps: Type.Optional(
                      Type.String({
                        description:
                          'The DHCP default router IPs for the DHCP server running on the switch stack interface',
                      }),
                    ),
                    dhcpDomainName: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The DHCP domain name for the DHCP server running on the switch stack interface',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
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
                  {
                    name: 'Cisco Meraki valued client',
                    mac: '22:33:44:55:66:77',
                    ip: '192.168.1.12',
                  },
                ],
                dhcpDefaultRouterIps: '192.168.1.1, 192.168.1.2',
                dhcpDomainName: 'example.com',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:read'] }],
      summary: 'Return a layer 3 interface DHCP configuration for a switch',
      tags: ['switch', 'configure', 'routing', 'interfaces', 'dhcp'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    describeRoute({
      description: 'Update a layer 3 interface DHCP configuration for a switch',
      operationId: 'updateDeviceSwitchRoutingInterfaceDhcp',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    dhcpMode: Type.Optional(
                      Type.String({
                        description:
                          "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
                      }),
                    ),
                    dhcpRelayServerIps: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
                      }),
                    ),
                    dhcpLeaseTime: Type.Optional(
                      Type.String({
                        description:
                          "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
                      }),
                    ),
                    dnsNameserversOption: Type.Optional(
                      Type.String({
                        description:
                          "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
                      }),
                    ),
                    dnsCustomNameservers: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "The DHCP name server IPs when DHCP name server option is 'custom'",
                      }),
                    ),
                    bootOptionsEnabled: Type.Optional(
                      Type.Boolean({
                        description:
                          'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
                      }),
                    ),
                    bootNextServer: Type.Optional(
                      Type.String({
                        description:
                          'The PXE boot server IP for the DHCP server running on the switch stack interface',
                      }),
                    ),
                    bootFileName: Type.Optional(
                      Type.String({
                        description:
                          'The PXE boot server file name for the DHCP server running on the switch stack interface',
                      }),
                    ),
                    dhcpOptions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.Optional(
                            Type.String({
                              description:
                                'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                            }),
                          ),
                          type: Type.Optional(
                            Type.String({
                              description:
                                "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                            }),
                          ),
                          value: Type.Optional(
                            Type.String({ description: 'The value of the DHCP option' }),
                          ),
                        }),
                        {
                          description:
                            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
                        },
                      ),
                    ),
                    reservedIpRanges: Type.Optional(
                      Type.Array(
                        Type.Object({
                          start: Type.Optional(
                            Type.String({
                              description: 'The starting IP address of the reserved IP range',
                            }),
                          ),
                          end: Type.Optional(
                            Type.String({
                              description: 'The ending IP address of the reserved IP range',
                            }),
                          ),
                          comment: Type.Optional(
                            Type.String({ description: 'The comment for the reserved IP range' }),
                          ),
                        }),
                        {
                          description:
                            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
                        },
                      ),
                    ),
                    fixedIpAssignments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the client which has fixed IP address',
                            }),
                          ),
                          mac: Type.Optional(
                            Type.String({
                              description:
                                'The MAC address of the client which has fixed IP address',
                            }),
                          ),
                          ip: Type.Optional(
                            Type.String({
                              description:
                                'The IP address of the client which has fixed IP address assigned to it',
                            }),
                          ),
                        }),
                        {
                          description:
                            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
                        },
                      ),
                    ),
                    dhcpDefaultRouterIps: Type.Optional(
                      Type.String({
                        description:
                          'The DHCP default router IPs for the DHCP server running on the switch stack interface',
                      }),
                    ),
                    dhcpDomainName: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The DHCP domain name for the DHCP server running on the switch stack interface',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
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
                  {
                    name: 'Cisco Meraki valued client',
                    mac: '22:33:44:55:66:77',
                    ip: '192.168.1.12',
                  },
                ],
                dhcpDefaultRouterIps: '192.168.1.1, 192.168.1.2',
                dhcpDomainName: 'example.com',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Update a layer 3 interface DHCP configuration for a switch',
      tags: ['switch', 'configure', 'routing', 'interfaces', 'dhcp'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), interfaceId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            dhcpMode: Type.Optional(
              Type.Union(
                [
                  Type.Literal('dhcpDisabled'),
                  Type.Literal('dhcpRelay'),
                  Type.Literal('dhcpServer'),
                ],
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
                  end: Type.String({
                    description: 'The ending IP address of the reserved IP range',
                  }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes',
    describeRoute({
      description: 'List layer 3 static routes for a switch',
      operationId: 'getDeviceSwitchRoutingStaticRoutes',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      staticRouteId: Type.String({
                        description: 'The identifier of a layer 3 static route',
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: 'The name or description of the layer 3 static route',
                        }),
                      ),
                      subnet: Type.String({
                        description:
                          'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                      }),
                      nextHopIp: Type.String({
                        description:
                          'The IP address of the router to which traffic for this destination network should be sent',
                      }),
                      managementNextHop: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'Optional fallback next-hop IP address for management traffic',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      vrf: Type.Optional(
                        Type.Object(
                          {
                            name: Type.Optional(
                              Type.String({
                                description: 'The name of the VRF this static route belongs to',
                              }),
                            ),
                            leakRouteToDefaultVrf: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether or not next-hop IP is reachable via default VRF',
                              }),
                            ),
                          },
                          {
                            description:
                              'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                          },
                        ),
                      ),
                      advertiseViaOspfEnabled: Type.Optional(
                        Type.Boolean({ description: 'Option to advertise static routes via OSPF' }),
                      ),
                      preferOverOspfRoutesEnabled: Type.Optional(
                        Type.Boolean({
                          description: 'Option to prefer static routes over OSPF routes',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                {
                  staticRouteId: '1234',
                  name: 'My route',
                  subnet: '192.168.1.0/24',
                  nextHopIp: '1.2.3.4',
                  managementNextHop: '1.2.3.5',
                  vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
                  advertiseViaOspfEnabled: false,
                  preferOverOspfRoutesEnabled: false,
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:read'] }],
      summary: 'List layer 3 static routes for a switch',
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/staticRoutes',
    describeRoute({
      description: 'Create a layer 3 static route for a switch',
      operationId: 'createDeviceSwitchRoutingStaticRoute',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    staticRouteId: Type.String({
                      description: 'The identifier of a layer 3 static route',
                    }),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name or description of the layer 3 static route',
                      }),
                    ),
                    subnet: Type.String({
                      description:
                        'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    }),
                    nextHopIp: Type.String({
                      description:
                        'The IP address of the router to which traffic for this destination network should be sent',
                    }),
                    managementNextHop: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Optional fallback next-hop IP address for management traffic',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    vrf: Type.Optional(
                      Type.Object(
                        {
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the VRF this static route belongs to',
                            }),
                          ),
                          leakRouteToDefaultVrf: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not next-hop IP is reachable via default VRF',
                            }),
                          ),
                        },
                        {
                          description:
                            'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                        },
                      ),
                    ),
                    advertiseViaOspfEnabled: Type.Optional(
                      Type.Boolean({ description: 'Option to advertise static routes via OSPF' }),
                    ),
                    preferOverOspfRoutesEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'Option to prefer static routes over OSPF routes',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                staticRouteId: '1234',
                name: 'My route',
                subnet: '192.168.1.0/24',
                nextHopIp: '1.2.3.4',
                managementNextHop: '1.2.3.5',
                vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
                advertiseViaOspfEnabled: false,
                preferOverOspfRoutesEnabled: false,
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Create a layer 3 static route for a switch',
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                    Type.String({
                      description: 'The name of the VRF this static route belongs to',
                    }),
                  ),
                  leakRouteToDefaultVrf: Type.Optional(
                    Type.Boolean({
                      description: 'Whether or not next-hop IP is reachable via default VRF',
                    }),
                  ),
                },
                {
                  description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
                },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    describeRoute({
      description: 'Return a layer 3 static route for a switch',
      operationId: 'getDeviceSwitchRoutingStaticRoute',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    staticRouteId: Type.String({
                      description: 'The identifier of a layer 3 static route',
                    }),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name or description of the layer 3 static route',
                      }),
                    ),
                    subnet: Type.String({
                      description:
                        'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    }),
                    nextHopIp: Type.String({
                      description:
                        'The IP address of the router to which traffic for this destination network should be sent',
                    }),
                    managementNextHop: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Optional fallback next-hop IP address for management traffic',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    vrf: Type.Optional(
                      Type.Object(
                        {
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the VRF this static route belongs to',
                            }),
                          ),
                          leakRouteToDefaultVrf: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not next-hop IP is reachable via default VRF',
                            }),
                          ),
                        },
                        {
                          description:
                            'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                        },
                      ),
                    ),
                    advertiseViaOspfEnabled: Type.Optional(
                      Type.Boolean({ description: 'Option to advertise static routes via OSPF' }),
                    ),
                    preferOverOspfRoutesEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'Option to prefer static routes over OSPF routes',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                staticRouteId: '1234',
                name: 'My route',
                subnet: '192.168.1.0/24',
                nextHopIp: '1.2.3.4',
                managementNextHop: '1.2.3.5',
                vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
                advertiseViaOspfEnabled: false,
                preferOverOspfRoutesEnabled: false,
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:read'] }],
      summary: 'Return a layer 3 static route for a switch',
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), staticRouteId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    describeRoute({
      description: 'Update a layer 3 static route for a switch',
      operationId: 'updateDeviceSwitchRoutingStaticRoute',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    staticRouteId: Type.String({
                      description: 'The identifier of a layer 3 static route',
                    }),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name or description of the layer 3 static route',
                      }),
                    ),
                    subnet: Type.String({
                      description:
                        'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    }),
                    nextHopIp: Type.String({
                      description:
                        'The IP address of the router to which traffic for this destination network should be sent',
                    }),
                    managementNextHop: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Optional fallback next-hop IP address for management traffic',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    vrf: Type.Optional(
                      Type.Object(
                        {
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the VRF this static route belongs to',
                            }),
                          ),
                          leakRouteToDefaultVrf: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not next-hop IP is reachable via default VRF',
                            }),
                          ),
                        },
                        {
                          description:
                            'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                        },
                      ),
                    ),
                    advertiseViaOspfEnabled: Type.Optional(
                      Type.Boolean({ description: 'Option to advertise static routes via OSPF' }),
                    ),
                    preferOverOspfRoutesEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'Option to prefer static routes over OSPF routes',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                staticRouteId: '1234',
                name: 'My route',
                subnet: '192.168.1.0/24',
                nextHopIp: '1.2.3.4',
                managementNextHop: '1.2.3.5',
                vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
                advertiseViaOspfEnabled: false,
                preferOverOspfRoutesEnabled: false,
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Update a layer 3 static route for a switch',
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), staticRouteId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                    Type.String({
                      description: 'The name of the VRF this static route belongs to',
                    }),
                  ),
                  leakRouteToDefaultVrf: Type.Optional(
                    Type.Boolean({
                      description: 'Whether or not next-hop IP is reachable via default VRF',
                    }),
                  ),
                },
                {
                  description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
                },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    describeRoute({
      description: 'Delete a layer 3 static route for a switch',
      operationId: 'deleteDeviceSwitchRoutingStaticRoute',
      responses: { '204': { description: 'Successful operation' } },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Delete a layer 3 static route for a switch',
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), staticRouteId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/warmSpare',
    describeRoute({
      description: 'Return warm spare configuration for a switch',
      operationId: 'getDeviceSwitchWarmSpare',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Enable or disable warm spare for a switch' }),
                    ),
                    primarySerial: Type.Optional(
                      Type.String({ description: 'Serial number of the primary switch' }),
                    ),
                    spareSerial: Type.Optional(
                      Type.String({ description: 'Serial number of the warm spare switch' }),
                    ),
                  }),
                ),
              ),
              example: {
                enabled: true,
                primarySerial: 'Q234-ABCD-0001',
                spareSerial: 'Q234-ABCD-0002',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:read'] }],
      summary: 'Return warm spare configuration for a switch',
      tags: ['switch', 'configure', 'warmSpare'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/warmSpare',
    describeRoute({
      description:
        'Update warm spare configuration for a switch. The spare will use the same L3 configuration as the primary. Note that this will irreversibly destroy any existing L3 configuration on the spare.',
      operationId: 'updateDeviceSwitchWarmSpare',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Enable or disable warm spare for a switch' }),
                    ),
                    primarySerial: Type.Optional(
                      Type.String({ description: 'Serial number of the primary switch' }),
                    ),
                    spareSerial: Type.Optional(
                      Type.String({ description: 'Serial number of the warm spare switch' }),
                    ),
                  }),
                ),
              ),
              example: {
                enabled: true,
                primarySerial: 'Q234-ABCD-0001',
                spareSerial: 'Q234-ABCD-0002',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Update warm spare configuration for a switch',
      tags: ['switch', 'configure', 'warmSpare'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/alternateManagementInterface/ipv6',
    describeRoute({
      description: 'Update alternate management interface IPv6 address',
      operationId: 'updateDeviceWirelessAlternateManagementInterfaceIpv6',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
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
                              description:
                                'The type of address assignment. Either static or dynamic.',
                            }),
                          ),
                          address: Type.Optional(
                            Type.String({
                              description:
                                'The IP address configured for the alternate management interface',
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
                                'The IPv6 prefix of the interface. Required if IPv6 object is included.',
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
                  }),
                ),
              ),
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
          },
        },
      },
      security: [{ oauth2: ['wireless:config:write'] }],
      summary: 'Update alternate management interface IPv6 address',
      tags: ['wireless', 'configure', 'alternateManagementInterface', 'ipv6'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                      description:
                        'The IP address configured for the alternate management interface',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/bluetooth/settings',
    describeRoute({
      description: 'Return the bluetooth settings for a wireless device',
      operationId: 'getDeviceWirelessBluetoothSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    uuid: Type.Optional(
                      Type.String({
                        description:
                          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
                      }),
                    ),
                    major: Type.Optional(
                      Type.Integer({
                        description:
                          "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                      }),
                    ),
                    minor: Type.Optional(
                      Type.Integer({
                        description:
                          "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                      }),
                    ),
                  }),
                ),
              ),
              example: { uuid: '00000000-0000-0000-0000-000000000000', major: 13, minor: 125 },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:config:read'] }],
      summary: 'Return the bluetooth settings for a wireless device',
      tags: ['wireless', 'configure', 'bluetooth', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    describeRoute({
      description: 'Update the bluetooth settings for a wireless device',
      operationId: 'updateDeviceWirelessBluetoothSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    uuid: Type.Optional(
                      Type.String({
                        description:
                          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
                      }),
                    ),
                    major: Type.Optional(
                      Type.Integer({
                        description:
                          "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                      }),
                    ),
                    minor: Type.Optional(
                      Type.Integer({
                        description:
                          "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                      }),
                    ),
                  }),
                ),
              ),
              example: { uuid: '00000000-0000-0000-0000-000000000000', major: 13, minor: 125 },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:config:write'] }],
      summary: 'Update the bluetooth settings for a wireless device',
      tags: ['wireless', 'configure', 'bluetooth', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/connectionStats',
    describeRoute({
      description: 'Aggregated connectivity info for a given AP on this network',
      operationId: 'getDeviceWirelessConnectionStats',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serial: Type.Optional(
                      Type.String({ description: 'The serial number for the device' }),
                    ),
                    connectionStats: Type.Optional(
                      Type.Object(
                        {
                          assoc: Type.Optional(
                            Type.Integer({
                              description: 'The number of failed association attempts',
                            }),
                          ),
                          auth: Type.Optional(
                            Type.Integer({
                              description: 'The number of failed authentication attempts',
                            }),
                          ),
                          dhcp: Type.Optional(
                            Type.Integer({ description: 'The number of failed DHCP attempts' }),
                          ),
                          dns: Type.Optional(
                            Type.Integer({ description: 'The number of failed DNS attempts' }),
                          ),
                          success: Type.Optional(
                            Type.Integer({
                              description: 'The number of successful connection attempts',
                            }),
                          ),
                        },
                        { description: 'The connection stats of the device' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                serial: 'Q234-ABCD-5678',
                connectionStats: { assoc: 0, auth: 1, dhcp: 0, dns: 0, success: 43 },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:telemetry:read'] }],
      summary: 'Aggregated connectivity info for a given AP on this network',
      tags: ['wireless', 'monitor', 'connectionStats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/electronicShelfLabel',
    describeRoute({
      description: 'Return the ESL settings of a device',
      operationId: 'getDeviceWirelessElectronicShelfLabel',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    apEslId: Type.Optional(
                      Type.Integer({
                        description: 'An identifier for the device used by the ESL system',
                      }),
                    ),
                    serial: Type.Optional(
                      Type.String({ description: 'The serial number of the device' }),
                    ),
                    channel: Type.Optional(
                      Type.String({
                        description:
                          "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
                      }),
                    ),
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Turn ESL features on and off for this device' }),
                    ),
                    networkId: Type.Optional(
                      Type.String({ description: "The identifier for the device's network" }),
                    ),
                    hostname: Type.Optional(
                      Type.String({ description: 'Hostname of the ESL management service' }),
                    ),
                    provider: Type.Optional(
                      Type.String({ description: 'The service providing ESL functionality' }),
                    ),
                  }),
                ),
              ),
              example: {
                apEslId: 16777216,
                serial: 'Q234-ABCD-5678',
                channel: '1',
                enabled: true,
                networkId: 'N_24329156',
                hostname: 'localhost:700',
                provider: 'imagotag',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:config:read'] }],
      summary: 'Return the ESL settings of a device',
      tags: ['wireless', 'configure', 'electronicShelfLabel'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/electronicShelfLabel',
    describeRoute({
      description: 'Update the ESL settings of a device',
      operationId: 'updateDeviceWirelessElectronicShelfLabel',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    apEslId: Type.Optional(
                      Type.Integer({
                        description: 'An identifier for the device used by the ESL system',
                      }),
                    ),
                    serial: Type.Optional(
                      Type.String({ description: 'The serial number of the device' }),
                    ),
                    channel: Type.Optional(
                      Type.String({
                        description:
                          "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
                      }),
                    ),
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Turn ESL features on and off for this device' }),
                    ),
                    networkId: Type.Optional(
                      Type.String({ description: "The identifier for the device's network" }),
                    ),
                    hostname: Type.Optional(
                      Type.String({ description: 'Hostname of the ESL management service' }),
                    ),
                    provider: Type.Optional(
                      Type.String({ description: 'The service providing ESL functionality' }),
                    ),
                  }),
                ),
              ),
              example: {
                apEslId: 16777216,
                serial: 'Q234-ABCD-5678',
                channel: '1',
                enabled: true,
                networkId: 'N_24329156',
                hostname: 'localhost:700',
                provider: 'imagotag',
              },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:config:write'] }],
      summary: 'Update the ESL settings of a device',
      tags: ['wireless', 'configure', 'electronicShelfLabel'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/latencyStats',
    describeRoute({
      description: 'Aggregated latency info for a given AP on this network',
      operationId: 'getDeviceWirelessLatencyStats',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serial: Type.Optional(
                      Type.String({ description: 'The serial number for the device' }),
                    ),
                    latencyStats: Type.Optional(
                      Type.Object(
                        {
                          backgroundTraffic: Type.Optional(
                            Type.Object(
                              {
                                rawDistribution: Type.Optional(
                                  Type.Any({
                                    description:
                                      'Raw distribution of latency buckets in milliseconds to sample counts',
                                  }),
                                ),
                                avg: Type.Optional(
                                  Type.Number({ description: 'Average latency in milliseconds' }),
                                ),
                              },
                              { description: 'Background traffic latency stats' },
                            ),
                          ),
                          bestEffortTraffic: Type.Optional(
                            Type.Object(
                              {
                                rawDistribution: Type.Optional(
                                  Type.Any({
                                    description:
                                      'Raw distribution of latency buckets in milliseconds to sample counts',
                                  }),
                                ),
                                avg: Type.Optional(
                                  Type.Number({ description: 'Average latency in milliseconds' }),
                                ),
                              },
                              { description: 'Best effort traffic latency stats' },
                            ),
                          ),
                          videoTraffic: Type.Optional(
                            Type.Object(
                              {
                                rawDistribution: Type.Optional(
                                  Type.Any({
                                    description:
                                      'Raw distribution of latency buckets in milliseconds to sample counts',
                                  }),
                                ),
                                avg: Type.Optional(
                                  Type.Number({ description: 'Average latency in milliseconds' }),
                                ),
                              },
                              { description: 'Video traffic latency stats' },
                            ),
                          ),
                          voiceTraffic: Type.Optional(
                            Type.Object(
                              {
                                rawDistribution: Type.Optional(
                                  Type.Any({
                                    description:
                                      'Raw distribution of latency buckets in milliseconds to sample counts',
                                  }),
                                ),
                                avg: Type.Optional(
                                  Type.Number({ description: 'Average latency in milliseconds' }),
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
                ),
              ),
              example: {
                serial: 'Q2JC-2MJM-FHRD',
                latencyStats: {
                  backgroundTraffic: { avg: 606.52 },
                  bestEffortTraffic: { avg: 606.52 },
                  videoTraffic: { avg: 606.52 },
                  voiceTraffic: { avg: 606.52 },
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:telemetry:read'] }],
      summary: 'Aggregated latency info for a given AP on this network',
      tags: ['wireless', 'monitor', 'latencyStats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/overrides',
    describeRoute({
      description: 'Return the radio overrides of a device',
      operationId: 'getDeviceWirelessRadioOverrides',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serial: Type.Optional(Type.String({ description: 'The device serial' })),
                    network: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(Type.String({ description: 'The network identifier' })),
                        },
                        { description: "The device's network" },
                      ),
                    ),
                    rfProfile: Type.Optional(
                      Type.Object(
                        { id: Type.Optional(Type.String({ description: 'RF Profile ID' })) },
                        { description: "The device's RF profile" },
                      ),
                    ),
                    radios: Type.Optional(
                      Type.Array(
                        Type.Object({
                          enabled: Type.Optional(Type.Boolean({ description: 'Radio enabled' })),
                          index: Type.Optional(
                            Type.String({ description: 'Radio identifier for the device' }),
                          ),
                          band: Type.Optional(
                            Type.Union(
                              [Type.Literal('2.4'), Type.Literal('5'), Type.Literal('6')],
                              { description: "Radio band: one of '2.4', '5' or '6'" },
                            ),
                          ),
                          channel: Type.Optional(
                            Type.Integer({
                              description:
                                'Radio channel: Valid channels depend on the radio band.',
                            }),
                          ),
                          channelWidth: Type.Optional(
                            Type.Integer({
                              description:
                                'Radio channel width: Valid widths depend on the radio band.',
                            }),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({
                              description:
                                'Radio target power: Valid target power depends on the radio band.',
                            }),
                          ),
                        }),
                        { description: 'Individual radios on the device' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                serial: 'Q234-ABCD-5678',
                network: { id: 'N_24329156' },
                rfProfile: { id: '1234' },
                radios: [
                  {
                    enabled: true,
                    index: '1',
                    band: '5',
                    channel: 149,
                    channelWidth: 20,
                    targetPower: 15,
                  },
                ],
              },
            },
          },
        },
      },
      summary: 'Return the radio overrides of a device',
      tags: ['wireless', 'configure', 'radio', 'overrides'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/overrides',
    describeRoute({
      description:
        "Update 2.4 GHz, 5 GHz, and 6 GHz radio settings (channel, channel width, power, and enable/disable) that override RF profiles. Read-only fields returned by this endpoint, such as 'serial', 'network', and 'radios[].band', may be included when sending a previously returned object back to this PUT endpoint and will be ignored.",
      operationId: 'updateDeviceWirelessRadioOverrides',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serial: Type.Optional(Type.String({ description: 'The device serial' })),
                    network: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(Type.String({ description: 'The network identifier' })),
                        },
                        { description: "The device's network" },
                      ),
                    ),
                    rfProfile: Type.Optional(
                      Type.Object(
                        { id: Type.Optional(Type.String({ description: 'RF Profile ID' })) },
                        { description: "The device's RF profile" },
                      ),
                    ),
                    radios: Type.Optional(
                      Type.Array(
                        Type.Object({
                          enabled: Type.Optional(Type.Boolean({ description: 'Radio enabled' })),
                          index: Type.Optional(
                            Type.String({ description: 'Radio identifier for the device' }),
                          ),
                          band: Type.Optional(
                            Type.Union(
                              [Type.Literal('2.4'), Type.Literal('5'), Type.Literal('6')],
                              { description: "Radio band: one of '2.4', '5' or '6'" },
                            ),
                          ),
                          channel: Type.Optional(
                            Type.Integer({
                              description:
                                'Radio channel: Valid channels depend on the radio band.',
                            }),
                          ),
                          channelWidth: Type.Optional(
                            Type.Integer({
                              description:
                                'Radio channel width: Valid widths depend on the radio band.',
                            }),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({
                              description:
                                'Radio target power: Valid target power depends on the radio band.',
                            }),
                          ),
                        }),
                        { description: 'Individual radios on the device' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                serial: 'Q234-ABCD-5678',
                network: { id: 'N_24329156' },
                rfProfile: { id: '1234' },
                radios: [
                  {
                    enabled: true,
                    index: '1',
                    band: '5',
                    channel: 149,
                    channelWidth: 20,
                    targetPower: 15,
                  },
                ],
              },
            },
          },
        },
      },
      summary:
        'Update 2.4 GHz, 5 GHz, and 6 GHz radio settings (channel, channel width, power, and enable/disable) that override RF profiles',
      tags: ['wireless', 'configure', 'radio', 'overrides'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/settings',
    describeRoute({
      description:
        'Return the manually configured radio settings overrides of a device, which take precedence over RF profiles.',
      operationId: 'getDeviceWirelessRadioSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serial: Type.Optional(Type.String({ description: 'The device serial' })),
                    rfProfileId: Type.Optional(Type.String({ description: 'RF Profile ID' })),
                    twoFourGhzSettings: Type.Optional(
                      Type.Object(
                        {
                          channel: Type.Optional(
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
                              { description: 'Manual channel for 2.4 GHz' },
                            ),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({ description: 'Manual target power for 2.4 GHz' }),
                          ),
                        },
                        { description: 'Manual radio settings for 2.4 GHz' },
                      ),
                    ),
                    fiveGhzSettings: Type.Optional(
                      Type.Object(
                        {
                          channel: Type.Optional(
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
                              { description: 'Manual channel for 5 GHz' },
                            ),
                          ),
                          channelWidth: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
                                Type.Literal(20),
                                Type.Literal(40),
                                Type.Literal(80),
                                Type.Literal(160),
                              ],
                              { description: 'Manual channel width for 5 GHz' },
                            ),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({ description: 'Manual target power for 5 GHz' }),
                          ),
                        },
                        { description: 'Manual radio settings for 5 GHz' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                serial: 'Q234-ABCD-5678',
                rfProfileId: '1234',
                twoFourGhzSettings: { channel: 11, targetPower: 21 },
                fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:config:read'] }],
      summary:
        'Return the manually configured radio settings overrides of a device, which take precedence over RF profiles.',
      tags: ['wireless', 'configure', 'radio', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/settings',
    describeRoute({
      description:
        'Update 2.4 GHz and 5 GHz radio settings (channel, channel width, power) that override RF profiles. For 6 GHz support or radio enable/disable, use updateDeviceWirelessRadioOverrides instead.',
      operationId: 'updateDeviceWirelessRadioSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serial: Type.Optional(Type.String({ description: 'The device serial' })),
                    rfProfileId: Type.Optional(Type.String({ description: 'RF Profile ID' })),
                    twoFourGhzSettings: Type.Optional(
                      Type.Object(
                        {
                          channel: Type.Optional(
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
                              { description: 'Manual channel for 2.4 GHz' },
                            ),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({ description: 'Manual target power for 2.4 GHz' }),
                          ),
                        },
                        { description: 'Manual radio settings for 2.4 GHz' },
                      ),
                    ),
                    fiveGhzSettings: Type.Optional(
                      Type.Object(
                        {
                          channel: Type.Optional(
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
                              { description: 'Manual channel for 5 GHz' },
                            ),
                          ),
                          channelWidth: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
                                Type.Literal(20),
                                Type.Literal(40),
                                Type.Literal(80),
                                Type.Literal(160),
                              ],
                              { description: 'Manual channel width for 5 GHz' },
                            ),
                          ),
                          targetPower: Type.Optional(
                            Type.Integer({ description: 'Manual target power for 5 GHz' }),
                          ),
                        },
                        { description: 'Manual radio settings for 5 GHz' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                serial: 'Q234-ABCD-5678',
                rfProfileId: '1234',
                twoFourGhzSettings: { channel: 11, targetPower: 21 },
                fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:config:write'] }],
      summary:
        'Update 2.4 GHz and 5 GHz radio settings (channel, channel width, power) that override RF profiles',
      tags: ['wireless', 'configure', 'radio', 'settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/status',
    describeRoute({
      description: 'Return the SSID statuses of an access point',
      operationId: 'getDeviceWirelessStatus',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    basicServiceSets: Type.Optional(
                      Type.Array(
                        Type.Object({
                          ssidName: Type.Optional(
                            Type.String({ description: 'Name of wireless network' }),
                          ),
                          ssidNumber: Type.Optional(
                            Type.Integer({ description: 'Unique identifier of wireless network' }),
                          ),
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Status of wireless network' }),
                          ),
                          band: Type.Optional(
                            Type.String({
                              description: 'Frequency range used by wireless network',
                            }),
                          ),
                          bssid: Type.Optional(
                            Type.String({
                              description: 'Unique identifier of wireless access point',
                            }),
                          ),
                          channel: Type.Optional(
                            Type.Integer({
                              description: 'Frequency channel used by wireless network',
                            }),
                          ),
                          channelWidth: Type.Optional(
                            Type.String({
                              description: 'Width of frequency channel used by wireless network',
                            }),
                          ),
                          power: Type.Optional(
                            Type.String({ description: 'Strength of wireless signal' }),
                          ),
                          visible: Type.Optional(
                            Type.Boolean({
                              description: 'Whether the SSID is advertised or hidden',
                            }),
                          ),
                          broadcasting: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether the SSID is broadcasting based on an availability schedule',
                            }),
                          ),
                        }),
                        { description: 'SSID status list' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                basicServiceSets: [
                  {
                    ssidName: 'My SSID',
                    ssidNumber: 0,
                    enabled: true,
                    band: '2.4 GHz',
                    bssid: '8A:15:04:00:00:00',
                    channel: 11,
                    channelWidth: '20 MHz',
                    power: '18 dBm',
                    visible: true,
                    broadcasting: true,
                  },
                ],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['wireless:telemetry:read'] }],
      summary: 'Return the SSID statuses of an access point',
      tags: ['wireless', 'monitor', 'status'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/wireless/zigbee/enrollments',
    describeRoute({
      description:
        'Enqueue a job to start enrolling door locks on zigbee configured wireless devices',
      operationId: 'createDeviceWirelessZigbeeEnrollment',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enrollmentId: Type.Optional(
                      Type.String({ description: 'Id to check the status of your enrollment' }),
                    ),
                    url: Type.Optional(
                      Type.String({ description: 'Url to check the status of your enrollment' }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'Enrollment parameters' },
                      ),
                    ),
                    status: Type.Optional(Type.String({ description: 'Status of the enrollment' })),
                  }),
                ),
              ),
              example: {
                enrollmentId: '1234',
                url: '/devices/SERIAL/wireless/zigbee/enrollments/1234',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
              },
            },
          },
        },
      },
      summary: 'Enqueue a job to start enrolling door locks on zigbee configured wireless devices',
      tags: ['wireless', 'configure', 'zigbee', 'enrollments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/zigbee/enrollments/:enrollmentId',
    describeRoute({
      description: 'Return an enrollment',
      operationId: 'getDeviceWirelessZigbeeEnrollment',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enrollmentId: Type.Optional(
                      Type.String({ description: 'Id to check the status of your enrollment' }),
                    ),
                    url: Type.Optional(
                      Type.String({ description: 'Url to check the status of your enrollment' }),
                    ),
                    request: Type.Optional(
                      Type.Object(
                        {
                          serial: Type.Optional(
                            Type.String({ description: 'Device serial number' }),
                          ),
                        },
                        { description: 'Enrollment parameters' },
                      ),
                    ),
                    status: Type.Optional(Type.String({ description: 'Status of the enrollment' })),
                    enrollmentStartedAt: Type.Optional(
                      Type.String({ description: 'Enrollment started at' }),
                    ),
                    doorLocks: Type.Optional(
                      Type.Array(
                        Type.Object({
                          doorLockId: Type.Optional(
                            Type.String({ description: 'The Door Lock ID' }),
                          ),
                          name: Type.Optional(Type.String({ description: 'The Door lock name' })),
                          shortId: Type.Optional(
                            Type.String({ description: 'The Door lock short ID' }),
                          ),
                          lqi: Type.Optional(
                            Type.String({ description: 'The Door lock L quality index' }),
                          ),
                          rssi: Type.Optional(
                            Type.String({
                              description: 'The Door lock received signal strength indicator',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('offline'), Type.Literal('online')], {
                              description: 'The Door lock status, either online or offline.',
                            }),
                          ),
                          eui64: Type.Optional(
                            Type.String({
                              description: 'The Door lock unique identifier per network',
                            }),
                          ),
                          enrolledAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Date time the door lock was enrolled',
                            }),
                          ),
                          lastSeenAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Date time the door lock last send any messages',
                            }),
                          ),
                          network: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String({ description: 'Network ID' })),
                                name: Type.Optional(Type.String({ description: 'Network name' })),
                              },
                              { description: 'Network this door lock is connected to' },
                            ),
                          ),
                          gateway: Type.Optional(
                            Type.Object(
                              {
                                name: Type.Optional(Type.String({ description: 'MR Device Name' })),
                                serial: Type.Optional(
                                  Type.String({ description: 'Gateway serial' }),
                                ),
                              },
                              { description: 'Gateway this door lock is connected to' },
                            ),
                          ),
                        }),
                        { description: 'Door locks' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                enrollmentId: '1234',
                url: '/devices/SERIAL/wireless/zigbee/enrollments/1234',
                request: { serial: 'Q234-ABCD-5678' },
                status: 'complete',
                enrollmentStartedAt: 'complete',
                doorLocks: [
                  {
                    doorLockId: '1',
                    name: 'Door Lock 123',
                    shortId: 'ABE123',
                    lqi: '1',
                    rssi: '1',
                    status: 'online',
                    eui64: 'DL403',
                    enrolledAt: '2023-08-14T19:57:06Z',
                    lastSeenAt: '2023-08-14T19:59:01Z',
                    network: { id: 'N_24329156', name: 'Main Office' },
                    gateway: { name: 'My AP', serial: 'Q234-ABCD-5678' },
                  },
                ],
              },
            },
          },
        },
      },
      summary: 'Return an enrollment',
      tags: ['wireless', 'configure', 'zigbee', 'enrollments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), enrollmentId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
